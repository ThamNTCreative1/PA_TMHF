using System.Collections.Generic;
using UnityEngine;

namespace PA
{
    /// Simplified TMHF player (mirrors PlayerMovement2D / EnemyShots of the original):
    /// - drag to aim (slow motion), release to shoot web and fly to the hit point, cling to it;
    /// - contact with a Big Enemy: 1 damage; if it survives the player rebounds along a
    ///   45-degree diagonal (reflected on the enemy's cardinal face) at constant speed with
    ///   no gravity until it clings to the Map; if it dies the flight continues to the aimed surface;
    /// - enemy attacks only damage + white blink, the player keeps clinging.
    public class PAPlayer : MonoBehaviour
    {
        enum State { Attached, Flying, Rebounding, Falling, Dead }

        public float speed = 10f;
        public float reboundSpeed = 7f;
        public float maxHp = 5f;
        public float faceRightY = 90f;
        public float faceLeftY = -90f;
        public float dragThresholdPixels = 18f;
        public float bodyCenter = 0.53f;
        public float invulnerableTime = 0.8f;
        [Header("Dedicated wall / ceiling poses (root stays upright like TMHF)")]
        public Vector2 wallOffset = new Vector2(0.25f, -0.47f); // measured in TMHF
        public float wallClingYaw = 0f;   // TMHF uses 15 deg in its own frame; 0 matches here because Wall Idle already offsets the body
        public float ceilingOffset = 0.95f;                     // measured in TMHF
        public static bool debugLog = false;

        public Transform visual;
        public Animator animator;
        public Transform aimArrow;
        public LineRenderer[] webs;

        public bool IsAlive { get { return _state != State.Dead; } }
        public bool IsAiming { get; private set; }
        public bool IsAttached { get { return _state == State.Attached; } }
        public float Hp { get; private set; }
        public Vector3 Center { get { return transform.position + transform.up * bodyCenter; } }
        public Vector3 SurfaceNormal { get { return _surfaceNormal; } }

        Transform _hip, _head;
        // TMHF TouchAimIndicator2D / aim origin: centre of the rendered body (Hip..Head)
        public Vector3 BodyCenter
        {
            get
            {
                if (_hip == null || _head == null) return Center;
                Vector3 c = (_hip.position + _head.position) * 0.5f;
                return new Vector3(c.x, c.y, 0f);
            }
        }

        static Transform FindDeep(Transform t, string lowerName)
        {
            if (t.name.ToLower() == lowerName) return t;
            foreach (Transform c in t) { var r = FindDeep(c, lowerName); if (r != null) return r; }
            return null;
        }

        public void AttachTo(Vector3 point, Vector3 normal) { Attach(point, normal, false); }

        State _state = State.Attached;
        Vector3 _target;
        Vector3 _targetNormal;
        bool _targetIsSurface;
        PAEnemy _targetEnemy;
        Vector3 _velocity;
        Vector3 _surfaceNormal = Vector3.up;
        Vector3 _flyDir;
        Vector2 _pressPos;
        Vector3 _aimDir;
        bool _pressed;
        float _invulnUntil;
        float _reboundTime;
        Vector3 _webAnchor;
        Renderer[] _renderers;
        float _blinkUntil;
        readonly HashSet<PAEnemy> _hitThisTravel = new HashSet<PAEnemy>();
        const int MapMask = 1 << 6;
        const int EnemyMask = 1 << 8;
        static readonly Vector3[] Diagonals =
        {
            new Vector3(0.7071068f, 0.7071068f, 0f), new Vector3(-0.7071068f, 0.7071068f, 0f),
            new Vector3(-0.7071068f, -0.7071068f, 0f), new Vector3(0.7071068f, -0.7071068f, 0f)
        };

        public void Init()
        {
            Hp = maxHp;
            if (aimArrow != null) aimArrow.gameObject.SetActive(false);
            _renderers = visual != null ? visual.GetComponentsInChildren<SkinnedMeshRenderer>(true) : new Renderer[0];
            if (animator != null) { _hip = FindDeep(animator.transform, "hip"); _head = FindDeep(animator.transform, "head"); }
            SetWebs(false);
            SnapToGround();
        }

        void SnapToGround()
        {
            RaycastHit hit;
            if (Physics.Raycast(transform.position + Vector3.up * 0.5f, Vector3.down, out hit, 5f, MapMask))
                Attach(hit.point, hit.normal, false);
            else
                Attach(transform.position, Vector3.up, false);
        }

        void Update()
        {
            UpdateBlink();
            if (_state == State.Dead) { UpdateDead(); return; }
            HandleInput();
            switch (_state)
            {
                case State.Flying: UpdateFlying(); break;
                case State.Rebounding: UpdateRebound(); break;
                case State.Falling: UpdateFalling(); break;
            }
            UpdateWebs();
        }

        // Like TMHF's PlayerVisualOrientation (runs after the Animator): the animated
        // model root must stay at the pivot origin with its authored Y180 rotation.
        void LateUpdate()
        {
            if (animator == null) return;
            var m = animator.transform;
            m.localPosition = Vector3.zero;
            m.localRotation = Y180;
        }

        // ---------------- Input ----------------
        void HandleInput()
        {
            var game = PAGame.I;
            bool canAim = game != null && game.InputEnabled;
            if (!canAim) { CancelAim(); return; }

            if (Input.GetMouseButtonDown(0) && !PADownloadButton.IsOver(Input.mousePosition))
            {
                _pressed = true;
                _pressPos = Input.mousePosition;
                game.OnFirstTouch();
            }
            if (_pressed && Input.GetMouseButton(0))
            {
                Vector2 drag = (Vector2)Input.mousePosition - _pressPos;
                if (drag.magnitude >= dragThresholdPixels)
                {
                    IsAiming = true;
                    _aimDir = new Vector3(drag.x, drag.y, 0f).normalized;
                    ShowArrow(_aimDir);
                }
            }
            if (_pressed && Input.GetMouseButtonUp(0))
            {
                _pressed = false;
                bool fire = IsAiming;
                IsAiming = false;
                if (aimArrow != null) aimArrow.gameObject.SetActive(false);
                if (fire) Launch(_aimDir);
            }
        }

        void CancelAim()
        {
            _pressed = false;
            IsAiming = false;
            if (aimArrow != null) aimArrow.gameObject.SetActive(false);
        }

        void ShowArrow(Vector3 dir)
        {
            if (aimArrow == null) return;
            aimArrow.gameObject.SetActive(true);
            aimArrow.position = BodyCenter + dir * 0.65f + Vector3.back * 0.6f;
            float ang = Mathf.Atan2(dir.y, dir.x) * Mathf.Rad2Deg;
            aimArrow.rotation = Quaternion.Euler(0f, 0f, ang - 90f);
        }

        // ---------------- Shot / travel ----------------
        // Original TMHF: the aim ray only accepts a Map destination (enemies are never
        // targets). Enemies on the way are hit by contact (1 HP -> die) and the flight
        // continues to the aimed surface. No Map hit = miss, the player stays put.
        void Launch(Vector3 dir)
        {
            Vector3 origin = BodyCenter;
            RaycastHit hit;
            if (!Physics.Raycast(origin, dir, out hit, 40f, MapMask)) return;

            _flyDir = dir;
            _hitThisTravel.Clear();
            _targetEnemy = null;
            _target = hit.point;
            _targetNormal = hit.normal;
            _targetIsSurface = true;
            _webAnchor = hit.point;

            _state = State.Flying;
            transform.rotation = Quaternion.identity;
            transform.position = origin - Vector3.up * bodyCenter;
            // TMHF MoveAndAttack: the aim ray crosses a living enemy before the Map hit
            bool kick = false;
            var enemyHits = Physics.RaycastAll(origin, dir, hit.distance, EnemyMask);
            for (int i = 0; i < enemyHits.Length; i++)
            {
                var e = enemyHits[i].collider.GetComponentInParent<PAEnemy>();
                if (e != null && e.IsAlive) { kick = true; break; }
            }
            ApplyFlightPose(dir, kick);
            SetWebs(true);
            PAAudio.PlayRandom(PAAudio.I != null ? PAAudio.I.shoot : null);
            if (PAGame.I != null) PAGame.I.Shake(0.05f);
        }

        void UpdateFlying()
        {
            float remaining = speed * Time.deltaTime;
            int guard = 0;
            while (remaining > 0f && _state == State.Flying && guard++ < 64)
            {
                float step = Mathf.Min(0.15f, remaining);
                remaining -= step;
                if (FlyStep(step)) return;
            }
        }

        // returns true when the flight ended (or changed state) this step
        bool FlyStep(float step)
        {
            if (_targetEnemy != null && _targetEnemy.IsAlive) _target = _targetEnemy.Center;

            Vector3 center = Center;
            Vector3 to = _target - center;

            if (CheckEnemyContact(center)) return true;

            if (to.magnitude <= step)
            {
                if (_targetEnemy != null && _targetEnemy.IsAlive && !_hitThisTravel.Contains(_targetEnemy))
                {
                    HitEnemy(_targetEnemy);
                }
                else if (_targetIsSurface)
                {
                    Attach(_target, _targetNormal, true);
                }
                else
                {
                    StartFalling(_flyDir * 2f);
                }
                return true;
            }

            RaycastHit hit;
            if (Physics.Raycast(center, to.normalized, out hit, step + 0.2f, MapMask) && !_targetIsSurface)
            {
                Attach(hit.point, hit.normal, true);
                return true;
            }

            transform.position += to.normalized * step;
            return false;
        }

        bool CheckEnemyContact(Vector3 center)
        {
            var cols = Physics.OverlapSphere(center, 0.45f, EnemyMask);
            for (int i = 0; i < cols.Length; i++)
            {
                var e = cols[i].GetComponentInParent<PAEnemy>();
                if (e == null || !e.IsAlive || _hitThisTravel.Contains(e)) continue;
                HitEnemy(e);
                return true;
            }
            return false;
        }

        void HitEnemy(PAEnemy e)
        {
            _hitThisTravel.Add(e);
            Vector3 incoming = _state == State.Rebounding ? _velocity.normalized : _flyDir;
            e.Hit(incoming);
            if (debugLog) Debug.Log("[PA] hit enemy " + e.name + " alive=" + e.IsAlive);

            if (!e.IsAlive)
            {
                // lethal hit: keep flying to the aimed surface, otherwise target lost -> drop
                if (_state == State.Flying && _targetIsSurface) return;
                if (_state == State.Rebounding) return;
                StartFalling(Vector3.zero);
                return;
            }
            StartRebound(e, incoming);
        }

        void StartRebound(PAEnemy e, Vector3 incoming)
        {
            Vector3 dir = DiagonalRebound(e, incoming);
            _state = State.Rebounding;
            _velocity = dir * reboundSpeed;
            _reboundTime = 0f;
            SetWebs(false);
            transform.rotation = Quaternion.identity;
            // small separation from the enemy body
            transform.position += dir * 0.06f;
            Face(dir.x);
            Play("Fly FromGround To Ceil1");
            if (PAGame.I != null) PAGame.I.Shake(0.2f);
        }

        Vector3 DiagonalRebound(PAEnemy e, Vector3 incoming)
        {
            incoming.z = 0f;
            if (incoming.sqrMagnitude < 0.0001f) incoming = Vector3.up;
            incoming.Normalize();
            Vector3 delta = Center - e.Center;
            delta.z = 0f;
            // outward cardinal normal of the enemy face that was hit
            Vector3 normal;
            if (Mathf.Abs(delta.x) >= Mathf.Abs(delta.y)) normal = new Vector3(Mathf.Sign(delta.x == 0f ? -incoming.x : delta.x), 0f, 0f);
            else normal = new Vector3(0f, Mathf.Sign(delta.y == 0f ? -incoming.y : delta.y), 0f);
            Vector3 reflected = Vector3.Dot(incoming, normal) < -0.000001f ? Vector3.Reflect(incoming, normal) : normal;
            Vector3 side = delta.sqrMagnitude > 0.000001f ? delta.normalized : Vector3.zero;

            Vector3 best = normal;
            float bestScore = float.NegativeInfinity, bestSide = float.NegativeInfinity;
            bool has = false;
            for (int i = 0; i < Diagonals.Length; i++)
            {
                Vector3 c = Diagonals[i];
                if (Vector3.Dot(c, normal) <= 0f) continue;
                float s = Vector3.Dot(c, reflected);
                float sd = Vector3.Dot(c, side);
                if (!has || s > bestScore + 0.000001f || (Mathf.Abs(s - bestScore) <= 0.000001f && sd > bestSide + 0.000001f))
                {
                    best = c; bestScore = s; bestSide = sd; has = true;
                }
            }
            return best;
        }

        void UpdateRebound()
        {
            _reboundTime += Time.deltaTime;
            float remaining = _velocity.magnitude * Time.deltaTime;
            Vector3 dir = _velocity.normalized;
            int guard = 0;
            while (remaining > 0f && _state == State.Rebounding && guard++ < 64)
            {
                float step = Mathf.Min(0.15f, remaining);
                remaining -= step;
                Vector3 center = Center;
                if (CheckEnemyContact(center)) return;
                RaycastHit hit;
                if (Physics.SphereCast(center, 0.2f, dir, out hit, step + 0.05f, MapMask))
                {
                    Attach(hit.point, hit.normal, true);
                    return;
                }
                transform.position += dir * step;
            }
            if (_reboundTime > 4f) StartFalling(Vector3.zero);
        }

        void StartFalling(Vector3 initialVelocity)
        {
            _velocity = initialVelocity;
            _state = State.Falling;
            SetWebs(false);
            transform.rotation = Quaternion.identity;
            Play("Fall Straight From Ceil To Ground");
        }

        void UpdateFalling()
        {
            _velocity.y -= 22f * Time.deltaTime;
            if (_velocity.y < -14f) _velocity.y = -14f;
            Vector3 center = Center;
            Vector3 delta = Vector3.ClampMagnitude(_velocity * Time.deltaTime, 0.5f);
            if (CheckEnemyContact(center)) return;
            RaycastHit hit;
            if (Physics.SphereCast(center, 0.2f, delta.normalized, out hit, delta.magnitude + 0.3f, MapMask))
            {
                Attach(hit.point, hit.normal, true);
                return;
            }
            transform.position += delta;
            if (transform.position.y < -80f) Die(Vector3.up);
        }

        void Attach(Vector3 point, Vector3 normal, bool withFx)
        {
            _state = State.Attached;
            _velocity = Vector3.zero;
            SetWebs(false);
            normal.z = 0f;
            if (normal.sqrMagnitude < 0.01f) normal = Vector3.up;
            normal.Normalize();
            if (Mathf.Abs(normal.y) >= Mathf.Abs(normal.x)) normal = new Vector3(0f, Mathf.Sign(normal.y), 0f);
            else normal = new Vector3(Mathf.Sign(normal.x), 0f, 0f);
            _surfaceNormal = normal;

            // Values measured in TMHF (PlayerVisualRoot) at runtime; the physics root never rotates.
            transform.rotation = Quaternion.identity;
            Vector3 pos = new Vector3(point.x, point.y, 0f);
            if (Mathf.Abs(normal.x) > 0.5f)
            {
                pos += new Vector3(normal.x * wallOffset.x, wallOffset.y, 0f);
                bool wallOnRight = normal.x < 0f;          // facing into the wall
                _faceRight = wallOnRight;
                ApplyPose(Pick(WallR, wallOnRight), new Vector3(wallOnRight ? 0.017f : -0.035f, 0f, 0f));
                Play("Wall Idle");
            }
            else if (normal.y < -0.5f)
            {
                pos += Vector3.down * ceilingOffset;
                ApplyPose(Pick(Vector3.zero, _faceRight), new Vector3(0f, 0.325f, 0f));
                Play("Ceil Idle");
            }
            else
            {
                ApplyPose(Pick(Vector3.zero, _faceRight), new Vector3(0f, 0.023f, 0f));
                Play(withFx ? "Ground Landing" : "Ground Idle");
            }
            transform.position = pos;

            if (withFx)
            {
                PAAudio.PlayRandom(PAAudio.I != null ? PAAudio.I.attach : null, 0.8f);
                if (PAGame.I != null) PAGame.I.Shake(0.08f);
            }
            if (PAGame.I != null) PAGame.I.OnPlayerAttached(normal);
        }

        // ---- TMHF PlayerVisualRoot poses (facing right; left = mirror) ----
        static readonly Vector3 WallR = new Vector3(3.8f, 14.5f, 345.5f);
        static readonly Vector3 FlyR = new Vector3(30f, 305f, 0f);       // Fly From Ground To Wall
        static readonly Vector3 KickL = new Vector3(359f, 198f, 277f);   // Fly Straight From Ceil To Ground, travel (-1,0)
        static readonly Quaternion Y180 = Quaternion.Euler(0f, 180f, 0f);
        bool _faceRight = true;
        float _pivotZ = -0.6f;
        bool _pivotZCached;

        static Vector3 Mirror(Vector3 e) { return new Vector3(-e.x, 180f - e.y, e.z); }
        static Vector3 Pick(Vector3 right, bool faceRight) { return faceRight ? right : Mirror(right); }

        // TMHF: model world = root(Y180) * VR. Here: pivot * model(Y180) -> pivot = Y180 * VR * Y180^-1.
        void ApplyPose(Vector3 vrEuler, Vector3 vrPos) { ApplyPose(vrEuler, vrPos, Quaternion.identity); }

        void ApplyPose(Vector3 vrEuler, Vector3 vrPos, Quaternion worldExtra)
        {
            if (visual == null) return;
            if (!_pivotZCached) { _pivotZ = visual.localPosition.z; _pivotZCached = true; }
            visual.localRotation = worldExtra * (Y180 * Quaternion.Euler(vrEuler) * Quaternion.Inverse(Y180));
            Vector3 p = Y180 * vrPos * 1.15f;
            visual.localPosition = new Vector3(p.x, p.y, _pivotZ);
        }

        void ApplyFlightPose(Vector3 dir, bool kick)
        {
            if (Mathf.Abs(dir.x) > 0.05f) _faceRight = dir.x > 0f;
            if (kick)
            {
                // feet point along the travel direction
                Vector3 baseDir = _faceRight ? Vector3.right : Vector3.left;
                Vector3 baseEuler = _faceRight ? Mirror(KickL) : KickL;
                Quaternion turn = Quaternion.FromToRotation(baseDir, new Vector3(dir.x, dir.y, 0f).normalized);
                ApplyPose(baseEuler, Vector3.zero, turn);
                PlayHeld("Fly Straight From Ceil To Ground");
            }
            else if (dir.y > 0.8f)
            {
                ApplyPose(Pick(Vector3.zero, _faceRight), Vector3.zero);
                Play("Fly FromGround To Ceil1");
            }
            else
            {
                ApplyPose(Pick(FlyR, _faceRight), Vector3.zero);
                Play("Fly From Ground To Wall");
            }
        }

        void Face(float dirX)
        {
            if (Mathf.Abs(dirX) < 0.05f) return;
            _faceRight = dirX > 0f;
            ApplyPose(Pick(Vector3.zero, _faceRight), Vector3.zero);
        }

        // ---------------- Damage (enemy attacks) ----------------
        // Original: damage + hurt reaction / white blink, no knockback.
        public void TakeHit(Vector3 dir)
        {
            if (_state == State.Dead || Time.time < _invulnUntil) return;
            if (PAGame.I != null && !PAGame.I.IsPlaying) return;
            Hp -= 1f;
            _invulnUntil = Time.time + invulnerableTime;
            _blinkUntil = Time.unscaledTime + 0.6f;
            PAAudio.Play(PAAudio.I != null ? PAAudio.I.playerHurt : null);
            if (PAGame.I != null) { PAGame.I.OnPlayerHurt(Hp, maxHp); PAGame.I.SpawnBlood(Center); PAGame.I.Shake(0.25f); }
            if (Hp <= 0f) Die(dir);
        }

        void UpdateBlink()
        {
            if (_renderers == null) return;
            bool blinking = Time.unscaledTime < _blinkUntil && _state != State.Dead;
            bool show = !blinking || Mathf.FloorToInt(Time.unscaledTime * 16f) % 2 == 0;
            for (int i = 0; i < _renderers.Length; i++) if (_renderers[i] != null) _renderers[i].enabled = show;
        }

        void Die(Vector3 dir)
        {
            _state = State.Dead;
            CancelAim();
            SetWebs(false);
            _velocity = new Vector3(Mathf.Sign(dir.x == 0 ? 1 : dir.x) * 3f, 6f, 0f);
            if (animator != null) animator.speed = 0f;
            for (int i = 0; i < _renderers.Length; i++) if (_renderers[i] != null) _renderers[i].enabled = true;
            PAAudio.Play(PAAudio.I != null ? PAAudio.I.playerDeath : null);
            if (PAGame.I != null) PAGame.I.OnPlayerDead();
        }

        void UpdateDead()
        {
            _velocity.y -= 20f * Time.deltaTime;
            transform.position += _velocity * Time.deltaTime;
            transform.Rotate(0f, 0f, 360f * Time.deltaTime);
        }

        public void PlayWin()
        {
            CancelAim();
            transform.rotation = Quaternion.identity;
            if (visual != null) visual.localRotation = Quaternion.identity;
            Play("1_Win1");
        }

        // ---------------- Visual helpers ----------------
        // Luna: only Animator.Play is used (CrossFade* variants are not supported)
        void PlayHeld(string state)
        {
            if (animator == null) return;
            animator.speed = 1f;
            animator.Play(Animator.StringToHash(state), 0, 1f);
        }

        void Play(string state)
        {
            if (animator == null) return;
            animator.speed = 1f;
            animator.Play(Animator.StringToHash(state), 0, 0f);
        }

        void SetWebs(bool on)
        {
            if (webs == null) return;
            // TMHF shows a single straight web from the hand
            for (int i = 0; i < webs.Length; i++) if (webs[i] != null) webs[i].enabled = on && i == 0;
        }

        void UpdateWebs()
        {
            if (webs == null || _state != State.Flying) return;
            Vector3 anchor = _targetEnemy != null && _targetEnemy.IsAlive ? _targetEnemy.Center : _webAnchor;
            for (int i = 0; i < webs.Length; i++)
            {
                var w = webs[i];
                if (w == null) continue;
                w.useWorldSpace = true;
                w.positionCount = 2;
                w.SetPosition(0, w.transform.position);
                w.SetPosition(1, anchor + new Vector3(0f, 0f, -0.1f));
            }
        }
    }
}

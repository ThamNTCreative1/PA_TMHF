using UnityEngine;

namespace PA
{
    /// Simplified TMHF enemy (melee PiglinBrute / ranged Skeleton) using the
    /// per-instance values exported from the original levels.
    public class PAEnemy : MonoBehaviour
    {
        public PAEnemyCfg cfg;
        public Animator animator;
        public Transform firePoint;
        public GameObject arrowPrefab;
        public float centerHeight = 0.55f;

        public bool IsAlive { get { return !_dead; } }
        public Vector3 Center { get { return transform.position + Vector3.up * centerHeight; } }

        int _hp;
        bool _dead;
        float _homeX;
        int _patrolDir = 1;
        float _waitTimer;
        float _alertTimer;
        float _cooldown;
        bool _alerted;
        bool _attacking;
        float _attackTimer;
        Vector3 _corpseVel;
        float _corpseSpin;
        float _corpseTimer;
        SpriteRenderer[] _hpSprites;
        float _scaleX;
        const int MapMask = 1 << 6;

        public void Init(PAEnemyCfg c, GameObject arrow)
        {
            cfg = c;
            arrowPrefab = arrow;
            _hp = Mathf.Max(1, c.hp);
            _homeX = transform.position.x;
            _scaleX = Mathf.Abs(transform.localScale.x);
            if (animator == null) animator = GetComponentInChildren<Animator>();
            if (animator != null && animator.GetComponent<PAAnimEventSink>() == null) animator.gameObject.AddComponent<PAAnimEventSink>();
            var hpRoot = transform.Find("HP");
            _hpSprites = hpRoot != null ? hpRoot.GetComponentsInChildren<SpriteRenderer>(true) : new SpriteRenderer[0];
            if (firePoint == null) firePoint = FindDeep(transform, "bow_main");
            _visualRoot = transform.Find("[Enemy Visual]");
            SetFacing(c.faceRight);
            _cooldown = 0.5f;
        }

        static Transform FindDeep(Transform t, string n)
        {
            if (t.name == n) return t;
            foreach (Transform c in t) { var r = FindDeep(c, n); if (r != null) return r; }
            return null;
        }

        bool _facingRight = true;
        Transform _visualRoot;
        bool FacingRight { get { return _facingRight; } }

        // TMHF: melee enemies use EnemyModelFacing (world yaw of [Enemy Visual]: right -90, left 90,
        // root scale kept positive); ranged enemies use RangedFacingMode.ScaleFlip.
        void SetFacing(bool right)
        {
            _facingRight = right;
            var s = transform.localScale;
            if (!cfg.ranged && _visualRoot != null)
            {
                s.x = _scaleX;
                transform.localScale = s;
                Vector3 e = _visualRoot.rotation.eulerAngles;
                _visualRoot.rotation = Quaternion.Euler(e.x, right ? -90f : 90f, e.z);
                return;
            }
            s.x = right ? _scaleX : -_scaleX;
            transform.localScale = s;
        }

        void Update()
        {
            if (_dead) { UpdateCorpse(); return; }
            var game = PAGame.I;
            if (game == null || !game.IsPlaying) { SetMove(false); return; }
            var p = game.Player;
            _cooldown -= Time.deltaTime;

            if (_attacking) { UpdateAttack(p); return; }

            bool seen = p != null && p.IsAlive && CanSee(p);
            if (seen)
            {
                SetMove(false);
                SetFacing(p.Center.x > transform.position.x);
                if (!_alerted) { _alerted = true; PAAudio.Play(PAAudio.I != null ? PAAudio.I.alert : null, 0.7f); }
                _alertTimer += Time.deltaTime;
                if (_alertTimer >= cfg.detectionDelay && _cooldown <= 0f) StartAttack();
                return;
            }

            _alerted = false;
            _alertTimer = 0f;
            Patrol();
        }

        bool CanSee(PAPlayer p)
        {
            Vector3 c = p.Center;
            float dx = c.x - transform.position.x;
            float dy = c.y - Center.y;
            if (!cfg.ranged)
            {
                return Mathf.Abs(dy) < 0.9f && Mathf.Abs(dx) < cfg.detectionRange + 0.35f;
            }
            if (Mathf.Abs(dx) > cfg.detectionRange || Mathf.Abs(dy) > cfg.detectionHeight * 0.5f) return false;
            Vector3 from = Center;
            Vector3 to = c - from;
            return !Physics.Raycast(from, to.normalized, to.magnitude, MapMask);
        }

        void Patrol()
        {
            if (!cfg.patrolEnabled || cfg.moveSpeed <= 0f || cfg.patrolDistance <= 0f) { SetMove(false); return; }
            if (_waitTimer > 0f) { _waitTimer -= Time.deltaTime; SetMove(false); return; }
            float half = cfg.patrolDistance * 0.5f;
            SetFacing(_patrolDir > 0);
            SetMove(true);
            var pos = transform.position;
            pos.x += _patrolDir * cfg.moveSpeed * Time.deltaTime;
            if ((_patrolDir > 0 && pos.x >= _homeX + half) || (_patrolDir < 0 && pos.x <= _homeX - half))
            {
                pos.x = Mathf.Clamp(pos.x, _homeX - half, _homeX + half);
                _patrolDir = -_patrolDir;
                _waitTimer = cfg.patrolWait;
            }
            transform.position = pos;
        }

        void StartAttack()
        {
            _attacking = true;
            _attackTimer = 0f;
            if (animator != null) animator.SetTrigger("AttackTrigger");
            PAAudio.Play(PAAudio.I != null ? (cfg.ranged ? PAAudio.I.arrowShot : PAAudio.I.swipe) : null);
        }

        void UpdateAttack(PAPlayer p)
        {
            _attackTimer += Time.deltaTime;
            float impact = cfg.ranged ? 0.3f : 0.4f;
            if (_attackTimer >= impact && _attackTimer - Time.deltaTime < impact)
            {
                if (cfg.ranged) FireArrow(p);
                else if (p != null && p.IsAlive && CanSee(p)) p.TakeHit(new Vector3(FacingRight ? 1f : -1f, 0.3f, 0f));
            }
            if (_attackTimer >= 0.9f)
            {
                _attacking = false;
                _cooldown = cfg.attackCooldown;
                _alertTimer = cfg.detectionDelay;
            }
        }

        void FireArrow(PAPlayer p)
        {
            if (arrowPrefab == null || p == null || !p.IsAlive) return;
            Vector3 from = firePoint != null ? firePoint.position : Center;
            from.z = 0f;
            var go = Instantiate(arrowPrefab, from, Quaternion.identity);
            var a = go.GetComponent<PAArrow>();
            if (a == null) a = go.AddComponent<PAArrow>();
            a.Launch(p.Center - from, cfg.projectileSpeed);
        }

        void SetMove(bool on)
        {
            if (animator != null) animator.SetBool("Move", on);
        }

        public void Hit(Vector3 dir)
        {
            if (_dead) return;
            _hp--;
            for (int i = 0; i < _hpSprites.Length; i++) _hpSprites[i].enabled = i < _hp;
            var game = PAGame.I;
            if (game != null)
            {
                // TMHF EmitBlood: BloodExplosion at the contact point on the enemy collider
                Vector3 contact = Center;
                var col = GetComponent<Collider>();
                if (col != null && game.Player != null) contact = col.bounds.ClosestPoint(game.Player.Center);
                game.SpawnBlood(contact, dir);
                game.Shake(0.15f);
            }
            if (_hp <= 0) { Die(dir); return; }
            if (animator != null) animator.SetTrigger("TakeDameTrigger");
            PAAudio.PlayRandom(PAAudio.I != null ? PAAudio.I.enemyHurt : null);
            var pos = transform.position;
            pos.x += Mathf.Sign(dir.x) * 0.15f;
            transform.position = pos;
        }

        void Die(Vector3 dir)
        {
            _dead = true;
            foreach (var c in GetComponentsInChildren<Collider>()) c.enabled = false;
            foreach (var s in _hpSprites) s.enabled = false;
            if (animator != null) animator.speed = 0f;
            // TMHF corpse: launched along the attack direction (max 6 m/s), tumbling within +-4 rad/s
            Vector3 d = new Vector3(dir.x, dir.y, 0f);
            if (d.sqrMagnitude < 0.0001f) d = Vector3.right;
            _corpseVel = d.normalized * 6f + Vector3.up * 2f;
            _corpseSpin = Random.Range(-4f, 4f) * Mathf.Rad2Deg;
            _corpseTimer = 2.5f;
            PAAudio.PlayRandom(PAAudio.I != null ? PAAudio.I.enemyKill : null);
            // TMHF EnemyDeathVfx: random Hit 1-7 above the head
            if (PAGame.I != null) { PAGame.I.SpawnHit(HeadTop()); PAGame.I.OnEnemyKilled(this); }
        }

        Vector3 HeadTop()
        {
            var rs = GetComponentsInChildren<MeshRenderer>();
            if (rs.Length == 0) return Center + Vector3.up * 0.6f;
            Bounds b = rs[0].bounds;
            for (int i = 1; i < rs.Length; i++) b.Encapsulate(rs[i].bounds);
            return new Vector3(b.center.x, b.max.y, 0f);
        }

        void UpdateCorpse()
        {
            _corpseVel.y -= 18f * Time.deltaTime;
            // simple ragdoll stand-in: bounce off the Map instead of passing through it
            Vector3 step = _corpseVel * Time.deltaTime;
            RaycastHit hit;
            if (step.sqrMagnitude > 0.000001f &&
                Physics.SphereCast(Center, 0.25f, step.normalized, out hit, step.magnitude + 0.05f, MapMask))
            {
                Vector3 nrm = new Vector3(hit.normal.x, hit.normal.y, 0f).normalized;
                _corpseVel = Vector3.Reflect(_corpseVel, nrm) * 0.35f;
                _corpseSpin *= 0.6f;
                step = _corpseVel * Time.deltaTime;
            }
            transform.position += step;
            transform.Rotate(0f, 0f, _corpseSpin * Time.deltaTime, Space.World);
            _corpseTimer -= Time.deltaTime;
            if (_corpseTimer <= 0f) gameObject.SetActive(false);
        }
    }
}

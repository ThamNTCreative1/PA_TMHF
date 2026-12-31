using System.Collections;
using System.Collections.Generic;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

namespace PA
{
    /// Playable flow: STAGE 1 (1 enemy) -> STAGE 2 -> STAGE 3 -> end card.
    /// Only GameEnded + InstallFullGame are sent to Luna.
    public class PAGame : MonoBehaviour
    {
        public static PAGame I;

        [Header("Content")]
        public PAStageCfg[] stages;
        public GameObject playerPrefab;
        public GameObject arrowPrefab;
        public GameObject hitVfx;
        [Tooltip("TMHF EnemyDeathVfxSettings: random Hit 1-7 above the enemy head")]
        public GameObject[] hitVfxs;
        public GameObject bloodVfx;

        [Header("Player visual setup")]
        public float playerFaceRightY = 90f;
        public float playerFaceLeftY = -90f;

        [Header("Camera")]
        public Camera cam;
        public float minOrthoSize = 5.6f;
        public float viewWidth = 6.2f;
        public float followSmooth = 0.2f;
        [Tooltip("Orthographic size used when the screen is wider than tall")]
        public float landscapeOrthoSize = 3.4f;
        public UnityEngine.UI.CanvasScaler canvasScaler;
        Bounds _levelBounds;
        public float cameraLead = 1f;

        [Header("Feel")]
        public float aimTimeScale = 0.15f;
        public float killTimeScale = 0.3f;
        public float killSlowDuration = 1.5f; // TMHF bigEnemyKillSlowDuration
        public float comboWindow = 2f;

        [Header("UI")]
        public GameObject gameplayUI;
        public GameObject[] hpIcons;
        public TMP_Text enemyCountText;
        public TMP_Text stageText;
        public PATutorial tutorial;
        public float idleHintDelay = 4f;
        [Tooltip("Idle delay before the hint re-appears on stage 2+.")]
        public float laterStageHintDelay = 1.2f;

        [Header("Stage clear praise")]
        public TMP_Text praiseText;
        public string[] praiseMessages = { "GREAT JOB!", "MASTER SKILL!", "AWESOME!" };
        Coroutine _praiseCo;

        [Header("Objective text")]
        public TMP_Text objectiveText;
        public string objectiveMessage = "KILL THE ENEMY!";
        float _objectiveShownAt = -1f;
        Vector3 _objectiveScale = Vector3.one;
        [Tooltip("Stage 1 starts clinging to the wall level with the first enemy.")]
        public bool stage1StartOnWall = true;
        public GameObject winPanel;
        public GameObject winTitle;
        public Button winButton;
        public TMP_Text winButtonText;
        public GameObject failPanel;
        public Button retryButton;
        public TMP_Text retryText;
        public Button failCtaButton;
        public TMP_Text failCtaText;
        public CanvasGroup damageOverlay;
        public Image fadeOverlay;
        public float fadeDuration = 0.4f;
        public GameObject endCardRoot;
        public Button endCardButton;
        [Tooltip("SpiderMan rig rendered into the RawImage on the end card")]
        public GameObject endCardActorRig;
        public GameObject endCardActorImage;

        public PAPlayer Player { get; private set; }
        public bool IsPlaying { get { return _state == FlowState.Playing; } }
        public bool InputEnabled { get { return _state == FlowState.Playing && !_ctaArmed && !_gameEnded && Player != null && Player.IsAlive; } }

        [Header("Luna CTA")]
        public Button downloadButton;   // HUD download button (top-right)
        public Button ctaOverlay;       // full-screen transparent button shown when clicks/time to CTA is reached
        bool _ctaArmed;

        enum FlowState { Loading, Playing, Result, End }
        FlowState _state = FlowState.Loading;
        int _stage;
        GameObject _level;
        Transform _background;
        int _alive;
        float _killSlowUntil;
        float _shake;
        float _camVel;
        float _camMinY, _camMaxY, _camX;
        float _idle;
        bool _tutWallDone;
        bool _tutDone;
        bool _gameEnded;
        Font _downloadFont;
        RectTransform _winTitleRect;
        Vector3 _winTitleScale;
        int _combo;
        float _lastKill = -10f;
        readonly List<PAEnemy> _enemies = new List<PAEnemy>();

        void Awake()
        {
            I = this;
            Application.targetFrameRate = 60;
            if (cam == null) cam = Camera.main;
        }

        void Start()
        {
            if (winButton != null) winButton.onClick.AddListener(OnWinButton);
            if (retryButton != null) retryButton.onClick.AddListener(OnRetry);
            if (failCtaButton != null) failCtaButton.onClick.AddListener(OpenStore);
            if (endCardButton != null) endCardButton.onClick.AddListener(OpenStore);
            if (downloadButton != null) downloadButton.onClick.AddListener(OpenStore);
            if (ctaOverlay != null) { ctaOverlay.onClick.AddListener(OnCtaOverlayClick); ctaOverlay.gameObject.SetActive(false); }
            _downloadFont = Resources.Load<Font>("PA_DownloadFont");
            if (downloadButton != null)
                SetDownloadLabel(downloadButton.GetComponentInChildren<TMP_Text>());
            SetDownloadLabel(failCtaText);
            if (winTitle != null)
            {
                _winTitleRect = winTitle.transform as RectTransform;
                if (_winTitleRect != null) _winTitleScale = _winTitleRect.localScale;
            }
            HideAllPanels();
            StartStage(0);
        }

        // ---------------- Stage ----------------
        void StartStage(int index)
        {
            _stage = index;
            _state = FlowState.Loading;
            Time.timeScale = 1f;
            HideAllPanels();
            if (_level != null) Destroy(_level);
            if (Player != null) Destroy(Player.gameObject);
            _enemies.Clear();

            var cfg = stages[index];
            _level = Instantiate(cfg.prefab);
            _level.name = cfg.name;
            _background = _level.transform.Find("Background");
            ApplyBackgroundOverride();

            var enemiesRoot = _level.transform.Find("Enemies");
            if (enemiesRoot != null)
            {
                foreach (Transform t in enemiesRoot)
                {
                    var ecfg = FindEnemyCfg(cfg, t.name);
                    if (ecfg == null) { t.gameObject.SetActive(false); continue; }
                    var e = t.gameObject.AddComponent<PAEnemy>();
                    e.Init(ecfg, arrowPrefab);
                    _enemies.Add(e);
                }
            }
            _alive = _enemies.Count;

            Player = BuildPlayer(new Vector3(cfg.spawnX, cfg.spawnY, 0f));
            Player.Init();
            if (index == 0 && stage1StartOnWall) PlaceOnWallFacingEnemy();

            ComputeCameraBounds();
            var cp = cam.transform.position;
            cam.transform.position = new Vector3(_camX, Mathf.Clamp(Player.Center.y + cameraLead, _camMinY, _camMaxY), cp.z);

            if (gameplayUI != null) gameplayUI.SetActive(true);
            RefreshHp(Player.Hp, Player.maxHp);
            RefreshEnemyCount();
            StartCoroutine(ShowStageText("STAGE " + (index + 1)));

            _idle = 0f;
            _tutWallDone = index == 0 && stage1StartOnWall;
            _tutDone = index != 0;
            if (tutorial != null) { if (index == 0) tutorial.Show(); else tutorial.Hide(); }
            ShowObjective(true);
            _state = FlowState.Playing;
        }

        void PlaceOnWallFacingEnemy()
        {
            if (_enemies.Count == 0 || Player == null) return;
            var e = _enemies[0];
            Vector3 from = e.Center;
            float side = Player.transform.position.x >= from.x ? 1f : -1f;
            RaycastHit hit;
            if (Physics.Raycast(from, new Vector3(side, 0f, 0f), out hit, 20f, 1 << 6) ||
                Physics.Raycast(from, new Vector3(-side, 0f, 0f), out hit, 20f, 1 << 6))
            {
                // contact point a bit lower so the body centre lines up with the enemy
                Player.AttachTo(hit.point, hit.normal);
            }
        }

        static PAEnemyCfg FindEnemyCfg(PAStageCfg s, string n)
        {
            if (s.enemies == null) return null;
            for (int i = 0; i < s.enemies.Length; i++) if (s.enemies[i].name == n) return s.enemies[i];
            return null;
        }

        PAPlayer BuildPlayer(Vector3 spawn)
        {
            // Player (logic, feet pivot) -> FacePivot (left/right) -> model (animated).
            // The model is created directly under the pivot at local zero so the
            // Animator caches a zero local pose (no double offset).
            var root = new GameObject("Player");
            root.transform.position = spawn;
            var pivot = new GameObject("FacePivot").transform;
            pivot.SetParent(root.transform, false);
            pivot.localPosition = new Vector3(0f, 0f, -0.6f);
            var model = Instantiate(playerPrefab, pivot, false);
            model.transform.localPosition = Vector3.zero;
            model.transform.localRotation = playerPrefab.transform.localRotation;
            var p = root.AddComponent<PAPlayer>();
            p.visual = pivot;
            p.animator = model.GetComponent<Animator>();
            if (p.animator != null) p.animator.applyRootMotion = false;
            if (p.animator != null) p.animator.gameObject.AddComponent<PAAnimEventSink>();
            p.faceRightY = playerFaceRightY;
            p.faceLeftY = playerFaceLeftY;
            var arrow = model.transform.Find("arrow");
            if (arrow != null) { arrow.SetParent(root.transform, true); p.aimArrow = arrow; }
            var ind = model.transform.Find("AimIndicator");
            if (ind != null) ind.gameObject.SetActive(false);
            p.webs = model.GetComponentsInChildren<LineRenderer>(true);
            pivot.localRotation = Quaternion.Euler(0f, playerFaceRightY, 0f);
            return p;
        }

        void ComputeCameraBounds()
        {
            var terrain = _level.transform.Find("Terrain");
            Bounds b = new Bounds(new Vector3(stages[_stage].spawnX, stages[_stage].spawnY, 0f), Vector3.one);
            if (terrain != null)
                foreach (var r in terrain.GetComponentsInChildren<Renderer>()) b.Encapsulate(r.bounds);
            _camX = b.center.x;
            _levelBounds = b;
            UpdateCameraClamp();
        }

        void UpdateCameraClamp()
        {
            float size = OrthoSize();
            _camMinY = _levelBounds.min.y + size * 0.85f;
            _camMaxY = Mathf.Max(_camMinY, _levelBounds.max.y - size * 0.85f);
        }

        float OrthoSize()
        {
            float aspect = (float)Screen.width / Mathf.Max(1, Screen.height);
            if (aspect >= 1f) return landscapeOrthoSize;
            return Mathf.Max(minOrthoSize, viewWidth * 0.5f / Mathf.Max(0.01f, aspect));
        }

        // ---------------- Loop ----------------
        void Update()
        {
            float ts = 1f;
            if (_state == FlowState.Playing && Player != null && Player.IsAiming) ts = aimTimeScale;
            // kill slow-motion also plays out on the last kill (state already Result)
            if ((_state == FlowState.Playing || _state == FlowState.Result) && Time.unscaledTime < _killSlowUntil)
                ts = Mathf.Min(ts, killTimeScale);
            Time.timeScale = ts;
            Time.fixedDeltaTime = 0.02f * ts;

            if (tutorial != null)
            {
                bool idleOk = InputEnabled && Player.IsAttached && !Input.GetMouseButton(0);
                if (idleOk) { _idle += Time.unscaledDeltaTime; if (_idle >= (_stage > 0 ? laterStageHintDelay : idleHintDelay)) tutorial.Show(); }
                else { _idle = 0f; if (!InputEnabled) tutorial.Hide(); }
            }

            if (damageOverlay != null && damageOverlay.alpha > 0f)
                damageOverlay.alpha = Mathf.MoveTowards(damageOverlay.alpha, 0f, Time.unscaledDeltaTime * 1.5f);
        }

        void LateUpdate()
        {
            UpdateObjective();
            if (_winTitleRect != null && _winTitleRect.gameObject.activeInHierarchy)
                _winTitleRect.localScale = _winTitleScale * FitTextWidth(_winTitleRect, _winTitleRect.rect.width, _winTitleScale.x);
            if (cam == null) return;
            cam.orthographic = true;
            cam.orthographicSize = OrthoSize();
            UpdateCameraClamp();
            if (canvasScaler != null)
                canvasScaler.matchWidthOrHeight = Screen.width > Screen.height ? 1f : 0.5f;
            if (downloadButton != null)
            {
                var lsc = downloadButton.GetComponentInParent<CanvasScaler>();
                if (lsc != null) lsc.matchWidthOrHeight = Screen.width > Screen.height ? 1f : 0.5f;
            }
            var pos = cam.transform.position;
            if (Player != null && Player.IsAlive)
            {
                float targetY = Mathf.Clamp(Player.Center.y + cameraLead, _camMinY, _camMaxY);
                pos.y = Mathf.SmoothDamp(pos.y, targetY, ref _camVel, followSmooth, Mathf.Infinity, Time.unscaledDeltaTime);
            }
            pos.x = _camX;
            _shake = Mathf.MoveTowards(_shake, 0f, Time.unscaledDeltaTime * 1.2f);
            Vector2 off = Random.insideUnitCircle * _shake;
            cam.transform.position = new Vector3(pos.x + off.x, pos.y + off.y, pos.z);

            if (_background != null)
            {
                var sr = _background.GetComponent<SpriteRenderer>();
                _background.position = new Vector3(pos.x, pos.y, 10f);
                if (sr != null && sr.sprite != null)
                {
                    float h = cam.orthographicSize * 2f * 1.08f;
                    float w = h * cam.aspect;
                    Vector2 s = sr.sprite.bounds.size;
                    float k = Mathf.Max(w / s.x, h / s.y);
                    _background.localScale = new Vector3(k, k, 1f);
                }
            }
        }

        public void Shake(float amount) { _shake = Mathf.Max(_shake, amount); }

        public void OnFirstTouch()
        {
            _idle = 0f;
            if (tutorial != null) tutorial.Hide();
        }

        /// Stage 1 guided tutorial: first shoot the web to the wall at the enemy's
        /// height, then from the wall to the enemy. Later hints point at the nearest enemy.
        public bool TutorialTarget(out Vector3 target)
        {
            target = Vector3.zero;
            var e = NearestEnemy();
            if (!_tutDone && !_tutWallDone && e != null)
            {
                RaycastHit hit;
                Vector3 from = e.Center;
                float side = Player != null && Player.Center.x > e.Center.x ? 1f : -1f;
                if (Physics.Raycast(from, new Vector3(side, 0f, 0f), out hit, 20f, 1 << 6) ||
                    Physics.Raycast(from, new Vector3(-side, 0f, 0f), out hit, 20f, 1 << 6))
                {
                    target = hit.point;
                    return true;
                }
            }
            if (e == null) return false;
            target = e.Center;
            if (Player != null)
            {
                Vector3 from = Player.BodyCenter;
                // prefer the nearest enemy that can be kicked in a straight line from here
                var clear = NearestClearEnemy(from);
                if (clear != null) { target = clear.Center; return true; }
                if (Physics.Linecast(from, e.Center, 1 << 6))
                {
                    Vector3 wall;
                    if (KickSpotTarget(from, e.Center, out wall) || WallHintTarget(from, e.Center, out wall)) target = wall;
                }
            }
            return true;
        }

        PAEnemy NearestClearEnemy(Vector3 from)
        {
            PAEnemy best = null;
            float bd = float.MaxValue;
            for (int i = 0; i < _enemies.Count; i++)
            {
                var en = _enemies[i];
                if (en == null || !en.IsAlive) continue;
                if (Physics.Linecast(from, en.Center, 1 << 6)) continue;
                float d = (en.Center - from).sqrMagnitude;
                if (d < bd) { bd = d; best = en; }
            }
            return best;
        }

        // Direct line to the enemy is blocked: sweep every web direction, keep the surfaces Spider
        // can reach AND from where the enemy is in clear line (so the next shot kicks it).
        // The closest such spot to the enemy wins.
        bool KickSpotTarget(Vector3 from, Vector3 enemy, out Vector3 target)
        {
            target = Vector3.zero;
            float best = float.MaxValue;
            for (int deg = -30; deg <= 210; deg += 4)
            {
                float a = deg * Mathf.Deg2Rad;
                Vector3 d = new Vector3(Mathf.Cos(a), Mathf.Sin(a), 0f);
                RaycastHit hit;
                if (!Physics.Raycast(from, d, out hit, 30f, 1 << 6) || hit.distance < 1f) continue;
                if (hit.normal.y > 0.7f && hit.point.y < from.y + 0.5f) continue;   // floor we are already on
                Vector3 spot = hit.point + hit.normal * 0.55f;
                spot.z = 0f;
                float near = float.MaxValue;                                         // closest enemy kickable from there
                for (int k = 0; k < _enemies.Count; k++)
                {
                    var en = _enemies[k];
                    if (en == null || !en.IsAlive || Physics.Linecast(spot, en.Center, 1 << 6)) continue;
                    near = Mathf.Min(near, (spot - en.Center).magnitude);
                }
                if (near == float.MaxValue) continue;
                float score = near + hit.distance * 0.25f + (spot - enemy).magnitude * 0.15f;
                if (score < best) { best = score; target = hit.point; }
            }
            return best < float.MaxValue;
        }

        // Direct line to the enemy is blocked by the map: point at the side wall toward the enemy
        // (rising toward the enemy height) so the player can climb around the obstacle.
        bool WallHintTarget(Vector3 from, Vector3 enemy, out Vector3 target)
        {
            target = Vector3.zero;
            float side = Mathf.Abs(enemy.x - from.x) < 0.05f ? 1f : Mathf.Sign(enemy.x - from.x);
            float vert = enemy.y >= from.y ? 1f : -1f;
            float[] angles = { 35f, 20f, 50f, 0f, 65f };
            for (int pass = 0; pass < 2; pass++)
            {
                float sx = pass == 0 ? side : -side;
                for (int i = 0; i < angles.Length; i++)
                {
                    float a = angles[i] * Mathf.Deg2Rad;
                    Vector3 d = new Vector3(sx * Mathf.Cos(a), vert * Mathf.Sin(a), 0f);
                    RaycastHit hit;
                    if (Physics.Raycast(from, d, out hit, 25f, 1 << 6) && Mathf.Abs(hit.normal.x) > 0.7f && hit.distance > 0.8f)
                    {
                        target = hit.point;
                        return true;
                    }
                }
            }
            return false;
        }

        public void OnPlayerAttached(Vector3 normal)
        {
            if (_tutDone || _state != FlowState.Playing) return;
            if (!_tutWallDone && Mathf.Abs(normal.x) > 0.5f) _tutWallDone = true;
            _idle = 0f;
            if (tutorial != null) tutorial.Show();
        }

        public PAEnemy NearestEnemy()
        {
            if (Player == null) return null;
            PAEnemy best = null;
            float bd = float.MaxValue;
            for (int i = 0; i < _enemies.Count; i++)
            {
                var e = _enemies[i];
                if (e == null || !e.IsAlive) continue;
                float d = (e.Center - Player.Center).sqrMagnitude;
                if (d < bd) { bd = d; best = e; }
            }
            return best;
        }

        // ---------------- Events ----------------
        public void OnEnemyKilled(PAEnemy e)
        {
            _alive = Mathf.Max(0, _alive - 1);
            _tutDone = true;
            ShowObjective(false);
            RefreshEnemyCount();
            _killSlowUntil = Time.unscaledTime + killSlowDuration;
            Shake(0.3f);

            _combo = Time.unscaledTime - _lastKill <= comboWindow ? _combo + 1 : 1;
            _lastKill = Time.unscaledTime;
            if (PAAudio.I != null)
            {
                if (_combo == 2) PAAudio.Play(PAAudio.I.doubleKill);
                else if (_combo >= 3) PAAudio.Play(PAAudio.I.tripleKill);
            }

            if (_alive == 0 && _state == FlowState.Playing) StartCoroutine(WinRoutine());
        }

        IEnumerator WinRoutine()
        {
            _state = FlowState.Result;
            if (tutorial != null) tutorial.Hide();
            ShowPraise(_stage);
            // let the kill slow-motion and landing play out
            yield return new WaitForSecondsRealtime(1.0f);
            while (Time.unscaledTime < _killSlowUntil) yield return null;
            float w = 0f;
            while (Player != null && !Player.IsAttached && w < 1.2f) { w += Time.unscaledDeltaTime; yield return null; }

            bool last = _stage >= stages.Length - 1;
            if (last)
            {
                if (Player != null) Player.PlayWin();
                PAAudio.Play(PAAudio.I != null ? PAAudio.I.win : null);
                yield return new WaitForSecondsRealtime(0.8f);
                ShowEndCard();
                yield break;
            }

            // no win panel between stages: fade to black -> next stage -> fade in
            PAAudio.Play(PAAudio.I != null ? PAAudio.I.win : null, 0.6f);
            HidePraise();
            yield return Fade(0f, 1f, fadeDuration);
            StartStage(_stage + 1);
            yield return new WaitForSecondsRealtime(0.15f);
            yield return Fade(1f, 0f, fadeDuration);
        }

        IEnumerator Fade(float from, float to, float duration)
        {
            if (fadeOverlay == null) yield break;
            fadeOverlay.gameObject.SetActive(true);
            fadeOverlay.raycastTarget = true;
            float t = 0f;
            var c = fadeOverlay.color;
            while (t < duration)
            {
                t += Time.unscaledDeltaTime;
                c.a = Mathf.Lerp(from, to, Mathf.Clamp01(t / duration));
                fadeOverlay.color = c;
                yield return null;
            }
            c.a = to;
            fadeOverlay.color = c;
            if (to <= 0f) { fadeOverlay.raycastTarget = false; fadeOverlay.gameObject.SetActive(false); }
        }

        public void OnPlayerHurt(float hp, float max)
        {
            RefreshHp(hp, max);
            if (damageOverlay != null) damageOverlay.alpha = 1f;
        }

        public void OnPlayerDead()
        {
            if (_state != FlowState.Playing) return;
            RefreshHp(0, 1);
            StartCoroutine(FailRoutine());
        }

        IEnumerator FailRoutine()
        {
            _state = FlowState.Result;
            if (tutorial != null) tutorial.Hide();
            yield return new WaitForSecondsRealtime(1.2f);
            Time.timeScale = 1f;
            PAAudio.Play(PAAudio.I != null ? PAAudio.I.fail : null);
            if (retryText != null) retryText.text = "TRY AGAIN";
            if (failCtaText != null) failCtaText.text = "DOWNLOAD";
            ShowPanel(failPanel);
        }

        void OnWinButton()
        {
            PAAudio.Play(PAAudio.I != null ? PAAudio.I.click : null);
            StartStage(Mathf.Min(_stage + 1, stages.Length - 1));
        }

        void OnRetry()
        {
            PAAudio.Play(PAAudio.I != null ? PAAudio.I.click : null);
            StartStage(_stage);
        }

        public bool IsGameEnded { get { return _gameEnded; } }

        // LunaController: clicks / time to CTA -> jump to the end card
        // Clicks / time to CTA reached: arm a full-screen transparent button.
        // The next tap anywhere ends the game and opens the store.
        public void GoToCta()
        {
            if (_gameEnded || _ctaArmed) return;
            _ctaArmed = true;
            ShowObjective(false);
            if (tutorial != null) tutorial.Hide();
            if (ctaOverlay != null) { ctaOverlay.gameObject.SetActive(true); ctaOverlay.transform.SetAsLastSibling(); }
            else OnCtaOverlayClick();
        }

        // ---------------- Stage clear praise ----------------
        void ShowPraise(int stage)
        {
            if (praiseText == null || praiseMessages == null || praiseMessages.Length == 0) return;
            praiseText.text = praiseMessages[Mathf.Clamp(stage, 0, praiseMessages.Length - 1)];
            if (_praiseCo != null) StopCoroutine(_praiseCo);
            _praiseCo = StartCoroutine(PraiseIn());
        }

        IEnumerator PraiseIn()
        {
            var tr = praiseText.transform;
            praiseText.gameObject.SetActive(true);
            praiseText.alpha = 1f;
            float t = 0f;
            while (t < 0.45f)
            {
                t += Time.unscaledDeltaTime;
                float k = Mathf.Clamp01(t / 0.45f);
                // overshoot pop: 0 -> 1.25 -> 1, with a small tilt settling to -4 degrees
                float s = k < 0.6f ? Mathf.Lerp(0f, 1.25f, k / 0.6f) : Mathf.Lerp(1.25f, 1f, (k - 0.6f) / 0.4f);
                tr.localScale = Vector3.one * (s * PraiseScale());
                tr.localRotation = Quaternion.Euler(0f, 0f, Mathf.Lerp(12f, -4f, k));
                yield return null;
            }
            tr.localScale = Vector3.one * PraiseScale();
            _praiseCo = null;
        }

        void HidePraise()
        {
            if (praiseText == null || !praiseText.gameObject.activeSelf) return;
            if (_praiseCo != null) StopCoroutine(_praiseCo);
            _praiseCo = StartCoroutine(PraiseOut());
        }

        IEnumerator PraiseOut()
        {
            float t = 0f;
            var tr = praiseText.transform;
            Vector3 s0 = tr.localScale;
            while (t < 0.25f)
            {
                t += Time.unscaledDeltaTime;
                float k = Mathf.Clamp01(t / 0.25f);
                praiseText.alpha = 1f - k;
                tr.localScale = Vector3.one * Mathf.Min(s0.x * (1f + 0.2f * k), 1.25f * PraiseScale());
                yield return null;
            }
            praiseText.gameObject.SetActive(false);
            _praiseCo = null;
        }

        void ShowObjective(bool on)
        {
            if (objectiveText == null) return;
            if (_objectiveShownAt < -0.5f && on) _objectiveScale = objectiveText.transform.localScale;
            if (on)
            {
                objectiveText.text = objectiveMessage;
                objectiveText.gameObject.SetActive(true);
                _objectiveShownAt = Time.unscaledTime;
                objectiveText.transform.localScale = _objectiveScale * 1.4f;
            }
            else objectiveText.gameObject.SetActive(false);
        }

        void UpdateObjective()
        {
            if (objectiveText == null || !objectiveText.gameObject.activeSelf || _objectiveShownAt < 0f) return;
            float k = Mathf.Clamp01((Time.unscaledTime - _objectiveShownAt) / 0.3f);
            float s = Mathf.Lerp(1.4f, 1f, 1f - (1f - k) * (1f - k));
            objectiveText.transform.localScale = _objectiveScale * s;
        }

        public void OnCtaOverlayClick()
        {
            OpenStore();
        }

        void EndGame()
        {
            if (_gameEnded) return;
            _gameEnded = true;
            Luna.Unity.LifeCycle.GameEnded();
        }

        float PraiseScale()
        {
            var rect = praiseText.rectTransform;
            // Allow for the label's rotation and maximum overshoot.
            return FitTextWidth(rect, rect.rect.size.magnitude, 1.25f);
        }

        static float FitTextWidth(RectTransform rect, float width, float scale)
        {
            var canvas = rect.GetComponentInParent<Canvas>();
            if (canvas == null || rect.parent == null) return 1f;
            var root = (RectTransform)canvas.rootCanvas.transform;
            float available = root.rect.width * 0.88f;
            float projected = width * Mathf.Abs(scale * rect.parent.lossyScale.x / root.lossyScale.x);
            return projected > available && available > 0f ? available / projected : 1f;
        }

        void SetDownloadLabel(TMP_Text label)
        {
            if (label == null) return;
            if (_downloadFont == null)
            {
                label.text = "DOWNLOAD";
                return;
            }
            if (!label.enabled) return;

            var button = (RectTransform)label.transform.parent;
            int size = Mathf.Max(1, Mathf.FloorToInt(Mathf.Min(button.rect.width * 0.17f, button.rect.height * 0.70f)));
            float stroke = Mathf.Max(1.5f, size * 0.065f);
            var outline = new Color32(18, 32, 12, 255);
            for (int i = 0; i < 8; i++)
            {
                float angle = i * Mathf.PI / 4f;
                var offset = new Vector2(Mathf.Cos(angle), Mathf.Sin(angle)) * stroke;
                AddDownloadText(button, "Download Stroke", size, outline, offset);
            }
            AddDownloadText(button, "Download Label", size, Color.white, Vector2.zero);
            label.enabled = false;
        }

        void AddDownloadText(RectTransform button, string objectName, int size, Color color, Vector2 offset)
        {
            var text = new GameObject(objectName, typeof(RectTransform)).AddComponent<Text>();
            var rect = text.rectTransform;
            rect.SetParent(button, false);
            rect.anchorMin = Vector2.zero;
            rect.anchorMax = Vector2.one;
            rect.offsetMin = rect.offsetMax = offset;
            text.font = _downloadFont;
            text.fontSize = size;
            text.text = "DOWNLOAD";
            text.alignment = TextAnchor.MiddleCenter;
            text.horizontalOverflow = HorizontalWrapMode.Overflow;
            text.verticalOverflow = VerticalWrapMode.Overflow;
            text.color = color;
            text.raycastTarget = false;
        }

        void ApplyBackgroundOverride()
        {
            var lc = LunaController.I;
            if (lc == null || _background == null || lc.GetBackground(_stage) == null) return;
            var sr = _background.GetComponent<SpriteRenderer>();
            if (sr != null) sr.sprite = lc.GetBackgroundSprite(_stage, sr.sprite);
        }

        void ShowEndCard()
        {
            _state = FlowState.End;
            ShowObjective(false);
            HidePraise();
            if (gameplayUI != null) gameplayUI.SetActive(false);
            SetDownloadLabel(winButtonText);
            if (winButton != null) { winButton.onClick.RemoveAllListeners(); winButton.onClick.AddListener(OpenStore); }
            ShowPanel(winPanel);
            if (endCardRoot != null) endCardRoot.SetActive(true);
            if (endCardActorRig != null) endCardActorRig.SetActive(true);
            if (endCardActorImage != null) endCardActorImage.SetActive(true);
            EndGame();
        }

        // ---------------- End card responsive layout ----------------
        struct RectState { public RectTransform rt; public Vector2 aMin, aMax, pivot, pos; public Vector3 scale; }
        RectState[] _endCardRects;
        int _endCardLayout = -1;

        RectState Capture(RectTransform r)
        {
            var s = new RectState();
            s.rt = r;
            if (r == null) return s;
            s.aMin = r.anchorMin; s.aMax = r.anchorMax; s.pivot = r.pivot; s.pos = r.anchoredPosition; s.scale = r.localScale;
            return s;
        }

        static void Restore(RectState s)
        {
            if (s.rt == null) return;
            s.rt.anchorMin = s.aMin; s.rt.anchorMax = s.aMax; s.rt.pivot = s.pivot; s.rt.anchoredPosition = s.pos; s.rt.localScale = s.scale;
        }

        static void Place(RectState s, Vector2 pos, float scaleMul)
        {
            if (s.rt == null) return;
            var c = new Vector2(0.5f, 0.5f);
            s.rt.anchorMin = c; s.rt.anchorMax = c; s.rt.pivot = c;
            s.rt.anchoredPosition = pos;
            s.rt.localScale = s.scale * scaleMul;
        }

        // Portrait keeps the authored stacked layout. Landscape puts the hero on the left and
        // the title + DOWNLOAD button on the right, vertically centred and larger.
        void LayoutEndCard(bool landscape)
        {
            if (winPanel == null) return;
            if (_endCardRects == null)
            {
                Transform trophy = winPanel.transform.Find("Release Trophy Decoration");
                _endCardRects = new RectState[4];
                _endCardRects[0] = Capture(winTitle != null ? winTitle.transform as RectTransform : null);
                _endCardRects[1] = Capture(trophy as RectTransform);
                _endCardRects[2] = Capture(winButton != null ? winButton.transform as RectTransform : null);
                _endCardRects[3] = Capture(endCardActorImage != null ? endCardActorImage.transform as RectTransform : null);
            }
            int mode = landscape ? 1 : 0;
            if (mode == _endCardLayout) return;
            _endCardLayout = mode;
            if (!landscape)
            {
                for (int i = 0; i < _endCardRects.Length; i++) Restore(_endCardRects[i]);
                return;
            }
            Place(_endCardRects[3], new Vector2(-340f, 150f), 1.8f);
            Place(_endCardRects[1], new Vector2(360f, 300f), 1.8f);
            Place(_endCardRects[0], new Vector2(360f, 150f), 1.5f);
            Place(_endCardRects[2], new Vector2(360f, -200f), 1.5f);
        }

        public void OpenStore()
        {
            PAAudio.Play(PAAudio.I != null ? PAAudio.I.click : null);
            EndGame();
            Luna.Unity.Playable.InstallFullGame();
        }

        // ---------------- UI helpers ----------------
        void HideAllPanels()
        {
            if (tutorial != null) tutorial.Hide();
            if (winPanel != null) winPanel.SetActive(false);
            if (failPanel != null) failPanel.SetActive(false);
            if (endCardRoot != null) endCardRoot.SetActive(false);
            if (endCardActorRig != null) endCardActorRig.SetActive(false);
            if (endCardActorImage != null) endCardActorImage.SetActive(false);
            if (stageText != null) stageText.gameObject.SetActive(false);
        }

        void ShowPanel(GameObject panel)
        {
            if (panel == null) return;
            panel.SetActive(true);
            var cg = panel.GetComponent<CanvasGroup>();
            if (cg != null) { cg.alpha = 1f; cg.interactable = true; cg.blocksRaycasts = true; }
            StartCoroutine(Pop(panel.transform));
        }

        IEnumerator Pop(Transform t)
        {
            float d = 0.25f, e = 0f;
            while (e < d)
            {
                e += Time.unscaledDeltaTime;
                float k = Mathf.Clamp01(e / d);
                float s = 0.7f + 0.3f * (1f + 2.2f * Mathf.Pow(k - 1f, 3f) + 1.2f * Mathf.Pow(k - 1f, 2f));
                t.localScale = Vector3.one * s;
                yield return null;
            }
            t.localScale = Vector3.one;
        }

        IEnumerator ShowStageText(string txt)
        {
            if (stageText == null) yield break;
            stageText.text = txt;
            stageText.gameObject.SetActive(true);
            stageText.alpha = 1f;
            yield return new WaitForSecondsRealtime(1.3f);
            float a = 1f;
            while (a > 0f) { a -= Time.unscaledDeltaTime * 2.5f; stageText.alpha = a; yield return null; }
            stageText.gameObject.SetActive(false);
        }

        void RefreshHp(float hp, float max)
        {
            if (hpIcons == null) return;
            int shown = Mathf.CeilToInt(hp / Mathf.Max(0.01f, max) * hpIcons.Length);
            for (int i = 0; i < hpIcons.Length; i++) if (hpIcons[i] != null) hpIcons[i].SetActive(i < shown);
        }

        void RefreshEnemyCount()
        {
            if (enemyCountText != null) enemyCountText.text = _alive.ToString();
        }

        // TMHF EnemyDeathVfx: headOffset 0.25, jitter (0.15, 0.1), prefab scale kept
        public void SpawnHit(Vector3 headTop)
        {
            GameObject prefab = hitVfx;
            if (hitVfxs != null && hitVfxs.Length > 0) prefab = hitVfxs[Random.Range(0, hitVfxs.Length)];
            if (prefab == null) return;
            Vector3 at = headTop + new Vector3(Random.Range(-0.15f, 0.15f), 0.25f + Random.Range(-0.1f, 0.1f), -0.5f);
            var go = Instantiate(prefab, at, prefab.transform.rotation);
            // TMHF EnemyDeathVfx.Play: scaled time so the hit stays during the kill slow-motion
            foreach (var ps in go.GetComponentsInChildren<ParticleSystem>(true)) { var m = ps.main; m.useUnscaledTime = false; }
            PlayAll(go);
            Destroy(go, 3f);
        }

        // TMHF PlayerBloodFeedback: prefab rotation (270,0,0), 1 unit toward the camera
        [Header("Blood (Luna-safe sprite pixels)")]
        public Sprite bloodPixel;
        public Material bloodMaterial;
        public int bloodCount = 26;

        public void SpawnBlood(Vector3 contact)
        {
            SpawnBlood(contact, Vector3.up);
        }

        public void SpawnBlood(Vector3 contact, Vector3 dir)
        {
            PABloodBurst.Spawn(contact, dir, bloodPixel, bloodMaterial, bloodCount);
        }

        // TMHF pooled effects start their particles explicitly (prefabs do not play on awake)
        static void PlayAll(GameObject go)
        {
            foreach (var ps in go.GetComponentsInChildren<ParticleSystem>(true))
            {
                ps.Clear();
                ps.Play();
            }
        }

        void Spawn(GameObject prefab, Vector3 p, float life)
        {
            if (prefab == null) return;
            var go = Instantiate(prefab, new Vector3(p.x, p.y, -0.5f), Quaternion.identity);
            Destroy(go, life);
        }
    }
}

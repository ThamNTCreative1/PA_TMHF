using TMPro;
using UnityEngine;

namespace PA
{
    /// HTML-style tutorial: "HOLD TO MOVE" text, "YOU" label above the hero
    /// and a hand that presses on the hero and drags toward the nearest enemy.
    public class PATutorial : MonoBehaviour
    {
        public RectTransform canvasRect;
        public RectTransform hand;
        public TMP_Text taskText;
        public TMP_Text youLabel;
        public float loopDuration = 1.8f;
        public float dragPixels = 260f;
        public float youHeight = 1.25f;

        bool _visible;
        float _t;
        Vector3 _handBaseScale = Vector3.one;
        CanvasGroup _handGroup;

        void Awake()
        {
            if (hand != null)
            {
                _handBaseScale = hand.localScale;
                _handGroup = hand.GetComponent<CanvasGroup>();
                if (_handGroup == null) _handGroup = hand.gameObject.AddComponent<CanvasGroup>();
                _handGroup.blocksRaycasts = false;
            }
            SetVisible(false);
        }

        public bool Visible { get { return _visible; } }

        public void Show()
        {
            if (_visible) return;
            _t = 0f;
            SetVisible(true);
        }

        public void Hide()
        {
            if (!_visible) return;
            SetVisible(false);
        }

        void SetVisible(bool on)
        {
            _visible = on;
            if (hand != null) hand.gameObject.SetActive(on);
            if (taskText != null) taskText.gameObject.SetActive(on);
            if (youLabel != null) youLabel.gameObject.SetActive(on);
        }

        void LateUpdate()
        {
            if (!_visible) return;
            var game = PAGame.I;
            if (game == null || game.Player == null || game.cam == null) return;

            _t += Time.unscaledDeltaTime;
            Vector2 heroPos = ToCanvas(game.cam.WorldToScreenPoint(game.Player.Center));

            if (youLabel != null)
            {
                Vector3 head = game.Player.Center + Vector3.up * youHeight;
                Vector2 yp = ToCanvas(game.cam.WorldToScreenPoint(head));
                float halfW = canvasRect.rect.width * 0.5f - youLabel.rectTransform.rect.width * 0.5f - 10f;
                float halfH = canvasRect.rect.height * 0.5f - 80f;
                yp.x = Mathf.Clamp(yp.x, -halfW, halfW);
                yp.y = Mathf.Clamp(yp.y, -halfH, halfH);
                youLabel.rectTransform.anchoredPosition = yp;
                float pulse = 1f + 0.08f * Mathf.Sin(_t * 6f);
                youLabel.rectTransform.localScale = Vector3.one * pulse;
            }

            if (taskText != null)
            {
                float pulse = 1f + 0.06f * Mathf.Sin(_t * 5f);
                taskText.rectTransform.localScale = Vector3.one * pulse;
            }

            if (hand == null) return;
            Vector2 dir = Vector2.up;
            Vector3 targetWorld;
            if (game.TutorialTarget(out targetWorld))
            {
                Vector2 ep = ToCanvas(game.cam.WorldToScreenPoint(targetWorld));
                Vector2 d = ep - heroPos;
                if (d.sqrMagnitude > 1f) dir = d.normalized;
            }

            float k = (_t % loopDuration) / loopDuration;
            Vector2 start = heroPos;
            Vector2 end = heroPos + dir * dragPixels;
            Vector2 pos;
            float scale = 1f, alpha = 1f;
            if (k < 0.15f) { pos = start; scale = Mathf.Lerp(1.15f, 0.9f, k / 0.15f); alpha = k / 0.15f; }
            else if (k < 0.7f) { float s = (k - 0.15f) / 0.55f; s = s * s * (3f - 2f * s); pos = Vector2.Lerp(start, end, s); scale = 0.9f; }
            else if (k < 0.85f) { pos = end; scale = Mathf.Lerp(0.9f, 1.15f, (k - 0.7f) / 0.15f); }
            else { pos = end; scale = 1.15f; alpha = 1f - (k - 0.85f) / 0.15f; }

            hand.anchoredPosition = pos;
            hand.localScale = _handBaseScale * scale;
            if (_handGroup != null) _handGroup.alpha = alpha;
        }

        Vector2 ToCanvas(Vector3 screen)
        {
            Vector2 local;
            RectTransformUtility.ScreenPointToLocalPointInRectangle(canvasRect, screen, null, out local);
            return local;
        }
    }
}

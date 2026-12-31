using UnityEngine;

namespace PA
{
    // Values exposed in the Luna Playground (playable settings).
    public class LunaController : MonoBehaviour
    {
        public static LunaController I;

        [LunaPlaygroundField("Clicks to CTA (0 = off)", 0)]
        public int clicksToCta = 0;

        [LunaPlaygroundField("Time to CTA - seconds (0 = off)", 1)]
        public float timeToCta = 0f;

        [LunaPlaygroundAsset("Background stage 1", 2)]
        public Texture2D background;

        // Stage 2/3 defaults are tiny placeholders: left unchanged they reuse the stage 1 image.
        [LunaPlaygroundAsset("Background stage 2", 3)]
        public Texture2D background2;

        [LunaPlaygroundAsset("Background stage 3", 4)]
        public Texture2D background3;

        [LunaPlaygroundAsset("Background music (BGM)", 5)]
        public AudioClip bgm;

        int _clicks;
        float _time;
        bool _done;
        Sprite[] _bgSprites = new Sprite[3];

        void Awake()
        {
            I = this;
        }

        void Update()
        {
            var g = PAGame.I;
            if (_done || g == null) return;
            if (g.IsGameEnded) { _done = true; return; }

            _time += Time.unscaledDeltaTime;
            if (Input.GetMouseButtonDown(0)) _clicks++;

            bool byClicks = clicksToCta > 0 && _clicks >= clicksToCta;
            bool byTime = timeToCta > 0f && _time >= timeToCta;
            if (byClicks || byTime)
            {
                _done = true;
                g.GoToCta();
            }
        }

        static bool IsSet(Texture2D t) { return t != null && t.width > 8 && t.height > 8; }

        public Texture2D GetBackground(int stage)
        {
            Texture2D t = stage == 1 ? background2 : stage == 2 ? background3 : background;
            return IsSet(t) ? t : (IsSet(background) ? background : null);
        }

        // Builds a sprite from the stage's playground texture (full rect, since Luna may swap the
        // texture with one of another size), keeping the original background's world height and pivot.
        public Sprite GetBackgroundSprite(int stage, Sprite original)
        {
            var tex = GetBackground(stage);
            if (tex == null) return original;
            int k = Mathf.Clamp(stage, 0, 2);
            var cur = _bgSprites[k];
            if (cur == null || cur.texture != tex || cur.rect.width != tex.width || cur.rect.height != tex.height)
            {
                Vector2 pivot = new Vector2(0.5f, 0.5f);
                float worldHeight = 21.6f;
                if (original != null && original != cur)
                {
                    pivot = new Vector2(original.pivot.x / original.rect.width, original.pivot.y / original.rect.height);
                    worldHeight = original.bounds.size.y;
                }
                else if (cur != null) worldHeight = cur.bounds.size.y;
                float ppu = tex.height / Mathf.Max(0.01f, worldHeight);
                _bgSprites[k] = Sprite.Create(tex, new Rect(0, 0, tex.width, tex.height), pivot, ppu);
            }
            return _bgSprites[k];
        }
    }
}

using UnityEngine;

namespace PA
{
    // Luna-safe blood burst: plain SpriteRenderer pixels driven by script
    // (replaces the TMHF BloodExplosion particle, whose collision/sub-emitters do not run in Luna).
    public class PABloodBurst : MonoBehaviour
    {
        struct Drop { public Transform t; public SpriteRenderer r; public Vector3 v; public float life, age, size, spin; }

        Drop[] _drops;
        public float gravity = 16f;

        static readonly Color[] Palette =
        {
            new Color(0.80f, 0.04f, 0.04f, 1f),
            new Color(0.62f, 0.02f, 0.02f, 1f),
            new Color(0.95f, 0.12f, 0.10f, 1f),
            new Color(0.45f, 0.00f, 0.02f, 1f)
        };

        public static void Spawn(Vector3 at, Vector3 dir, Sprite pixel, Material mat, int count)
        {
            if (pixel == null) return;
            var go = new GameObject("PA Blood");
            go.transform.position = new Vector3(at.x, at.y, -1f);
            var b = go.AddComponent<PABloodBurst>();
            b.Init(pixel, mat, dir, count);
        }

        void Init(Sprite pixel, Material mat, Vector3 dir, int count)
        {
            dir.z = 0f;
            if (dir.sqrMagnitude < 0.0001f) dir = Vector3.up;
            dir.Normalize();
            _drops = new Drop[count];
            for (int i = 0; i < count; i++)
            {
                var go = new GameObject("p");
                go.transform.SetParent(transform, false);
                var r = go.AddComponent<SpriteRenderer>();
                r.sprite = pixel;
                if (mat != null) r.sharedMaterial = mat;
                r.color = Palette[Random.Range(0, Palette.Length)];
                r.sortingOrder = 50;

                // 70% spray along the hit direction, 30% splash in all directions
                Vector3 d;
                if (i < count * 0.7f)
                {
                    float a = Mathf.Atan2(dir.y, dir.x) + Random.Range(-0.75f, 0.75f);
                    d = new Vector3(Mathf.Cos(a), Mathf.Sin(a), 0f) * Random.Range(4f, 10f);
                }
                else
                {
                    float a = Random.Range(0f, Mathf.PI * 2f);
                    d = new Vector3(Mathf.Cos(a), Mathf.Sin(a), 0f) * Random.Range(1.5f, 5f);
                }
                d.y += Random.Range(1f, 3.5f);

                var drop = new Drop();
                drop.t = go.transform;
                drop.r = r;
                drop.v = d;
                drop.life = Random.Range(0.35f, 0.75f);
                drop.size = Random.Range(0.07f, 0.17f);
                drop.spin = Random.Range(-360f, 360f);
                go.transform.localPosition = new Vector3(Random.Range(-0.08f, 0.08f), Random.Range(-0.08f, 0.08f), 0f);
                go.transform.localScale = Vector3.one * drop.size;
                _drops[i] = drop;
            }
        }

        void Update()
        {
            if (_drops == null) return;
            float dt = Time.deltaTime;
            bool alive = false;
            for (int i = 0; i < _drops.Length; i++)
            {
                var d = _drops[i];
                if (d.t == null) continue;
                d.age += dt;
                if (d.age >= d.life) { d.t.gameObject.SetActive(false); _drops[i] = d; continue; }
                alive = true;
                d.v.y -= gravity * dt;
                d.v *= 1f - Mathf.Min(1f, 2.5f * dt);
                d.t.localPosition += d.v * dt;
                d.t.Rotate(0f, 0f, d.spin * dt);
                float k = d.age / d.life;
                d.t.localScale = Vector3.one * (d.size * (k < 0.6f ? 1f : 1f - (k - 0.6f) / 0.4f));
                _drops[i] = d;
            }
            if (!alive) Destroy(gameObject);
        }
    }
}

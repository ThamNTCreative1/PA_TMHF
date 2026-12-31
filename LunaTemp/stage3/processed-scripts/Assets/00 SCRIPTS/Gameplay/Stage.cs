using UnityEngine;

/// <summary>One room: solid blocks, enemies, barrels. Own 2D collision, no Unity physics.</summary>
public class Stage : MonoBehaviour
{
    private const float Skin = 0.01f;

    [SerializeField] private Block[] blocks;
    [SerializeField] private Enemy[] enemies;
    [SerializeField] private Barrel[] barrels;
    [SerializeField] private Transform playerStart;
    [Tooltip("Path the red mark shows, step by step. A step with an enemy is done when it dies, else when something passes there.")]
    [SerializeField] private Transform[] guide;
    [Tooltip("Same size as Guide, empty for a wall step.")]
    [SerializeField] private Enemy[] guideEnemies;
    [SerializeField] private Color cameraColor = Color.gray;
    [Tooltip("Inside of the room, for the camera limits.")]
    [SerializeField] private float height = 9f;

    public Enemy[] Enemies { get { return enemies; } }
    public Barrel[] Barrels { get { return barrels; } }
    public Vector2 PlayerStart { get { return playerStart.position; } }
    public int GuideCount { get { return guide.Length; } }
    public Color CameraColor { get { return cameraColor; } }
    public float Height { get { return height; } }

    public void Init(GameController game)
    {
        for (int i = 0; i < enemies.Length; i++) enemies[i].Init(game, this);
        for (int i = 0; i < barrels.Length; i++) barrels[i].Init(game, this);
    }

    public Enemy GuideEnemy(int i) { return guideEnemies[i]; }
    public Vector2 GuidePoint(int i) { return guide[i].position; }

    public int AliveCount()
    {
        int n = 0;
        for (int i = 0; i < enemies.Length; i++) if (enemies[i].Alive) n++;
        return n;
    }

    /// <summary>Sweep a box along delta. t = 0..1 of the first contact.</summary>
    public bool Cast([Bridge.Ref] Vector2 from, [Bridge.Ref] Vector2 delta, [Bridge.Ref] Vector2 half, out float t, out Vector2 normal)
    {
        t = 1f;
        normal = Vector2.zero;
        bool hit = false;
        for (int i = 0; i < blocks.Length; i++)
        {
            float bt;
            Vector2 bn;
            if (CastBlock(from, delta, blocks[i].Center, blocks[i].Half + half, out bt, out bn) && (!hit || bt < t))
            {
                hit = true;
                t = bt;
                normal = bn;
            }
        }
        return hit;
    }

    private static bool CastBlock([Bridge.Ref] Vector2 from, [Bridge.Ref] Vector2 delta, [Bridge.Ref] Vector2 center, [Bridge.Ref] Vector2 half, out float t, out Vector2 normal)
    {
        t = 0f;
        normal = Vector2.zero;
        float enter = -1000f;
        float exit = 1000f;
        for (int axis = 0; axis < 2; axis++)
        {
            float p = axis == 0 ? from.x - center.x : from.y - center.y;
            float d = axis == 0 ? delta.x : delta.y;
            float h = axis == 0 ? half.x : half.y;
            if (Mathf.Abs(d) < 0.000001f)
            {
                if (Mathf.Abs(p) >= h) return false;
                continue;
            }
            float side = d > 0f ? -1f : 1f;
            float near = (side * h - p) / d;
            float far = (-side * h - p) / d;
            if (near > enter)
            {
                enter = near;
                normal = axis == 0 ? new Vector2(side, 0f) : new Vector2(0f, side);
            }
            if (far < exit) exit = far;
        }
        if (enter > exit || enter < 0f || enter > 1f) return false;
        t = enter;
        return true;
    }

    /// <summary>Move a box and slide along what it touches. Returns true when it stands on something.</summary>
    public bool Slide(ref Vector2 position, ref Vector2 velocity, Vector2 half, float dt)
    {
        bool grounded = false;
        Vector2 delta = velocity * dt;
        for (int i = 0; i < 3; i++)
        {
            float t;
            Vector2 n;
            if (!Cast(position, delta, half, out t, out n))
            {
                position += delta;
                break;
            }
            position += delta * t + n * Skin;
            delta *= 1f - t;
            if (n.x != 0f) { delta.x = 0f; velocity.x = 0f; }
            else { delta.y = 0f; velocity.y = 0f; }
            if (n.y > 0.5f) grounded = true;
        }
        return grounded;
    }

    /// <summary>Room for a box around a free point: pushed out on the side where the point is.</summary>
    public Vector2 FitBox(Vector2 point, Vector2 half)
    {
        Vector2 p = point;
        for (int pass = 0; pass < 2; pass++)
        {
            for (int i = 0; i < blocks.Length; i++)
            {
                Vector2 c = blocks[i].Center;
                Vector2 h = blocks[i].Half;
                if (Mathf.Abs(p.x - c.x) >= h.x + half.x || Mathf.Abs(p.y - c.y) >= h.y + half.y) continue;
                if (point.y >= c.y + h.y) p.y = c.y + h.y + half.y + Skin;
                else if (point.y <= c.y - h.y) p.y = c.y - h.y - half.y - Skin;
                else if (point.x >= c.x) p.x = c.x + h.x + half.x + Skin;
                else p.x = c.x - h.x - half.x - Skin;
            }
        }
        return p;
    }

    public static bool Overlap([Bridge.Ref] Vector2 a, [Bridge.Ref] Vector2 halfA, [Bridge.Ref] Vector2 b, [Bridge.Ref] Vector2 halfB)
    {
        return Mathf.Abs(a.x - b.x) < halfA.x + halfB.x && Mathf.Abs(a.y - b.y) < halfA.y + halfB.y;
    }
}

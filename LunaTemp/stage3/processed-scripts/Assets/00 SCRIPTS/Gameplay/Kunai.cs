using UnityEngine;

/// <summary>Flies straight, bounces off the first wall, then falls. The player teleports to it.</summary>
public class Kunai : MonoBehaviour
{
    [SerializeField] private SpriteRenderer sprite;
    [SerializeField] private ParticleSystem trail;
    [SerializeField] private float speed = 9f;
    [SerializeField] private float gravity = 6f;
    [SerializeField] private float bounce = 0.3f;
    [SerializeField] private float radius = 0.12f;
    [SerializeField] private float hitRadius = 0.22f;
    [SerializeField] private float spin = 720f;

    private GameController game;
    private Vector2 velocity;
    private bool bounced;
    private bool resting;
    private Enemy victim;
    private Vector3 stickPoint;
    private Quaternion stickRotation;

    public bool IsOut { get; private set; }
    public Vector2 Position { get { return transform.position; } }

    public void Init(GameController owner)
    {
        game = owner;
        Hide();
    }

    public void Throw([Bridge.Ref] Vector2 from, [Bridge.Ref] Vector2 direction)
    {
        transform.position = new Vector3(from.x, from.y, transform.position.z);
        velocity = direction * speed;
        bounced = false;
        resting = false;
        victim = null;
        IsOut = true;
        sprite.enabled = true;
        Aim();
        trail.Play();
    }

    public void Hide()
    {
        IsOut = false;
        sprite.enabled = false;
        trail.Stop();
    }

    private void Aim()
    {
        transform.rotation = Quaternion.Euler(0f, 0f, Mathf.Atan2(velocity.y, velocity.x) * Mathf.Rad2Deg);
    }

    private void Update()
    {
        if (!IsOut) return;
        if (victim != null)
        {
            Vector3 stick = victim.Pivot.TransformPoint(stickPoint);
            transform.position = new Vector3(stick.x, stick.y, transform.position.z);
            transform.rotation = victim.Pivot.rotation * stickRotation;
            return;
        }
        if (resting) return;
        float dt = Mathf.Min(Time.deltaTime, 0.05f);
        if (bounced) velocity.y -= gravity * dt;
        Vector2 p = transform.position;
        Vector2 delta = velocity * dt;
        Vector2 box = new Vector2(radius, radius);
        float t;
        Vector2 n;
        bool wall = game.Room.Cast(p, delta, box, out t, out n);
        Vector2 end = wall ? p + delta * t + n * 0.01f : p + delta;
        if (HitTargets(p, end)) return;
        p = end;
        game.OnKunaiMove(p);
        if (wall)
        {
            if (!bounced) game.OnKunaiWall(p);
            velocity = n.x != 0f ? new Vector2(-velocity.x * bounce, velocity.y * bounce) : new Vector2(velocity.x * bounce, -velocity.y * bounce);
            bounced = true;
            if (n.y > 0.5f && Mathf.Abs(velocity.y) < 0.8f)
            {
                resting = true;
                trail.Stop();
                transform.rotation = Quaternion.identity;
            }
        }
        transform.position = new Vector3(p.x, p.y, transform.position.z);
        if (!resting && bounced) transform.Rotate(0f, 0f, spin * dt);
    }

    /// <summary>True when it stays stuck in an enemy.</summary>
    private bool HitTargets([Bridge.Ref] Vector2 from, [Bridge.Ref] Vector2 to)
    {
        Vector2 box = new Vector2(hitRadius, hitRadius);
        int steps = 1 + (int)((to - from).magnitude / 0.2f);
        for (int s = 1; s <= steps; s++)
        {
            Vector2 p = Vector2.Lerp(from, to, s / (float)steps);
            Enemy hit = game.HitAt(p, box, velocity);
            if (hit == null) continue;
            victim = hit;
            transform.position = new Vector3(p.x, p.y, transform.position.z);
            stickPoint = hit.Pivot.InverseTransformPoint(transform.position);
            stickRotation = Quaternion.Inverse(hit.Pivot.rotation) * transform.rotation;
            trail.Stop();
            return true;
        }
        return false;
    }
}

using UnityEngine;

/// <summary>Stands still; one hit knocks it out: grey, thrown away, lying down.</summary>
public class Enemy : MonoBehaviour
{
    [SerializeField] private CharacterSlot slot = CharacterSlot.Stage1;
    [Tooltip("Pivot at the centre of the body; the skin is created under Feet.")]
    [SerializeField] private Transform pivot;
    [SerializeField] private Transform feet;
    [SerializeField] private Vector2 half = new Vector2(0.45f, 0.65f);
    [SerializeField] private float gravity = 9f;
    [Tooltip("Stands hit for a moment, then falls over.")]
    [SerializeField] private float standTime = 0.2f;
    [SerializeField] private float lieTime = 0.75f;
    [SerializeField] private Color hitTint = new Color(0.5f, 0.18f, 0.95f, 0.75f);
    [SerializeField] private Color deadTint = new Color(0.3f, 0.29f, 0.36f, 0.75f);

    private Stage stage;
    private CharacterView view;
    private Vector2 velocity;
    private float deadTime;
    private float fallSide;

    public bool Alive { get; private set; }
    public Vector2 Center { get { return pivot.position; } }
    public Transform Pivot { get { return pivot; } }
    public Vector2 Half { get { return half; } }

    public void Init(GameController game, Stage owner)
    {
        stage = owner;
        view = game.CreateSkin(slot, feet);
        Alive = true;
    }

    /// <summary>A blast throws it away, a kunai or a kick makes it drop where it stands.</summary>
    public void Kill([Bridge.Ref] Vector2 direction, bool blast)
    {
        if (!Alive) return;
        Alive = false;
        fallSide = direction.x >= 0f ? 1f : -1f;
        velocity = blast ? new Vector2(fallSide * 2f, 4f) : new Vector2(fallSide * 0.5f, 0f);
        view.StopAnimation();
    }

    private void Update()
    {
        if (Alive || stage == null) return;
        float dt = Mathf.Min(Time.deltaTime, 0.05f);
        deadTime += dt;
        float k = Mathf.Clamp01((deadTime - standTime) / lieTime);
        k *= k;
        Color none = new Color(hitTint.r, hitTint.g, hitTint.b, 0f);
        view.SetTint(Color.Lerp(Color.Lerp(none, hitTint, deadTime / 0.08f), deadTint, (deadTime - 0.12f) / 0.35f));
        Vector2 box = new Vector2(Mathf.Lerp(half.x, half.y, k), Mathf.Lerp(half.y, half.x * 0.6f, k));
        Vector2 p = stage.FitBox(transform.position, box);
        velocity.y -= gravity * dt;
        if (stage.Slide(ref p, ref velocity, box, dt)) velocity.x = Mathf.MoveTowards(velocity.x, 0f, 12f * dt);
        transform.position = new Vector3(p.x, p.y, transform.position.z);
        pivot.localRotation = Quaternion.Euler(0f, 0f, -90f * fallSide * k);
    }
}

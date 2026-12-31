using UnityEngine;

/// <summary>Drag to aim, release to act. Kunai: throw, then touch to teleport to it. Kick: fly feet first and cling.</summary>
public class Player : MonoBehaviour
{
    private enum Motion { Ground, Air, Fly, Cling }

    [SerializeField] private Transform viewRoot;
    [Tooltip("Feet of the skin, child of View Root.")]
    [SerializeField] private Transform feet;
    [SerializeField] private Transform arrow;
    [SerializeField] private SpriteRenderer arrowSprite;
    [SerializeField] private SpriteRenderer heldKunai;
    [SerializeField] private SpriteRenderer web;
    [SerializeField] private Kunai kunai;
    [SerializeField] private Vector2 half = new Vector2(0.28f, 0.6f);
    [Tooltip("Smaller box while flying feet first, so edges do not catch.")]
    [SerializeField] private Vector2 kickHalf = new Vector2(0.2f, 0.2f);
    [Tooltip("Extra reach of the kick when it stops on a wall or an edge.")]
    [SerializeField] private float kickReach = 0.4f;
    [SerializeField] private float gravity = 4.5f;
    [SerializeField] private float kickSpeed = 13f;
    [SerializeField] private float arrowDistance = 1.15f;
    [SerializeField] private float reach = 0.18f;
    [Tooltip("Height of the feet under the centre for each group of poses.")]
    [SerializeField] private float standOffset = -0.6f;
    [SerializeField] private float kickOffset = -0.4f;
    [SerializeField] private float ceilOffset = 0f;

    private GameController game;
    private CharacterView view;
    private Motion motion;
    private Vector2 velocity;
    private Vector2 aim;
    private Vector2 flyDirection;
    private Vector2 flyFrom;
    private Vector2 flyTo;
    private bool aiming;
    private bool dragged;
    private Vector3 arrowScale;
    private bool ceiling;
    private float side = 1f;
    private float yaw = 180f;
    private float tilt;
    private float poseTimer;
    private float webTimer;

    public Vector2 Position { get { return transform.position; } }
    public bool InAir { get { return motion == Motion.Air; } }
    public bool Resting { get { return motion == Motion.Ground || motion == Motion.Cling; } }
    public bool KunaiOut { get { return kunai.IsOut; } }
    public Vector2 KunaiPosition { get { return kunai.Position; } }
    private bool KunaiMode { get { return game.Mechanic == PlayMechanic.Kunai; } }

    public void Init(GameController owner)
    {
        game = owner;
        view = game.CreateSkin(CharacterSlot.Player, feet);
        kunai.Init(owner);
        arrowScale = arrow.localScale;
    }

    public void Place([Bridge.Ref] Vector2 position)
    {
        SetPosition(position);
        velocity = Vector2.zero;
        aiming = false;
        side = 1f;
        yaw = 180f;
        poseTimer = 0f;
        webTimer = 0f;
        kunai.Hide();
        ShowArrow(false);
        web.enabled = false;
        heldKunai.enabled = KunaiMode;
        SetMotion(Motion.Ground, CharacterPose.Idle);
        ApplyView(1f);
    }

    // ---------------------------------------------------------------- input

    public void PointerDown()
    {
        if (KunaiMode && kunai.IsOut)
        {
            Vector2 from = Position;
            SetPosition(game.Room.FitBox(kunai.Position, half));
            kunai.Hide();
            heldKunai.enabled = true;
            velocity = Vector2.zero;
            SetMotion(Motion.Air, CharacterPose.Air);
            game.OnTeleport(from, Position);
            Strike();
        }
        dragged = false;
        PointArrow(Vector2.up, 0f);
    }

    /// <summary>Power 0..1 = how far the finger is, only for the length of the arrow.</summary>
    public void Aim([Bridge.Ref] Vector2 direction, float power)
    {
        dragged = true;
        PointArrow(direction, power);
    }

    private void PointArrow([Bridge.Ref] Vector2 direction, float power)
    {
        aiming = true;
        aim = direction;
        if (Mathf.Abs(aim.x) > 0.1f) side = Mathf.Sign(aim.x);
        ShowArrow(true);
        arrow.localPosition = new Vector3(aim.x * arrowDistance, aim.y * arrowDistance, arrow.localPosition.z);
        arrow.localScale = new Vector3(arrowScale.x, arrowScale.y * Mathf.Lerp(0.6f, 1f, power), arrowScale.z);
        arrow.localRotation = Quaternion.Euler(0f, 0f, Mathf.Atan2(aim.y, aim.x) * Mathf.Rad2Deg - 90f);
    }

    public void Release()
    {
        if (!aiming) return;
        CancelAim();
        if (KunaiMode)
        {
            kunai.Throw(Position, aim);
            heldKunai.enabled = false;
            game.OnThrow();
            if (motion == Motion.Ground) { view.SetPose(CharacterPose.Throw); poseTimer = 0.4f; }
            return;
        }
        if (!dragged) return;
        float t;
        Vector2 n;
        Vector2 far = aim * 30f;
        if (!game.Room.Cast(Position, far, kickHalf, out t, out n) || t * 30f < 0.1f) return;
        flyDirection = aim;
        flyFrom = Position;
        flyTo = Position + far * t + aim * 0.3f;
        webTimer = 0f;
        web.enabled = true;
        SetMotion(Motion.Fly, CharacterPose.Kick);
        game.OnThrow();
    }

    public void CancelAim()
    {
        aiming = false;
        ShowArrow(false);
    }

    public void Win()
    {
        CancelAim();
        web.enabled = false;
        side = 0f;
        if (motion == Motion.Ground) view.SetPose(CharacterPose.Win);
    }

    private void ShowArrow(bool on)
    {
        arrowSprite.enabled = on;
    }

    // ------------------------------------------------------------- movement

    private void Update()
    {
        if (view == null) return;
        float dt = Mathf.Min(Time.deltaTime, 0.05f);
        if (motion == Motion.Air) TickAir(dt);
        else if (motion == Motion.Fly) TickFly(dt);
        if (poseTimer > 0f)
        {
            poseTimer -= dt;
            if (poseTimer <= 0f && motion == Motion.Ground) view.SetPose(side == 0f ? CharacterPose.Win : CharacterPose.Idle);
        }
        ApplyView(1f - Mathf.Exp(-18f * Time.unscaledDeltaTime));
    }

    private void TickAir(float dt)
    {
        velocity.y -= gravity * dt;
        Vector2 p = Position;
        bool grounded = game.Room.Slide(ref p, ref velocity, half, dt);
        SetPosition(p);
        Strike();
        if (grounded) Land();
    }

    private void TickFly(float dt)
    {
        Vector2 p = Position;
        Vector2 delta = flyDirection * kickSpeed * dt;
        float t;
        Vector2 n;
        bool hit = game.Room.Cast(p, delta, kickHalf, out t, out n);
        SetPosition(hit ? game.Room.FitBox(p + delta * t + n * 0.01f, half) : p + delta);
        Strike();
        game.OnPlayerFly(Position);
        DrawWeb(dt);
        if (!hit) return;
        game.HitEnemyAt(Position, half + new Vector2(kickReach, 0.1f), flyDirection);
        web.enabled = false;
        game.OnKunaiWall(Position - n * half.y);
        if (n.y > 0.5f) { Land(); return; }
        ceiling = n.y < -0.5f;
        if (ceiling) { SetMotion(Motion.Cling, CharacterPose.Ceil); return; }
        side = -n.x;
        SetMotion(Motion.Cling, CharacterPose.Wall);
    }

    private void Land()
    {
        SetMotion(Motion.Ground, CharacterPose.Land);
        poseTimer = 0.3f;
        velocity = Vector2.zero;
    }

    private void Strike()
    {
        Vector2 direction = motion == Motion.Fly ? flyDirection : new Vector2(side == 0f ? 1f : side, 0f);
        Vector2 box = half + new Vector2(reach, 0f);
        if (motion == Motion.Fly) game.HitAt(Position, box, direction);
        else game.HitEnemyAt(Position, box, direction);
    }

    private void DrawWeb(float dt)
    {
        webTimer += dt;
        Vector2 from = Position;
        Vector2 tip = Vector2.Lerp(flyFrom, flyTo, Mathf.Clamp01(webTimer / 0.08f));
        Vector2 d = tip - from;
        web.transform.position = new Vector3(from.x + d.x * 0.5f, from.y + d.y * 0.5f, web.transform.position.z);
        web.transform.rotation = Quaternion.Euler(0f, 0f, Mathf.Atan2(d.y, d.x) * Mathf.Rad2Deg);
        web.transform.localScale = new Vector3(d.magnitude / web.sprite.bounds.size.x, web.transform.localScale.y, 1f);
    }

    private void SetMotion(Motion next, CharacterPose pose)
    {
        motion = next;
        poseTimer = 0f;
        view.SetPose(pose);
    }

    private void SetPosition([Bridge.Ref] Vector2 p)
    {
        transform.position = new Vector3(p.x, p.y, transform.position.z);
    }

    private void ApplyView(float k)
    {
        float wantedYaw = side == 0f ? 180f : side > 0f ? 140f : 220f;
        float wantedTilt = 0f;
        float offset = standOffset;
        if (motion == Motion.Fly)
        {
            wantedTilt = Mathf.Atan2(flyDirection.y, flyDirection.x) * Mathf.Rad2Deg + 90f;
            offset = kickOffset;
        }
        else if (motion == Motion.Cling && ceiling) offset = ceilOffset;
        yaw = Mathf.Lerp(yaw, wantedYaw, k);
        tilt = Mathf.LerpAngle(tilt, wantedTilt, k);
        viewRoot.localRotation = Quaternion.Euler(0f, 0f, tilt) * Quaternion.Euler(0f, yaw, 0f);
        feet.localPosition = new Vector3(0f, offset, 0f);
    }
}

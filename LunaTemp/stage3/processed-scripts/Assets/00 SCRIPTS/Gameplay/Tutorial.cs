using UnityEngine;

/// <summary>Red mark that leads the player from step to step, and the hand that plays the move of the chosen mechanic.
/// Kunai: drag to throw, tap to teleport, drag to throw at the enemy. Kick: drag to fly to the wall, drag to kick the enemy.</summary>
public class Tutorial : MonoBehaviour
{
    private enum HandMode { None, Full, Aim, Tap }

    [SerializeField] private Transform mark;
    [SerializeField] private Transform hand;
    [SerializeField] private SpriteRenderer tapRing;
    [SerializeField] private Transform ghost;
    [SerializeField] private Transform ghostFeet;
    [SerializeField] private SpriteRenderer dragText;
    [Tooltip("Its place in the scene is also the place of the text of the second move.")]
    [SerializeField] private SpriteRenderer tapText;
    [SerializeField] private SpriteRenderer demoArrow;
    [SerializeField] private SpriteRenderer demoKunai;
    [SerializeField] private SpriteRenderer demoWeb;
    [SerializeField] private SpriteRenderer dim;
    [SerializeField] private float dimAlpha = 0.3f;
    [Tooltip("Size of the mark once the player has touched the screen.")]
    [SerializeField] private float smallMark = 0.55f;
    [Tooltip("A wall step is done when something gets to this height difference.")]
    [SerializeField] private float passDistance = 0.6f;
    [Tooltip("How far the hand drags, in world units.")]
    [SerializeField] private float dragLength = 2.3f;
    [SerializeField] private float arrowDistance = 1.15f;
    [SerializeField] private Color ghostTint = new Color(0.9f, 0.92f, 0.95f, 0.92f);

    // Times of the full demo, in seconds.
    private const float Loop = 4.7f;
    private const float Press1 = 0.3f;
    private const float Release1 = 1.15f;
    private const float Press2 = 2.05f;
    private const float Release2 = 3f;
    private const float Fly = 0.35f;
    private const float DemoEnd = 4f;

    private const float AimLoop = 1.8f;
    private const float TapLoop = 0.9f;

    private Stage room;
    private PlayMechanic mechanic;
    private CharacterView ghostView;
    private Vector3 firstTextPlace;
    private Vector3 secondTextPlace;
    private Vector3 arrowScale;
    private Vector2 start;
    private int step;
    private bool active;
    private bool guiding;
    private bool aiming;
    private HandMode mode;
    private Vector2 aimFrom;
    private Vector2 aimTarget;
    private Vector2 tapPoint;
    private float clock;
    private Vector2 markPoint;
    private float markSize;

    public void Init(GameController game)
    {
        mechanic = game.Mechanic;
        ghostView = game.CreateSkin(CharacterSlot.Player, ghostFeet);
        ghostView.SetTint(ghostTint);
        firstTextPlace = dragText.transform.position;
        secondTextPlace = tapText.transform.position;
        arrowScale = demoArrow.transform.localScale;
    }

    public void Begin(Stage stage, [Bridge.Ref] Vector2 from, bool withHand)
    {
        room = stage;
        start = from;
        step = 0;
        active = stage.GuideCount > 0;
        guiding = false;
        aiming = false;
        markSize = 0f;
        mark.localScale = Vector3.zero;
        SetMode(withHand && active ? HandMode.Full : HandMode.None);
    }

    public void End()
    {
        active = false;
        SetMode(HandMode.None);
    }

    public void SetAiming(bool on)
    {
        aiming = on;
        if (on) SetMode(HandMode.None);
        else guiding = true;
    }

    /// <summary>Hand again: the whole demo at the start, else one drag from where the player is.</summary>
    public void RemindDrag([Bridge.Ref] Vector2 player)
    {
        if (!active || mode != HandMode.None) return;
        if ((player - start).magnitude < 0.7f)
        {
            SetMode(HandMode.Full);
            return;
        }
        aimFrom = player;
        Vector2 enemy = room.GuidePoint(1);
        float t;
        Vector2 n;
        bool blocked = room.Cast(player, enemy - player, new Vector2(0.2f, 0.2f), out t, out n);
        aimTarget = blocked ? room.GuidePoint(0) : enemy;
        SetMode(HandMode.Aim);
    }

    /// <summary>The kunai is out: tap to teleport to it.</summary>
    public void RemindTap([Bridge.Ref] Vector2 kunai)
    {
        if (!active) return;
        tapPoint = kunai;
        if (mode == HandMode.None) SetMode(HandMode.Tap);
    }

    /// <summary>Kunai or flying player went by: a mark on a wall is done when something reaches its height.</summary>
    public void Track([Bridge.Ref] Vector2 point)
    {
        if (!active || step >= room.GuideCount || room.GuideEnemy(step) != null) return;
        if (Mathf.Abs(point.y - room.GuidePoint(step).y) < passDistance) step++;
    }

    private void SetMode(HandMode next)
    {
        mode = next;
        clock = 0f;
        bool on = next != HandMode.None;
        hand.gameObject.SetActive(on);
        tapRing.enabled = on;
        dim.enabled = next == HandMode.Full;
        dim.color = Color.clear;
        ghost.gameObject.SetActive(false);
        demoArrow.enabled = false;
        demoKunai.enabled = false;
        demoWeb.enabled = false;
        dragText.enabled = false;
        tapText.enabled = false;
        if (on) markSize = 0f;
    }

    private void Update()
    {
        if (room == null) return;
        float dt = Mathf.Min(Time.unscaledDeltaTime, 0.1f);
        clock += dt;
        if (mode == HandMode.Full) PlayFull(clock % Loop);
        else if (mode == HandMode.Aim) PlayAim(clock % AimLoop);
        else if (mode == HandMode.Tap) PlayTap(clock % TapLoop);
        else PlayMark(dt);
        float s = Mathf.Max(0f, markSize);
        mark.localScale = new Vector3(s, s, 1f);
        mark.position = new Vector3(markPoint.x, markPoint.y, mark.position.z);
    }

    private void PlayMark(float dt)
    {
        while (step < room.GuideCount && room.GuideEnemy(step) != null && !room.GuideEnemy(step).Alive) step++;
        bool on = active && guiding && step < room.GuideCount;
        if (on && aiming && room.GuideEnemy(step) == null) on = false;
        Vector2 wanted = on ? room.GuidePoint(step) : markPoint;
        bool moved = (wanted - markPoint).magnitude > 0.3f;
        if (on && !moved) markPoint = wanted;
        float target = on && !moved ? smallMark : 0f;
        markSize = Mathf.MoveTowards(markSize, target, dt * 4f);
        if (on && moved && markSize <= 0f) markPoint = wanted;
    }

    // ---------------------------------------------------------------- hand

    private void PlayFull(float t)
    {
        bool kunai = mechanic == PlayMechanic.Kunai;
        Vector2 wall = room.GuidePoint(0);
        Vector2 enemy = room.GuidePoint(1);
        float inside = Mathf.Sign(start.x - wall.x);
        // the kunai bounces off the wall and drops a little, the player clings to it
        Vector2 second = kunai ? wall + new Vector2(inside * 0.35f, -0.3f) : wall;
        Vector2 dir1 = (wall - start).normalized;
        Vector2 dir2 = (enemy - second).normalized;

        float drag1 = Smooth((t - Press1 - 0.15f) / 0.5f);
        float drag2 = Smooth((t - Press2 - 0.25f) / 0.45f);
        Vector2 h = start + dir1 * dragLength * drag1;
        h = Vector2.Lerp(h, second, Smooth((t - Release1 - 0.15f) / 0.6f));
        h += dir2 * dragLength * drag2;
        h = Vector2.Lerp(h, start, Smooth((t - Release2 - 0.6f) / 0.7f));
        MoveHand(h, Mathf.Max(Hold(t, Press1, Release1), Hold(t, Press2, Release2)));

        if (t < Press2) DrawArrow(start, dir1, drag1, t > Press1 + 0.15f && t < Release1);
        else DrawArrow(second, dir2, drag2, t > Press2 + 0.25f && t < Release2);

        if (kunai) PlayKunaiDemo(t, wall, second, enemy, dir1, dir2);
        else PlayKickDemo(t, second, enemy, dir1, dir2);

        // the mark: wall first, then the enemy
        bool atEnemy = t > Press2;
        markPoint = atEnemy ? enemy : wall;
        float hit = atEnemy ? Release2 + Fly : Release1 + Fly;
        float grow = atEnemy ? Mathf.Min(t - Press2, DemoEnd - t) : Mathf.Min(t + 0.05f, hit + 0.25f - t);
        markSize = Mathf.Clamp01(grow / 0.18f) * (1f + 0.2f * Tap(t, hit));

        float firstDrag = Hold(t, Press1 + 0.05f, Release1 + 0.1f);
        float tap = kunai ? Hold(t, Press2 - 0.45f, Press2 + 0.25f) : 0f;
        float secondDrag = Hold(t, Press2 + 0.25f, Release2 + 0.1f);
        dragText.transform.position = t < Press2 ? firstTextPlace : secondTextPlace;
        tapText.transform.position = secondTextPlace;
        ShowText(dragText, Mathf.Max(firstDrag, secondDrag));
        ShowText(tapText, tap);
        dim.color = new Color(0f, 0f, 0f, dimAlpha * Mathf.Clamp01(clock / 0.3f));
    }

    /// <summary>Kunai flies to the wall, the ghost appears on it, a second kunai flies to the enemy.</summary>
    private void PlayKunaiDemo(float t, [Bridge.Ref] Vector2 wall, [Bridge.Ref] Vector2 second, [Bridge.Ref] Vector2 enemy, [Bridge.Ref] Vector2 dir1, [Bridge.Ref] Vector2 dir2)
    {
        bool first = t > Release1 && t < Press2 + 0.05f;
        bool last = t > Release2 && t < DemoEnd;
        demoKunai.enabled = first || last;
        if (first)
        {
            float fall = Mathf.Clamp01((t - Release1 - Fly) / 0.4f);
            Vector2 p = Vector2.Lerp(start, wall, (t - Release1) / Fly);
            PlaceSprite(demoKunai.transform, Vector2.Lerp(p, second, fall), Angle(dir1) + 540f * fall);
        }
        else if (last) PlaceSprite(demoKunai.transform, Vector2.Lerp(second, enemy, (t - Release2) / Fly), Angle(dir2));

        bool shown = t > Press2 + 0.05f && t < DemoEnd;
        ShowGhost(shown);
        if (!shown) return;
        float size = Mathf.Clamp01((t - Press2 - 0.05f) / 0.12f);
        PoseGhost(second, CharacterPose.Air, dir2.x, 0f, -0.6f, size);
    }

    /// <summary>The ghost itself flies feet first to the wall, clings, then kicks the enemy.</summary>
    private void PlayKickDemo(float t, [Bridge.Ref] Vector2 wall, [Bridge.Ref] Vector2 enemy, [Bridge.Ref] Vector2 dir1, [Bridge.Ref] Vector2 dir2)
    {
        bool shown = t > Release1 && t < DemoEnd;
        ShowGhost(shown);
        bool fly1 = shown && t < Release1 + Fly;
        bool fly2 = shown && t > Release2;
        demoWeb.enabled = fly1 || (fly2 && t < Release2 + Fly);
        if (!shown) return;
        if (fly1)
        {
            Vector2 p = Vector2.Lerp(start, wall, (t - Release1) / Fly);
            PoseGhost(p, CharacterPose.Kick, dir1.x, Angle(dir1) + 90f, -0.4f, 1f);
            DrawWeb(p, wall);
        }
        else if (fly2)
        {
            Vector2 p = Vector2.Lerp(wall, enemy - dir2 * 0.7f, (t - Release2) / Fly);
            PoseGhost(p, CharacterPose.Kick, dir2.x, Angle(dir2) + 90f, -0.4f, 1f);
            DrawWeb(p, enemy);
        }
        else PoseGhost(wall, CharacterPose.Wall, dir1.x, 0f, -0.6f, 1f);
    }

    private void PlayAim(float t)
    {
        Vector2 dir = (aimTarget - aimFrom).normalized;
        float drag = Smooth((t - 0.4f) / 0.5f);
        MoveHand(aimFrom + dir * dragLength * drag, Hold(t, 0.25f, 1.25f));
        DrawArrow(aimFrom, dir, drag, t > 0.4f && t < 1.25f);
        markPoint = aimTarget;
        markSize = Mathf.Clamp01(clock / 0.18f) * smallMark;
    }

    private void PlayTap(float t)
    {
        MoveHand(tapPoint, Tap(t, 0.3f));
        // the text stays inside the room, above the kunai
        tapText.transform.position = new Vector3(Mathf.Clamp(tapPoint.x, -1.4f, 1.4f), tapPoint.y + 0.75f, secondTextPlace.z);
        ShowText(tapText, Mathf.Clamp01(clock / 0.2f));
    }

    // ------------------------------------------------------------- helpers

    private void MoveHand([Bridge.Ref] Vector2 point, float press)
    {
        float s = 1f - 0.16f * press;
        hand.localScale = new Vector3(s, s, 1f);
        hand.position = new Vector3(point.x, point.y, hand.position.z);
        float ring = 0.5f + 0.6f * press;
        tapRing.transform.localScale = new Vector3(ring / s, ring / s, 1f);
        tapRing.color = new Color(1f, 1f, 1f, press);
    }

    private void DrawArrow([Bridge.Ref] Vector2 from, [Bridge.Ref] Vector2 direction, float power, bool on)
    {
        demoArrow.enabled = on;
        PlaceSprite(demoArrow.transform, from + direction * arrowDistance, Angle(direction) - 90f);
        demoArrow.transform.localScale = new Vector3(arrowScale.x, arrowScale.y * Mathf.Lerp(0.6f, 1f, power), 1f);
    }

    private void DrawWeb([Bridge.Ref] Vector2 from, [Bridge.Ref] Vector2 to)
    {
        Transform web = demoWeb.transform;
        Vector2 d = to - from;
        PlaceSprite(web, from + d * 0.5f, Angle(d));
        web.localScale = new Vector3(d.magnitude / demoWeb.sprite.bounds.size.x, web.localScale.y, 1f);
    }

    private void ShowGhost(bool on)
    {
        if (ghost.gameObject.activeSelf != on) ghost.gameObject.SetActive(on);
    }

    /// <summary>Same turn and tilt as the real player.</summary>
    private void PoseGhost([Bridge.Ref] Vector2 point, CharacterPose pose, float side, float tilt, float feet, float size)
    {
        ghostView.SetPose(pose);
        ghost.position = new Vector3(point.x, point.y, ghost.position.z);
        ghost.rotation = Quaternion.Euler(0f, 0f, tilt) * Quaternion.Euler(0f, side > 0f ? 140f : 220f, 0f);
        ghost.localScale = new Vector3(size, size, size);
        ghostFeet.localPosition = new Vector3(0f, feet, 0f);
    }

    private static void PlaceSprite(Transform target, [Bridge.Ref] Vector2 point, float angle)
    {
        target.position = new Vector3(point.x, point.y, target.position.z);
        target.rotation = Quaternion.Euler(0f, 0f, angle);
    }

    private static void ShowText(SpriteRenderer text, float alpha)
    {
        text.enabled = alpha > 0f;
        text.color = new Color(1f, 1f, 1f, alpha);
    }

    private static float Angle([Bridge.Ref] Vector2 d)
    {
        return Mathf.Atan2(d.y, d.x) * Mathf.Rad2Deg;
    }

    /// <summary>0 to 1 at from, back to 0 at to.</summary>
    private static float Hold(float t, float from, float to)
    {
        return Mathf.Clamp01((t - from) / 0.12f) * Mathf.Clamp01((to - t) / 0.12f);
    }

    private static float Tap(float t, float at)
    {
        return Mathf.Clamp01(1f - Mathf.Abs(t - at - 0.15f) / 0.15f);
    }

    private static float Smooth(float k)
    {
        k = Mathf.Clamp01(k);
        return k * k * (3f - 2f * k);
    }
}

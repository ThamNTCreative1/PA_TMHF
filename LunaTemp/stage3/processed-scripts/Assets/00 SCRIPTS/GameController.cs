using System.Collections;
using UnityEngine;

/// <summary>Main flow: 3 stages, win / defeat when the clock runs out, hands clicks to LunaController.</summary>
public class GameController : MonoBehaviour
{
    [SerializeField] private LunaController luna;
    [SerializeField] private CharacterLibrary library;
    [SerializeField] private CameraRig cameraRig;
    [SerializeField] private AudioController sound;
    [SerializeField] private FxController fx;
    [SerializeField] private Player player;
    [SerializeField] private Tutorial tutorial;
    [SerializeField] private RetryPanel retryPanel;
    [SerializeField] private TimerView timer;
    [SerializeField] private Stage[] stages;
    [SerializeField] private Wipe wipe;
    [SerializeField] private PopIn headshotText;
    [SerializeField] private PopIn masterText;
    [SerializeField] private PopIn doubleText;
    [Tooltip("Shortest drag, in screen heights.")]
    [SerializeField] private float minDrag = 0.025f;
    [Tooltip("Drag that gives the longest arrow, in screen heights.")]
    [SerializeField] private float longDrag = 0.12f;
    [SerializeField] private float aimTimeScale = 0.12f;
    [SerializeField] private float killTimeScale = 0.3f;
    [SerializeField] private float killSlowTime = 0.35f;
    [SerializeField] private float confettiDelay = 0.9f;
    [SerializeField] private float winDelay = 0.55f;
    [Tooltip("Idle seconds before the hand shows again.")]
    [SerializeField] private float hintDelay = 3f;
    [Tooltip("Kunai only: idle seconds before the hand taps on the thrown kunai.")]
    [SerializeField] private float tapHintDelay = 1f;

    private int index;
    private bool playing;
    private bool holding;
    private Vector2 startPoint;
    private float idle;
    private float slow;

    public Stage Room { get { return stages[index]; } }
    public PlayMechanic Mechanic { get { return luna.GameMechanic; } }

    private void Start()
    {
        for (int i = 0; i < stages.Length; i++) stages[i].Init(this);
        player.Init(this);
        tutorial.Init(this);
        retryPanel.Init(luna, library);
        timer.gameObject.SetActive(luna.LimitTimePlay);
        LoadStage(0);
        playing = true;
    }

    public CharacterView CreateSkin(CharacterSlot slot, Transform parent)
    {
        return library.Create(luna.SkinOf(slot), parent);
    }

    private void LoadStage(int next)
    {
        index = next;
        for (int i = 0; i < stages.Length; i++) stages[i].gameObject.SetActive(i == index);
        player.Place(Room.PlayerStart);
        cameraRig.Snap(Room);
        headshotText.Hide();
        masterText.Hide();
        doubleText.Hide();
        idle = 0f;
        slow = 0f;
        holding = false;
        tutorial.Begin(Room, player.Position, index == 0);
        luna.StageStarted(index);
    }

    private void Update()
    {
        float dt = Mathf.Min(Time.unscaledDeltaTime, 0.1f);
        slow -= dt;
        bool aiming = holding && !player.Resting;
        Time.timeScale = aiming ? aimTimeScale : slow > 0f ? killTimeScale : 1f;
        if (luna.LimitTimePlay) timer.Show(luna.TimeLeft);
        if (!playing) return;
        if (!holding) idle += dt;
        if (player.KunaiOut)
        {
            if (idle > tapHintDelay) tutorial.RemindTap(player.KunaiPosition);
        }
        else if (index == 0 && idle > hintDelay && player.Resting) tutorial.RemindDrag(player.Position);
        if (luna.TimeUp) Lose();
    }

    // ---------------------------------------------------------------- input

    public void PointerDown([Bridge.Ref] Vector2 point)
    {
        if (!playing || holding) return;
        holding = true;
        idle = 0f;
        startPoint = point;
        tutorial.SetAiming(true);
        player.PointerDown();
    }

    public void PointerDrag([Bridge.Ref] Vector2 point)
    {
        if (!playing || !holding) return;
        Vector2 d = point - startPoint;
        if (d.magnitude > minDrag * Screen.height) player.Aim(d.normalized, Mathf.Clamp01(d.magnitude / (longDrag * Screen.height)));
    }

    public void PointerUp()
    {
        if (!holding) return;
        holding = false;
        idle = 0f;
        if (!playing) return;
        tutorial.SetAiming(false);
        player.Release();
    }

    // --------------------------------------------------------------- events

    public void OnThrow()
    {
        if (Mechanic == PlayMechanic.Kunai) sound.PlayThrow();
        else sound.PlayWeb();
    }

    public void OnTeleport([Bridge.Ref] Vector2 from, [Bridge.Ref] Vector2 to)
    {
        fx.Smoke(from);
        fx.Smoke(to);
    }

    public void OnKunaiMove([Bridge.Ref] Vector2 point)
    {
        tutorial.Track(point);
    }

    public void OnPlayerFly([Bridge.Ref] Vector2 point)
    {
        tutorial.Track(point);
    }

    public void OnKunaiWall([Bridge.Ref] Vector2 point)
    {
        fx.Dust(point);
        if (Mechanic == PlayMechanic.Kick) sound.PlayHitWall();
    }

    public void OnExplosion([Bridge.Ref] Vector2 point)
    {
        fx.Explosion(point);
        sound.PlayExplosion();
        cameraRig.Shake(0.28f);
    }

    /// <summary>Enemies and barrels touched by a box. Returns the enemy killed, if any.</summary>
    public Enemy HitAt([Bridge.Ref] Vector2 point, [Bridge.Ref] Vector2 box, [Bridge.Ref] Vector2 direction)
    {
        Enemy killed = HitEnemyAt(point, box, direction);
        Barrel[] barrels = Room.Barrels;
        for (int i = 0; i < barrels.Length; i++)
            if (barrels[i].Active && Stage.Overlap(point, box, barrels[i].Center, barrels[i].Half)) barrels[i].Light(0f);
        return killed;
    }

    public Enemy HitEnemyAt([Bridge.Ref] Vector2 point, [Bridge.Ref] Vector2 box, [Bridge.Ref] Vector2 direction)
    {
        Enemy killed = null;
        Enemy[] enemies = Room.Enemies;
        for (int i = 0; i < enemies.Length; i++)
        {
            if (!playing || !enemies[i].Alive || !Stage.Overlap(point, box, enemies[i].Center, enemies[i].Half)) continue;
            KillEnemy(enemies[i], direction, false);
            killed = enemies[i];
        }
        return killed;
    }

    public void KillEnemy(Enemy enemy, [Bridge.Ref] Vector2 direction, bool blast)
    {
        if (!playing || !enemy.Alive) return;
        enemy.Kill(direction, blast);
        fx.Hit(enemy.Center);
        fx.Soul(enemy.Center);
        if (Mechanic == PlayMechanic.Kunai) sound.PlayKill();
        else sound.PlayKickKill();
        cameraRig.Shake(0.14f);
        slow = killSlowTime;
        bool last = Room.AliveCount() == 0;
        if (Room.Enemies.Length == 1)
        {
            headshotText.Show();
            sound.SayHeadshot();
        }
        else if (!last)
        {
            masterText.Show();
            sound.SayMasterKill();
        }
        else
        {
            masterText.Hide();
            doubleText.Show();
            sound.SayDoubleKill();
        }
        if (!last) return;
        tutorial.End();
        StartCoroutine(WinStage());
    }

    // ----------------------------------------------------------------- flow

    private IEnumerator WinStage()
    {
        playing = false;
        holding = false;
        player.Win();
        yield return new WaitForSecondsRealtime(confettiDelay);
        fx.Confetti();
        yield return new WaitForSecondsRealtime(winDelay);
        headshotText.Hide();
        doubleText.Hide();
        wipe.Cover();
        while (wipe.Moving) yield return null;
        LoadStage(Mathf.Min(index + 1, stages.Length - 1));
        wipe.Reveal();
        while (wipe.Moving) yield return null;
        playing = true;
    }

    private void Lose()
    {
        playing = false;
        holding = false;
        player.CancelAim();
        timer.gameObject.SetActive(false);
        tutorial.End();
        luna.StopMusic();
        sound.PlayFail();
        retryPanel.Show(index);
    }
}

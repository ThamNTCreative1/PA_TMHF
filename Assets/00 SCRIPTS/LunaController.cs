using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

/// <summary>Luna Playworks only: playground settings, music, store buttons, end of time.</summary>
public class LunaController : MonoBehaviour
{
    [LunaPlaygroundField("Mechanic", 1, "Gameplay")] public PlayMechanic GameMechanic = PlayMechanic.Kunai;
    [LunaPlaygroundField("First Click Opens Store At", 2, "Gameplay")] public StoreStage OpenStoreAt = StoreStage.Stage3;
    [LunaPlaygroundField("LimitTimePlay", 3, "Gameplay")] public bool LimitTimePlay = true;
    [LunaPlaygroundField("Time Play", 4, "Gameplay")] public float TimePlay = 30f;

    [LunaPlaygroundField("Player", 1, "Skins")] public PlayerSkin SkinPlayer = PlayerSkin.SpiderMan;
    [LunaPlaygroundField("Stage 1 Enemy", 2, "Skins")] public CharacterSkin SkinStage1 = CharacterSkin.Zombie;
    [LunaPlaygroundField("Stage 2 Enemy Top", 3, "Skins")] public CharacterSkin SkinStage2Top = CharacterSkin.Skeleton;
    [LunaPlaygroundField("Stage 2 Enemy Bottom", 4, "Skins")] public CharacterSkin SkinStage2Bottom = CharacterSkin.Skeleton;
    [LunaPlaygroundField("Stage 3 Boss", 5, "Skins")] public CharacterSkin SkinBoss = CharacterSkin.Dragon;

    [LunaPlaygroundAsset("Background Music", 1, "Audio")] public AudioClip BGM;
    [LunaPlaygroundField("Music Volume", 2, "Audio"), Range(0f, 1f)] public float BGMVolume = 0.6f;

    [SerializeField] private AudioSource musicSource;
    [Tooltip("Every button that opens the store.")]
    [SerializeField] private List<Button> CTA;
    [Tooltip("Transparent full screen store button.")]
    [SerializeField] private GameObject storeZone;

    private float clock;
    private bool ended;

    public float TimeLeft { get { return Mathf.Max(0f, TimePlay - clock); } }
    public bool TimeUp { get { return ended && LimitTimePlay; } }

    private void Awake()
    {
        storeZone.SetActive(false);
    }

    private void Start()
    {
        for (int i = 0; i < CTA.Count; i++) CTA[i].onClick.AddListener(ClickCTA);
        if (BGM != null)
        {
            musicSource.clip = BGM;
            musicSource.loop = true;
            musicSource.volume = BGMVolume;
            musicSource.Play();
        }
    }

    /// <summary>Called when a stage (0, 1, 2) starts: from the chosen stage on, any click opens the store.</summary>
    public void StageStarted(int stage)
    {
        if (stage >= (int)OpenStoreAt) storeZone.SetActive(true);
    }

    public void StopMusic()
    {
        musicSource.Stop();
    }

    public CharacterSkin SkinOf(CharacterSlot slot)
    {
        if (slot == CharacterSlot.Stage1) return SkinStage1;
        if (slot == CharacterSlot.Stage2Top) return SkinStage2Top;
        if (slot == CharacterSlot.Stage2Bottom) return SkinStage2Bottom;
        if (slot == CharacterSlot.Boss) return SkinBoss;
        return (CharacterSkin)(int)SkinPlayer;
    }

    private void ClickCTA()
    {
        Luna.Unity.Playable.InstallFullGame();
    }

    private void Update()
    {
        if (ended) return;
        clock += Mathf.Min(Time.unscaledDeltaTime, 0.1f);
        if (clock < TimePlay) return;
        ended = true;
        Luna.Unity.LifeCycle.GameEnded();
    }
}

using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public enum MarvelDCOption
{
    On,
    Off
}

/// <summary>Luna Playworks only: playground settings, limits, CTA buttons, end card.</summary>
public class LunaController : MonoBehaviour
{
    [LunaPlaygroundAsset("BG Image", 1, "Background")] public Texture2D BGImage;
    [LunaPlaygroundField("Title Text", 1, "Title")] public string TitleText = "Choose your hero";
    [LunaPlaygroundField("Title Color", 2, "Title")] public Color TitleColor = Color.white;
    [LunaPlaygroundField("Title Outline Color", 3, "Title")] public Color TitleOutlineColor = Color.black;
    [LunaPlaygroundAsset("BGM", 1, "Audio")] public AudioClip BGM;
    [LunaPlaygroundField("BGM Volume", 2, "Audio"), Range(0f, 1f)] public float BGMVolume = 0.5f;
    [LunaPlaygroundField("Marvel&DC", 1, "Skin")] public MarvelDCOption MarvelDC = MarvelDCOption.On;
    [LunaPlaygroundField("Limit Click?", 1, "End Card")] public bool LimitClick = true;
    [LunaPlaygroundField("Max Click", 2, "End Card")] public int MaxClick = 10;
    [LunaPlaygroundField("Limit Time Play?", 3, "End Card")] public bool LimitTimePlay = true;
    [LunaPlaygroundField("Time Play", 4, "End Card")] public float TimePlay = 30f;

    [Tooltip("Every button that opens the store.")]
    [SerializeField] private List<Button> CTA;
    [Tooltip("Transparent full screen button.")]
    [SerializeField] private GameObject endCard;

    private int clickCount;

    /// <summary>False: hide every Marvel and DC skin.</summary>
    public bool ShowMarvelDC { get { return MarvelDC == MarvelDCOption.On; } }

    private void Start()
    {
        endCard.SetActive(false);
        for (int i = 0; i < CTA.Count; i++) CTA[i].onClick.AddListener(ClickCTA);
        StartCoroutine(EndAfterTime());
    }

    /// <summary>One skin pick = one click.</summary>
    public void AddClick()
    {
        clickCount++;
        if (LimitClick && clickCount >= MaxClick) ShowEndCard();
    }

    private void ShowEndCard()
    {
        endCard.SetActive(true);
    }

    private void ClickCTA()
    {
        Luna.Unity.Playable.InstallFullGame();
    }

    private IEnumerator EndAfterTime()
    {
        yield return new WaitForSeconds(TimePlay);
        Luna.Unity.LifeCycle.GameEnded();
        if (LimitTimePlay) ShowEndCard();
    }
}

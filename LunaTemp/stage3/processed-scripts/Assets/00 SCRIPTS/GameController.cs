using TMPro;
using UnityEngine;
using UnityEngine.UI;

/// <summary>Choose-skin flow: rarity tabs, skin cards, 3D preview.</summary>
public class GameController : MonoBehaviour
{
    [SerializeField] private LunaController luna;
    [SerializeField] private LayoutController layout;
    [SerializeField] private AudioController sound;
    [SerializeField] private SkinPreview preview;
    [SerializeField] private RawImage background;
    [Tooltip("Line above the 3D model. Text and colors come from LunaController.")]
    [SerializeField] private TextMeshProUGUI title;
    [Tooltip("Order: Common, Rare, Epic.")]
    [SerializeField] private SkinTab[] tabs;
    [SerializeField] private SkinCard[] cards;
    [SerializeField] private int startTab = 2;
    [SerializeField] private SkinCard startCard;
    [Tooltip("First card when Marvel&DC is Off.")]
    [SerializeField] private SkinCard startCardNoMarvelDC;

    private SkinCard selected;

    private void Start()
    {
        for (int i = 0; i < tabs.Length; i++) tabs[i].Init(this, i);
        for (int i = 0; i < cards.Length; i++) cards[i].Init(this);
        title.text = luna.TitleText;
        title.color = luna.TitleColor;
        title.fontMaterial.SetColor("_OutlineColor", luna.TitleOutlineColor);
        background.texture = luna.BGImage;
        layout.FitBackground();
        ShowTab(startTab);
        Select(luna.ShowMarvelDC ? startCard : startCardNoMarvelDC);
    }

    public void OnTabClicked(int index)
    {
        sound.PlayClick();
        ShowTab(index);
    }

    public void OnCardClicked(SkinCard card)
    {
        sound.PlayClick();
        if (card != selected) Select(card);
        preview.HideHint();
        luna.AddClick();
    }

    private void ShowTab(int index)
    {
        for (int i = 0; i < tabs.Length; i++) tabs[i].SetSelected(i == index, luna.ShowMarvelDC);
    }

    private void Select(SkinCard card)
    {
        if (selected != null) selected.SetSelected(false);
        selected = card;
        selected.SetSelected(true);
        preview.Show(card.SkinPrefab);
    }
}

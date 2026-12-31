using System.Collections;
using UnityEngine;
using UnityEngine.UI;

/// <summary>DEFEAT, then the three stages with RETRY on the current one. The button is in LunaController's CTA list.</summary>
public class RetryPanel : MonoBehaviour
{
    [SerializeField] private GameObject content;
    [SerializeField] private PopIn defeat;
    [SerializeField] private Image defeatIcon;
    [SerializeField] private GameObject cardsRoot;
    [SerializeField] private StageCard[] cards;
    [SerializeField] private float defeatTime = 1.1f;
    [SerializeField] private float selectDelay = 0.45f;

    public void Init(LunaController luna, CharacterLibrary library)
    {
        for (int i = 0; i < cards.Length; i++) cards[i].Init(luna, library);
        defeatIcon.sprite = library.IconOf(luna.SkinOf(CharacterSlot.Player));
        content.SetActive(false);
    }

    public void Show(int stage)
    {
        content.SetActive(true);
        StartCoroutine(Play(stage));
    }

    private IEnumerator Play(int stage)
    {
        cardsRoot.SetActive(false);
        defeat.Show();
        yield return new WaitForSecondsRealtime(defeatTime);
        defeat.Hide();
        cardsRoot.SetActive(true);
        for (int i = 0; i < cards.Length; i++) cards[i].Show();
        yield return new WaitForSecondsRealtime(selectDelay);
        cards[stage].Select();
    }
}

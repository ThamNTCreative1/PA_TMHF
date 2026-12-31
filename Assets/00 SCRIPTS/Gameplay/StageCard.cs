using UnityEngine;
using UnityEngine.UI;

/// <summary>Stage thumbnail in the retry panel.</summary>
public class StageCard : MonoBehaviour
{
    [SerializeField] private Image[] enemyIcons;
    [SerializeField] private CharacterSlot[] enemySlots;
    [SerializeField] private Image playerIcon;
    [SerializeField] private GameObject cover;
    [SerializeField] private GameObject selected;
    [SerializeField] private PopIn pop;

    public void Init(LunaController luna, CharacterLibrary library)
    {
        for (int i = 0; i < enemyIcons.Length; i++) enemyIcons[i].sprite = library.IconOf(luna.SkinOf(enemySlots[i]));
        playerIcon.sprite = library.IconOf(luna.SkinOf(CharacterSlot.Player));
    }

    public void Show()
    {
        cover.SetActive(true);
        selected.SetActive(false);
        pop.Show();
    }

    public void Select()
    {
        cover.SetActive(false);
        selected.SetActive(true);
    }
}

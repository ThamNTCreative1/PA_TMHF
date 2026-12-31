using UnityEngine;
using UnityEngine.UI;

public class SkinTab : MonoBehaviour
{
    [SerializeField] private Button button;
    [SerializeField] private GameObject normal;
    [SerializeField] private GameObject highlight;
    [Tooltip("Card list shown while this tab is open.")]
    [SerializeField] private GameObject list;
    [Tooltip("Shown instead when Marvel&DC is Off. Same object as List if the tab has no such skin.")]
    [SerializeField] private GameObject listNoMarvelDC;

    private GameController game;
    private int index;

    public void Init(GameController owner, int tabIndex)
    {
        game = owner;
        index = tabIndex;
        button.onClick.AddListener(OnClick);
    }

    public void SetSelected(bool value, bool showMarvelDC)
    {
        normal.SetActive(!value);
        highlight.SetActive(value);
        list.SetActive(false);
        listNoMarvelDC.SetActive(false);
        if (value) (showMarvelDC ? list : listNoMarvelDC).SetActive(true);
    }

    private void OnClick()
    {
        game.OnTabClicked(index);
    }
}

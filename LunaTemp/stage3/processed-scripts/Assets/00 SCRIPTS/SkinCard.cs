using UnityEngine;
using UnityEngine.UI;

public class SkinCard : MonoBehaviour
{
    [SerializeField] private Button button;
    [SerializeField] private RectTransform visual;
    [SerializeField] private GameObject selectedFrame;
    [SerializeField] private GameObject skinPrefab;
    [SerializeField] private float selectedScale = 1.12f;

    private GameController game;

    public GameObject SkinPrefab { get { return skinPrefab; } }

    public void Init(GameController owner)
    {
        game = owner;
        button.onClick.AddListener(OnClick);
        SetSelected(false);
    }

    public void SetSelected(bool value)
    {
        selectedFrame.SetActive(value);
        visual.localScale = Vector3.one * (value ? selectedScale : 1f);
        if (value) transform.SetAsLastSibling();
    }

    private void OnClick()
    {
        game.OnCardClicked(this);
    }
}

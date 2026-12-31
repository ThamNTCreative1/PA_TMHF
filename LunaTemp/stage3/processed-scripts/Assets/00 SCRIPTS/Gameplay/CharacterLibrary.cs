using UnityEngine;

/// <summary>All skins, in the order of CharacterSkin.</summary>
public class CharacterLibrary : MonoBehaviour
{
    [SerializeField] private CharacterView[] prefabs;
    [Tooltip("Same order as Prefabs. Kept here: Luna can not read the fields of a prefab before it is instantiated.")]
    [SerializeField] private Sprite[] icons;

    public CharacterView Create(CharacterSkin skin, Transform parent)
    {
        CharacterView view = Instantiate(prefabs[(int)skin], parent);
        view.transform.localPosition = Vector3.zero;
        view.transform.localRotation = Quaternion.identity;
        view.transform.localScale = Vector3.one;
        return view;
    }

    public Sprite IconOf(CharacterSkin skin)
    {
        return icons[(int)skin];
    }
}

using System.Collections.Generic;
using UnityEngine;
using UnityEngine.EventSystems;

/// <summary>Shows the chosen skin and turns it when the player drags over the preview zone.</summary>
public class SkinPreview : MonoBehaviour, IPointerDownHandler, IDragHandler
{
    [SerializeField] private Transform pivot;
    [SerializeField] private RectTransform hint;
    [SerializeField] private float frontAngle = 180f;
    [Tooltip("Degrees turned by a drag across the shorter screen side.")]
    [SerializeField] private float degreesPerScreen = 360f;
    [SerializeField] private float popTime = 0.25f;
    [SerializeField] private float hintDistance = 170f;
    [SerializeField] private float hintSpeed = 2.5f;

    private readonly List<GameObject> prefabs = new List<GameObject>();
    private readonly List<GameObject> models = new List<GameObject>();
    private GameObject current;
    private float angle;
    private float popTimer;
    private bool hintActive = true;
    private Vector2 hintOrigin;

    private void Awake()
    {
        hintOrigin = hint.anchoredPosition;
    }

    public void Show(GameObject prefab)
    {
        if (current != null) current.SetActive(false);
        int index = prefabs.IndexOf(prefab);
        if (index < 0)
        {
            index = prefabs.Count;
            GameObject model = Instantiate(prefab, pivot);
            model.transform.localPosition = Vector3.zero;
            model.transform.localRotation = Quaternion.identity;
            prefabs.Add(prefab);
            models.Add(model);
        }
        current = models[index];
        current.SetActive(true);
        popTimer = 0f;
        angle = frontAngle;
        Apply();
    }

    public void HideHint()
    {
        hintActive = false;
        hint.gameObject.SetActive(false);
    }

    public void OnPointerDown(PointerEventData eventData)
    {
        HideHint();
    }

    public void OnDrag(PointerEventData eventData)
    {
        angle -= eventData.delta.x / Mathf.Min(Screen.width, Screen.height) * degreesPerScreen;
        Apply();
    }

    private void Update()
    {
        if (popTimer < popTime)
        {
            popTimer += Time.deltaTime;
            Apply();
        }
        if (hintActive)
            hint.anchoredPosition = hintOrigin + new Vector2(Mathf.Sin(Time.time * hintSpeed) * hintDistance, 0f);
    }

    private void Apply()
    {
        float t = Mathf.Clamp01(popTimer / popTime);
        float scale = Mathf.Lerp(0.8f, 1f, t) + Mathf.Sin(t * Mathf.PI) * 0.08f;
        pivot.localScale = Vector3.one * scale;
        pivot.localRotation = Quaternion.Euler(0f, angle, 0f);
    }
}

using UnityEngine;

/// <summary>Fits camera and UI slots to the screen, portrait and landscape.</summary>
public class LayoutController : MonoBehaviour
{
    [SerializeField] private Camera cam;
    [Tooltip("World width that must always be visible.")]
    [SerializeField] private float minWidth = 6.3f;
    [Tooltip("World height that must always be visible.")]
    [SerializeField] private float minHeight = 7.4f;
    [Tooltip("Confetti cannons, kept at the bottom corners of the screen.")]
    [SerializeField] private Transform leftCorner;
    [SerializeField] private Transform rightCorner;
    [Tooltip("Same order in the three lists.")]
    [SerializeField] private RectTransform[] targets;
    [SerializeField] private RectTransform[] portraitSlots;
    [SerializeField] private RectTransform[] landscapeSlots;

    [Tooltip("Parent of Landscape Slots, made smaller when the row is wider than the screen.")]
    [SerializeField] private RectTransform landscapeRoot;
    [Tooltip("Width of the row of cards with its margins, in canvas units.")]
    [SerializeField] private float landscapeRowWidth = 2760f;
    [Tooltip("Reference resolution of the Canvas Scaler (Expand).")]
    [SerializeField] private Vector2 canvasSize = new Vector2(1080f, 1920f);
    [Tooltip("World height that must be visible to use the portrait places.")]
    [SerializeField] private float tallHeight = 10.2f;
    [Tooltip("Shown in portrait only.")]
    [SerializeField] private GameObject[] portraitOnly;
    [Tooltip("World objects with another place in landscape. Same order in the three lists.")]
    [SerializeField] private Transform[] places;
    [SerializeField] private Transform[] portraitPlaces;
    [SerializeField] private Transform[] landscapePlaces;

    [Header("Clock and kill texts, kept at the top of the room")]
    [SerializeField] private CameraRig cameraRig;
    [Tooltip("Full screen parent, moved down to the ceiling of the room.")]
    [SerializeField] private RectTransform roomTop;
    [SerializeField] private RectTransform timer;
    [Tooltip("Parent of the kill texts, always under the clock.")]
    [SerializeField] private RectTransform killTexts;
    [Tooltip("Canvas units per world unit where the clock has its scene size.")]
    [SerializeField] private float baseUnits = 171.4f;

    private float units;
    private int width;
    private int height;

    private void Awake()
    {
        Apply();
    }

    private void Update()
    {
        if (Screen.width != width || Screen.height != height) Apply();
    }

    private void LateUpdate()
    {
        roomTop.anchoredPosition = new Vector2(0f, -cameraRig.SpaceAboveRoom * units);
    }

    private void Apply()
    {
        width = Screen.width;
        height = Screen.height;
        if (width <= 0 || height <= 0) return;
        float aspect = width / (float)height;
        float size = Mathf.Max(minHeight, minWidth / aspect) * 0.5f;
        cam.orthographicSize = size;
        leftCorner.localPosition = new Vector3(-size * aspect, -size, leftCorner.localPosition.z);
        rightCorner.localPosition = new Vector3(size * aspect, -size, rightCorner.localPosition.z);
        bool landscape = width > height;
        bool tall = size * 2f >= tallHeight;
        float canvasWidth = width / Mathf.Min(width / canvasSize.x, height / canvasSize.y);
        float fit = Mathf.Min(1f, canvasWidth / landscapeRowWidth);
        landscapeRoot.localScale = new Vector3(fit, fit, 1f);
        // same size against the room on every screen
        units = height / Mathf.Min(width / canvasSize.x, height / canvasSize.y) / (size * 2f);
        float timerScale = units / baseUnits;
        timer.localScale = new Vector3(timerScale, timerScale, 1f);
        killTexts.anchoredPosition = new Vector2(0f, -timer.sizeDelta.y * (timerScale - 1f));
        for (int i = 0; i < portraitOnly.Length; i++) portraitOnly[i].SetActive(tall);
        for (int i = 0; i < places.Length; i++) places[i].position = tall ? portraitPlaces[i].position : landscapePlaces[i].position;
        RectTransform[] slots = landscape ? landscapeSlots : portraitSlots;
        for (int i = 0; i < targets.Length; i++)
        {
            targets[i].SetParent(slots[i], false);
            targets[i].anchorMin = Vector2.zero;
            targets[i].anchorMax = Vector2.one;
            targets[i].offsetMin = Vector2.zero;
            targets[i].offsetMax = Vector2.zero;
        }
    }
}

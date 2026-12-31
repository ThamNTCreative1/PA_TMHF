using System;
using UnityEngine;
using UnityEngine.UI;

/// <summary>Fits every panel into its portrait or landscape slot. Move the slots in the scene to change the layout.</summary>
public class LayoutController : MonoBehaviour
{
    [Serializable]
    public class Item
    {
        public RectTransform target;
        public RectTransform portraitSlot;
        public RectTransform landscapeSlot;
        [Tooltip("On: resize to the slot. Off: keep the size and scale to fit inside the slot.")]
        public bool stretch;
    }

    [SerializeField] private Item[] items;
    [Tooltip("Root rect of the canvas: gives the screen size.")]
    [SerializeField] private RectTransform screenRect;
    [Tooltip("Picture behind the 3D model. Its area comes from its slots in Items.")]
    [SerializeField] private RawImage background;
    [Header("3D model")]
    [SerializeField] private Transform modelStage;
    [Tooltip("UI point where the feet of the model stand.")]
    [SerializeField] private RectTransform feetAnchor;
    [SerializeField] private float modelDepth = 10f;
    [Tooltip("UI units per model unit.")]
    [SerializeField] private float modelScale = 300f;

    private Vector2 lastSize;

    private void LateUpdate()
    {
        Rect screen = screenRect.rect;
        Vector2 size = new Vector2(screen.width, screen.height);
        if (size == lastSize) return;
        lastSize = size;
        Fit();
    }

    [ContextMenu("Fit")]
    public void Fit()
    {
        Rect screen = screenRect.rect;
        bool landscape = screen.width > screen.height;
        for (int i = 0; i < items.Length; i++)
        {
            Item item = items[i];
            RectTransform slot = landscape ? item.landscapeSlot : item.portraitSlot;
            Rect area = slot.rect;
            item.target.position = slot.TransformPoint(area.center);
            if (item.stretch)
            {
                item.target.sizeDelta = new Vector2(area.width, area.height);
                continue;
            }
            Vector2 design = item.target.sizeDelta;
            float scale = Mathf.Min(area.width / design.x, area.height / design.y);
            item.target.localScale = new Vector3(scale, scale, 1f);
        }

        Vector3 feet = feetAnchor.position;
        modelStage.position = new Vector3(feet.x, feet.y, modelDepth);
        modelStage.localScale = Vector3.one * (feetAnchor.lossyScale.x * modelScale);
        FitBackground();
    }

    /// <summary>Covers the preview area without stretching the picture.</summary>
    public void FitBackground()
    {
        Texture texture = background.texture;
        Rect area = background.rectTransform.rect;
        if (texture == null || area.height <= 0f) return;
        float ratio = (area.width / area.height) / ((float)texture.width / texture.height);
        float w = Mathf.Min(1f, ratio);
        float h = Mathf.Min(1f, 1f / ratio);
        background.uvRect = new Rect((1f - w) * 0.5f, (1f - h) * 0.5f, w, h);
    }
}

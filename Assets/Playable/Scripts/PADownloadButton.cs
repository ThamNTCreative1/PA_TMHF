using System.Collections.Generic;
using UnityEngine;

namespace PA
{
    // HUD download button (top-right): static (no idle pulse), blocks gameplay input under it.
    public class PADownloadButton : MonoBehaviour
    {
        static readonly List<RectTransform> Active = new List<RectTransform>();

        public float pulseScale = 0.06f;
        public float pulseSpeed = 4f;

        RectTransform _rt;
        Vector3 _baseScale;

        void Awake()
        {
            _rt = transform as RectTransform;
            _baseScale = transform.localScale;
        }

        void OnEnable() { if (_rt != null && !Active.Contains(_rt)) Active.Add(_rt); }
        void OnDisable() { Active.Remove(_rt); }

        public static bool IsOver(Vector2 screenPos)
        {
            for (int i = 0; i < Active.Count; i++)
            {
                var r = Active[i];
                if (r != null && r.gameObject.activeInHierarchy && RectTransformUtility.RectangleContainsScreenPoint(r, screenPos, null))
                    return true;
            }
            return false;
        }
    }
}

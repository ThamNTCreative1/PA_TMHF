using UnityEngine;

/// <summary>Soft breathing scale for the call-to-action button.</summary>
public class PulseScale : MonoBehaviour
{
    [SerializeField] private float amount = 0.06f;
    [SerializeField] private float speed = 5f;

    private void Update()
    {
        transform.localScale = Vector3.one * (1f + Mathf.Sin(Time.time * speed) * amount);
    }
}

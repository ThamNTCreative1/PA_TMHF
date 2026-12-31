using UnityEngine;

/// <summary>Pops up with a small bounce, then keeps pulsing.</summary>
public class PopIn : MonoBehaviour
{
    [SerializeField] private float time = 0.3f;
    [SerializeField] private float pulse = 0.04f;
    [SerializeField] private float pulseSpeed = 6f;
    [Tooltip("Shrinks away after this many seconds, 0 = stays.")]
    [SerializeField] private float stay = 0f;

    private float t;

    public void Show()
    {
        t = 0f;
        transform.localScale = Vector3.zero;
        gameObject.SetActive(true);
    }

    public void Hide()
    {
        gameObject.SetActive(false);
    }

    private void Update()
    {
        t += Mathf.Min(Time.unscaledDeltaTime, 0.1f);
        float k = Mathf.Clamp01(t / time) - 1f;
        float s = 1f + k * k * k * 2.7f + k * k * 1.7f;
        if (t > time) s += Mathf.Sin((t - time) * pulseSpeed) * pulse;
        if (stay > 0f && t > stay)
        {
            s *= Mathf.Clamp01(1f - (t - stay) / 0.2f);
            if (s <= 0f) Hide();
        }
        transform.localScale = new Vector3(s, s, 1f);
    }
}

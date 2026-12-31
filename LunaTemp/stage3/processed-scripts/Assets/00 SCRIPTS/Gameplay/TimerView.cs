using UnityEngine;
using UnityEngine.UI;

/// <summary>Countdown on the screen, two digits. Red and beating for the last seconds.</summary>
public class TimerView : MonoBehaviour
{
    [SerializeField] private Image tens;
    [SerializeField] private Image ones;
    [Tooltip("0 to 9.")]
    [SerializeField] private Sprite[] digits;
    [SerializeField] private Transform beat;
    [SerializeField] private float lastSeconds = 5f;
    [SerializeField] private Color normalColor = Color.white;
    [SerializeField] private Color lastColor = new Color(1f, 0.25f, 0.2f);

    private int shown = -1;

    public void Show(float seconds)
    {
        bool last = seconds <= lastSeconds;
        float s = last && seconds > 0f ? 1f + 0.18f * Mathf.Clamp01(1f - (Mathf.Ceil(seconds) - seconds) / 0.35f) : 1f;
        beat.localScale = new Vector3(s, s, 1f);
        int n = Mathf.Clamp(Mathf.CeilToInt(seconds), 0, 99);
        if (n == shown) return;
        shown = n;
        tens.sprite = digits[n / 10];
        ones.sprite = digits[n % 10];
        tens.color = last ? lastColor : normalColor;
        ones.color = tens.color;
    }
}

using UnityEngine;

/// <summary>Black spiky band that crosses the screen between two stages. Child of the camera, drawn under the confetti.
/// Driven by Update: Luna hangs on coroutines nested in coroutines.</summary>
public class Wipe : MonoBehaviour
{
    private enum Phase { None, Cover, Covered, Hold, Leave }

    [SerializeField] private Camera cam;
    [Tooltip("Built for a 1 x 1 screen: black centre 1.3 wide, spikes 0.7 on both sides.")]
    [SerializeField] private Transform body;
    [SerializeField] private float coverTime = 0.3f;
    [SerializeField] private float holdTime = 0.2f;

    private const float Outside = 1.9f;
    private const float Covering = 0.14f;

    private Phase phase;
    private float t;

    /// <summary>False when the screen is fully black after Cover, or fully clear after Reveal.</summary>
    public bool Moving { get { return phase != Phase.None && phase != Phase.Covered; } }

    private void Awake()
    {
        body.gameObject.SetActive(false);
    }

    public void Cover()
    {
        phase = Phase.Cover;
        t = 0f;
        Place(-Outside);
        body.gameObject.SetActive(true);
    }

    public void Reveal()
    {
        phase = Phase.Hold;
        t = 0f;
    }

    private void Update()
    {
        if (!Moving) return;
        t = Mathf.Min(1f, t + Mathf.Min(Time.unscaledDeltaTime, 0.1f) / (phase == Phase.Hold ? holdTime : coverTime));
        if (phase == Phase.Cover) Place(Mathf.Lerp(-Outside, -Covering, t));
        else if (phase == Phase.Hold) Place(Mathf.Lerp(-Covering, Covering, t));
        else Place(Mathf.Lerp(Covering, Outside, t));
        if (t < 1f) return;
        t = 0f;
        if (phase == Phase.Cover) phase = Phase.Covered;
        else if (phase == Phase.Hold) phase = Phase.Leave;
        else
        {
            phase = Phase.None;
            body.gameObject.SetActive(false);
        }
    }

    private void Place(float x)
    {
        float height = cam.orthographicSize * 2f;
        float width = height * cam.aspect;
        body.localScale = new Vector3(width, height, 1f);
        body.localPosition = new Vector3(x * width, 0f, body.localPosition.z);
    }
}

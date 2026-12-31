using UnityEngine;

/// <summary>Follows the player up and down inside the room, and shakes.</summary>
public class CameraRig : MonoBehaviour
{
    [SerializeField] private Camera cam;
    [SerializeField] private Transform target;
    [SerializeField] private float lookUp = 1.2f;
    [Tooltip("Wall visible under the floor, part of the screen height.")]
    [SerializeField] private float marginBelow = 0.16f;
    [Tooltip("Wall visible over the ceiling, part of the screen height.")]
    [SerializeField] private float marginAbove = 0.09f;
    [SerializeField] private float follow = 5f;

    private Stage room;
    private float y;
    private float shake;

    /// <summary>World height on the screen over the ceiling of the room, without the shake. 0 when the ceiling is off screen.</summary>
    public float SpaceAboveRoom
    {
        get { return room == null ? 0f : Mathf.Max(0f, y + cam.orthographicSize - room.Height); }
    }

    public void Snap(Stage stage)
    {
        room = stage;
        cam.backgroundColor = stage.CameraColor;
        y = Wanted();
        shake = 0f;
    }

    public void Shake(float power)
    {
        shake = Mathf.Max(shake, power);
    }

    private float Wanted()
    {
        float size = cam.orthographicSize;
        float low = size - marginBelow * size * 2f;
        float high = room.Height + marginAbove * size * 2f - size;
        if (low > high) return low;
        return Mathf.Clamp(target.position.y + lookUp, low, high);
    }

    private void LateUpdate()
    {
        if (room == null) return;
        float dt = Mathf.Min(Time.unscaledDeltaTime, 0.1f);
        y = Mathf.Lerp(y, Wanted(), 1f - Mathf.Exp(-follow * dt));
        shake = Mathf.MoveTowards(shake, 0f, dt * 0.7f);
        float a = Time.unscaledTime * 60f;
        transform.position = new Vector3(Mathf.Sin(a) * shake, y + Mathf.Sin(a * 1.3f) * shake, transform.position.z);
    }
}

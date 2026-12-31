using UnityEngine;

/// <summary>Moves up and down around its start position.</summary>
public class Bob : MonoBehaviour
{
    [SerializeField] private Vector3 offset = new Vector3(0f, 0.2f, 0f);
    [SerializeField] private float speed = 5f;

    private Vector3 start;

    private void Awake()
    {
        start = transform.localPosition;
    }

    private void Update()
    {
        transform.localPosition = start + offset * Mathf.Sin(Time.unscaledTime * speed);
    }
}

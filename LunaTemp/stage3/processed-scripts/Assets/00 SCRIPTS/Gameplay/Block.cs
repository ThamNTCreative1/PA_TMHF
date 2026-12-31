using UnityEngine;

/// <summary>Solid rectangle: position = centre, local scale = size.</summary>
public class Block : MonoBehaviour
{
    public Vector2 Center { get { return transform.position; } }
    public Vector2 Half { get { return transform.lossyScale * 0.5f; } }
}

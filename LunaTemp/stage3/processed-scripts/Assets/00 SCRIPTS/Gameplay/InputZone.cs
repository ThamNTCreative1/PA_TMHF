using UnityEngine;
using UnityEngine.EventSystems;

/// <summary>Full screen touch area.</summary>
public class InputZone : MonoBehaviour, IPointerDownHandler, IDragHandler, IPointerUpHandler
{
    [SerializeField] private GameController game;

    public void OnPointerDown(PointerEventData data) { game.PointerDown(data.position); }
    public void OnDrag(PointerEventData data) { game.PointerDrag(data.position); }
    public void OnPointerUp(PointerEventData data) { game.PointerUp(); }
}

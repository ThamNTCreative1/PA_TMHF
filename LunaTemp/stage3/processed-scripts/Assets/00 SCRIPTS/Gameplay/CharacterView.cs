using UnityEngine;

/// <summary>Visual of one skin. Forward of the root = +Z, whatever way the model was built.</summary>
public class CharacterView : MonoBehaviour
{
    [SerializeField] private Animator animator;
    [SerializeField] private SkinnedMeshRenderer body;
    [Tooltip("Human rig: has every pose. Monsters only have Idle.")]
    [SerializeField] private bool hasPoses;

    public void SetPose(CharacterPose pose)
    {
        if (hasPoses) animator.SetInteger("Pose", (int)pose);
    }

    /// <summary>Alpha = how much of the tint covers the texture.</summary>
    public void SetTint([Bridge.Ref] Color tint)
    {
        body.material.SetColor("_Tint", tint);
    }

    public void StopAnimation()
    {
        animator.enabled = false;
    }
}

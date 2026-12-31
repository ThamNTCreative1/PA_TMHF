using UnityEngine;

namespace PA
{
    /// SpiderMan shown on the end card (rendered by its own camera into a RenderTexture).
    /// Same ground pose as in gameplay: Ground Idle, TMHF PlayerVisualRoot = identity.
    public class PAEndCardActor : MonoBehaviour
    {
        public Animator animator;
        public string idleState = "Ground Idle";

        void OnEnable()
        {
            if (animator == null) animator = GetComponentInChildren<Animator>();
            if (animator != null)
            {
                animator.applyRootMotion = false;
                animator.updateMode = AnimatorUpdateMode.UnscaledTime;
                animator.Play(Animator.StringToHash(idleState), 0, 0f);
            }
        }

        void LateUpdate()
        {
            // keep the animated model root at its authored pose (same as PAPlayer)
            if (animator == null) return;
            var m = animator.transform;
            m.localPosition = Vector3.zero;
            m.localRotation = Quaternion.Euler(0f, 180f, 0f);
        }
    }
}

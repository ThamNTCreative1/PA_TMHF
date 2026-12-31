using UnityEngine;

namespace PA
{
    /// Swallows animation events authored for the original TMHF scripts.
    public class PAAnimEventSink : MonoBehaviour
    {
        public void OnAnimationEvent(AnimationEvent e) { }
        public void OnAnimationHit(AnimationEvent e) { }
        public void OnBoosterRelease(AnimationEvent e) { }
    }
}

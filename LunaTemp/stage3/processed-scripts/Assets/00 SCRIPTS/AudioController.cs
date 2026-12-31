using System.Collections;
using UnityEngine;

/// <summary>Sound effects. Same moments as the reference: throw, hit, voice half a second after the hit, fail.</summary>
public class AudioController : MonoBehaviour
{
    [SerializeField] private AudioSource source;
    [Tooltip("Announcer only: a new voice cuts the one before.")]
    [SerializeField] private AudioSource voiceSource;
    [SerializeField] private AudioClip throwClip;
    [Tooltip("Kick only.")]
    [SerializeField] private AudioClip webClip;
    [Tooltip("Kick only: the player lands on a wall or a floor.")]
    [SerializeField] private AudioClip hitWallClip;
    [SerializeField, Range(0f, 1f)] private float hitWallVolume = 0.5f;
    [SerializeField] private AudioClip killClip;
    [SerializeField] private AudioClip kickKillClip;
    [SerializeField] private AudioClip explosionClip;
    [SerializeField] private AudioClip failClip;
    [SerializeField] private AudioClip headshotVoice;
    [SerializeField] private AudioClip masterKillVoice;
    [SerializeField] private AudioClip doubleKillVoice;
    [Tooltip("Seconds between the hit and the voice.")]
    [SerializeField] private float voiceDelay = 0.5f;

    private Coroutine voice;

    public void PlayThrow() { source.PlayOneShot(throwClip); }
    public void PlayWeb() { source.PlayOneShot(webClip); }
    public void PlayHitWall() { source.PlayOneShot(hitWallClip, hitWallVolume); }
    public void PlayKill() { source.PlayOneShot(killClip); }
    public void PlayKickKill() { source.PlayOneShot(kickKillClip); }
    public void PlayExplosion() { source.PlayOneShot(explosionClip); }
    public void PlayFail() { source.PlayOneShot(failClip); }

    public void SayHeadshot() { Say(headshotVoice); }
    public void SayMasterKill() { Say(masterKillVoice); }
    public void SayDoubleKill() { Say(doubleKillVoice); }

    private void Say(AudioClip clip)
    {
        if (voice != null) StopCoroutine(voice);
        voice = StartCoroutine(SayLater(clip));
    }

    private IEnumerator SayLater(AudioClip clip)
    {
        yield return new WaitForSecondsRealtime(voiceDelay);
        voiceSource.clip = clip;
        voiceSource.Play();
        voice = null;
    }
}

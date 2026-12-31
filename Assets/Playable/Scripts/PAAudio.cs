using UnityEngine;

namespace PA
{
    public class PAAudio : MonoBehaviour
    {
        public static PAAudio I;

        public AudioSource music;
        public AudioSource sfx;

        public AudioClip bgm, click, win, fail;
        public AudioClip[] shoot, attach, enemyHurt, enemyKill;
        public AudioClip alert, swipe, wallAttach, playerHurt, playerDeath, arrowShot, doubleKill, tripleKill, land;

        void Awake() { I = this; }

        void Start()
        {
            var lc = LunaController.I;
            if (lc != null && lc.bgm != null) bgm = lc.bgm;   // Luna playground BGM
            if (music != null && bgm != null)
            {
                music.clip = bgm;
                music.loop = true;
                music.volume = 0.45f;
                music.Play();
            }
        }

        public static void Play(AudioClip clip, float volume = 1f)
        {
            if (I == null || clip == null || I.sfx == null) return;
            I.sfx.PlayOneShot(clip, volume);
        }

        public static void PlayRandom(AudioClip[] clips, float volume = 1f)
        {
            if (clips == null || clips.Length == 0) return;
            Play(clips[Random.Range(0, clips.Length)], volume);
        }
    }
}

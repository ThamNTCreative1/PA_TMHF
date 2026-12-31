using UnityEngine;

public class AudioController : MonoBehaviour
{
    [SerializeField] private LunaController luna;
    [Tooltip("Clip and volume come from LunaController.")]
    [SerializeField] private AudioSource music;
    [SerializeField] private AudioSource sfx;
    [SerializeField] private AudioClip click;

    private void Start()
    {
        music.clip = luna.BGM;
        music.volume = luna.BGMVolume;
        if (luna.BGM != null) music.Play();
    }

    public void PlayClick()
    {
        sfx.PlayOneShot(click);
    }
}

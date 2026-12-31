using UnityEngine;

/// <summary>Particle effects, all placed in the scene and reused.</summary>
public class FxController : MonoBehaviour
{
    [SerializeField] private ParticleSystem[] explosions;
    [SerializeField] private ParticleSystem[] hits;
    [SerializeField] private ParticleSystem[] smokes;
    [SerializeField] private ParticleSystem[] dusts;
    [Tooltip("Purple smoke of a killed enemy.")]
    [SerializeField] private ParticleSystem[] souls;
    [SerializeField] private ParticleSystem[] confetti;

    private int explosionIndex;
    private int hitIndex;
    private int smokeIndex;
    private int dustIndex;
    private int soulIndex;

    public void Explosion([Bridge.Ref] Vector2 p) { explosionIndex = Play(explosions, explosionIndex, p); }
    public void Hit([Bridge.Ref] Vector2 p) { hitIndex = Play(hits, hitIndex, p); }
    public void Smoke([Bridge.Ref] Vector2 p) { smokeIndex = Play(smokes, smokeIndex, p); }
    public void Soul([Bridge.Ref] Vector2 p) { soulIndex = Play(souls, soulIndex, p); }
    public void Dust([Bridge.Ref] Vector2 p) { dustIndex = Play(dusts, dustIndex, p); }

    public void Confetti()
    {
        for (int i = 0; i < confetti.Length; i++) confetti[i].Play();
    }

    private static int Play(ParticleSystem[] list, int i, [Bridge.Ref] Vector2 p)
    {
        list[i].transform.position = new Vector3(p.x, p.y, list[i].transform.position.z);
        list[i].Play();
        return (i + 1) % list.Length;
    }
}

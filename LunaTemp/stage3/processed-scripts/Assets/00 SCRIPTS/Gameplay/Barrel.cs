using UnityEngine;

/// <summary>Explodes when hit: kills enemies around it and sets off other barrels.</summary>
public class Barrel : MonoBehaviour
{
    [SerializeField] private Vector2 half = new Vector2(0.3f, 0.36f);
    [SerializeField] private float radius = 1.7f;
    [SerializeField] private float chainDelay = 0.12f;

    private GameController game;
    private Stage stage;
    private float fuse = -1f;

    public bool Active { get { return gameObject.activeSelf && fuse < 0f; } }
    public Vector2 Center { get { return transform.position; } }
    public Vector2 Half { get { return half; } }

    public void Init(GameController owner, Stage room)
    {
        game = owner;
        stage = room;
    }

    public void Light(float delay)
    {
        if (Active) fuse = delay;
    }

    private void Update()
    {
        if (fuse < 0f) return;
        fuse -= Time.deltaTime;
        if (fuse > 0f) return;
        fuse = 0f;
        Explode();
    }

    private void Explode()
    {
        game.OnExplosion(Center);
        Enemy[] enemies = stage.Enemies;
        for (int i = 0; i < enemies.Length; i++)
        {
            Vector2 d = enemies[i].Center - Center;
            if (enemies[i].Alive && d.magnitude < radius) game.KillEnemy(enemies[i], d, true);
        }
        Barrel[] others = stage.Barrels;
        for (int i = 0; i < others.Length; i++)
            if (others[i] != this && (others[i].Center - Center).magnitude < radius) others[i].Light(chainDelay);
        gameObject.SetActive(false);
    }
}

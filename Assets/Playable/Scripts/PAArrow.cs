using UnityEngine;

namespace PA
{
    public class PAArrow : MonoBehaviour
    {
        Vector3 _dir;
        float _speed;
        float _life = 3f;
        int _mapMask;

        public void Launch(Vector3 dir, float speed)
        {
            _dir = dir.normalized;
            _speed = speed;
            _mapMask = 1 << 6;
            float ang = Mathf.Atan2(_dir.y, _dir.x) * Mathf.Rad2Deg;
            transform.rotation = Quaternion.Euler(0f, 0f, ang);
        }

        void Update()
        {
            float step = _speed * Time.deltaTime;
            RaycastHit hit;
            if (Physics.Raycast(transform.position, _dir, out hit, step, _mapMask))
            {
                Destroy(gameObject);
                return;
            }
            transform.position += _dir * step;

            var p = PAGame.I != null ? PAGame.I.Player : null;
            if (p != null && p.IsAlive && Vector3.Distance(p.Center, transform.position) < 0.45f)
            {
                p.TakeHit(_dir);
                Destroy(gameObject);
                return;
            }

            _life -= Time.deltaTime;
            if (_life <= 0f) Destroy(gameObject);
        }
    }
}

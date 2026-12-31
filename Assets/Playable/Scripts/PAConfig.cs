using System;
using UnityEngine;

namespace PA
{
    [Serializable]
    public class PAEnemyCfg
    {
        public string name;
        public bool ranged;
        public float x, y;
        public int hp = 3;
        public bool faceRight;
        public float moveSpeed;
        public float patrolDistance;
        public bool patrolEnabled;
        public float patrolWait = 1.5f;
        public float detectionRange = 1f;
        public float detectionDelay = 1f;
        public float attackCooldown = 2f;
        public float detectionHeight = 5f;
        public float projectileSpeed = 8f;
    }

    [Serializable]
    public class PAStageCfg
    {
        public string name;
        public GameObject prefab;
        public float spawnX, spawnY;
        public PAEnemyCfg[] enemies;
    }

    [Serializable]
    public class PAStageFile
    {
        public PAStageCfg[] stages;
    }
}

/**
 * @version 1.0.9803.31008
 * @copyright anton
 * @compiler Bridge.NET 17.9.42-luna
 */
Bridge.assembly("UnityScriptsCompiler", function ($asm, globals) {
    "use strict";

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    Bridge.define("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", {
        inherits: [UnityEngine.MonoBehaviour]
    });
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*PA.LunaController start.*/
    Bridge.define("PA.LunaController", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                I: null
            },
            methods: {
                /*PA.LunaController.IsSet:static start.*/
                IsSet: function (t) {
                    return t != null && t.width > 8 && t.height > 8;
                },
                /*PA.LunaController.IsSet:static end.*/


            }
        },
        fields: {
            clicksToCta: 0,
            timeToCta: 0,
            background: null,
            background2: null,
            background3: null,
            bgm: null,
            _clicks: 0,
            _time: 0,
            _done: false,
            _bgSprites: null
        },
        ctors: {
            init: function () {
                this.clicksToCta = 0;
                this.timeToCta = 0.0;
                this._bgSprites = System.Array.init(3, null, UnityEngine.Sprite);
            }
        },
        methods: {
            /*PA.LunaController.Awake start.*/
            Awake: function () {
                PA.LunaController.I = this;
            },
            /*PA.LunaController.Awake end.*/

            /*PA.LunaController.Update start.*/
            Update: function () {
                var g = PA.PAGame.I;
                if (this._done || UnityEngine.MonoBehaviour.op_Equality(g, null)) {
                    return;
                }
                if (g.IsGameEnded) {
                    this._done = true;
                    return;
                }

                this._time += UnityEngine.Time.unscaledDeltaTime;
                if (UnityEngine.Input.GetMouseButtonDown(0)) {
                    this._clicks = (this._clicks + 1) | 0;
                }

                var byClicks = this.clicksToCta > 0 && this._clicks >= this.clicksToCta;
                var byTime = this.timeToCta > 0.0 && this._time >= this.timeToCta;
                if (byClicks || byTime) {
                    this._done = true;
                    g.GoToCta();
                }
            },
            /*PA.LunaController.Update end.*/

            /*PA.LunaController.GetBackground start.*/
            GetBackground: function (stage) {
                var t = stage === 1 ? this.background2 : stage === 2 ? this.background3 : this.background;
                return PA.LunaController.IsSet(t) ? t : (PA.LunaController.IsSet(this.background) ? this.background : null);
            },
            /*PA.LunaController.GetBackground end.*/

            /*PA.LunaController.GetBackgroundSprite start.*/
            GetBackgroundSprite: function (stage, original) {
                var tex = this.GetBackground(stage);
                if (tex == null) {
                    return original;
                }
                var k = Math.max(0, Math.min(stage, 2));
                var cur = this._bgSprites[k];
                if (cur == null || !Bridge.referenceEquals(cur.texture, tex) || cur.rect.width !== tex.width || cur.rect.height !== tex.height) {
                    var pivot = new pc.Vec2( 0.5, 0.5 );
                    var worldHeight = 21.6;
                    if (original != null && !Bridge.referenceEquals(original, cur)) {
                        pivot = new pc.Vec2( original.pivot.x / original.rect.width, original.pivot.y / original.rect.height );
                        worldHeight = original.bounds.halfExtents.$clone().scale( 2 ).y;
                    } else if (cur != null) {
                        worldHeight = cur.bounds.halfExtents.$clone().scale( 2 ).y;
                    }
                    var ppu = tex.height / UnityEngine.Mathf.Max(0.01, worldHeight);
                    this._bgSprites[k] = UnityEngine.Sprite.Create$1(tex, new UnityEngine.Rect.$ctor1(0, 0, tex.width, tex.height), pivot, ppu);
                }
                return this._bgSprites[k];
            },
            /*PA.LunaController.GetBackgroundSprite end.*/


        }
    });
    /*PA.LunaController end.*/

    /*PA.PAAnimEventSink start.*/
    /** @namespace PA */

    /**
     * @public
     * @class PA.PAAnimEventSink
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("PA.PAAnimEventSink", {
        inherits: [UnityEngine.MonoBehaviour],
        methods: {
            /*PA.PAAnimEventSink.OnAnimationEvent start.*/
            OnAnimationEvent: function (e) { },
            /*PA.PAAnimEventSink.OnAnimationEvent end.*/

            /*PA.PAAnimEventSink.OnAnimationHit start.*/
            OnAnimationHit: function (e) { },
            /*PA.PAAnimEventSink.OnAnimationHit end.*/

            /*PA.PAAnimEventSink.OnBoosterRelease start.*/
            OnBoosterRelease: function (e) { },
            /*PA.PAAnimEventSink.OnBoosterRelease end.*/


        }
    });
    /*PA.PAAnimEventSink end.*/

    /*PA.PAArrow start.*/
    Bridge.define("PA.PAArrow", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            _dir: null,
            _speed: 0,
            _life: 0,
            _mapMask: 0
        },
        ctors: {
            init: function () {
                this._dir = new UnityEngine.Vector3();
                this._life = 3.0;
            }
        },
        methods: {
            /*PA.PAArrow.Launch start.*/
            Launch: function (dir, speed) {
                this._dir = dir.clone().normalize().$clone();
                this._speed = speed;
                this._mapMask = 64;
                var ang = Math.atan2(this._dir.y, this._dir.x) * UnityEngine.Mathf.Rad2Deg;
                this.transform.rotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, ang );
            },
            /*PA.PAArrow.Launch end.*/

            /*PA.PAArrow.Update start.*/
            Update: function () {
                var step = this._speed * UnityEngine.Time.deltaTime;
                var hit = { v : new UnityEngine.RaycastHit() };
                if (UnityEngine.Physics.Raycast$3(this.transform.position, this._dir, hit, step, this._mapMask)) {
                    UnityEngine.MonoBehaviour.Destroy(this.gameObject);
                    return;
                }
                this.transform.position = this.transform.position.$clone().add( this._dir.$clone().clone().scale( step ) );

                var p = UnityEngine.MonoBehaviour.op_Inequality(PA.PAGame.I, null) ? PA.PAGame.I.Player : null;
                if (UnityEngine.MonoBehaviour.op_Inequality(p, null) && p.IsAlive && pc.Vec3.distance( p.Center, this.transform.position ) < 0.45) {
                    p.TakeHit(this._dir);
                    UnityEngine.MonoBehaviour.Destroy(this.gameObject);
                    return;
                }

                this._life -= UnityEngine.Time.deltaTime;
                if (this._life <= 0.0) {
                    UnityEngine.MonoBehaviour.Destroy(this.gameObject);
                }
            },
            /*PA.PAArrow.Update end.*/


        }
    });
    /*PA.PAArrow end.*/

    /*PA.PAAudio start.*/
    Bridge.define("PA.PAAudio", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                I: null
            },
            methods: {
                /*PA.PAAudio.Play:static start.*/
                Play: function (clip, volume) {
                    if (volume === void 0) { volume = 1.0; }
                    if (UnityEngine.MonoBehaviour.op_Equality(PA.PAAudio.I, null) || clip == null || UnityEngine.Component.op_Equality(PA.PAAudio.I.sfx, null)) {
                        return;
                    }
                    PA.PAAudio.I.sfx.PlayOneShot$1(clip, volume);
                },
                /*PA.PAAudio.Play:static end.*/

                /*PA.PAAudio.PlayRandom:static start.*/
                PlayRandom: function (clips, volume) {
                    if (volume === void 0) { volume = 1.0; }
                    if (clips == null || clips.length === 0) {
                        return;
                    }
                    PA.PAAudio.Play(clips[UnityEngine.Random.Range(0, clips.length)], volume);
                },
                /*PA.PAAudio.PlayRandom:static end.*/


            }
        },
        fields: {
            music: null,
            sfx: null,
            bgm: null,
            click: null,
            win: null,
            fail: null,
            shoot: null,
            attach: null,
            enemyHurt: null,
            enemyKill: null,
            alert: null,
            swipe: null,
            wallAttach: null,
            playerHurt: null,
            playerDeath: null,
            arrowShot: null,
            doubleKill: null,
            tripleKill: null,
            land: null
        },
        methods: {
            /*PA.PAAudio.Awake start.*/
            Awake: function () {
                PA.PAAudio.I = this;
            },
            /*PA.PAAudio.Awake end.*/

            /*PA.PAAudio.Start start.*/
            Start: function () {
                var lc = PA.LunaController.I;
                if (UnityEngine.MonoBehaviour.op_Inequality(lc, null) && lc.bgm != null) {
                    this.bgm = lc.bgm;
                } // Luna playground BGM
                if (UnityEngine.Component.op_Inequality(this.music, null) && this.bgm != null) {
                    this.music.clip = this.bgm;
                    this.music.loop = true;
                    this.music.volume = 0.45;
                    this.music.Play();
                }
            },
            /*PA.PAAudio.Start end.*/


        }
    });
    /*PA.PAAudio end.*/

    /*PA.PABloodBurst start.*/
    Bridge.define("PA.PABloodBurst", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Palette: null
            },
            ctors: {
                init: function () {
                    this.Palette = System.Array.init([
                        new pc.Color( 0.8, 0.04, 0.04, 1.0 ), 
                        new pc.Color( 0.62, 0.02, 0.02, 1.0 ), 
                        new pc.Color( 0.95, 0.12, 0.1, 1.0 ), 
                        new pc.Color( 0.45, 0.0, 0.02, 1.0 )
                    ], UnityEngine.Color);
                }
            },
            methods: {
                /*PA.PABloodBurst.Spawn:static start.*/
                Spawn: function (at, dir, pixel, mat, count) {
                    if (pixel == null) {
                        return;
                    }
                    var go = new UnityEngine.GameObject.$ctor2("PA Blood");
                    go.transform.position = new pc.Vec3( at.x, at.y, -1.0 );
                    var b = go.AddComponent(PA.PABloodBurst);
                    b.Init(pixel, mat, dir.$clone(), count);
                },
                /*PA.PABloodBurst.Spawn:static end.*/


            }
        },
        fields: {
            _drops: null,
            gravity: 0
        },
        ctors: {
            init: function () {
                this.gravity = 16.0;
            }
        },
        methods: {
            /*PA.PABloodBurst.Init start.*/
            Init: function (pixel, mat, dir, count) {
                dir.z = 0.0;
                if (dir.lengthSq() < 0.0001) {
                    dir = pc.Vec3.UP.clone();
                }
                dir.normalize();
                this._drops = System.Array.init(count, function (){
                    return new PA.PABloodBurst.Drop();
                }, PA.PABloodBurst.Drop);
                for (var i = 0; i < count; i = (i + 1) | 0) {
                    var go = new UnityEngine.GameObject.$ctor2("p");
                    go.transform.SetParent(this.transform, false);
                    var r = go.AddComponent(UnityEngine.SpriteRenderer);
                    r.sprite = pixel;
                    if (mat != null) {
                        r.sharedMaterial = mat;
                    }
                    r.color = PA.PABloodBurst.Palette[UnityEngine.Random.Range(0, PA.PABloodBurst.Palette.length)].$clone();
                    r.sortingOrder = 50;

                    // 70% spray along the hit direction, 30% splash in all directions
                    var d = new UnityEngine.Vector3();
                    if (i < count * 0.7) {
                        var a = Math.atan2(dir.y, dir.x) + UnityEngine.Random.Range$1(-0.75, 0.75);
                        d = new pc.Vec3( Math.cos(a), Math.sin(a), 0.0 ).clone().scale( UnityEngine.Random.Range$1(4.0, 10.0) );
                    } else {
                        var a1 = UnityEngine.Random.Range$1(0.0, 6.28318548);
                        d = new pc.Vec3( Math.cos(a1), Math.sin(a1), 0.0 ).clone().scale( UnityEngine.Random.Range$1(1.5, 5.0) );
                    }
                    d.y += UnityEngine.Random.Range$1(1.0, 3.5);

                    var drop = new PA.PABloodBurst.Drop();
                    drop.t = go.transform;
                    drop.r = r;
                    drop.v = d.$clone();
                    drop.life = UnityEngine.Random.Range$1(0.35, 0.75);
                    drop.size = UnityEngine.Random.Range$1(0.07, 0.17);
                    drop.spin = UnityEngine.Random.Range$1(-360.0, 360.0);
                    go.transform.localPosition = new pc.Vec3( UnityEngine.Random.Range$1(-0.08, 0.08), UnityEngine.Random.Range$1(-0.08, 0.08), 0.0 );
                    go.transform.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( drop.size );
                    this._drops[i] = drop.$clone();
                }
            },
            /*PA.PABloodBurst.Init end.*/

            /*PA.PABloodBurst.Update start.*/
            Update: function () {
                if (this._drops == null) {
                    return;
                }
                var dt = UnityEngine.Time.deltaTime;
                var alive = false;
                for (var i = 0; i < this._drops.length; i = (i + 1) | 0) {
                    var d = this._drops[i].$clone();
                    if (UnityEngine.Component.op_Equality(d.t, null)) {
                        continue;
                    }
                    d.age += dt;
                    if (d.age >= d.life) {
                        d.t.gameObject.SetActive(false);
                        this._drops[i] = d.$clone();
                        continue;
                    }
                    alive = true;
                    d.v.y -= this.gravity * dt;
                    d.v = d.v.$clone().clone().scale( 1.0 - UnityEngine.Mathf.Min(1.0, 2.5 * dt) );
                    d.t.localPosition = d.t.localPosition.$clone().add( d.v.$clone().clone().scale( dt ) );
                    d.t.Rotate(0.0, 0.0, d.spin * dt);
                    var k = d.age / d.life;
                    d.t.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (d.size * (k < 0.6 ? 1.0 : 1.0 - (k - 0.6) / 0.4)) );
                    this._drops[i] = d.$clone();
                }
                if (!alive) {
                    UnityEngine.MonoBehaviour.Destroy(this.gameObject);
                }
            },
            /*PA.PABloodBurst.Update end.*/


        }
    });
    /*PA.PABloodBurst end.*/

    /*PA.PABloodBurst+Drop start.*/
    Bridge.define("PA.PABloodBurst.Drop", {
        $kind: 1004,
        statics: {
            methods: {
                getDefaultValue: function () { return new PA.PABloodBurst.Drop(); }
            }
        },
        fields: {
            t: null,
            r: null,
            v: null,
            life: 0,
            age: 0,
            size: 0,
            spin: 0
        },
        ctors: {
            init: function () {
                this.v = new UnityEngine.Vector3();
            },
            ctor: function () {
                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
                var h = Bridge.addHash([1886351940, this.t, this.r, this.v, this.life, this.age, this.size, this.spin]);
                return h;
            },
            equals: function (o) {
                if (!Bridge.is(o, PA.PABloodBurst.Drop)) {
                    return false;
                }
                return Bridge.equals(this.t, o.t) && Bridge.equals(this.r, o.r) && Bridge.equals(this.v, o.v) && Bridge.equals(this.life, o.life) && Bridge.equals(this.age, o.age) && Bridge.equals(this.size, o.size) && Bridge.equals(this.spin, o.spin);
            },
            $clone: function (to) {
                var s = to || new PA.PABloodBurst.Drop();
                s.t = this.t;
                s.r = this.r;
                s.v = this.v.$clone();
                s.life = this.life;
                s.age = this.age;
                s.size = this.size;
                s.spin = this.spin;
                return s;
            }
        }
    });
    /*PA.PABloodBurst+Drop end.*/

    /*PA.PADownloadButton start.*/
    Bridge.define("PA.PADownloadButton", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Active: null
            },
            ctors: {
                init: function () {
                    this.Active = new (System.Collections.Generic.List$1(UnityEngine.RectTransform)).ctor();
                }
            },
            methods: {
                /*PA.PADownloadButton.IsOver:static start.*/
                IsOver: function (screenPos) {
                    for (var i = 0; i < PA.PADownloadButton.Active.Count; i = (i + 1) | 0) {
                        var r = PA.PADownloadButton.Active.getItem(i);
                        if (UnityEngine.Component.op_Inequality(r, null) && r.gameObject.activeInHierarchy && UnityEngine.RectTransformUtility.RectangleContainsScreenPoint$1(r, screenPos, null)) {
                            return true;
                        }
                    }
                    return false;
                },
                /*PA.PADownloadButton.IsOver:static end.*/


            }
        },
        fields: {
            pulseScale: 0,
            pulseSpeed: 0,
            _rt: null,
            _baseScale: null
        },
        ctors: {
            init: function () {
                this._baseScale = new UnityEngine.Vector3();
                this.pulseScale = 0.06;
                this.pulseSpeed = 4.0;
            }
        },
        methods: {
            /*PA.PADownloadButton.Awake start.*/
            Awake: function () {
                this._rt = Bridge.as(this.transform, UnityEngine.RectTransform);
                this._baseScale = this.transform.localScale.$clone();
            },
            /*PA.PADownloadButton.Awake end.*/

            /*PA.PADownloadButton.OnEnable start.*/
            OnEnable: function () {
                if (UnityEngine.Component.op_Inequality(this._rt, null) && !PA.PADownloadButton.Active.contains(this._rt)) {
                    PA.PADownloadButton.Active.add(this._rt);
                }
            },
            /*PA.PADownloadButton.OnEnable end.*/

            /*PA.PADownloadButton.OnDisable start.*/
            OnDisable: function () {
                PA.PADownloadButton.Active.remove(this._rt);
            },
            /*PA.PADownloadButton.OnDisable end.*/


        }
    });
    /*PA.PADownloadButton end.*/

    /*PA.PAEndCardActor start.*/
    /**
     * @public
     * @class PA.PAEndCardActor
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("PA.PAEndCardActor", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            animator: null,
            idleState: null
        },
        ctors: {
            init: function () {
                this.idleState = "Ground Idle";
            }
        },
        methods: {
            /*PA.PAEndCardActor.OnEnable start.*/
            OnEnable: function () {
                if (UnityEngine.Component.op_Equality(this.animator, null)) {
                    this.animator = this.GetComponentInChildren(UnityEngine.Animator);
                }
                if (UnityEngine.Component.op_Inequality(this.animator, null)) {
                    this.animator.applyRootMotion = false;
                    this.animator.updateMode = UnityEngine.AnimatorUpdateMode.UnscaledTime;
                    this.animator.Play$1(UnityEngine.Animator.StringToHash(this.idleState), 0, 0.0);
                }
            },
            /*PA.PAEndCardActor.OnEnable end.*/

            /*PA.PAEndCardActor.LateUpdate start.*/
            LateUpdate: function () {
                // keep the animated model root at its authored pose (same as PAPlayer)
                if (UnityEngine.Component.op_Equality(this.animator, null)) {
                    return;
                }
                var m = this.animator.transform;
                m.localPosition = pc.Vec3.ZERO.clone();
                m.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 180.0, 0.0 );
            },
            /*PA.PAEndCardActor.LateUpdate end.*/


        }
    });
    /*PA.PAEndCardActor end.*/

    /*PA.PAEnemy start.*/
    /**
     * @public
     * @class PA.PAEnemy
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("PA.PAEnemy", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                MapMask: 0
            },
            ctors: {
                init: function () {
                    this.MapMask = 64;
                }
            },
            methods: {
                /*PA.PAEnemy.FindDeep:static start.*/
                FindDeep: function (t, n) {
                    var $t;
                    if (Bridge.referenceEquals(t.name, n)) {
                        return t;
                    }
                    $t = Bridge.getEnumerator(t);
                    try {
                        while ($t.moveNext()) {
                            var c = Bridge.cast($t.Current, UnityEngine.Transform);
                            var r = PA.PAEnemy.FindDeep(c, n);
                            if (UnityEngine.Component.op_Inequality(r, null)) {
                                return r;
                            }
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    return null;
                },
                /*PA.PAEnemy.FindDeep:static end.*/


            }
        },
        fields: {
            cfg: null,
            animator: null,
            firePoint: null,
            arrowPrefab: null,
            centerHeight: 0,
            _hp: 0,
            _dead: false,
            _homeX: 0,
            _patrolDir: 0,
            _waitTimer: 0,
            _alertTimer: 0,
            _cooldown: 0,
            _alerted: false,
            _attacking: false,
            _attackTimer: 0,
            _corpseVel: null,
            _corpseSpin: 0,
            _corpseTimer: 0,
            _hpSprites: null,
            _scaleX: 0,
            _facingRight: false,
            _visualRoot: null
        },
        props: {
            IsAlive: {
                get: function () {
                    return !this._dead;
                }
            },
            Center: {
                get: function () {
                    return this.transform.position.$clone().add( pc.Vec3.UP.clone().clone().scale( this.centerHeight ) );
                }
            },
            FacingRight: {
                get: function () {
                    return this._facingRight;
                }
            }
        },
        ctors: {
            init: function () {
                this._corpseVel = new UnityEngine.Vector3();
                this.centerHeight = 0.55;
                this._patrolDir = 1;
                this._facingRight = true;
            }
        },
        methods: {
            /*PA.PAEnemy.Init start.*/
            Init: function (c, arrow) {
                this.cfg = c;
                this.arrowPrefab = arrow;
                this._hp = UnityEngine.Mathf.Max(1, c.hp);
                this._homeX = this.transform.position.x;
                this._scaleX = Math.abs(this.transform.localScale.x);
                if (UnityEngine.Component.op_Equality(this.animator, null)) {
                    this.animator = this.GetComponentInChildren(UnityEngine.Animator);
                }
                if (UnityEngine.Component.op_Inequality(this.animator, null) && UnityEngine.MonoBehaviour.op_Equality(this.animator.GetComponent(PA.PAAnimEventSink), null)) {
                    this.animator.gameObject.AddComponent(PA.PAAnimEventSink);
                }
                var hpRoot = this.transform.Find("HP");
                this._hpSprites = UnityEngine.Component.op_Inequality(hpRoot, null) ? hpRoot.GetComponentsInChildren$1(UnityEngine.SpriteRenderer, true) : System.Array.init(0, null, UnityEngine.SpriteRenderer);
                if (UnityEngine.Component.op_Equality(this.firePoint, null)) {
                    this.firePoint = PA.PAEnemy.FindDeep(this.transform, "bow_main");
                }
                this._visualRoot = this.transform.Find("[Enemy Visual]");
                this.SetFacing(c.faceRight);
                this._cooldown = 0.5;
            },
            /*PA.PAEnemy.Init end.*/

            /*PA.PAEnemy.SetFacing start.*/
            SetFacing: function (right) {
                this._facingRight = right;
                var s = this.transform.localScale.$clone();
                if (!this.cfg.ranged && UnityEngine.Component.op_Inequality(this._visualRoot, null)) {
                    s.x = this._scaleX;
                    this.transform.localScale = s.$clone();
                    var e = this._visualRoot.rotation.getPositiveEulerAngles().$clone();
                    this._visualRoot.rotation = new pc.Quat().setFromEulerAngles_Unity( e.x, right ? -90.0 : 90.0, e.z );
                    return;
                }
                s.x = right ? this._scaleX : -this._scaleX;
                this.transform.localScale = s.$clone();
            },
            /*PA.PAEnemy.SetFacing end.*/

            /*PA.PAEnemy.Update start.*/
            Update: function () {
                if (this._dead) {
                    this.UpdateCorpse();
                    return;
                }
                var game = PA.PAGame.I;
                if (UnityEngine.MonoBehaviour.op_Equality(game, null) || !game.IsPlaying) {
                    this.SetMove(false);
                    return;
                }
                var p = game.Player;
                this._cooldown -= UnityEngine.Time.deltaTime;

                if (this._attacking) {
                    this.UpdateAttack(p);
                    return;
                }

                var seen = UnityEngine.MonoBehaviour.op_Inequality(p, null) && p.IsAlive && this.CanSee(p);
                if (seen) {
                    this.SetMove(false);
                    this.SetFacing(p.Center.x > this.transform.position.x);
                    if (!this._alerted) {
                        this._alerted = true;
                        PA.PAAudio.Play(UnityEngine.MonoBehaviour.op_Inequality(PA.PAAudio.I, null) ? PA.PAAudio.I.alert : null, 0.7);
                    }
                    this._alertTimer += UnityEngine.Time.deltaTime;
                    if (this._alertTimer >= this.cfg.detectionDelay && this._cooldown <= 0.0) {
                        this.StartAttack();
                    }
                    return;
                }

                this._alerted = false;
                this._alertTimer = 0.0;
                this.Patrol();
            },
            /*PA.PAEnemy.Update end.*/

            /*PA.PAEnemy.CanSee start.*/
            CanSee: function (p) {
                var c = p.Center.$clone();
                var dx = c.x - this.transform.position.x;
                var dy = c.y - this.Center.y;
                if (!this.cfg.ranged) {
                    return Math.abs(dy) < 0.9 && Math.abs(dx) < this.cfg.detectionRange + 0.35;
                }
                if (Math.abs(dx) > this.cfg.detectionRange || Math.abs(dy) > this.cfg.detectionHeight * 0.5) {
                    return false;
                }
                var from = this.Center.$clone();
                var to = c.$clone().sub( from );
                return !UnityEngine.Physics.Raycast$2(from, to.clone().normalize(), to.length(), PA.PAEnemy.MapMask);
            },
            /*PA.PAEnemy.CanSee end.*/

            /*PA.PAEnemy.Patrol start.*/
            Patrol: function () {
                if (!this.cfg.patrolEnabled || this.cfg.moveSpeed <= 0.0 || this.cfg.patrolDistance <= 0.0) {
                    this.SetMove(false);
                    return;
                }
                if (this._waitTimer > 0.0) {
                    this._waitTimer -= UnityEngine.Time.deltaTime;
                    this.SetMove(false);
                    return;
                }
                var half = this.cfg.patrolDistance * 0.5;
                this.SetFacing(this._patrolDir > 0);
                this.SetMove(true);
                var pos = this.transform.position.$clone();
                pos.x += this._patrolDir * this.cfg.moveSpeed * UnityEngine.Time.deltaTime;
                if ((this._patrolDir > 0 && pos.x >= this._homeX + half) || (this._patrolDir < 0 && pos.x <= this._homeX - half)) {
                    pos.x = Math.max(this._homeX - half, Math.min(pos.x, this._homeX + half));
                    this._patrolDir = (-this._patrolDir) | 0;
                    this._waitTimer = this.cfg.patrolWait;
                }
                this.transform.position = pos.$clone();
            },
            /*PA.PAEnemy.Patrol end.*/

            /*PA.PAEnemy.StartAttack start.*/
            StartAttack: function () {
                this._attacking = true;
                this._attackTimer = 0.0;
                if (UnityEngine.Component.op_Inequality(this.animator, null)) {
                    this.animator.SetTrigger$1("AttackTrigger");
                }
                PA.PAAudio.Play(UnityEngine.MonoBehaviour.op_Inequality(PA.PAAudio.I, null) ? (this.cfg.ranged ? PA.PAAudio.I.arrowShot : PA.PAAudio.I.swipe) : null);
            },
            /*PA.PAEnemy.StartAttack end.*/

            /*PA.PAEnemy.UpdateAttack start.*/
            UpdateAttack: function (p) {
                this._attackTimer += UnityEngine.Time.deltaTime;
                var impact = this.cfg.ranged ? 0.3 : 0.4;
                if (this._attackTimer >= impact && this._attackTimer - UnityEngine.Time.deltaTime < impact) {
                    if (this.cfg.ranged) {
                        this.FireArrow(p);
                    } else {
                        if (UnityEngine.MonoBehaviour.op_Inequality(p, null) && p.IsAlive && this.CanSee(p)) {
                            p.TakeHit(new pc.Vec3( this.FacingRight ? 1.0 : -1.0, 0.3, 0.0 ));
                        }
                    }
                }
                if (this._attackTimer >= 0.9) {
                    this._attacking = false;
                    this._cooldown = this.cfg.attackCooldown;
                    this._alertTimer = this.cfg.detectionDelay;
                }
            },
            /*PA.PAEnemy.UpdateAttack end.*/

            /*PA.PAEnemy.FireArrow start.*/
            FireArrow: function (p) {
                if (UnityEngine.GameObject.op_Equality(this.arrowPrefab, null) || UnityEngine.MonoBehaviour.op_Equality(p, null) || !p.IsAlive) {
                    return;
                }
                var from = UnityEngine.Component.op_Inequality(this.firePoint, null) ? this.firePoint.position.$clone() : this.Center.$clone();
                from.z = 0.0;
                var go = UnityEngine.Object.Instantiate$2(UnityEngine.GameObject, this.arrowPrefab, from, pc.Quat.IDENTITY.clone());
                var a = go.GetComponent(PA.PAArrow);
                if (UnityEngine.MonoBehaviour.op_Equality(a, null)) {
                    a = go.AddComponent(PA.PAArrow);
                }
                a.Launch(p.Center.$clone().sub( from ), this.cfg.projectileSpeed);
            },
            /*PA.PAEnemy.FireArrow end.*/

            /*PA.PAEnemy.SetMove start.*/
            SetMove: function (on) {
                if (UnityEngine.Component.op_Inequality(this.animator, null)) {
                    this.animator.SetBool$1("Move", on);
                }
            },
            /*PA.PAEnemy.SetMove end.*/

            /*PA.PAEnemy.Hit start.*/
            Hit: function (dir) {
                if (this._dead) {
                    return;
                }
                this._hp = (this._hp - 1) | 0;
                for (var i = 0; i < this._hpSprites.length; i = (i + 1) | 0) {
                    this._hpSprites[i].enabled = i < this._hp;
                }
                var game = PA.PAGame.I;
                if (UnityEngine.MonoBehaviour.op_Inequality(game, null)) {
                    // TMHF EmitBlood: BloodExplosion at the contact point on the enemy collider
                    var contact = this.Center.$clone();
                    var col = this.GetComponent(UnityEngine.Collider);
                    if (UnityEngine.Component.op_Inequality(col, null) && UnityEngine.MonoBehaviour.op_Inequality(game.Player, null)) {
                        contact = col.bounds.closestPoint( game.Player.Center.$clone() );
                    }
                    game.SpawnBlood$1(contact, dir);
                    game.Shake(0.15);
                }
                if (this._hp <= 0) {
                    this.Die(dir);
                    return;
                }
                if (UnityEngine.Component.op_Inequality(this.animator, null)) {
                    this.animator.SetTrigger$1("TakeDameTrigger");
                }
                PA.PAAudio.PlayRandom(UnityEngine.MonoBehaviour.op_Inequality(PA.PAAudio.I, null) ? PA.PAAudio.I.enemyHurt : null);
                var pos = this.transform.position.$clone();
                pos.x += (dir.x === 0 ? 1 : Math.sign(dir.x)) * 0.15;
                this.transform.position = pos.$clone();
            },
            /*PA.PAEnemy.Hit end.*/

            /*PA.PAEnemy.Die start.*/
            Die: function (dir) {
                var $t, $t1;
                this._dead = true;
                $t = Bridge.getEnumerator(this.GetComponentsInChildren(UnityEngine.Collider));
                try {
                    while ($t.moveNext()) {
                        var c = $t.Current;
                        c.enabled = false;
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                $t1 = Bridge.getEnumerator(this._hpSprites);
                try {
                    while ($t1.moveNext()) {
                        var s = $t1.Current;
                        s.enabled = false;
                    }
                } finally {
                    if (Bridge.is($t1, System.IDisposable)) {
                        $t1.System$IDisposable$Dispose();
                    }
                }
                if (UnityEngine.Component.op_Inequality(this.animator, null)) {
                    this.animator.speed = 0.0;
                }
                // TMHF corpse: launched along the attack direction (max 6 m/s), tumbling within +-4 rad/s
                var d = new pc.Vec3( dir.x, dir.y, 0.0 );
                if (d.lengthSq() < 0.0001) {
                    d = pc.Vec3.RIGHT.clone();
                }
                this._corpseVel = d.clone().normalize().$clone().clone().scale( 6.0 ).add( pc.Vec3.UP.clone().clone().scale( 2.0 ) );
                this._corpseSpin = UnityEngine.Random.Range$1(-4.0, 4.0) * UnityEngine.Mathf.Rad2Deg;
                this._corpseTimer = 2.5;
                PA.PAAudio.PlayRandom(UnityEngine.MonoBehaviour.op_Inequality(PA.PAAudio.I, null) ? PA.PAAudio.I.enemyKill : null);
                // TMHF EnemyDeathVfx: random Hit 1-7 above the head
                if (UnityEngine.MonoBehaviour.op_Inequality(PA.PAGame.I, null)) {
                    PA.PAGame.I.SpawnHit(this.HeadTop());
                    PA.PAGame.I.OnEnemyKilled(this);
                }
            },
            /*PA.PAEnemy.Die end.*/

            /*PA.PAEnemy.HeadTop start.*/
            HeadTop: function () {
                var rs = this.GetComponentsInChildren(UnityEngine.MeshRenderer);
                if (rs.length === 0) {
                    return this.Center.$clone().add( pc.Vec3.UP.clone().clone().scale( 0.6 ) );
                }
                var b = rs[0].bounds;
                for (var i = 1; i < rs.length; i = (i + 1) | 0) {
                    b.add( rs[i].bounds );
                }
                return new pc.Vec3( b.center.x, b.max.y, 0.0 );
            },
            /*PA.PAEnemy.HeadTop end.*/

            /*PA.PAEnemy.UpdateCorpse start.*/
            UpdateCorpse: function () {
                this._corpseVel.y -= 18.0 * UnityEngine.Time.deltaTime;
                // simple ragdoll stand-in: bounce off the Map instead of passing through it
                var step = this._corpseVel.$clone().clone().scale( UnityEngine.Time.deltaTime );
                var hit = { v : new UnityEngine.RaycastHit() };
                if (step.lengthSq() > 1E-06 && UnityEngine.Physics.SphereCast$2(this.Center, 0.25, step.clone().normalize(), hit, step.length() + 0.05, PA.PAEnemy.MapMask)) {
                    var nrm = new pc.Vec3( hit.v.normal.x, hit.v.normal.y, 0.0 ).clone().normalize().$clone();
                    this._corpseVel = pc.Vec3.reflect( this._corpseVel, nrm ).clone().scale( 0.35 );
                    this._corpseSpin *= 0.6;
                    step = this._corpseVel.$clone().clone().scale( UnityEngine.Time.deltaTime );
                }
                this.transform.position = this.transform.position.$clone().add( step.$clone() );
                this.transform.Rotate(0.0, 0.0, this._corpseSpin * UnityEngine.Time.deltaTime, UnityEngine.Space.World);
                this._corpseTimer -= UnityEngine.Time.deltaTime;
                if (this._corpseTimer <= 0.0) {
                    this.gameObject.SetActive(false);
                }
            },
            /*PA.PAEnemy.UpdateCorpse end.*/


        }
    });
    /*PA.PAEnemy end.*/

    /*PA.PAEnemyCfg start.*/
    Bridge.define("PA.PAEnemyCfg", {
        fields: {
            name: null,
            ranged: false,
            x: 0,
            y: 0,
            hp: 0,
            faceRight: false,
            moveSpeed: 0,
            patrolDistance: 0,
            patrolEnabled: false,
            patrolWait: 0,
            detectionRange: 0,
            detectionDelay: 0,
            attackCooldown: 0,
            detectionHeight: 0,
            projectileSpeed: 0
        },
        ctors: {
            init: function () {
                this.hp = 3;
                this.patrolWait = 1.5;
                this.detectionRange = 1.0;
                this.detectionDelay = 1.0;
                this.attackCooldown = 2.0;
                this.detectionHeight = 5.0;
                this.projectileSpeed = 8.0;
            }
        }
    });
    /*PA.PAEnemyCfg end.*/

    /*PA.PAGame start.*/
    /**
     * @public
     * @class PA.PAGame
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("PA.PAGame", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                I: null
            },
            methods: {
                /*PA.PAGame.FindEnemyCfg:static start.*/
                FindEnemyCfg: function (s, n) {
                    if (s.enemies == null) {
                        return null;
                    }
                    for (var i = 0; i < s.enemies.length; i = (i + 1) | 0) {
                        if (Bridge.referenceEquals(s.enemies[i].name, n)) {
                            return s.enemies[i];
                        }
                    }
                    return null;
                },
                /*PA.PAGame.FindEnemyCfg:static end.*/

                /*PA.PAGame.FitTextWidth:static start.*/
                FitTextWidth: function (rect, width, scale) {
                    var canvas = rect.GetComponentInParent(UnityEngine.Canvas);
                    if (UnityEngine.Component.op_Equality(canvas, null) || UnityEngine.Component.op_Equality(rect.parent, null)) {
                        return 1.0;
                    }
                    var root = Bridge.cast(canvas.rootCanvas.transform, UnityEngine.RectTransform);
                    var available = root.rect.width * 0.88;
                    var projected = width * Math.abs(scale * rect.parent.lossyScale.x / root.lossyScale.x);
                    return projected > available && available > 0.0 ? available / projected : 1.0;
                },
                /*PA.PAGame.FitTextWidth:static end.*/

                /*PA.PAGame.Restore:static start.*/
                Restore: function (s) {
                    if (UnityEngine.Component.op_Equality(s.rt, null)) {
                        return;
                    }
                    s.rt.anchorMin = s.aMin.$clone();
                    s.rt.anchorMax = s.aMax.$clone();
                    s.rt.pivot = s.pivot.$clone();
                    s.rt.anchoredPosition = s.pos.$clone();
                    s.rt.localScale = s.scale.$clone();
                },
                /*PA.PAGame.Restore:static end.*/

                /*PA.PAGame.Place:static start.*/
                Place: function (s, pos, scaleMul) {
                    if (UnityEngine.Component.op_Equality(s.rt, null)) {
                        return;
                    }
                    var c = new pc.Vec2( 0.5, 0.5 );
                    s.rt.anchorMin = c.$clone();
                    s.rt.anchorMax = c.$clone();
                    s.rt.pivot = c.$clone();
                    s.rt.anchoredPosition = pos.$clone();
                    s.rt.localScale = s.scale.$clone().clone().scale( scaleMul );
                },
                /*PA.PAGame.Place:static end.*/

                /*PA.PAGame.PlayAll:static start.*/
                PlayAll: function (go) {
                    var $t;
                    $t = Bridge.getEnumerator(go.GetComponentsInChildren(UnityEngine.ParticleSystem, true));
                    try {
                        while ($t.moveNext()) {
                            var ps = $t.Current;
                            ps.Clear();
                            ps.Play();
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                },
                /*PA.PAGame.PlayAll:static end.*/


            }
        },
        fields: {
            stages: null,
            playerPrefab: null,
            arrowPrefab: null,
            hitVfx: null,
            hitVfxs: null,
            bloodVfx: null,
            playerFaceRightY: 0,
            playerFaceLeftY: 0,
            cam: null,
            minOrthoSize: 0,
            viewWidth: 0,
            followSmooth: 0,
            landscapeOrthoSize: 0,
            canvasScaler: null,
            _levelBounds: null,
            cameraLead: 0,
            aimTimeScale: 0,
            killTimeScale: 0,
            killSlowDuration: 0,
            comboWindow: 0,
            gameplayUI: null,
            hpIcons: null,
            enemyCountText: null,
            stageText: null,
            tutorial: null,
            idleHintDelay: 0,
            laterStageHintDelay: 0,
            praiseText: null,
            praiseMessages: null,
            _praiseCo: null,
            objectiveText: null,
            objectiveMessage: null,
            _objectiveShownAt: 0,
            _objectiveScale: null,
            stage1StartOnWall: false,
            winPanel: null,
            winTitle: null,
            winButton: null,
            winButtonText: null,
            failPanel: null,
            retryButton: null,
            retryText: null,
            failCtaButton: null,
            failCtaText: null,
            damageOverlay: null,
            fadeOverlay: null,
            fadeDuration: 0,
            endCardRoot: null,
            endCardButton: null,
            endCardActorRig: null,
            endCardActorImage: null,
            Player: null,
            downloadButton: null,
            ctaOverlay: null,
            _ctaArmed: false,
            _state: 0,
            _stage: 0,
            _level: null,
            _background: null,
            _alive: 0,
            _killSlowUntil: 0,
            _shake: 0,
            _camVel: 0,
            _camMinY: 0,
            _camMaxY: 0,
            _camX: 0,
            _idle: 0,
            _tutWallDone: false,
            _tutDone: false,
            _gameEnded: false,
            _downloadFont: null,
            _winTitleRect: null,
            _winTitleScale: null,
            _combo: 0,
            _lastKill: 0,
            _enemies: null,
            _endCardRects: null,
            _endCardLayout: 0,
            bloodPixel: null,
            bloodMaterial: null,
            bloodCount: 0
        },
        props: {
            IsPlaying: {
                get: function () {
                    return this._state === PA.PAGame.FlowState.Playing;
                }
            },
            InputEnabled: {
                get: function () {
                    return this._state === PA.PAGame.FlowState.Playing && !this._ctaArmed && !this._gameEnded && UnityEngine.MonoBehaviour.op_Inequality(this.Player, null) && this.Player.IsAlive;
                }
            },
            IsGameEnded: {
                get: function () {
                    return this._gameEnded;
                }
            }
        },
        ctors: {
            init: function () {
                this._levelBounds = new UnityEngine.Bounds();
                this._objectiveScale = new UnityEngine.Vector3();
                this._winTitleScale = new UnityEngine.Vector3();
                this.playerFaceRightY = 90.0;
                this.playerFaceLeftY = -90.0;
                this.minOrthoSize = 5.6;
                this.viewWidth = 6.2;
                this.followSmooth = 0.2;
                this.landscapeOrthoSize = 3.4;
                this.cameraLead = 1.0;
                this.aimTimeScale = 0.15;
                this.killTimeScale = 0.3;
                this.killSlowDuration = 1.5;
                this.comboWindow = 2.0;
                this.idleHintDelay = 4.0;
                this.laterStageHintDelay = 1.2;
                this.praiseMessages = System.Array.init([
                    "GREAT JOB!", 
                    "MASTER SKILL!", 
                    "AWESOME!"
                ], System.String);
                this.objectiveMessage = "KILL THE ENEMY!";
                this._objectiveShownAt = -1.0;
                this._objectiveScale = new pc.Vec3( 1, 1, 1 );
                this.stage1StartOnWall = true;
                this.fadeDuration = 0.4;
                this._state = PA.PAGame.FlowState.Loading;
                this._lastKill = -10.0;
                this._enemies = new (System.Collections.Generic.List$1(PA.PAEnemy)).ctor();
                this._endCardLayout = -1;
                this.bloodCount = 26;
            }
        },
        methods: {
            /*PA.PAGame.Awake start.*/
            Awake: function () {
                PA.PAGame.I = this;
                UnityEngine.Application.targetFrameRate = 60;
                if (UnityEngine.Component.op_Equality(this.cam, null)) {
                    this.cam = UnityEngine.Camera.main;
                }
            },
            /*PA.PAGame.Awake end.*/

            /*PA.PAGame.Start start.*/
            Start: function () {
                if (UnityEngine.MonoBehaviour.op_Inequality(this.winButton, null)) {
                    this.winButton.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnWinButton));
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.retryButton, null)) {
                    this.retryButton.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnRetry));
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.failCtaButton, null)) {
                    this.failCtaButton.onClick.AddListener(Bridge.fn.cacheBind(this, this.OpenStore));
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.endCardButton, null)) {
                    this.endCardButton.onClick.AddListener(Bridge.fn.cacheBind(this, this.OpenStore));
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.downloadButton, null)) {
                    this.downloadButton.onClick.AddListener(Bridge.fn.cacheBind(this, this.OpenStore));
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.ctaOverlay, null)) {
                    this.ctaOverlay.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnCtaOverlayClick));
                    this.ctaOverlay.gameObject.SetActive(false);
                }
                this._downloadFont = UnityEngine.Resources.Load(UnityEngine.Font, "PA_DownloadFont");
                if (UnityEngine.MonoBehaviour.op_Inequality(this.downloadButton, null)) {
                    this.SetDownloadLabel(this.downloadButton.GetComponentInChildren(TMPro.TMP_Text));
                }
                this.SetDownloadLabel(this.failCtaText);
                if (UnityEngine.GameObject.op_Inequality(this.winTitle, null)) {
                    this._winTitleRect = Bridge.as(this.winTitle.transform, UnityEngine.RectTransform);
                    if (UnityEngine.Component.op_Inequality(this._winTitleRect, null)) {
                        this._winTitleScale = this._winTitleRect.localScale.$clone();
                    }
                }
                this.HideAllPanels();
                this.StartStage(0);
            },
            /*PA.PAGame.Start end.*/

            /*PA.PAGame.StartStage start.*/
            StartStage: function (index) {
                var $t;
                this._stage = index;
                this._state = PA.PAGame.FlowState.Loading;
                UnityEngine.Time.timeScale = 1.0;
                this.HideAllPanels();
                if (UnityEngine.GameObject.op_Inequality(this._level, null)) {
                    UnityEngine.MonoBehaviour.Destroy(this._level);
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.Player, null)) {
                    UnityEngine.MonoBehaviour.Destroy(this.Player.gameObject);
                }
                this._enemies.clear();

                var cfg = this.stages[index];
                this._level = UnityEngine.Object.Instantiate(UnityEngine.GameObject, cfg.prefab);
                this._level.name = cfg.name;
                this._background = this._level.transform.Find("Background");
                this.ApplyBackgroundOverride();

                var enemiesRoot = this._level.transform.Find("Enemies");
                if (UnityEngine.Component.op_Inequality(enemiesRoot, null)) {
                    $t = Bridge.getEnumerator(enemiesRoot);
                    try {
                        while ($t.moveNext()) {
                            var t = Bridge.cast($t.Current, UnityEngine.Transform);
                            var ecfg = PA.PAGame.FindEnemyCfg(cfg, t.name);
                            if (ecfg == null) {
                                t.gameObject.SetActive(false);
                                continue;
                            }
                            var e = t.gameObject.AddComponent(PA.PAEnemy);
                            e.Init(ecfg, this.arrowPrefab);
                            this._enemies.add(e);
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                }
                this._alive = this._enemies.Count;

                this.Player = this.BuildPlayer(new pc.Vec3( cfg.spawnX, cfg.spawnY, 0.0 ));
                this.Player.Init();
                if (index === 0 && this.stage1StartOnWall) {
                    this.PlaceOnWallFacingEnemy();
                }

                this.ComputeCameraBounds();
                var cp = this.cam.transform.position.$clone();
                this.cam.transform.position = new pc.Vec3( this._camX, Math.max(this._camMinY, Math.min(this.Player.Center.y + this.cameraLead, this._camMaxY)), cp.z );

                if (UnityEngine.GameObject.op_Inequality(this.gameplayUI, null)) {
                    this.gameplayUI.SetActive(true);
                }
                this.RefreshHp(this.Player.Hp, this.Player.maxHp);
                this.RefreshEnemyCount();
                this.StartCoroutine$1(this.ShowStageText("STAGE " + (((index + 1) | 0))));

                this._idle = 0.0;
                this._tutWallDone = index === 0 && this.stage1StartOnWall;
                this._tutDone = index !== 0;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.tutorial, null)) {
                    if (index === 0) {
                        this.tutorial.Show();
                    } else {
                        this.tutorial.Hide();
                    }
                }
                this.ShowObjective(true);
                this._state = PA.PAGame.FlowState.Playing;
            },
            /*PA.PAGame.StartStage end.*/

            /*PA.PAGame.PlaceOnWallFacingEnemy start.*/
            PlaceOnWallFacingEnemy: function () {
                if (this._enemies.Count === 0 || UnityEngine.MonoBehaviour.op_Equality(this.Player, null)) {
                    return;
                }
                var e = this._enemies.getItem(0);
                var from = e.Center.$clone();
                var side = this.Player.transform.position.x >= from.x ? 1.0 : -1.0;
                var hit = { v : new UnityEngine.RaycastHit() };
                if (UnityEngine.Physics.Raycast$3(from, new pc.Vec3( side, 0.0, 0.0 ), hit, 20.0, 64) || UnityEngine.Physics.Raycast$3(from, new pc.Vec3( -side, 0.0, 0.0 ), hit, 20.0, 64)) {
                    // contact point a bit lower so the body centre lines up with the enemy
                    this.Player.AttachTo(hit.v.point, hit.v.normal);
                }
            },
            /*PA.PAGame.PlaceOnWallFacingEnemy end.*/

            /*PA.PAGame.BuildPlayer start.*/
            BuildPlayer: function (spawn) {
                // Player (logic, feet pivot) -> FacePivot (left/right) -> model (animated).
                // The model is created directly under the pivot at local zero so the
                // Animator caches a zero local pose (no double offset).
                var root = new UnityEngine.GameObject.$ctor2("Player");
                root.transform.position = spawn.$clone();
                var pivot = new UnityEngine.GameObject.$ctor2("FacePivot").transform;
                pivot.SetParent(root.transform, false);
                pivot.localPosition = new pc.Vec3( 0.0, 0.0, -0.6 );
                var model = UnityEngine.Object.Instantiate$1(UnityEngine.GameObject, this.playerPrefab, pivot, false);
                model.transform.localPosition = pc.Vec3.ZERO.clone();
                model.transform.localRotation = this.playerPrefab.transform.localRotation.$clone();
                var p = root.AddComponent(PA.PAPlayer);
                p.visual = pivot;
                p.animator = model.GetComponent(UnityEngine.Animator);
                if (UnityEngine.Component.op_Inequality(p.animator, null)) {
                    p.animator.applyRootMotion = false;
                }
                if (UnityEngine.Component.op_Inequality(p.animator, null)) {
                    p.animator.gameObject.AddComponent(PA.PAAnimEventSink);
                }
                p.faceRightY = this.playerFaceRightY;
                p.faceLeftY = this.playerFaceLeftY;
                var arrow = model.transform.Find("arrow");
                if (UnityEngine.Component.op_Inequality(arrow, null)) {
                    arrow.SetParent(root.transform, true);
                    p.aimArrow = arrow;
                }
                var ind = model.transform.Find("AimIndicator");
                if (UnityEngine.Component.op_Inequality(ind, null)) {
                    ind.gameObject.SetActive(false);
                }
                p.webs = model.GetComponentsInChildren(UnityEngine.LineRenderer, true);
                pivot.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, this.playerFaceRightY, 0.0 );
                return p;
            },
            /*PA.PAGame.BuildPlayer end.*/

            /*PA.PAGame.ComputeCameraBounds start.*/
            ComputeCameraBounds: function () {
                var $t;
                var terrain = this._level.transform.Find("Terrain");
                var b = new pc.BoundingBox( new pc.Vec3( this.stages[this._stage].spawnX, this.stages[this._stage].spawnY, 0.0 ), new pc.Vec3( 1, 1, 1 ).scale( 0.5 ) );
                if (UnityEngine.Component.op_Inequality(terrain, null)) {
                    $t = Bridge.getEnumerator(terrain.GetComponentsInChildren(UnityEngine.Renderer));
                    try {
                        while ($t.moveNext()) {
                            var r = $t.Current;
                            b.add( r.bounds );
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                }
                this._camX = b.center.x;
                this._levelBounds = b;
                this.UpdateCameraClamp();
            },
            /*PA.PAGame.ComputeCameraBounds end.*/

            /*PA.PAGame.UpdateCameraClamp start.*/
            UpdateCameraClamp: function () {
                var size = this.OrthoSize();
                this._camMinY = this._levelBounds.min.y + size * 0.85;
                this._camMaxY = UnityEngine.Mathf.Max(this._camMinY, this._levelBounds.max.y - size * 0.85);
            },
            /*PA.PAGame.UpdateCameraClamp end.*/

            /*PA.PAGame.OrthoSize start.*/
            OrthoSize: function () {
                var aspect = UnityEngine.Screen.width / UnityEngine.Mathf.Max(1, UnityEngine.Screen.height);
                if (aspect >= 1.0) {
                    return this.landscapeOrthoSize;
                }
                return UnityEngine.Mathf.Max(this.minOrthoSize, this.viewWidth * 0.5 / UnityEngine.Mathf.Max(0.01, aspect));
            },
            /*PA.PAGame.OrthoSize end.*/

            /*PA.PAGame.Update start.*/
            Update: function () {
                var ts = 1.0;
                if (this._state === PA.PAGame.FlowState.Playing && UnityEngine.MonoBehaviour.op_Inequality(this.Player, null) && this.Player.IsAiming) {
                    ts = this.aimTimeScale;
                }
                // kill slow-motion also plays out on the last kill (state already Result)
                if ((this._state === PA.PAGame.FlowState.Playing || this._state === PA.PAGame.FlowState.Result) && UnityEngine.Time.unscaledTime < this._killSlowUntil) {
                    ts = UnityEngine.Mathf.Min(ts, this.killTimeScale);
                }
                UnityEngine.Time.timeScale = ts;
                UnityEngine.Time.fixedDeltaTime = 0.02 * ts;

                if (UnityEngine.MonoBehaviour.op_Inequality(this.tutorial, null)) {
                    var idleOk = this.InputEnabled && this.Player.IsAttached && !UnityEngine.Input.GetMouseButton(0);
                    if (idleOk) {
                        this._idle += UnityEngine.Time.unscaledDeltaTime;
                        if (this._idle >= (this._stage > 0 ? this.laterStageHintDelay : this.idleHintDelay)) {
                            this.tutorial.Show();
                        }
                    } else {
                        this._idle = 0.0;
                        if (!this.InputEnabled) {
                            this.tutorial.Hide();
                        }
                    }
                }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.damageOverlay, null) && this.damageOverlay.alpha > 0.0) {
                    this.damageOverlay.alpha = UnityEngine.Mathf.MoveTowards(this.damageOverlay.alpha, 0.0, UnityEngine.Time.unscaledDeltaTime * 1.5);
                }
            },
            /*PA.PAGame.Update end.*/

            /*PA.PAGame.LateUpdate start.*/
            LateUpdate: function () {
                this.UpdateObjective();
                if (UnityEngine.Component.op_Inequality(this._winTitleRect, null) && this._winTitleRect.gameObject.activeInHierarchy) {
                    this._winTitleRect.localScale = this._winTitleScale.$clone().clone().scale( PA.PAGame.FitTextWidth(this._winTitleRect, this._winTitleRect.rect.width, this._winTitleScale.x) );
                }
                if (UnityEngine.Component.op_Equality(this.cam, null)) {
                    return;
                }
                this.cam.orthographic = true;
                this.cam.orthographicSize = this.OrthoSize();
                this.UpdateCameraClamp();
                if (UnityEngine.MonoBehaviour.op_Inequality(this.canvasScaler, null)) {
                    this.canvasScaler.matchWidthOrHeight = UnityEngine.Screen.width > UnityEngine.Screen.height ? 1.0 : 0.5;
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.downloadButton, null)) {
                    var lsc = this.downloadButton.GetComponentInParent(UnityEngine.UI.CanvasScaler);
                    if (UnityEngine.MonoBehaviour.op_Inequality(lsc, null)) {
                        lsc.matchWidthOrHeight = UnityEngine.Screen.width > UnityEngine.Screen.height ? 1.0 : 0.5;
                    }
                }
                var pos = this.cam.transform.position.$clone();
                if (UnityEngine.MonoBehaviour.op_Inequality(this.Player, null) && this.Player.IsAlive) {
                    var targetY = Math.max(this._camMinY, Math.min(this.Player.Center.y + this.cameraLead, this._camMaxY));
                    pos.y = UnityEngine.Mathf.SmoothDamp$1(pos.y, targetY, Bridge.ref(this, "_camVel"), this.followSmooth, window.Infinity, UnityEngine.Time.unscaledDeltaTime);
                }
                pos.x = this._camX;
                this._shake = UnityEngine.Mathf.MoveTowards(this._shake, 0.0, UnityEngine.Time.unscaledDeltaTime * 1.2);
                var off = UnityEngine.Random.insideUnitCircle.$clone().scale( this._shake );
                this.cam.transform.position = new pc.Vec3( pos.x + off.x, pos.y + off.y, pos.z );

                if (UnityEngine.Component.op_Inequality(this._background, null)) {
                    var sr = this._background.GetComponent(UnityEngine.SpriteRenderer);
                    this._background.position = new pc.Vec3( pos.x, pos.y, 10.0 );
                    if (UnityEngine.Component.op_Inequality(sr, null) && sr.sprite != null) {
                        var h = this.cam.orthographicSize * 2.0 * 1.08;
                        var w = h * this.cam.aspect;
                        var s = UnityEngine.Vector2.FromVector3(sr.sprite.bounds.halfExtents.$clone().scale( 2 ).$clone());
                        var k = UnityEngine.Mathf.Max(w / s.x, h / s.y);
                        this._background.localScale = new pc.Vec3( k, k, 1.0 );
                    }
                }
            },
            /*PA.PAGame.LateUpdate end.*/

            /*PA.PAGame.Shake start.*/
            Shake: function (amount) {
                this._shake = UnityEngine.Mathf.Max(this._shake, amount);
            },
            /*PA.PAGame.Shake end.*/

            /*PA.PAGame.OnFirstTouch start.*/
            OnFirstTouch: function () {
                this._idle = 0.0;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.tutorial, null)) {
                    this.tutorial.Hide();
                }
            },
            /*PA.PAGame.OnFirstTouch end.*/

            /*PA.PAGame.TutorialTarget start.*/
            /**
             * @instance
             * @public
             * @this PA.PAGame
             * @memberof PA.PAGame
             * @param   {UnityEngine.Vector3}    target
             * @return  {boolean}
             */
            TutorialTarget: function (target) {
                target.v = pc.Vec3.ZERO.clone();
                var e = this.NearestEnemy();
                if (!this._tutDone && !this._tutWallDone && UnityEngine.MonoBehaviour.op_Inequality(e, null)) {
                    var hit = { v : new UnityEngine.RaycastHit() };
                    var from = e.Center.$clone();
                    var side = UnityEngine.MonoBehaviour.op_Inequality(this.Player, null) && this.Player.Center.x > e.Center.x ? 1.0 : -1.0;
                    if (UnityEngine.Physics.Raycast$3(from, new pc.Vec3( side, 0.0, 0.0 ), hit, 20.0, 64) || UnityEngine.Physics.Raycast$3(from, new pc.Vec3( -side, 0.0, 0.0 ), hit, 20.0, 64)) {
                        target.v = hit.v.point.$clone();
                        return true;
                    }
                }
                if (UnityEngine.MonoBehaviour.op_Equality(e, null)) {
                    return false;
                }
                target.v = e.Center.$clone();
                if (UnityEngine.MonoBehaviour.op_Inequality(this.Player, null)) {
                    var from1 = this.Player.BodyCenter.$clone();
                    // prefer the nearest enemy that can be kicked in a straight line from here
                    var clear = this.NearestClearEnemy(from1);
                    if (UnityEngine.MonoBehaviour.op_Inequality(clear, null)) {
                        target.v = clear.Center.$clone();
                        return true;
                    }
                    if (UnityEngine.Physics.Linecast$1(from1, e.Center, 64)) {
                        var wall = { v : new UnityEngine.Vector3() };
                        if (this.KickSpotTarget(from1.$clone(), e.Center.$clone(), wall) || this.WallHintTarget(from1, e.Center, wall)) {
                            target.v = wall.v.$clone();
                        }
                    }
                }
                return true;
            },
            /*PA.PAGame.TutorialTarget end.*/

            /*PA.PAGame.NearestClearEnemy start.*/
            NearestClearEnemy: function (from) {
                var best = null;
                var bd = 3.40282347E+38;
                for (var i = 0; i < this._enemies.Count; i = (i + 1) | 0) {
                    var en = this._enemies.getItem(i);
                    if (UnityEngine.MonoBehaviour.op_Equality(en, null) || !en.IsAlive) {
                        continue;
                    }
                    if (UnityEngine.Physics.Linecast$1(from, en.Center, 64)) {
                        continue;
                    }
                    var d = (en.Center.$clone().sub( from )).lengthSq();
                    if (d < bd) {
                        bd = d;
                        best = en;
                    }
                }
                return best;
            },
            /*PA.PAGame.NearestClearEnemy end.*/

            /*PA.PAGame.KickSpotTarget start.*/
            KickSpotTarget: function (from, enemy, target) {
                target.v = pc.Vec3.ZERO.clone();
                var best = 3.40282347E+38;
                for (var deg = -30; deg <= 210; deg = (deg + 4) | 0) {
                    var a = deg * UnityEngine.Mathf.Deg2Rad;
                    var d = new pc.Vec3( Math.cos(a), Math.sin(a), 0.0 );
                    var hit = { v : new UnityEngine.RaycastHit() };
                    if (!UnityEngine.Physics.Raycast$3(from, d, hit, 30.0, 64) || hit.v.distance < 1.0) {
                        continue;
                    }
                    if (hit.v.normal.y > 0.7 && hit.v.point.y < from.y + 0.5) {
                        continue;
                    } // floor we are already on
                    var spot = hit.v.point.$clone().add( hit.v.normal.$clone().clone().scale( 0.55 ) );
                    spot.z = 0.0;
                    var near = 3.40282347E+38; // closest enemy kickable from there
                    for (var k = 0; k < this._enemies.Count; k = (k + 1) | 0) {
                        var en = this._enemies.getItem(k);
                        if (UnityEngine.MonoBehaviour.op_Equality(en, null) || !en.IsAlive || UnityEngine.Physics.Linecast$1(spot, en.Center, 64)) {
                            continue;
                        }
                        near = UnityEngine.Mathf.Min(near, (spot.$clone().sub( en.Center )).length());
                    }
                    if (near === 3.40282347E+38) {
                        continue;
                    }
                    var score = near + hit.v.distance * 0.25 + (spot.$clone().sub( enemy )).length() * 0.15;
                    if (score < best) {
                        best = score;
                        target.v = hit.v.point.$clone();
                    }
                }
                return best < 3.40282347E+38;
            },
            /*PA.PAGame.KickSpotTarget end.*/

            /*PA.PAGame.WallHintTarget start.*/
            WallHintTarget: function (from, enemy, target) {
                var $t;
                target.v = pc.Vec3.ZERO.clone();
                var side = Math.abs(enemy.x - from.x) < 0.05 ? 1.0 : ($t = enemy.x - from.x, ($t === 0 ? 1 : Math.sign($t)));
                var vert = enemy.y >= from.y ? 1.0 : -1.0;
                var angles = System.Array.init([
                    35.0, 
                    20.0, 
                    50.0, 
                    0.0, 
                    65.0
                ], System.Single);
                for (var pass = 0; pass < 2; pass = (pass + 1) | 0) {
                    var sx = pass === 0 ? side : -side;
                    for (var i = 0; i < angles.length; i = (i + 1) | 0) {
                        var a = angles[i] * UnityEngine.Mathf.Deg2Rad;
                        var d = new pc.Vec3( sx * Math.cos(a), vert * Math.sin(a), 0.0 );
                        var hit = { v : new UnityEngine.RaycastHit() };
                        if (UnityEngine.Physics.Raycast$3(from, d, hit, 25.0, 64) && Math.abs(hit.v.normal.x) > 0.7 && hit.v.distance > 0.8) {
                            target.v = hit.v.point.$clone();
                            return true;
                        }
                    }
                }
                return false;
            },
            /*PA.PAGame.WallHintTarget end.*/

            /*PA.PAGame.OnPlayerAttached start.*/
            OnPlayerAttached: function (normal) {
                if (this._tutDone || this._state !== PA.PAGame.FlowState.Playing) {
                    return;
                }
                if (!this._tutWallDone && Math.abs(normal.x) > 0.5) {
                    this._tutWallDone = true;
                }
                this._idle = 0.0;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.tutorial, null)) {
                    this.tutorial.Show();
                }
            },
            /*PA.PAGame.OnPlayerAttached end.*/

            /*PA.PAGame.NearestEnemy start.*/
            NearestEnemy: function () {
                if (UnityEngine.MonoBehaviour.op_Equality(this.Player, null)) {
                    return null;
                }
                var best = null;
                var bd = 3.40282347E+38;
                for (var i = 0; i < this._enemies.Count; i = (i + 1) | 0) {
                    var e = this._enemies.getItem(i);
                    if (UnityEngine.MonoBehaviour.op_Equality(e, null) || !e.IsAlive) {
                        continue;
                    }
                    var d = (e.Center.$clone().sub( this.Player.Center )).lengthSq();
                    if (d < bd) {
                        bd = d;
                        best = e;
                    }
                }
                return best;
            },
            /*PA.PAGame.NearestEnemy end.*/

            /*PA.PAGame.OnEnemyKilled start.*/
            OnEnemyKilled: function (e) {
                this._alive = UnityEngine.Mathf.Max(0, ((this._alive - 1) | 0));
                this._tutDone = true;
                this.ShowObjective(false);
                this.RefreshEnemyCount();
                this._killSlowUntil = UnityEngine.Time.unscaledTime + this.killSlowDuration;
                this.Shake(0.3);

                this._combo = UnityEngine.Time.unscaledTime - this._lastKill <= this.comboWindow ? ((this._combo + 1) | 0) : 1;
                this._lastKill = UnityEngine.Time.unscaledTime;
                if (UnityEngine.MonoBehaviour.op_Inequality(PA.PAAudio.I, null)) {
                    if (this._combo === 2) {
                        PA.PAAudio.Play(PA.PAAudio.I.doubleKill);
                    } else {
                        if (this._combo >= 3) {
                            PA.PAAudio.Play(PA.PAAudio.I.tripleKill);
                        }
                    }
                }

                if (this._alive === 0 && this._state === PA.PAGame.FlowState.Playing) {
                    this.StartCoroutine$1(this.WinRoutine());
                }
            },
            /*PA.PAGame.OnEnemyKilled end.*/

            /*PA.PAGame.WinRoutine start.*/
            WinRoutine: function () {
                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    w,
                    last,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this._state = PA.PAGame.FlowState.Result;
                                        if (UnityEngine.MonoBehaviour.op_Inequality(this.tutorial, null)) {
                                            this.tutorial.Hide();
                                        }
                                        this.ShowPraise(this._stage);
                                        // let the kill slow-motion and landing play out
                                        $enumerator.current = new UnityEngine.WaitForSecondsRealtime(1.0);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    if ( UnityEngine.Time.unscaledTime < this._killSlowUntil ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    w = 0.0;
                                    $step = 5;
                                    continue;
                                }
                                case 5: {
                                    if ( UnityEngine.MonoBehaviour.op_Inequality(this.Player, null) && !this.Player.IsAttached && w < 1.2 ) {
                                            $step = 6;
                                            continue;
                                        } 
                                        $step = 8;
                                        continue;
                                }
                                case 6: {
                                    w += UnityEngine.Time.unscaledDeltaTime;
                                        $enumerator.current = null;
                                        $step = 7;
                                        return true;
                                }
                                case 7: {
                                    
                                        $step = 5;
                                        continue;
                                }
                                case 8: {
                                    last = this._stage >= ((this.stages.length - 1) | 0);
                                        if (last) {
                                            $step = 9;
                                            continue;
                                        } 
                                        $step = 11;
                                        continue;
                                }
                                case 9: {
                                    if (UnityEngine.MonoBehaviour.op_Inequality(this.Player, null)) {
                                            this.Player.PlayWin();
                                        }
                                        PA.PAAudio.Play(UnityEngine.MonoBehaviour.op_Inequality(PA.PAAudio.I, null) ? PA.PAAudio.I.win : null);
                                        $enumerator.current = new UnityEngine.WaitForSecondsRealtime(0.8);
                                        $step = 10;
                                        return true;
                                }
                                case 10: {
                                    this.ShowEndCard();
                                        return false;
                                    $step = 11;
                                    continue;
                                }
                                case 11: {
                                    // no win panel between stages: fade to black -> next stage -> fade in
                                        PA.PAAudio.Play(UnityEngine.MonoBehaviour.op_Inequality(PA.PAAudio.I, null) ? PA.PAAudio.I.win : null, 0.6);
                                        this.HidePraise();
                                        $enumerator.current = this.Fade(0.0, 1.0, this.fadeDuration);
                                        $step = 12;
                                        return true;
                                }
                                case 12: {
                                    this.StartStage(((this._stage + 1) | 0));
                                        $enumerator.current = new UnityEngine.WaitForSecondsRealtime(0.15);
                                        $step = 13;
                                        return true;
                                }
                                case 13: {
                                    $enumerator.current = this.Fade(1.0, 0.0, this.fadeDuration);
                                        $step = 14;
                                        return true;
                                }
                                case 14: {

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*PA.PAGame.WinRoutine end.*/

            /*PA.PAGame.Fade start.*/
            Fade: function (from, to, duration) {
                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    t,
                    c,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if (UnityEngine.MonoBehaviour.op_Equality(this.fadeOverlay, null)) {
                                            $step = 1;
                                            continue;
                                        } 
                                        $step = 2;
                                        continue;
                                }
                                case 1: {
                                    return false;
                                }
                                case 2: {
                                    this.fadeOverlay.gameObject.SetActive(true);
                                        this.fadeOverlay.raycastTarget = true;
                                        t = 0.0;
                                        c = this.fadeOverlay.color.$clone();
                                    $step = 3;
                                    continue;
                                }
                                case 3: {
                                    if ( t < duration ) {
                                            $step = 4;
                                            continue;
                                        } 
                                        $step = 6;
                                        continue;
                                }
                                case 4: {
                                    t += UnityEngine.Time.unscaledDeltaTime;
                                        c.a = pc.math.lerp(from, to, Math.max(0, Math.min(1, t / duration)));
                                        this.fadeOverlay.color = c.$clone();
                                        $enumerator.current = null;
                                        $step = 5;
                                        return true;
                                }
                                case 5: {
                                    
                                        $step = 3;
                                        continue;
                                }
                                case 6: {
                                    c.a = to;
                                        this.fadeOverlay.color = c.$clone();
                                        if (to <= 0.0) {
                                            this.fadeOverlay.raycastTarget = false;
                                            this.fadeOverlay.gameObject.SetActive(false);
                                        }

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*PA.PAGame.Fade end.*/

            /*PA.PAGame.OnPlayerHurt start.*/
            OnPlayerHurt: function (hp, max) {
                this.RefreshHp(hp, max);
                if (UnityEngine.MonoBehaviour.op_Inequality(this.damageOverlay, null)) {
                    this.damageOverlay.alpha = 1.0;
                }
            },
            /*PA.PAGame.OnPlayerHurt end.*/

            /*PA.PAGame.OnPlayerDead start.*/
            OnPlayerDead: function () {
                if (this._state !== PA.PAGame.FlowState.Playing) {
                    return;
                }
                this.RefreshHp(0, 1);
                this.StartCoroutine$1(this.FailRoutine());
            },
            /*PA.PAGame.OnPlayerDead end.*/

            /*PA.PAGame.FailRoutine start.*/
            FailRoutine: function () {
                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this._state = PA.PAGame.FlowState.Result;
                                        if (UnityEngine.MonoBehaviour.op_Inequality(this.tutorial, null)) {
                                            this.tutorial.Hide();
                                        }
                                        $enumerator.current = new UnityEngine.WaitForSecondsRealtime(1.2);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    UnityEngine.Time.timeScale = 1.0;
                                        PA.PAAudio.Play(UnityEngine.MonoBehaviour.op_Inequality(PA.PAAudio.I, null) ? PA.PAAudio.I.fail : null);
                                        if (UnityEngine.MonoBehaviour.op_Inequality(this.retryText, null)) {
                                            this.retryText.text = "TRY AGAIN";
                                        }
                                        if (UnityEngine.MonoBehaviour.op_Inequality(this.failCtaText, null)) {
                                            this.failCtaText.text = "DOWNLOAD";
                                        }
                                        this.ShowPanel(this.failPanel);

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*PA.PAGame.FailRoutine end.*/

            /*PA.PAGame.OnWinButton start.*/
            OnWinButton: function () {
                PA.PAAudio.Play(UnityEngine.MonoBehaviour.op_Inequality(PA.PAAudio.I, null) ? PA.PAAudio.I.click : null);
                this.StartStage(UnityEngine.Mathf.Min(((this._stage + 1) | 0), ((this.stages.length - 1) | 0)));
            },
            /*PA.PAGame.OnWinButton end.*/

            /*PA.PAGame.OnRetry start.*/
            OnRetry: function () {
                PA.PAAudio.Play(UnityEngine.MonoBehaviour.op_Inequality(PA.PAAudio.I, null) ? PA.PAAudio.I.click : null);
                this.StartStage(this._stage);
            },
            /*PA.PAGame.OnRetry end.*/

            /*PA.PAGame.GoToCta start.*/
            GoToCta: function () {
                if (this._gameEnded || this._ctaArmed) {
                    return;
                }
                this._ctaArmed = true;
                this.ShowObjective(false);
                if (UnityEngine.MonoBehaviour.op_Inequality(this.tutorial, null)) {
                    this.tutorial.Hide();
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.ctaOverlay, null)) {
                    this.ctaOverlay.gameObject.SetActive(true);
                    this.ctaOverlay.transform.SetAsLastSibling();
                } else {
                    this.OnCtaOverlayClick();
                }
            },
            /*PA.PAGame.GoToCta end.*/

            /*PA.PAGame.ShowPraise start.*/
            ShowPraise: function (stage) {
                if (UnityEngine.MonoBehaviour.op_Equality(this.praiseText, null) || this.praiseMessages == null || this.praiseMessages.length === 0) {
                    return;
                }
                this.praiseText.text = this.praiseMessages[Math.max(0, Math.min(stage, ((this.praiseMessages.length - 1) | 0)))];
                if (this._praiseCo != null) {
                    this.StopCoroutine$2(this._praiseCo);
                }
                this._praiseCo = this.StartCoroutine$1(this.PraiseIn());
            },
            /*PA.PAGame.ShowPraise end.*/

            /*PA.PAGame.PraiseIn start.*/
            PraiseIn: function () {
                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    tr,
                    t,
                    k,
                    s,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    tr = this.praiseText.transform$1;
                                        this.praiseText.gameObject.SetActive(true);
                                        this.praiseText.alpha = 1.0;
                                        t = 0.0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( t < 0.45 ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    t += UnityEngine.Time.unscaledDeltaTime;
                                        k = Math.max(0, Math.min(1, t / 0.45));
                                        // overshoot pop: 0 -> 1.25 -> 1, with a small tilt settling to -4 degrees
                                        s = k < 0.6 ? pc.math.lerp(0.0, 1.25, k / 0.6) : pc.math.lerp(1.25, 1.0, (k - 0.6) / 0.4);
                                        tr.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (s * this.PraiseScale()) );
                                        tr.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, pc.math.lerp(12.0, -4.0, k) );
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    tr.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( this.PraiseScale() );
                                        this._praiseCo = null;

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*PA.PAGame.PraiseIn end.*/

            /*PA.PAGame.HidePraise start.*/
            HidePraise: function () {
                if (UnityEngine.MonoBehaviour.op_Equality(this.praiseText, null) || !this.praiseText.gameObject.activeSelf) {
                    return;
                }
                if (this._praiseCo != null) {
                    this.StopCoroutine$2(this._praiseCo);
                }
                this._praiseCo = this.StartCoroutine$1(this.PraiseOut());
            },
            /*PA.PAGame.HidePraise end.*/

            /*PA.PAGame.PraiseOut start.*/
            PraiseOut: function () {
                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    t,
                    tr,
                    s0,
                    k,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    t = 0.0;
                                        tr = this.praiseText.transform$1;
                                        s0 = tr.localScale.$clone();
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( t < 0.25 ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    t += UnityEngine.Time.unscaledDeltaTime;
                                        k = Math.max(0, Math.min(1, t / 0.25));
                                        this.praiseText.alpha = 1.0 - k;
                                        tr.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( UnityEngine.Mathf.Min(s0.x * (1.0 + 0.2 * k), 1.25 * this.PraiseScale()) );
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    this.praiseText.gameObject.SetActive(false);
                                        this._praiseCo = null;

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*PA.PAGame.PraiseOut end.*/

            /*PA.PAGame.ShowObjective start.*/
            ShowObjective: function (on) {
                if (UnityEngine.MonoBehaviour.op_Equality(this.objectiveText, null)) {
                    return;
                }
                if (this._objectiveShownAt < -0.5 && on) {
                    this._objectiveScale = this.objectiveText.transform$1.localScale.$clone();
                }
                if (on) {
                    this.objectiveText.text = this.objectiveMessage;
                    this.objectiveText.gameObject.SetActive(true);
                    this._objectiveShownAt = UnityEngine.Time.unscaledTime;
                    this.objectiveText.transform$1.localScale = this._objectiveScale.$clone().clone().scale( 1.4 );
                } else {
                    this.objectiveText.gameObject.SetActive(false);
                }
            },
            /*PA.PAGame.ShowObjective end.*/

            /*PA.PAGame.UpdateObjective start.*/
            UpdateObjective: function () {
                if (UnityEngine.MonoBehaviour.op_Equality(this.objectiveText, null) || !this.objectiveText.gameObject.activeSelf || this._objectiveShownAt < 0.0) {
                    return;
                }
                var k = Math.max(0, Math.min(1, (UnityEngine.Time.unscaledTime - this._objectiveShownAt) / 0.3));
                var s = pc.math.lerp(1.4, 1.0, 1.0 - (1.0 - k) * (1.0 - k));
                this.objectiveText.transform$1.localScale = this._objectiveScale.$clone().clone().scale( s );
            },
            /*PA.PAGame.UpdateObjective end.*/

            /*PA.PAGame.OnCtaOverlayClick start.*/
            OnCtaOverlayClick: function () {
                this.OpenStore();
            },
            /*PA.PAGame.OnCtaOverlayClick end.*/

            /*PA.PAGame.EndGame start.*/
            EndGame: function () {
                if (this._gameEnded) {
                    return;
                }
                this._gameEnded = true;
                Luna.Unity.LifeCycle.GameEnded();
            },
            /*PA.PAGame.EndGame end.*/

            /*PA.PAGame.PraiseScale start.*/
            PraiseScale: function () {
                var rect = this.praiseText.rectTransform$1;
                // Allow for the label's rotation and maximum overshoot.
                return PA.PAGame.FitTextWidth(rect, rect.rect.size.length(), 1.25);
            },
            /*PA.PAGame.PraiseScale end.*/

            /*PA.PAGame.SetDownloadLabel start.*/
            SetDownloadLabel: function (label) {
                if (UnityEngine.MonoBehaviour.op_Equality(label, null)) {
                    return;
                }
                if (this._downloadFont == null) {
                    label.text = "DOWNLOAD";
                    return;
                }
                if (!label.enabled) {
                    return;
                }

                var button = Bridge.cast(label.transform$1.parent, UnityEngine.RectTransform);
                var size = UnityEngine.Mathf.Max(1, Math.floor(UnityEngine.Mathf.Min(button.rect.width * 0.17, button.rect.height * 0.7)));
                var stroke = UnityEngine.Mathf.Max(1.5, size * 0.065);
                var outline = new UnityEngine.Color32.$ctor1(18, 32, 12, 255);
                for (var i = 0; i < 8; i = (i + 1) | 0) {
                    var angle = i * UnityEngine.Mathf.PI / 4.0;
                    var offset = new pc.Vec2( Math.cos(angle), Math.sin(angle) ).scale( stroke );
                    this.AddDownloadText(button, "Download Stroke", size, UnityEngine.Color32.op_Implicit(outline), offset);
                }
                this.AddDownloadText(button, "Download Label", size, new pc.Color( 1, 1, 1, 1 ), pc.Vec2.ZERO.clone());
                label.enabled = false;
            },
            /*PA.PAGame.SetDownloadLabel end.*/

            /*PA.PAGame.AddDownloadText start.*/
            AddDownloadText: function (button, objectName, size, color, offset) {
                var text = new UnityEngine.GameObject.$ctor3(objectName, UnityEngine.RectTransform).AddComponent(UnityEngine.UI.Text);
                var rect = text.rectTransform;
                rect.SetParent(button, false);
                rect.anchorMin = pc.Vec2.ZERO.clone();
                rect.anchorMax = pc.Vec2.ONE.clone();
                rect.offsetMin = (rect.offsetMax = offset.$clone(), offset.$clone());
                text.font = this._downloadFont;
                text.fontSize = size;
                text.text = "DOWNLOAD";
                text.alignment = UnityEngine.TextAnchor.MiddleCenter;
                text.horizontalOverflow = UnityEngine.HorizontalWrapMode.Overflow;
                text.verticalOverflow = UnityEngine.VerticalWrapMode.Overflow;
                text.color = color.$clone();
                text.raycastTarget = false;
            },
            /*PA.PAGame.AddDownloadText end.*/

            /*PA.PAGame.ApplyBackgroundOverride start.*/
            ApplyBackgroundOverride: function () {
                var lc = PA.LunaController.I;
                if (UnityEngine.MonoBehaviour.op_Equality(lc, null) || UnityEngine.Component.op_Equality(this._background, null) || lc.GetBackground(this._stage) == null) {
                    return;
                }
                var sr = this._background.GetComponent(UnityEngine.SpriteRenderer);
                if (UnityEngine.Component.op_Inequality(sr, null)) {
                    sr.sprite = lc.GetBackgroundSprite(this._stage, sr.sprite);
                }
            },
            /*PA.PAGame.ApplyBackgroundOverride end.*/

            /*PA.PAGame.ShowEndCard start.*/
            ShowEndCard: function () {
                this._state = PA.PAGame.FlowState.End;
                this.ShowObjective(false);
                this.HidePraise();
                if (UnityEngine.GameObject.op_Inequality(this.gameplayUI, null)) {
                    this.gameplayUI.SetActive(false);
                }
                this.SetDownloadLabel(this.winButtonText);
                if (UnityEngine.MonoBehaviour.op_Inequality(this.winButton, null)) {
                    this.winButton.onClick.RemoveAllListeners();
                    this.winButton.onClick.AddListener(Bridge.fn.cacheBind(this, this.OpenStore));
                }
                this.ShowPanel(this.winPanel);
                if (UnityEngine.GameObject.op_Inequality(this.endCardRoot, null)) {
                    this.endCardRoot.SetActive(true);
                }
                if (UnityEngine.GameObject.op_Inequality(this.endCardActorRig, null)) {
                    this.endCardActorRig.SetActive(true);
                }
                if (UnityEngine.GameObject.op_Inequality(this.endCardActorImage, null)) {
                    this.endCardActorImage.SetActive(true);
                }
                this.EndGame();
            },
            /*PA.PAGame.ShowEndCard end.*/

            /*PA.PAGame.Capture start.*/
            Capture: function (r) {
                var s = new PA.PAGame.RectState();
                s.rt = r;
                if (UnityEngine.Component.op_Equality(r, null)) {
                    return s.$clone();
                }
                s.aMin = r.anchorMin.$clone();
                s.aMax = r.anchorMax.$clone();
                s.pivot = r.pivot.$clone();
                s.pos = r.anchoredPosition.$clone();
                s.scale = r.localScale.$clone();
                return s.$clone();
            },
            /*PA.PAGame.Capture end.*/

            /*PA.PAGame.LayoutEndCard start.*/
            LayoutEndCard: function (landscape) {
                if (UnityEngine.GameObject.op_Equality(this.winPanel, null)) {
                    return;
                }
                if (this._endCardRects == null) {
                    var trophy = this.winPanel.transform.Find("Release Trophy Decoration");
                    this._endCardRects = System.Array.init(4, function (){
                        return new PA.PAGame.RectState();
                    }, PA.PAGame.RectState);
                    this._endCardRects[0] = this.Capture(UnityEngine.GameObject.op_Inequality(this.winTitle, null) ? Bridge.as(this.winTitle.transform, UnityEngine.RectTransform) : null);
                    this._endCardRects[1] = this.Capture(Bridge.as(trophy, UnityEngine.RectTransform));
                    this._endCardRects[2] = this.Capture(UnityEngine.MonoBehaviour.op_Inequality(this.winButton, null) ? Bridge.as(this.winButton.transform, UnityEngine.RectTransform) : null);
                    this._endCardRects[3] = this.Capture(UnityEngine.GameObject.op_Inequality(this.endCardActorImage, null) ? Bridge.as(this.endCardActorImage.transform, UnityEngine.RectTransform) : null);
                }
                var mode = landscape ? 1 : 0;
                if (mode === this._endCardLayout) {
                    return;
                }
                this._endCardLayout = mode;
                if (!landscape) {
                    for (var i = 0; i < this._endCardRects.length; i = (i + 1) | 0) {
                        PA.PAGame.Restore(this._endCardRects[i]);
                    }
                    return;
                }
                PA.PAGame.Place(this._endCardRects[3], new pc.Vec2( -340.0, 150.0 ), 1.8);
                PA.PAGame.Place(this._endCardRects[1], new pc.Vec2( 360.0, 300.0 ), 1.8);
                PA.PAGame.Place(this._endCardRects[0], new pc.Vec2( 360.0, 150.0 ), 1.5);
                PA.PAGame.Place(this._endCardRects[2], new pc.Vec2( 360.0, -200.0 ), 1.5);
            },
            /*PA.PAGame.LayoutEndCard end.*/

            /*PA.PAGame.OpenStore start.*/
            OpenStore: function () {
                PA.PAAudio.Play(UnityEngine.MonoBehaviour.op_Inequality(PA.PAAudio.I, null) ? PA.PAAudio.I.click : null);
                this.EndGame();
                Luna.Unity.Playable.InstallFullGame();
            },
            /*PA.PAGame.OpenStore end.*/

            /*PA.PAGame.HideAllPanels start.*/
            HideAllPanels: function () {
                if (UnityEngine.MonoBehaviour.op_Inequality(this.tutorial, null)) {
                    this.tutorial.Hide();
                }
                if (UnityEngine.GameObject.op_Inequality(this.winPanel, null)) {
                    this.winPanel.SetActive(false);
                }
                if (UnityEngine.GameObject.op_Inequality(this.failPanel, null)) {
                    this.failPanel.SetActive(false);
                }
                if (UnityEngine.GameObject.op_Inequality(this.endCardRoot, null)) {
                    this.endCardRoot.SetActive(false);
                }
                if (UnityEngine.GameObject.op_Inequality(this.endCardActorRig, null)) {
                    this.endCardActorRig.SetActive(false);
                }
                if (UnityEngine.GameObject.op_Inequality(this.endCardActorImage, null)) {
                    this.endCardActorImage.SetActive(false);
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.stageText, null)) {
                    this.stageText.gameObject.SetActive(false);
                }
            },
            /*PA.PAGame.HideAllPanels end.*/

            /*PA.PAGame.ShowPanel start.*/
            ShowPanel: function (panel) {
                if (UnityEngine.GameObject.op_Equality(panel, null)) {
                    return;
                }
                panel.SetActive(true);
                var cg = panel.GetComponent(UnityEngine.CanvasGroup);
                if (UnityEngine.MonoBehaviour.op_Inequality(cg, null)) {
                    cg.alpha = 1.0;
                    cg.interactable = true;
                    cg.blocksRaycasts = true;
                }
                this.StartCoroutine$1(this.Pop(panel.transform));
            },
            /*PA.PAGame.ShowPanel end.*/

            /*PA.PAGame.Pop start.*/
            Pop: function (t) {
                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    d,
                    e,
                    k,
                    s,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    d = 0.25;
                                        e = 0.0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( e < d ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    e += UnityEngine.Time.unscaledDeltaTime;
                                        k = Math.max(0, Math.min(1, e / d));
                                        s = 0.7 + 0.3 * (1.0 + 2.2 * Math.pow(k - 1.0, 3.0) + 1.2 * Math.pow(k - 1.0, 2.0));
                                        t.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( s );
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    t.localScale = new pc.Vec3( 1, 1, 1 );

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*PA.PAGame.Pop end.*/

            /*PA.PAGame.ShowStageText start.*/
            ShowStageText: function (txt) {
                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    a,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if (UnityEngine.MonoBehaviour.op_Equality(this.stageText, null)) {
                                            $step = 1;
                                            continue;
                                        } 
                                        $step = 2;
                                        continue;
                                }
                                case 1: {
                                    return false;
                                }
                                case 2: {
                                    this.stageText.text = txt;
                                        this.stageText.gameObject.SetActive(true);
                                        this.stageText.alpha = 1.0;
                                        $enumerator.current = new UnityEngine.WaitForSecondsRealtime(1.3);
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    a = 1.0;
                                    $step = 4;
                                    continue;
                                }
                                case 4: {
                                    if ( a > 0.0 ) {
                                            $step = 5;
                                            continue;
                                        } 
                                        $step = 7;
                                        continue;
                                }
                                case 5: {
                                    a -= UnityEngine.Time.unscaledDeltaTime * 2.5;
                                        this.stageText.alpha = a;
                                        $enumerator.current = null;
                                        $step = 6;
                                        return true;
                                }
                                case 6: {
                                    
                                        $step = 4;
                                        continue;
                                }
                                case 7: {
                                    this.stageText.gameObject.SetActive(false);

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*PA.PAGame.ShowStageText end.*/

            /*PA.PAGame.RefreshHp start.*/
            RefreshHp: function (hp, max) {
                if (this.hpIcons == null) {
                    return;
                }
                var shown = Math.ceil(hp / UnityEngine.Mathf.Max(0.01, max) * this.hpIcons.length);
                for (var i = 0; i < this.hpIcons.length; i = (i + 1) | 0) {
                    if (UnityEngine.GameObject.op_Inequality(this.hpIcons[i], null)) {
                        this.hpIcons[i].SetActive(i < shown);
                    }
                }
            },
            /*PA.PAGame.RefreshHp end.*/

            /*PA.PAGame.RefreshEnemyCount start.*/
            RefreshEnemyCount: function () {
                if (UnityEngine.MonoBehaviour.op_Inequality(this.enemyCountText, null)) {
                    this.enemyCountText.text = Bridge.toString(this._alive);
                }
            },
            /*PA.PAGame.RefreshEnemyCount end.*/

            /*PA.PAGame.SpawnHit start.*/
            SpawnHit: function (headTop) {
                var $t;
                var prefab = this.hitVfx;
                if (this.hitVfxs != null && this.hitVfxs.length > 0) {
                    prefab = this.hitVfxs[UnityEngine.Random.Range(0, this.hitVfxs.length)];
                }
                if (UnityEngine.GameObject.op_Equality(prefab, null)) {
                    return;
                }
                var at = headTop.$clone().add( new pc.Vec3( UnityEngine.Random.Range$1(-0.15, 0.15), 0.25 + UnityEngine.Random.Range$1(-0.1, 0.1), -0.5 ) );
                var go = UnityEngine.Object.Instantiate$2(UnityEngine.GameObject, prefab, at, prefab.transform.rotation);
                // TMHF EnemyDeathVfx.Play: scaled time so the hit stays during the kill slow-motion
                $t = Bridge.getEnumerator(go.GetComponentsInChildren(UnityEngine.ParticleSystem, true));
                try {
                    while ($t.moveNext()) {
                        var ps = $t.Current;
                        var m = ps.main;
                        m.useUnscaledTime = false;
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                PA.PAGame.PlayAll(go);
                this.Destroy(go, 3.0);
            },
            /*PA.PAGame.SpawnHit end.*/

            /*PA.PAGame.SpawnBlood start.*/
            SpawnBlood: function (contact) {
                this.SpawnBlood$1(contact, pc.Vec3.UP.clone());
            },
            /*PA.PAGame.SpawnBlood end.*/

            /*PA.PAGame.SpawnBlood$1 start.*/
            SpawnBlood$1: function (contact, dir) {
                PA.PABloodBurst.Spawn(contact, dir, this.bloodPixel, this.bloodMaterial, this.bloodCount);
            },
            /*PA.PAGame.SpawnBlood$1 end.*/

            /*PA.PAGame.Spawn start.*/
            Spawn: function (prefab, p, life) {
                if (UnityEngine.GameObject.op_Equality(prefab, null)) {
                    return;
                }
                var go = UnityEngine.Object.Instantiate$2(UnityEngine.GameObject, prefab, new pc.Vec3( p.x, p.y, -0.5 ), pc.Quat.IDENTITY.clone());
                this.Destroy(go, life);
            },
            /*PA.PAGame.Spawn end.*/


        },
        overloads: {
            "SpawnBlood(Vector3, Vector3)": "SpawnBlood$1"
        }
    });
    /*PA.PAGame end.*/

    /*PA.PAGame+FlowState start.*/
    Bridge.define("PA.PAGame.FlowState", {
        $kind: 1006,
        statics: {
            fields: {
                Loading: 0,
                Playing: 1,
                Result: 2,
                End: 3
            }
        }
    });
    /*PA.PAGame+FlowState end.*/

    /*PA.PAGame+RectState start.*/
    Bridge.define("PA.PAGame.RectState", {
        $kind: 1004,
        statics: {
            methods: {
                getDefaultValue: function () { return new PA.PAGame.RectState(); }
            }
        },
        fields: {
            rt: null,
            aMin: null,
            aMax: null,
            pivot: null,
            pos: null,
            scale: null
        },
        ctors: {
            init: function () {
                this.aMin = new UnityEngine.Vector2();
                this.aMax = new UnityEngine.Vector2();
                this.pivot = new UnityEngine.Vector2();
                this.pos = new UnityEngine.Vector2();
                this.scale = new UnityEngine.Vector3();
            },
            ctor: function () {
                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
                var h = Bridge.addHash([3905214986, this.rt, this.aMin, this.aMax, this.pivot, this.pos, this.scale]);
                return h;
            },
            equals: function (o) {
                if (!Bridge.is(o, PA.PAGame.RectState)) {
                    return false;
                }
                return Bridge.equals(this.rt, o.rt) && Bridge.equals(this.aMin, o.aMin) && Bridge.equals(this.aMax, o.aMax) && Bridge.equals(this.pivot, o.pivot) && Bridge.equals(this.pos, o.pos) && Bridge.equals(this.scale, o.scale);
            },
            $clone: function (to) {
                var s = to || new PA.PAGame.RectState();
                s.rt = this.rt;
                s.aMin = this.aMin.$clone();
                s.aMax = this.aMax.$clone();
                s.pivot = this.pivot.$clone();
                s.pos = this.pos.$clone();
                s.scale = this.scale.$clone();
                return s;
            }
        }
    });
    /*PA.PAGame+RectState end.*/

    /*PA.PAPlayer start.*/
    /**
     * @public
     * @class PA.PAPlayer
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("PA.PAPlayer", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                MapMask: 0,
                EnemyMask: 0,
                debugLog: false,
                Diagonals: null,
                WallR: null,
                FlyR: null,
                KickL: null,
                Y180: null
            },
            ctors: {
                init: function () {
                    this.WallR = new UnityEngine.Vector3();
                    this.FlyR = new UnityEngine.Vector3();
                    this.KickL = new UnityEngine.Vector3();
                    this.Y180 = new UnityEngine.Quaternion();
                    this.MapMask = 64;
                    this.EnemyMask = 256;
                    this.debugLog = false;
                    this.Diagonals = System.Array.init([
                        new pc.Vec3( 0.7071068, 0.7071068, 0.0 ), 
                        new pc.Vec3( -0.7071068, 0.7071068, 0.0 ), 
                        new pc.Vec3( -0.7071068, -0.7071068, 0.0 ), 
                        new pc.Vec3( 0.7071068, -0.7071068, 0.0 )
                    ], UnityEngine.Vector3);
                    this.WallR = new pc.Vec3( 3.8, 14.5, 345.5 );
                    this.FlyR = new pc.Vec3( 30.0, 305.0, 0.0 );
                    this.KickL = new pc.Vec3( 359.0, 198.0, 277.0 );
                    this.Y180 = new pc.Quat().setFromEulerAngles_Unity( 0.0, 180.0, 0.0 );
                }
            },
            methods: {
                /*PA.PAPlayer.FindDeep:static start.*/
                FindDeep: function (t, lowerName) {
                    var $t;
                    if (Bridge.referenceEquals(t.name.toLowerCase(), lowerName)) {
                        return t;
                    }
                    $t = Bridge.getEnumerator(t);
                    try {
                        while ($t.moveNext()) {
                            var c = Bridge.cast($t.Current, UnityEngine.Transform);
                            var r = PA.PAPlayer.FindDeep(c, lowerName);
                            if (UnityEngine.Component.op_Inequality(r, null)) {
                                return r;
                            }
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    return null;
                },
                /*PA.PAPlayer.FindDeep:static end.*/

                /*PA.PAPlayer.Mirror:static start.*/
                Mirror: function (e) {
                    return new pc.Vec3( -e.x, 180.0 - e.y, e.z );
                },
                /*PA.PAPlayer.Mirror:static end.*/

                /*PA.PAPlayer.Pick:static start.*/
                Pick: function (right, faceRight) {
                    return faceRight ? right.$clone() : PA.PAPlayer.Mirror(right);
                },
                /*PA.PAPlayer.Pick:static end.*/


            }
        },
        fields: {
            speed: 0,
            reboundSpeed: 0,
            maxHp: 0,
            faceRightY: 0,
            faceLeftY: 0,
            dragThresholdPixels: 0,
            bodyCenter: 0,
            invulnerableTime: 0,
            wallOffset: null,
            wallClingYaw: 0,
            ceilingOffset: 0,
            visual: null,
            animator: null,
            aimArrow: null,
            webs: null,
            IsAiming: false,
            Hp: 0,
            _hip: null,
            _head: null,
            _state: 0,
            _target: null,
            _targetNormal: null,
            _targetIsSurface: false,
            _targetEnemy: null,
            _velocity: null,
            _surfaceNormal: null,
            _flyDir: null,
            _pressPos: null,
            _aimDir: null,
            _pressed: false,
            _invulnUntil: 0,
            _reboundTime: 0,
            _webAnchor: null,
            _renderers: null,
            _blinkUntil: 0,
            _hitThisTravel: null,
            _faceRight: false,
            _pivotZ: 0,
            _pivotZCached: false
        },
        props: {
            IsAlive: {
                get: function () {
                    return this._state !== PA.PAPlayer.State.Dead;
                }
            },
            IsAttached: {
                get: function () {
                    return this._state === PA.PAPlayer.State.Attached;
                }
            },
            Center: {
                get: function () {
                    return this.transform.position.$clone().add( this.transform.up.$clone().clone().scale( this.bodyCenter ) );
                }
            },
            SurfaceNormal: {
                get: function () {
                    return this._surfaceNormal.$clone();
                }
            },
            BodyCenter: {
                get: function () {
                    if (UnityEngine.Component.op_Equality(this._hip, null) || UnityEngine.Component.op_Equality(this._head, null)) {
                        return this.Center.$clone();
                    }
                    var c = (this._hip.position.$clone().add( this._head.position )).clone().scale( 0.5 );
                    return new pc.Vec3( c.x, c.y, 0.0 );
                }
            }
        },
        ctors: {
            init: function () {
                this.wallOffset = new UnityEngine.Vector2();
                this._target = new UnityEngine.Vector3();
                this._targetNormal = new UnityEngine.Vector3();
                this._velocity = new UnityEngine.Vector3();
                this._surfaceNormal = new UnityEngine.Vector3();
                this._flyDir = new UnityEngine.Vector3();
                this._pressPos = new UnityEngine.Vector2();
                this._aimDir = new UnityEngine.Vector3();
                this._webAnchor = new UnityEngine.Vector3();
                this.speed = 10.0;
                this.reboundSpeed = 7.0;
                this.maxHp = 5.0;
                this.faceRightY = 90.0;
                this.faceLeftY = -90.0;
                this.dragThresholdPixels = 18.0;
                this.bodyCenter = 0.53;
                this.invulnerableTime = 0.8;
                this.wallOffset = new pc.Vec2( 0.25, -0.47 );
                this.wallClingYaw = 0.0;
                this.ceilingOffset = 0.95;
                this._state = PA.PAPlayer.State.Attached;
                this._surfaceNormal = pc.Vec3.UP.clone();
                this._hitThisTravel = new (System.Collections.Generic.HashSet$1(PA.PAEnemy)).ctor();
                this._faceRight = true;
                this._pivotZ = -0.6;
            }
        },
        methods: {
            /*PA.PAPlayer.AttachTo start.*/
            AttachTo: function (point, normal) {
                this.Attach(point.$clone(), normal.$clone(), false);
            },
            /*PA.PAPlayer.AttachTo end.*/

            /*PA.PAPlayer.Init start.*/
            Init: function () {
                this.Hp = this.maxHp;
                if (UnityEngine.Component.op_Inequality(this.aimArrow, null)) {
                    this.aimArrow.gameObject.SetActive(false);
                }
                this._renderers = UnityEngine.Component.op_Inequality(this.visual, null) ? this.visual.GetComponentsInChildren$1(UnityEngine.SkinnedMeshRenderer, true) : System.Array.init(0, null, UnityEngine.Renderer);
                if (UnityEngine.Component.op_Inequality(this.animator, null)) {
                    this._hip = PA.PAPlayer.FindDeep(this.animator.transform, "hip");
                    this._head = PA.PAPlayer.FindDeep(this.animator.transform, "head");
                }
                this.SetWebs(false);
                this.SnapToGround();
            },
            /*PA.PAPlayer.Init end.*/

            /*PA.PAPlayer.SnapToGround start.*/
            SnapToGround: function () {
                var hit = { v : new UnityEngine.RaycastHit() };
                if (UnityEngine.Physics.Raycast$3(this.transform.position.$clone().add( pc.Vec3.UP.clone().clone().scale( 0.5 ) ), pc.Vec3.DOWN.clone(), hit, 5.0, PA.PAPlayer.MapMask)) {
                    this.Attach(hit.v.point.$clone(), hit.v.normal.$clone(), false);
                } else {
                    this.Attach(this.transform.position.$clone(), pc.Vec3.UP.clone(), false);
                }
            },
            /*PA.PAPlayer.SnapToGround end.*/

            /*PA.PAPlayer.Update start.*/
            Update: function () {
                this.UpdateBlink();
                if (this._state === PA.PAPlayer.State.Dead) {
                    this.UpdateDead();
                    return;
                }
                this.HandleInput();
                switch (this._state) {
                    case PA.PAPlayer.State.Flying: 
                        this.UpdateFlying();
                        break;
                    case PA.PAPlayer.State.Rebounding: 
                        this.UpdateRebound();
                        break;
                    case PA.PAPlayer.State.Falling: 
                        this.UpdateFalling();
                        break;
                }
                this.UpdateWebs();
            },
            /*PA.PAPlayer.Update end.*/

            /*PA.PAPlayer.LateUpdate start.*/
            LateUpdate: function () {
                if (UnityEngine.Component.op_Equality(this.animator, null)) {
                    return;
                }
                var m = this.animator.transform;
                m.localPosition = pc.Vec3.ZERO.clone();
                m.localRotation = PA.PAPlayer.Y180.$clone();
            },
            /*PA.PAPlayer.LateUpdate end.*/

            /*PA.PAPlayer.HandleInput start.*/
            HandleInput: function () {
                var game = PA.PAGame.I;
                var canAim = UnityEngine.MonoBehaviour.op_Inequality(game, null) && game.InputEnabled;
                if (!canAim) {
                    this.CancelAim();
                    return;
                }

                if (UnityEngine.Input.GetMouseButtonDown(0) && !PA.PADownloadButton.IsOver(UnityEngine.Vector2.FromVector3(UnityEngine.Input.mousePosition))) {
                    this._pressed = true;
                    this._pressPos = UnityEngine.Vector2.FromVector3(UnityEngine.Input.mousePosition.$clone());
                    game.OnFirstTouch();
                }
                if (this._pressed && UnityEngine.Input.GetMouseButton(0)) {
                    var drag = UnityEngine.Vector2.FromVector3(UnityEngine.Input.mousePosition).sub( this._pressPos );
                    if (drag.length() >= this.dragThresholdPixels) {
                        this.IsAiming = true;
                        this._aimDir = new pc.Vec3( drag.x, drag.y, 0.0 ).clone().normalize().$clone();
                        this.ShowArrow(this._aimDir);
                    }
                }
                if (this._pressed && UnityEngine.Input.GetMouseButtonUp(0)) {
                    this._pressed = false;
                    var fire = this.IsAiming;
                    this.IsAiming = false;
                    if (UnityEngine.Component.op_Inequality(this.aimArrow, null)) {
                        this.aimArrow.gameObject.SetActive(false);
                    }
                    if (fire) {
                        this.Launch(this._aimDir);
                    }
                }
            },
            /*PA.PAPlayer.HandleInput end.*/

            /*PA.PAPlayer.CancelAim start.*/
            CancelAim: function () {
                this._pressed = false;
                this.IsAiming = false;
                if (UnityEngine.Component.op_Inequality(this.aimArrow, null)) {
                    this.aimArrow.gameObject.SetActive(false);
                }
            },
            /*PA.PAPlayer.CancelAim end.*/

            /*PA.PAPlayer.ShowArrow start.*/
            ShowArrow: function (dir) {
                if (UnityEngine.Component.op_Equality(this.aimArrow, null)) {
                    return;
                }
                this.aimArrow.gameObject.SetActive(true);
                this.aimArrow.position = this.BodyCenter.$clone().add( dir.$clone().clone().scale( 0.65 ) ).add( new pc.Vec3( 0, 0, -1 ).clone().scale( 0.6 ) );
                var ang = Math.atan2(dir.y, dir.x) * UnityEngine.Mathf.Rad2Deg;
                this.aimArrow.rotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, ang - 90.0 );
            },
            /*PA.PAPlayer.ShowArrow end.*/

            /*PA.PAPlayer.Launch start.*/
            Launch: function (dir) {
                var origin = this.BodyCenter.$clone();
                var hit = { v : new UnityEngine.RaycastHit() };
                if (!UnityEngine.Physics.Raycast$3(origin, dir, hit, 40.0, PA.PAPlayer.MapMask)) {
                    return;
                }

                this._flyDir = dir.$clone();
                this._hitThisTravel.clear();
                this._targetEnemy = null;
                this._target = hit.v.point.$clone();
                this._targetNormal = hit.v.normal.$clone();
                this._targetIsSurface = true;
                this._webAnchor = hit.v.point.$clone();

                this._state = PA.PAPlayer.State.Flying;
                this.transform.rotation = pc.Quat.IDENTITY.clone();
                this.transform.position = origin.$clone().sub( pc.Vec3.UP.clone().clone().scale( this.bodyCenter ) );
                // TMHF MoveAndAttack: the aim ray crosses a living enemy before the Map hit
                var kick = false;
                var enemyHits = UnityEngine.Physics.RaycastAll$2(origin, dir, hit.v.distance, PA.PAPlayer.EnemyMask);
                for (var i = 0; i < enemyHits.length; i = (i + 1) | 0) {
                    var e = enemyHits[i].collider.GetComponentInParent(PA.PAEnemy);
                    if (UnityEngine.MonoBehaviour.op_Inequality(e, null) && e.IsAlive) {
                        kick = true;
                        break;
                    }
                }
                this.ApplyFlightPose(dir, kick);
                this.SetWebs(true);
                PA.PAAudio.PlayRandom(UnityEngine.MonoBehaviour.op_Inequality(PA.PAAudio.I, null) ? PA.PAAudio.I.shoot : null);
                if (UnityEngine.MonoBehaviour.op_Inequality(PA.PAGame.I, null)) {
                    PA.PAGame.I.Shake(0.05);
                }
            },
            /*PA.PAPlayer.Launch end.*/

            /*PA.PAPlayer.UpdateFlying start.*/
            UpdateFlying: function () {
                var remaining = this.speed * UnityEngine.Time.deltaTime;
                var guard = 0;
                while (remaining > 0.0 && this._state === PA.PAPlayer.State.Flying && Bridge.identity(guard, ((guard = (guard + 1) | 0))) < 64) {
                    var step = UnityEngine.Mathf.Min(0.15, remaining);
                    remaining -= step;
                    if (this.FlyStep(step)) {
                        return;
                    }
                }
            },
            /*PA.PAPlayer.UpdateFlying end.*/

            /*PA.PAPlayer.FlyStep start.*/
            FlyStep: function (step) {
                if (UnityEngine.MonoBehaviour.op_Inequality(this._targetEnemy, null) && this._targetEnemy.IsAlive) {
                    this._target = this._targetEnemy.Center.$clone();
                }

                var center = this.Center.$clone();
                var to = this._target.$clone().sub( center );

                if (this.CheckEnemyContact(center)) {
                    return true;
                }

                if (to.length() <= step) {
                    if (UnityEngine.MonoBehaviour.op_Inequality(this._targetEnemy, null) && this._targetEnemy.IsAlive && !this._hitThisTravel.contains(this._targetEnemy)) {
                        this.HitEnemy(this._targetEnemy);
                    } else if (this._targetIsSurface) {
                        this.Attach(this._target.$clone(), this._targetNormal.$clone(), true);
                    } else {
                        this.StartFalling(this._flyDir.$clone().clone().scale( 2.0 ));
                    }
                    return true;
                }

                var hit = { v : new UnityEngine.RaycastHit() };
                if (UnityEngine.Physics.Raycast$3(center, to.clone().normalize(), hit, step + 0.2, PA.PAPlayer.MapMask) && !this._targetIsSurface) {
                    this.Attach(hit.v.point.$clone(), hit.v.normal.$clone(), true);
                    return true;
                }

                this.transform.position = this.transform.position.$clone().add( to.clone().normalize().$clone().clone().scale( step ) );
                return false;
            },
            /*PA.PAPlayer.FlyStep end.*/

            /*PA.PAPlayer.CheckEnemyContact start.*/
            CheckEnemyContact: function (center) {
                var cols = UnityEngine.Physics.OverlapSphere(center, 0.45, PA.PAPlayer.EnemyMask);
                for (var i = 0; i < cols.length; i = (i + 1) | 0) {
                    var e = cols[i].GetComponentInParent(PA.PAEnemy);
                    if (UnityEngine.MonoBehaviour.op_Equality(e, null) || !e.IsAlive || this._hitThisTravel.contains(e)) {
                        continue;
                    }
                    this.HitEnemy(e);
                    return true;
                }
                return false;
            },
            /*PA.PAPlayer.CheckEnemyContact end.*/

            /*PA.PAPlayer.HitEnemy start.*/
            HitEnemy: function (e) {
                this._hitThisTravel.add(e);
                var incoming = this._state === PA.PAPlayer.State.Rebounding ? this._velocity.clone().normalize().$clone() : this._flyDir.$clone();
                e.Hit(incoming.$clone());
                if (PA.PAPlayer.debugLog) {
                    UnityEngine.Debug.Log$1("[PA] hit enemy " + (e.name || "") + " alive=" + System.Boolean.toString(e.IsAlive));
                }

                if (!e.IsAlive) {
                    // lethal hit: keep flying to the aimed surface, otherwise target lost -> drop
                    if (this._state === PA.PAPlayer.State.Flying && this._targetIsSurface) {
                        return;
                    }
                    if (this._state === PA.PAPlayer.State.Rebounding) {
                        return;
                    }
                    this.StartFalling(pc.Vec3.ZERO.clone());
                    return;
                }
                this.StartRebound(e, incoming);
            },
            /*PA.PAPlayer.HitEnemy end.*/

            /*PA.PAPlayer.StartRebound start.*/
            StartRebound: function (e, incoming) {
                var dir = this.DiagonalRebound(e, incoming.$clone());
                this._state = PA.PAPlayer.State.Rebounding;
                this._velocity = dir.$clone().clone().scale( this.reboundSpeed );
                this._reboundTime = 0.0;
                this.SetWebs(false);
                this.transform.rotation = pc.Quat.IDENTITY.clone();
                // small separation from the enemy body
                this.transform.position = this.transform.position.$clone().add( dir.$clone().clone().scale( 0.06 ) );
                this.Face(dir.x);
                this.Play("Fly FromGround To Ceil1");
                if (UnityEngine.MonoBehaviour.op_Inequality(PA.PAGame.I, null)) {
                    PA.PAGame.I.Shake(0.2);
                }
            },
            /*PA.PAPlayer.StartRebound end.*/

            /*PA.PAPlayer.DiagonalRebound start.*/
            DiagonalRebound: function (e, incoming) {
                var $t, $t1;
                incoming.z = 0.0;
                if (incoming.lengthSq() < 0.0001) {
                    incoming = pc.Vec3.UP.clone();
                }
                incoming.normalize();
                var delta = this.Center.$clone().sub( e.Center );
                delta.z = 0.0;
                // outward cardinal normal of the enemy face that was hit
                var normal = new UnityEngine.Vector3();
                if (Math.abs(delta.x) >= Math.abs(delta.y)) {
                    normal = new pc.Vec3( ($t = delta.x === 0.0 ? -incoming.x : delta.x, ($t === 0 ? 1 : Math.sign($t))), 0.0, 0.0 );
                } else {
                    normal = new pc.Vec3( 0.0, ($t1 = delta.y === 0.0 ? -incoming.y : delta.y, ($t1 === 0 ? 1 : Math.sign($t1))), 0.0 );
                }
                var reflected = incoming.dot( normal ) < -1E-06 ? pc.Vec3.reflect( incoming, normal ) : normal.$clone();
                var side = delta.lengthSq() > 1E-06 ? delta.clone().normalize().$clone() : pc.Vec3.ZERO.clone();

                var best = normal.$clone();
                var bestScore = Number.NEGATIVE_INFINITY, bestSide = Number.NEGATIVE_INFINITY;
                var has = false;
                for (var i = 0; i < PA.PAPlayer.Diagonals.length; i = (i + 1) | 0) {
                    var c = PA.PAPlayer.Diagonals[i].$clone();
                    if (c.dot( normal ) <= 0.0) {
                        continue;
                    }
                    var s = c.dot( reflected );
                    var sd = c.dot( side );
                    if (!has || s > bestScore + 1E-06 || (Math.abs(s - bestScore) <= 1E-06 && sd > bestSide + 1E-06)) {
                        best = c.$clone();
                        bestScore = s;
                        bestSide = sd;
                        has = true;
                    }
                }
                return best.$clone();
            },
            /*PA.PAPlayer.DiagonalRebound end.*/

            /*PA.PAPlayer.UpdateRebound start.*/
            UpdateRebound: function () {
                this._reboundTime += UnityEngine.Time.deltaTime;
                var remaining = this._velocity.length() * UnityEngine.Time.deltaTime;
                var dir = this._velocity.clone().normalize().$clone();
                var guard = 0;
                while (remaining > 0.0 && this._state === PA.PAPlayer.State.Rebounding && Bridge.identity(guard, ((guard = (guard + 1) | 0))) < 64) {
                    var step = UnityEngine.Mathf.Min(0.15, remaining);
                    remaining -= step;
                    var center = this.Center.$clone();
                    if (this.CheckEnemyContact(center)) {
                        return;
                    }
                    var hit = { v : new UnityEngine.RaycastHit() };
                    if (UnityEngine.Physics.SphereCast$2(center, 0.2, dir, hit, step + 0.05, PA.PAPlayer.MapMask)) {
                        this.Attach(hit.v.point.$clone(), hit.v.normal.$clone(), true);
                        return;
                    }
                    this.transform.position = this.transform.position.$clone().add( dir.$clone().clone().scale( step ) );
                }
                if (this._reboundTime > 4.0) {
                    this.StartFalling(pc.Vec3.ZERO.clone());
                }
            },
            /*PA.PAPlayer.UpdateRebound end.*/

            /*PA.PAPlayer.StartFalling start.*/
            StartFalling: function (initialVelocity) {
                this._velocity = initialVelocity.$clone();
                this._state = PA.PAPlayer.State.Falling;
                this.SetWebs(false);
                this.transform.rotation = pc.Quat.IDENTITY.clone();
                this.Play("Fall Straight From Ceil To Ground");
            },
            /*PA.PAPlayer.StartFalling end.*/

            /*PA.PAPlayer.UpdateFalling start.*/
            UpdateFalling: function () {
                this._velocity.y -= 22.0 * UnityEngine.Time.deltaTime;
                if (this._velocity.y < -14.0) {
                    this._velocity.y = -14.0;
                }
                var center = this.Center.$clone();
                var delta = pc.Vec3.clampMagnitude( this._velocity.$clone().clone().scale( UnityEngine.Time.deltaTime ), 0.5 );
                if (this.CheckEnemyContact(center)) {
                    return;
                }
                var hit = { v : new UnityEngine.RaycastHit() };
                if (UnityEngine.Physics.SphereCast$2(center, 0.2, delta.clone().normalize(), hit, delta.length() + 0.3, PA.PAPlayer.MapMask)) {
                    this.Attach(hit.v.point.$clone(), hit.v.normal.$clone(), true);
                    return;
                }
                this.transform.position = this.transform.position.$clone().add( delta.$clone() );
                if (this.transform.position.y < -80.0) {
                    this.Die(pc.Vec3.UP.clone());
                }
            },
            /*PA.PAPlayer.UpdateFalling end.*/

            /*PA.PAPlayer.Attach start.*/
            Attach: function (point, normal, withFx) {
                this._state = PA.PAPlayer.State.Attached;
                this._velocity = pc.Vec3.ZERO.clone();
                this.SetWebs(false);
                normal.z = 0.0;
                if (normal.lengthSq() < 0.01) {
                    normal = pc.Vec3.UP.clone();
                }
                normal.normalize();
                if (Math.abs(normal.y) >= Math.abs(normal.x)) {
                    normal = new pc.Vec3( 0.0, (normal.y === 0 ? 1 : Math.sign(normal.y)), 0.0 );
                } else {
                    normal = new pc.Vec3( (normal.x === 0 ? 1 : Math.sign(normal.x)), 0.0, 0.0 );
                }
                this._surfaceNormal = normal.$clone();

                // Values measured in TMHF (PlayerVisualRoot) at runtime; the physics root never rotates.
                this.transform.rotation = pc.Quat.IDENTITY.clone();
                var pos = new pc.Vec3( point.x, point.y, 0.0 );
                if (Math.abs(normal.x) > 0.5) {
                    pos = pos.$clone().add( new pc.Vec3( normal.x * this.wallOffset.x, this.wallOffset.y, 0.0 ) );
                    var wallOnRight = normal.x < 0.0; // facing into the wall
                    this._faceRight = wallOnRight;
                    this.ApplyPose(PA.PAPlayer.Pick(PA.PAPlayer.WallR, wallOnRight), new pc.Vec3( wallOnRight ? 0.017 : -0.035, 0.0, 0.0 ));
                    this.Play("Wall Idle");
                } else if (normal.y < -0.5) {
                    pos = pos.$clone().add( pc.Vec3.DOWN.clone().clone().scale( this.ceilingOffset ) );
                    this.ApplyPose(PA.PAPlayer.Pick(pc.Vec3.ZERO.clone(), this._faceRight), new pc.Vec3( 0.0, 0.325, 0.0 ));
                    this.Play("Ceil Idle");
                } else {
                    this.ApplyPose(PA.PAPlayer.Pick(pc.Vec3.ZERO.clone(), this._faceRight), new pc.Vec3( 0.0, 0.023, 0.0 ));
                    this.Play(withFx ? "Ground Landing" : "Ground Idle");
                }
                this.transform.position = pos.$clone();

                if (withFx) {
                    PA.PAAudio.PlayRandom(UnityEngine.MonoBehaviour.op_Inequality(PA.PAAudio.I, null) ? PA.PAAudio.I.attach : null, 0.8);
                    if (UnityEngine.MonoBehaviour.op_Inequality(PA.PAGame.I, null)) {
                        PA.PAGame.I.Shake(0.08);
                    }
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(PA.PAGame.I, null)) {
                    PA.PAGame.I.OnPlayerAttached(normal);
                }
            },
            /*PA.PAPlayer.Attach end.*/

            /*PA.PAPlayer.ApplyPose start.*/
            ApplyPose: function (vrEuler, vrPos) {
                this.ApplyPose$1(vrEuler, vrPos, pc.Quat.IDENTITY.clone());
            },
            /*PA.PAPlayer.ApplyPose end.*/

            /*PA.PAPlayer.ApplyPose$1 start.*/
            ApplyPose$1: function (vrEuler, vrPos, worldExtra) {
                if (UnityEngine.Component.op_Equality(this.visual, null)) {
                    return;
                }
                if (!this._pivotZCached) {
                    this._pivotZ = this.visual.localPosition.z;
                    this._pivotZCached = true;
                }
                this.visual.localRotation = worldExtra.clone().mul( (PA.PAPlayer.Y180.clone().mul( new pc.Quat().setFromEulerAngles_Unity( vrEuler.x, vrEuler.y, vrEuler.z ) ).clone().mul( PA.PAPlayer.Y180.clone().invert() )) );
                var p = PA.PAPlayer.Y180.transformVector( vrPos ).clone().scale( 1.15 );
                this.visual.localPosition = new pc.Vec3( p.x, p.y, this._pivotZ );
            },
            /*PA.PAPlayer.ApplyPose$1 end.*/

            /*PA.PAPlayer.ApplyFlightPose start.*/
            ApplyFlightPose: function (dir, kick) {
                if (Math.abs(dir.x) > 0.05) {
                    this._faceRight = dir.x > 0.0;
                }
                if (kick) {
                    // feet point along the travel direction
                    var baseDir = this._faceRight ? pc.Vec3.RIGHT.clone() : pc.Vec3.LEFT.clone();
                    var baseEuler = this._faceRight ? PA.PAPlayer.Mirror(PA.PAPlayer.KickL) : PA.PAPlayer.KickL.$clone();
                    var turn = new pc.Quat().fromToQuaternion( baseDir, new pc.Vec3( dir.x, dir.y, 0.0 ).clone().normalize() );
                    this.ApplyPose$1(baseEuler, pc.Vec3.ZERO.clone(), turn);
                    this.PlayHeld("Fly Straight From Ceil To Ground");
                } else if (dir.y > 0.8) {
                    this.ApplyPose(PA.PAPlayer.Pick(pc.Vec3.ZERO.clone(), this._faceRight), pc.Vec3.ZERO.clone());
                    this.Play("Fly FromGround To Ceil1");
                } else {
                    this.ApplyPose(PA.PAPlayer.Pick(PA.PAPlayer.FlyR, this._faceRight), pc.Vec3.ZERO.clone());
                    this.Play("Fly From Ground To Wall");
                }
            },
            /*PA.PAPlayer.ApplyFlightPose end.*/

            /*PA.PAPlayer.Face start.*/
            Face: function (dirX) {
                if (Math.abs(dirX) < 0.05) {
                    return;
                }
                this._faceRight = dirX > 0.0;
                this.ApplyPose(PA.PAPlayer.Pick(pc.Vec3.ZERO.clone(), this._faceRight), pc.Vec3.ZERO.clone());
            },
            /*PA.PAPlayer.Face end.*/

            /*PA.PAPlayer.TakeHit start.*/
            TakeHit: function (dir) {
                if (this._state === PA.PAPlayer.State.Dead || UnityEngine.Time.time < this._invulnUntil) {
                    return;
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(PA.PAGame.I, null) && !PA.PAGame.I.IsPlaying) {
                    return;
                }
                this.Hp -= 1.0;
                this._invulnUntil = UnityEngine.Time.time + this.invulnerableTime;
                this._blinkUntil = UnityEngine.Time.unscaledTime + 0.6;
                PA.PAAudio.Play(UnityEngine.MonoBehaviour.op_Inequality(PA.PAAudio.I, null) ? PA.PAAudio.I.playerHurt : null);
                if (UnityEngine.MonoBehaviour.op_Inequality(PA.PAGame.I, null)) {
                    PA.PAGame.I.OnPlayerHurt(this.Hp, this.maxHp);
                    PA.PAGame.I.SpawnBlood(this.Center);
                    PA.PAGame.I.Shake(0.25);
                }
                if (this.Hp <= 0.0) {
                    this.Die(dir);
                }
            },
            /*PA.PAPlayer.TakeHit end.*/

            /*PA.PAPlayer.UpdateBlink start.*/
            UpdateBlink: function () {
                if (this._renderers == null) {
                    return;
                }
                var blinking = UnityEngine.Time.unscaledTime < this._blinkUntil && this._state !== PA.PAPlayer.State.Dead;
                var show = !blinking || Math.floor(UnityEngine.Time.unscaledTime * 16.0) % 2 === 0;
                for (var i = 0; i < this._renderers.length; i = (i + 1) | 0) {
                    if (UnityEngine.Component.op_Inequality(this._renderers[i], null)) {
                        this._renderers[i].enabled = show;
                    }
                }
            },
            /*PA.PAPlayer.UpdateBlink end.*/

            /*PA.PAPlayer.Die start.*/
            Die: function (dir) {
                var $t;
                this._state = PA.PAPlayer.State.Dead;
                this.CancelAim();
                this.SetWebs(false);
                this._velocity = new pc.Vec3( ($t = dir.x === 0 ? 1 : dir.x, ($t === 0 ? 1 : Math.sign($t))) * 3.0, 6.0, 0.0 );
                if (UnityEngine.Component.op_Inequality(this.animator, null)) {
                    this.animator.speed = 0.0;
                }
                for (var i = 0; i < this._renderers.length; i = (i + 1) | 0) {
                    if (UnityEngine.Component.op_Inequality(this._renderers[i], null)) {
                        this._renderers[i].enabled = true;
                    }
                }
                PA.PAAudio.Play(UnityEngine.MonoBehaviour.op_Inequality(PA.PAAudio.I, null) ? PA.PAAudio.I.playerDeath : null);
                if (UnityEngine.MonoBehaviour.op_Inequality(PA.PAGame.I, null)) {
                    PA.PAGame.I.OnPlayerDead();
                }
            },
            /*PA.PAPlayer.Die end.*/

            /*PA.PAPlayer.UpdateDead start.*/
            UpdateDead: function () {
                this._velocity.y -= 20.0 * UnityEngine.Time.deltaTime;
                this.transform.position = this.transform.position.$clone().add( this._velocity.$clone().clone().scale( UnityEngine.Time.deltaTime ) );
                this.transform.Rotate(0.0, 0.0, 360.0 * UnityEngine.Time.deltaTime);
            },
            /*PA.PAPlayer.UpdateDead end.*/

            /*PA.PAPlayer.PlayWin start.*/
            PlayWin: function () {
                this.CancelAim();
                this.transform.rotation = pc.Quat.IDENTITY.clone();
                if (UnityEngine.Component.op_Inequality(this.visual, null)) {
                    this.visual.localRotation = pc.Quat.IDENTITY.clone();
                }
                this.Play("1_Win1");
            },
            /*PA.PAPlayer.PlayWin end.*/

            /*PA.PAPlayer.PlayHeld start.*/
            PlayHeld: function (state) {
                if (UnityEngine.Component.op_Equality(this.animator, null)) {
                    return;
                }
                this.animator.speed = 1.0;
                this.animator.Play$1(UnityEngine.Animator.StringToHash(state), 0, 1.0);
            },
            /*PA.PAPlayer.PlayHeld end.*/

            /*PA.PAPlayer.Play start.*/
            Play: function (state) {
                if (UnityEngine.Component.op_Equality(this.animator, null)) {
                    return;
                }
                this.animator.speed = 1.0;
                this.animator.Play$1(UnityEngine.Animator.StringToHash(state), 0, 0.0);
            },
            /*PA.PAPlayer.Play end.*/

            /*PA.PAPlayer.SetWebs start.*/
            SetWebs: function (on) {
                if (this.webs == null) {
                    return;
                }
                // TMHF shows a single straight web from the hand
                for (var i = 0; i < this.webs.length; i = (i + 1) | 0) {
                    if (UnityEngine.Component.op_Inequality(this.webs[i], null)) {
                        this.webs[i].enabled = on && i === 0;
                    }
                }
            },
            /*PA.PAPlayer.SetWebs end.*/

            /*PA.PAPlayer.UpdateWebs start.*/
            UpdateWebs: function () {
                if (this.webs == null || this._state !== PA.PAPlayer.State.Flying) {
                    return;
                }
                var anchor = UnityEngine.MonoBehaviour.op_Inequality(this._targetEnemy, null) && this._targetEnemy.IsAlive ? this._targetEnemy.Center.$clone() : this._webAnchor.$clone();
                for (var i = 0; i < this.webs.length; i = (i + 1) | 0) {
                    var w = this.webs[i];
                    if (UnityEngine.Component.op_Equality(w, null)) {
                        continue;
                    }
                    w.useWorldSpace = true;
                    w.positionCount = 2;
                    w.SetPosition(0, w.transform.position);
                    w.SetPosition(1, anchor.$clone().add( new pc.Vec3( 0.0, 0.0, -0.1 ) ));
                }
            },
            /*PA.PAPlayer.UpdateWebs end.*/


        },
        overloads: {
            "ApplyPose(Vector3, Vector3, Quaternion)": "ApplyPose$1"
        }
    });
    /*PA.PAPlayer end.*/

    /*PA.PAPlayer+State start.*/
    Bridge.define("PA.PAPlayer.State", {
        $kind: 1006,
        statics: {
            fields: {
                Attached: 0,
                Flying: 1,
                Rebounding: 2,
                Falling: 3,
                Dead: 4
            }
        }
    });
    /*PA.PAPlayer+State end.*/

    /*PA.PAStageCfg start.*/
    Bridge.define("PA.PAStageCfg", {
        fields: {
            name: null,
            prefab: null,
            spawnX: 0,
            spawnY: 0,
            enemies: null
        }
    });
    /*PA.PAStageCfg end.*/

    /*PA.PAStageFile start.*/
    Bridge.define("PA.PAStageFile", {
        fields: {
            stages: null
        }
    });
    /*PA.PAStageFile end.*/

    /*PA.PATutorial start.*/
    /**
     * @public
     * @class PA.PATutorial
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("PA.PATutorial", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            canvasRect: null,
            hand: null,
            taskText: null,
            youLabel: null,
            loopDuration: 0,
            dragPixels: 0,
            youHeight: 0,
            _visible: false,
            _t: 0,
            _handBaseScale: null,
            _handGroup: null
        },
        props: {
            Visible: {
                get: function () {
                    return this._visible;
                }
            }
        },
        ctors: {
            init: function () {
                this._handBaseScale = new UnityEngine.Vector3();
                this.loopDuration = 1.8;
                this.dragPixels = 260.0;
                this.youHeight = 1.25;
                this._handBaseScale = new pc.Vec3( 1, 1, 1 );
            }
        },
        methods: {
            /*PA.PATutorial.Awake start.*/
            Awake: function () {
                if (UnityEngine.Component.op_Inequality(this.hand, null)) {
                    this._handBaseScale = this.hand.localScale.$clone();
                    this._handGroup = this.hand.GetComponent(UnityEngine.CanvasGroup);
                    if (UnityEngine.MonoBehaviour.op_Equality(this._handGroup, null)) {
                        this._handGroup = this.hand.gameObject.AddComponent(UnityEngine.CanvasGroup);
                    }
                    this._handGroup.blocksRaycasts = false;
                }
                this.SetVisible(false);
            },
            /*PA.PATutorial.Awake end.*/

            /*PA.PATutorial.Show start.*/
            Show: function () {
                if (this._visible) {
                    return;
                }
                this._t = 0.0;
                this.SetVisible(true);
            },
            /*PA.PATutorial.Show end.*/

            /*PA.PATutorial.Hide start.*/
            Hide: function () {
                if (!this._visible) {
                    return;
                }
                this.SetVisible(false);
            },
            /*PA.PATutorial.Hide end.*/

            /*PA.PATutorial.SetVisible start.*/
            SetVisible: function (on) {
                this._visible = on;
                if (UnityEngine.Component.op_Inequality(this.hand, null)) {
                    this.hand.gameObject.SetActive(on);
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.taskText, null)) {
                    this.taskText.gameObject.SetActive(on);
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.youLabel, null)) {
                    this.youLabel.gameObject.SetActive(on);
                }
            },
            /*PA.PATutorial.SetVisible end.*/

            /*PA.PATutorial.LateUpdate start.*/
            LateUpdate: function () {
                if (!this._visible) {
                    return;
                }
                var game = PA.PAGame.I;
                if (UnityEngine.MonoBehaviour.op_Equality(game, null) || UnityEngine.MonoBehaviour.op_Equality(game.Player, null) || UnityEngine.Component.op_Equality(game.cam, null)) {
                    return;
                }

                this._t += UnityEngine.Time.unscaledDeltaTime;
                var heroPos = this.ToCanvas(game.cam.WorldToScreenPoint(game.Player.Center));

                if (UnityEngine.MonoBehaviour.op_Inequality(this.youLabel, null)) {
                    var head = game.Player.Center.$clone().add( pc.Vec3.UP.clone().clone().scale( this.youHeight ) );
                    var yp = this.ToCanvas(game.cam.WorldToScreenPoint(head));
                    var halfW = this.canvasRect.rect.width * 0.5 - this.youLabel.rectTransform$1.rect.width * 0.5 - 10.0;
                    var halfH = this.canvasRect.rect.height * 0.5 - 80.0;
                    yp.x = Math.max(-halfW, Math.min(yp.x, halfW));
                    yp.y = Math.max(-halfH, Math.min(yp.y, halfH));
                    this.youLabel.rectTransform$1.anchoredPosition = yp.$clone();
                    var pulse = 1.0 + 0.08 * Math.sin(this._t * 6.0);
                    this.youLabel.rectTransform$1.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( pulse );
                }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.taskText, null)) {
                    var pulse1 = 1.0 + 0.06 * Math.sin(this._t * 5.0);
                    this.taskText.rectTransform$1.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( pulse1 );
                }

                if (UnityEngine.Component.op_Equality(this.hand, null)) {
                    return;
                }
                var dir = pc.Vec2.UP.clone();
                var targetWorld = { v : new UnityEngine.Vector3() };
                if (game.TutorialTarget(targetWorld)) {
                    var ep = this.ToCanvas(game.cam.WorldToScreenPoint(targetWorld.v));
                    var d = ep.$clone().sub( heroPos );
                    if (d.lengthSq() > 1.0) {
                        dir = d.clone().normalize().$clone();
                    }
                }

                var k = (this._t % this.loopDuration) / this.loopDuration;
                var start = heroPos.$clone();
                var end = heroPos.$clone().add( dir.$clone().scale( this.dragPixels ) );
                var pos = new UnityEngine.Vector2();
                var scale = 1.0, alpha = 1.0;
                if (k < 0.15) {
                    pos = start.$clone();
                    scale = pc.math.lerp(1.15, 0.9, k / 0.15);
                    alpha = k / 0.15;
                } else if (k < 0.7) {
                    var s = (k - 0.15) / 0.55;
                    s = s * s * (3.0 - 2.0 * s);
                    pos = new pc.Vec2().lerp( start, end, s );
                    scale = 0.9;
                } else if (k < 0.85) {
                    pos = end.$clone();
                    scale = pc.math.lerp(0.9, 1.15, (k - 0.7) / 0.15);
                } else {
                    pos = end.$clone();
                    scale = 1.15;
                    alpha = 1.0 - (k - 0.85) / 0.15;
                }

                this.hand.anchoredPosition = pos.$clone();
                this.hand.localScale = this._handBaseScale.$clone().clone().scale( scale );
                if (UnityEngine.MonoBehaviour.op_Inequality(this._handGroup, null)) {
                    this._handGroup.alpha = alpha;
                }
            },
            /*PA.PATutorial.LateUpdate end.*/

            /*PA.PATutorial.ToCanvas start.*/
            ToCanvas: function (screen) {
                var local = { v : new UnityEngine.Vector2() };
                UnityEngine.RectTransformUtility.ScreenPointToLocalPointInRectangle(this.canvasRect, UnityEngine.Vector2.FromVector3(screen), null, local);
                return local.v.$clone();
            },
            /*PA.PATutorial.ToCanvas end.*/


        }
    });
    /*PA.PATutorial end.*/

    if ( MODULE_reflection ) {
    var $m = Bridge.setMetadata,
        $n = ["System","UnityEngine","PA","System.Collections.Generic","System.Collections","TMPro","UnityEngine.UI"];

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    $m("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"}]}; }, $n);
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*PA.LunaController start.*/
    $m("PA.LunaController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"GetBackground","t":8,"pi":[{"n":"stage","pt":$n[0].Int32,"ps":0}],"sn":"GetBackground","rt":$n[1].Texture2D,"p":[$n[0].Int32]},{"a":2,"n":"GetBackgroundSprite","t":8,"pi":[{"n":"stage","pt":$n[0].Int32,"ps":0},{"n":"original","pt":$n[1].Sprite,"ps":1}],"sn":"GetBackgroundSprite","rt":$n[1].Sprite,"p":[$n[0].Int32,$n[1].Sprite]},{"a":1,"n":"IsSet","is":true,"t":8,"pi":[{"n":"t","pt":$n[1].Texture2D,"ps":0}],"sn":"IsSet","rt":$n[0].Boolean,"p":[$n[1].Texture2D],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"I","is":true,"t":4,"rt":$n[2].LunaController,"sn":"I"},{"a":1,"n":"_bgSprites","t":4,"rt":System.Array.type(UnityEngine.Sprite),"sn":"_bgSprites"},{"a":1,"n":"_clicks","t":4,"rt":$n[0].Int32,"sn":"_clicks","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_done","t":4,"rt":$n[0].Boolean,"sn":"_done","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_time","t":4,"rt":$n[0].Single,"sn":"_time","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("Background stage 1", 2, null)],"a":2,"n":"background","t":4,"rt":$n[1].Texture2D,"sn":"background"},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("Background stage 2", 3, null)],"a":2,"n":"background2","t":4,"rt":$n[1].Texture2D,"sn":"background2"},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("Background stage 3", 4, null)],"a":2,"n":"background3","t":4,"rt":$n[1].Texture2D,"sn":"background3"},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("Background music (BGM)", 5, null)],"a":2,"n":"bgm","t":4,"rt":$n[1].AudioClip,"sn":"bgm"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Clicks to CTA (0 = off)", 0, null, false, null)],"a":2,"n":"clicksToCta","t":4,"rt":$n[0].Int32,"sn":"clicksToCta","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Time to CTA - seconds (0 = off)", 1, null, false, null)],"a":2,"n":"timeToCta","t":4,"rt":$n[0].Single,"sn":"timeToCta","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*PA.LunaController end.*/

    /*PA.PAAnimEventSink start.*/
    $m("PA.PAAnimEventSink", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"OnAnimationEvent","t":8,"pi":[{"n":"e","pt":$n[1].AnimationEvent,"ps":0}],"sn":"OnAnimationEvent","rt":$n[0].Void,"p":[$n[1].AnimationEvent]},{"a":2,"n":"OnAnimationHit","t":8,"pi":[{"n":"e","pt":$n[1].AnimationEvent,"ps":0}],"sn":"OnAnimationHit","rt":$n[0].Void,"p":[$n[1].AnimationEvent]},{"a":2,"n":"OnBoosterRelease","t":8,"pi":[{"n":"e","pt":$n[1].AnimationEvent,"ps":0}],"sn":"OnBoosterRelease","rt":$n[0].Void,"p":[$n[1].AnimationEvent]}]}; }, $n);
    /*PA.PAAnimEventSink end.*/

    /*PA.PAArrow start.*/
    $m("PA.PAArrow", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Launch","t":8,"pi":[{"n":"dir","pt":$n[1].Vector3,"ps":0},{"n":"speed","pt":$n[0].Single,"ps":1}],"sn":"Launch","rt":$n[0].Void,"p":[$n[1].Vector3,$n[0].Single]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"_dir","t":4,"rt":$n[1].Vector3,"sn":"_dir"},{"a":1,"n":"_life","t":4,"rt":$n[0].Single,"sn":"_life","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_mapMask","t":4,"rt":$n[0].Int32,"sn":"_mapMask","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_speed","t":4,"rt":$n[0].Single,"sn":"_speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*PA.PAArrow end.*/

    /*PA.PAAudio start.*/
    $m("PA.PAAudio", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"Play","is":true,"t":8,"pi":[{"n":"clip","pt":$n[1].AudioClip,"ps":0},{"n":"volume","dv":1.0,"o":true,"pt":$n[0].Single,"ps":1}],"sn":"Play","rt":$n[0].Void,"p":[$n[1].AudioClip,$n[0].Single]},{"a":2,"n":"PlayRandom","is":true,"t":8,"pi":[{"n":"clips","pt":System.Array.type(UnityEngine.AudioClip),"ps":0},{"n":"volume","dv":1.0,"o":true,"pt":$n[0].Single,"ps":1}],"sn":"PlayRandom","rt":$n[0].Void,"p":[System.Array.type(UnityEngine.AudioClip),$n[0].Single]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":2,"n":"I","is":true,"t":4,"rt":$n[2].PAAudio,"sn":"I"},{"a":2,"n":"alert","t":4,"rt":$n[1].AudioClip,"sn":"alert"},{"a":2,"n":"arrowShot","t":4,"rt":$n[1].AudioClip,"sn":"arrowShot"},{"a":2,"n":"attach","t":4,"rt":System.Array.type(UnityEngine.AudioClip),"sn":"attach"},{"a":2,"n":"bgm","t":4,"rt":$n[1].AudioClip,"sn":"bgm"},{"a":2,"n":"click","t":4,"rt":$n[1].AudioClip,"sn":"click"},{"a":2,"n":"doubleKill","t":4,"rt":$n[1].AudioClip,"sn":"doubleKill"},{"a":2,"n":"enemyHurt","t":4,"rt":System.Array.type(UnityEngine.AudioClip),"sn":"enemyHurt"},{"a":2,"n":"enemyKill","t":4,"rt":System.Array.type(UnityEngine.AudioClip),"sn":"enemyKill"},{"a":2,"n":"fail","t":4,"rt":$n[1].AudioClip,"sn":"fail"},{"a":2,"n":"land","t":4,"rt":$n[1].AudioClip,"sn":"land"},{"a":2,"n":"music","t":4,"rt":$n[1].AudioSource,"sn":"music"},{"a":2,"n":"playerDeath","t":4,"rt":$n[1].AudioClip,"sn":"playerDeath"},{"a":2,"n":"playerHurt","t":4,"rt":$n[1].AudioClip,"sn":"playerHurt"},{"a":2,"n":"sfx","t":4,"rt":$n[1].AudioSource,"sn":"sfx"},{"a":2,"n":"shoot","t":4,"rt":System.Array.type(UnityEngine.AudioClip),"sn":"shoot"},{"a":2,"n":"swipe","t":4,"rt":$n[1].AudioClip,"sn":"swipe"},{"a":2,"n":"tripleKill","t":4,"rt":$n[1].AudioClip,"sn":"tripleKill"},{"a":2,"n":"wallAttach","t":4,"rt":$n[1].AudioClip,"sn":"wallAttach"},{"a":2,"n":"win","t":4,"rt":$n[1].AudioClip,"sn":"win"}]}; }, $n);
    /*PA.PAAudio end.*/

    /*PA.PABloodBurst start.*/
    $m("PA.PABloodBurst", function () { return {"nested":[$n[2].PABloodBurst.Drop],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Init","t":8,"pi":[{"n":"pixel","pt":$n[1].Sprite,"ps":0},{"n":"mat","pt":$n[1].Material,"ps":1},{"n":"dir","pt":$n[1].Vector3,"ps":2},{"n":"count","pt":$n[0].Int32,"ps":3}],"sn":"Init","rt":$n[0].Void,"p":[$n[1].Sprite,$n[1].Material,$n[1].Vector3,$n[0].Int32]},{"a":2,"n":"Spawn","is":true,"t":8,"pi":[{"n":"at","pt":$n[1].Vector3,"ps":0},{"n":"dir","pt":$n[1].Vector3,"ps":1},{"n":"pixel","pt":$n[1].Sprite,"ps":2},{"n":"mat","pt":$n[1].Material,"ps":3},{"n":"count","pt":$n[0].Int32,"ps":4}],"sn":"Spawn","rt":$n[0].Void,"p":[$n[1].Vector3,$n[1].Vector3,$n[1].Sprite,$n[1].Material,$n[0].Int32]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"Palette","is":true,"t":4,"rt":System.Array.type(UnityEngine.Color),"sn":"Palette","ro":true},{"a":1,"n":"_drops","t":4,"rt":System.Array.type(PA.PABloodBurst.Drop),"sn":"_drops"},{"a":2,"n":"gravity","t":4,"rt":$n[0].Single,"sn":"gravity","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*PA.PABloodBurst end.*/

    /*PA.PABloodBurst+Drop start.*/
    $m("PA.PABloodBurst.Drop", function () { return {"td":$n[2].PABloodBurst,"att":1048843,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"age","t":4,"rt":$n[0].Single,"sn":"age","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"life","t":4,"rt":$n[0].Single,"sn":"life","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"r","t":4,"rt":$n[1].SpriteRenderer,"sn":"r"},{"a":2,"n":"size","t":4,"rt":$n[0].Single,"sn":"size","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"spin","t":4,"rt":$n[0].Single,"sn":"spin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"t","t":4,"rt":$n[1].Transform,"sn":"t"},{"a":2,"n":"v","t":4,"rt":$n[1].Vector3,"sn":"v"}]}; }, $n);
    /*PA.PABloodBurst+Drop end.*/

    /*PA.PAEnemyCfg start.*/
    $m("PA.PAEnemyCfg", function () { return {"att":1056769,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"attackCooldown","t":4,"rt":$n[0].Single,"sn":"attackCooldown","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"detectionDelay","t":4,"rt":$n[0].Single,"sn":"detectionDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"detectionHeight","t":4,"rt":$n[0].Single,"sn":"detectionHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"detectionRange","t":4,"rt":$n[0].Single,"sn":"detectionRange","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"faceRight","t":4,"rt":$n[0].Boolean,"sn":"faceRight","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"hp","t":4,"rt":$n[0].Int32,"sn":"hp","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"moveSpeed","t":4,"rt":$n[0].Single,"sn":"moveSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"name","t":4,"rt":$n[0].String,"sn":"name"},{"a":2,"n":"patrolDistance","t":4,"rt":$n[0].Single,"sn":"patrolDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"patrolEnabled","t":4,"rt":$n[0].Boolean,"sn":"patrolEnabled","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"patrolWait","t":4,"rt":$n[0].Single,"sn":"patrolWait","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"projectileSpeed","t":4,"rt":$n[0].Single,"sn":"projectileSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"ranged","t":4,"rt":$n[0].Boolean,"sn":"ranged","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"x","t":4,"rt":$n[0].Single,"sn":"x","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"y","t":4,"rt":$n[0].Single,"sn":"y","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*PA.PAEnemyCfg end.*/

    /*PA.PAStageCfg start.*/
    $m("PA.PAStageCfg", function () { return {"att":1056769,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"enemies","t":4,"rt":System.Array.type(PA.PAEnemyCfg),"sn":"enemies"},{"a":2,"n":"name","t":4,"rt":$n[0].String,"sn":"name"},{"a":2,"n":"prefab","t":4,"rt":$n[1].GameObject,"sn":"prefab"},{"a":2,"n":"spawnX","t":4,"rt":$n[0].Single,"sn":"spawnX","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"spawnY","t":4,"rt":$n[0].Single,"sn":"spawnY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*PA.PAStageCfg end.*/

    /*PA.PAStageFile start.*/
    $m("PA.PAStageFile", function () { return {"att":1056769,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"stages","t":4,"rt":System.Array.type(PA.PAStageCfg),"sn":"stages"}]}; }, $n);
    /*PA.PAStageFile end.*/

    /*PA.PADownloadButton start.*/
    $m("PA.PADownloadButton", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"IsOver","is":true,"t":8,"pi":[{"n":"screenPos","pt":$n[1].Vector2,"ps":0}],"sn":"IsOver","rt":$n[0].Boolean,"p":[$n[1].Vector2],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":1,"n":"OnEnable","t":8,"sn":"OnEnable","rt":$n[0].Void},{"a":1,"n":"Active","is":true,"t":4,"rt":$n[3].List$1(UnityEngine.RectTransform),"sn":"Active","ro":true},{"a":1,"n":"_baseScale","t":4,"rt":$n[1].Vector3,"sn":"_baseScale"},{"a":1,"n":"_rt","t":4,"rt":$n[1].RectTransform,"sn":"_rt"},{"a":2,"n":"pulseScale","t":4,"rt":$n[0].Single,"sn":"pulseScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"pulseSpeed","t":4,"rt":$n[0].Single,"sn":"pulseSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*PA.PADownloadButton end.*/

    /*PA.PAEndCardActor start.*/
    $m("PA.PAEndCardActor", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":1,"n":"OnEnable","t":8,"sn":"OnEnable","rt":$n[0].Void},{"a":2,"n":"animator","t":4,"rt":$n[1].Animator,"sn":"animator"},{"a":2,"n":"idleState","t":4,"rt":$n[0].String,"sn":"idleState"}]}; }, $n);
    /*PA.PAEndCardActor end.*/

    /*PA.PAEnemy start.*/
    $m("PA.PAEnemy", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"CanSee","t":8,"pi":[{"n":"p","pt":$n[2].PAPlayer,"ps":0}],"sn":"CanSee","rt":$n[0].Boolean,"p":[$n[2].PAPlayer],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"Die","t":8,"pi":[{"n":"dir","pt":$n[1].Vector3,"ps":0}],"sn":"Die","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":1,"n":"FindDeep","is":true,"t":8,"pi":[{"n":"t","pt":$n[1].Transform,"ps":0},{"n":"n","pt":$n[0].String,"ps":1}],"sn":"FindDeep","rt":$n[1].Transform,"p":[$n[1].Transform,$n[0].String]},{"a":1,"n":"FireArrow","t":8,"pi":[{"n":"p","pt":$n[2].PAPlayer,"ps":0}],"sn":"FireArrow","rt":$n[0].Void,"p":[$n[2].PAPlayer]},{"a":1,"n":"HeadTop","t":8,"sn":"HeadTop","rt":$n[1].Vector3},{"a":2,"n":"Hit","t":8,"pi":[{"n":"dir","pt":$n[1].Vector3,"ps":0}],"sn":"Hit","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":2,"n":"Init","t":8,"pi":[{"n":"c","pt":$n[2].PAEnemyCfg,"ps":0},{"n":"arrow","pt":$n[1].GameObject,"ps":1}],"sn":"Init","rt":$n[0].Void,"p":[$n[2].PAEnemyCfg,$n[1].GameObject]},{"a":1,"n":"Patrol","t":8,"sn":"Patrol","rt":$n[0].Void},{"a":1,"n":"SetFacing","t":8,"pi":[{"n":"right","pt":$n[0].Boolean,"ps":0}],"sn":"SetFacing","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"SetMove","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0}],"sn":"SetMove","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"StartAttack","t":8,"sn":"StartAttack","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"UpdateAttack","t":8,"pi":[{"n":"p","pt":$n[2].PAPlayer,"ps":0}],"sn":"UpdateAttack","rt":$n[0].Void,"p":[$n[2].PAPlayer]},{"a":1,"n":"UpdateCorpse","t":8,"sn":"UpdateCorpse","rt":$n[0].Void},{"a":2,"n":"Center","t":16,"rt":$n[1].Vector3,"g":{"a":2,"n":"get_Center","t":8,"rt":$n[1].Vector3,"fg":"Center"},"fn":"Center"},{"a":1,"n":"FacingRight","t":16,"rt":$n[0].Boolean,"g":{"a":1,"n":"get_FacingRight","t":8,"rt":$n[0].Boolean,"fg":"FacingRight","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"FacingRight"},{"a":2,"n":"IsAlive","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsAlive","t":8,"rt":$n[0].Boolean,"fg":"IsAlive","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"IsAlive"},{"a":1,"n":"MapMask","is":true,"t":4,"rt":$n[0].Int32,"sn":"MapMask","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_alertTimer","t":4,"rt":$n[0].Single,"sn":"_alertTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_alerted","t":4,"rt":$n[0].Boolean,"sn":"_alerted","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_attackTimer","t":4,"rt":$n[0].Single,"sn":"_attackTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_attacking","t":4,"rt":$n[0].Boolean,"sn":"_attacking","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_cooldown","t":4,"rt":$n[0].Single,"sn":"_cooldown","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_corpseSpin","t":4,"rt":$n[0].Single,"sn":"_corpseSpin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_corpseTimer","t":4,"rt":$n[0].Single,"sn":"_corpseTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_corpseVel","t":4,"rt":$n[1].Vector3,"sn":"_corpseVel"},{"a":1,"n":"_dead","t":4,"rt":$n[0].Boolean,"sn":"_dead","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_facingRight","t":4,"rt":$n[0].Boolean,"sn":"_facingRight","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_homeX","t":4,"rt":$n[0].Single,"sn":"_homeX","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_hp","t":4,"rt":$n[0].Int32,"sn":"_hp","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_hpSprites","t":4,"rt":System.Array.type(UnityEngine.SpriteRenderer),"sn":"_hpSprites"},{"a":1,"n":"_patrolDir","t":4,"rt":$n[0].Int32,"sn":"_patrolDir","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_scaleX","t":4,"rt":$n[0].Single,"sn":"_scaleX","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_visualRoot","t":4,"rt":$n[1].Transform,"sn":"_visualRoot"},{"a":1,"n":"_waitTimer","t":4,"rt":$n[0].Single,"sn":"_waitTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"animator","t":4,"rt":$n[1].Animator,"sn":"animator"},{"a":2,"n":"arrowPrefab","t":4,"rt":$n[1].GameObject,"sn":"arrowPrefab"},{"a":2,"n":"centerHeight","t":4,"rt":$n[0].Single,"sn":"centerHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"cfg","t":4,"rt":$n[2].PAEnemyCfg,"sn":"cfg"},{"a":2,"n":"firePoint","t":4,"rt":$n[1].Transform,"sn":"firePoint"}]}; }, $n);
    /*PA.PAEnemy end.*/

    /*PA.PAGame start.*/
    $m("PA.PAGame", function () { return {"nested":[$n[2].PAGame.FlowState,$n[2].PAGame.RectState],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"AddDownloadText","t":8,"pi":[{"n":"button","pt":$n[1].RectTransform,"ps":0},{"n":"objectName","pt":$n[0].String,"ps":1},{"n":"size","pt":$n[0].Int32,"ps":2},{"n":"color","pt":$n[1].Color,"ps":3},{"n":"offset","pt":$n[1].Vector2,"ps":4}],"sn":"AddDownloadText","rt":$n[0].Void,"p":[$n[1].RectTransform,$n[0].String,$n[0].Int32,$n[1].Color,$n[1].Vector2]},{"a":1,"n":"ApplyBackgroundOverride","t":8,"sn":"ApplyBackgroundOverride","rt":$n[0].Void},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"BuildPlayer","t":8,"pi":[{"n":"spawn","pt":$n[1].Vector3,"ps":0}],"sn":"BuildPlayer","rt":$n[2].PAPlayer,"p":[$n[1].Vector3]},{"a":1,"n":"Capture","t":8,"pi":[{"n":"r","pt":$n[1].RectTransform,"ps":0}],"sn":"Capture","rt":$n[2].PAGame.RectState,"p":[$n[1].RectTransform]},{"a":1,"n":"ComputeCameraBounds","t":8,"sn":"ComputeCameraBounds","rt":$n[0].Void},{"a":1,"n":"EndGame","t":8,"sn":"EndGame","rt":$n[0].Void},{"a":1,"n":"Fade","t":8,"pi":[{"n":"from","pt":$n[0].Single,"ps":0},{"n":"to","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"Fade","rt":$n[4].IEnumerator,"p":[$n[0].Single,$n[0].Single,$n[0].Single]},{"a":1,"n":"FailRoutine","t":8,"sn":"FailRoutine","rt":$n[4].IEnumerator},{"a":1,"n":"FindEnemyCfg","is":true,"t":8,"pi":[{"n":"s","pt":$n[2].PAStageCfg,"ps":0},{"n":"n","pt":$n[0].String,"ps":1}],"sn":"FindEnemyCfg","rt":$n[2].PAEnemyCfg,"p":[$n[2].PAStageCfg,$n[0].String]},{"a":1,"n":"FitTextWidth","is":true,"t":8,"pi":[{"n":"rect","pt":$n[1].RectTransform,"ps":0},{"n":"width","pt":$n[0].Single,"ps":1},{"n":"scale","pt":$n[0].Single,"ps":2}],"sn":"FitTextWidth","rt":$n[0].Single,"p":[$n[1].RectTransform,$n[0].Single,$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"GoToCta","t":8,"sn":"GoToCta","rt":$n[0].Void},{"a":1,"n":"HideAllPanels","t":8,"sn":"HideAllPanels","rt":$n[0].Void},{"a":1,"n":"HidePraise","t":8,"sn":"HidePraise","rt":$n[0].Void},{"a":1,"n":"KickSpotTarget","t":8,"pi":[{"n":"from","pt":$n[1].Vector3,"ps":0},{"n":"enemy","pt":$n[1].Vector3,"ps":1},{"n":"target","out":true,"pt":$n[1].Vector3,"ps":2}],"sn":"KickSpotTarget","rt":$n[0].Boolean,"p":[$n[1].Vector3,$n[1].Vector3,$n[1].Vector3],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":1,"n":"LayoutEndCard","t":8,"pi":[{"n":"landscape","pt":$n[0].Boolean,"ps":0}],"sn":"LayoutEndCard","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"NearestClearEnemy","t":8,"pi":[{"n":"from","pt":$n[1].Vector3,"ps":0}],"sn":"NearestClearEnemy","rt":$n[2].PAEnemy,"p":[$n[1].Vector3]},{"a":2,"n":"NearestEnemy","t":8,"sn":"NearestEnemy","rt":$n[2].PAEnemy},{"a":2,"n":"OnCtaOverlayClick","t":8,"sn":"OnCtaOverlayClick","rt":$n[0].Void},{"a":2,"n":"OnEnemyKilled","t":8,"pi":[{"n":"e","pt":$n[2].PAEnemy,"ps":0}],"sn":"OnEnemyKilled","rt":$n[0].Void,"p":[$n[2].PAEnemy]},{"a":2,"n":"OnFirstTouch","t":8,"sn":"OnFirstTouch","rt":$n[0].Void},{"a":2,"n":"OnPlayerAttached","t":8,"pi":[{"n":"normal","pt":$n[1].Vector3,"ps":0}],"sn":"OnPlayerAttached","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":2,"n":"OnPlayerDead","t":8,"sn":"OnPlayerDead","rt":$n[0].Void},{"a":2,"n":"OnPlayerHurt","t":8,"pi":[{"n":"hp","pt":$n[0].Single,"ps":0},{"n":"max","pt":$n[0].Single,"ps":1}],"sn":"OnPlayerHurt","rt":$n[0].Void,"p":[$n[0].Single,$n[0].Single]},{"a":1,"n":"OnRetry","t":8,"sn":"OnRetry","rt":$n[0].Void},{"a":1,"n":"OnWinButton","t":8,"sn":"OnWinButton","rt":$n[0].Void},{"a":2,"n":"OpenStore","t":8,"sn":"OpenStore","rt":$n[0].Void},{"a":1,"n":"OrthoSize","t":8,"sn":"OrthoSize","rt":$n[0].Single,"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Place","is":true,"t":8,"pi":[{"n":"s","pt":$n[2].PAGame.RectState,"ps":0},{"n":"pos","pt":$n[1].Vector2,"ps":1},{"n":"scaleMul","pt":$n[0].Single,"ps":2}],"sn":"Place","rt":$n[0].Void,"p":[$n[2].PAGame.RectState,$n[1].Vector2,$n[0].Single]},{"a":1,"n":"PlaceOnWallFacingEnemy","t":8,"sn":"PlaceOnWallFacingEnemy","rt":$n[0].Void},{"a":1,"n":"PlayAll","is":true,"t":8,"pi":[{"n":"go","pt":$n[1].GameObject,"ps":0}],"sn":"PlayAll","rt":$n[0].Void,"p":[$n[1].GameObject]},{"a":1,"n":"Pop","t":8,"pi":[{"n":"t","pt":$n[1].Transform,"ps":0}],"sn":"Pop","rt":$n[4].IEnumerator,"p":[$n[1].Transform]},{"a":1,"n":"PraiseIn","t":8,"sn":"PraiseIn","rt":$n[4].IEnumerator},{"a":1,"n":"PraiseOut","t":8,"sn":"PraiseOut","rt":$n[4].IEnumerator},{"a":1,"n":"PraiseScale","t":8,"sn":"PraiseScale","rt":$n[0].Single,"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"RefreshEnemyCount","t":8,"sn":"RefreshEnemyCount","rt":$n[0].Void},{"a":1,"n":"RefreshHp","t":8,"pi":[{"n":"hp","pt":$n[0].Single,"ps":0},{"n":"max","pt":$n[0].Single,"ps":1}],"sn":"RefreshHp","rt":$n[0].Void,"p":[$n[0].Single,$n[0].Single]},{"a":1,"n":"Restore","is":true,"t":8,"pi":[{"n":"s","pt":$n[2].PAGame.RectState,"ps":0}],"sn":"Restore","rt":$n[0].Void,"p":[$n[2].PAGame.RectState]},{"a":1,"n":"SetDownloadLabel","t":8,"pi":[{"n":"label","pt":$n[5].TMP_Text,"ps":0}],"sn":"SetDownloadLabel","rt":$n[0].Void,"p":[$n[5].TMP_Text]},{"a":2,"n":"Shake","t":8,"pi":[{"n":"amount","pt":$n[0].Single,"ps":0}],"sn":"Shake","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"ShowEndCard","t":8,"sn":"ShowEndCard","rt":$n[0].Void},{"a":1,"n":"ShowObjective","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0}],"sn":"ShowObjective","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"ShowPanel","t":8,"pi":[{"n":"panel","pt":$n[1].GameObject,"ps":0}],"sn":"ShowPanel","rt":$n[0].Void,"p":[$n[1].GameObject]},{"a":1,"n":"ShowPraise","t":8,"pi":[{"n":"stage","pt":$n[0].Int32,"ps":0}],"sn":"ShowPraise","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":1,"n":"ShowStageText","t":8,"pi":[{"n":"txt","pt":$n[0].String,"ps":0}],"sn":"ShowStageText","rt":$n[4].IEnumerator,"p":[$n[0].String]},{"a":1,"n":"Spawn","t":8,"pi":[{"n":"prefab","pt":$n[1].GameObject,"ps":0},{"n":"p","pt":$n[1].Vector3,"ps":1},{"n":"life","pt":$n[0].Single,"ps":2}],"sn":"Spawn","rt":$n[0].Void,"p":[$n[1].GameObject,$n[1].Vector3,$n[0].Single]},{"a":2,"n":"SpawnBlood","t":8,"pi":[{"n":"contact","pt":$n[1].Vector3,"ps":0}],"sn":"SpawnBlood","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":2,"n":"SpawnBlood","t":8,"pi":[{"n":"contact","pt":$n[1].Vector3,"ps":0},{"n":"dir","pt":$n[1].Vector3,"ps":1}],"sn":"SpawnBlood$1","rt":$n[0].Void,"p":[$n[1].Vector3,$n[1].Vector3]},{"a":2,"n":"SpawnHit","t":8,"pi":[{"n":"headTop","pt":$n[1].Vector3,"ps":0}],"sn":"SpawnHit","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"StartStage","t":8,"pi":[{"n":"index","pt":$n[0].Int32,"ps":0}],"sn":"StartStage","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":2,"n":"TutorialTarget","t":8,"pi":[{"n":"target","out":true,"pt":$n[1].Vector3,"ps":0}],"sn":"TutorialTarget","rt":$n[0].Boolean,"p":[$n[1].Vector3],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"UpdateCameraClamp","t":8,"sn":"UpdateCameraClamp","rt":$n[0].Void},{"a":1,"n":"UpdateObjective","t":8,"sn":"UpdateObjective","rt":$n[0].Void},{"a":1,"n":"WallHintTarget","t":8,"pi":[{"n":"from","pt":$n[1].Vector3,"ps":0},{"n":"enemy","pt":$n[1].Vector3,"ps":1},{"n":"target","out":true,"pt":$n[1].Vector3,"ps":2}],"sn":"WallHintTarget","rt":$n[0].Boolean,"p":[$n[1].Vector3,$n[1].Vector3,$n[1].Vector3],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"WinRoutine","t":8,"sn":"WinRoutine","rt":$n[4].IEnumerator},{"a":2,"n":"InputEnabled","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_InputEnabled","t":8,"rt":$n[0].Boolean,"fg":"InputEnabled","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"InputEnabled"},{"a":2,"n":"IsGameEnded","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsGameEnded","t":8,"rt":$n[0].Boolean,"fg":"IsGameEnded","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"IsGameEnded"},{"a":2,"n":"IsPlaying","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsPlaying","t":8,"rt":$n[0].Boolean,"fg":"IsPlaying","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"IsPlaying"},{"a":2,"n":"Player","t":16,"rt":$n[2].PAPlayer,"g":{"a":2,"n":"get_Player","t":8,"rt":$n[2].PAPlayer,"fg":"Player"},"s":{"a":1,"n":"set_Player","t":8,"p":[$n[2].PAPlayer],"rt":$n[0].Void,"fs":"Player"},"fn":"Player"},{"a":2,"n":"I","is":true,"t":4,"rt":$n[2].PAGame,"sn":"I"},{"a":1,"n":"_alive","t":4,"rt":$n[0].Int32,"sn":"_alive","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_background","t":4,"rt":$n[1].Transform,"sn":"_background"},{"a":1,"n":"_camMaxY","t":4,"rt":$n[0].Single,"sn":"_camMaxY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_camMinY","t":4,"rt":$n[0].Single,"sn":"_camMinY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_camVel","t":4,"rt":$n[0].Single,"sn":"_camVel","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_camX","t":4,"rt":$n[0].Single,"sn":"_camX","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_combo","t":4,"rt":$n[0].Int32,"sn":"_combo","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_ctaArmed","t":4,"rt":$n[0].Boolean,"sn":"_ctaArmed","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_downloadFont","t":4,"rt":$n[1].Font,"sn":"_downloadFont"},{"a":1,"n":"_endCardLayout","t":4,"rt":$n[0].Int32,"sn":"_endCardLayout","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_endCardRects","t":4,"rt":System.Array.type(PA.PAGame.RectState),"sn":"_endCardRects"},{"a":1,"n":"_enemies","t":4,"rt":$n[3].List$1(PA.PAEnemy),"sn":"_enemies","ro":true},{"a":1,"n":"_gameEnded","t":4,"rt":$n[0].Boolean,"sn":"_gameEnded","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_idle","t":4,"rt":$n[0].Single,"sn":"_idle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_killSlowUntil","t":4,"rt":$n[0].Single,"sn":"_killSlowUntil","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_lastKill","t":4,"rt":$n[0].Single,"sn":"_lastKill","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_level","t":4,"rt":$n[1].GameObject,"sn":"_level"},{"a":1,"n":"_levelBounds","t":4,"rt":$n[1].Bounds,"sn":"_levelBounds"},{"a":1,"n":"_objectiveScale","t":4,"rt":$n[1].Vector3,"sn":"_objectiveScale"},{"a":1,"n":"_objectiveShownAt","t":4,"rt":$n[0].Single,"sn":"_objectiveShownAt","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_praiseCo","t":4,"rt":$n[1].Coroutine,"sn":"_praiseCo"},{"a":1,"n":"_shake","t":4,"rt":$n[0].Single,"sn":"_shake","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_stage","t":4,"rt":$n[0].Int32,"sn":"_stage","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_state","t":4,"rt":$n[2].PAGame.FlowState,"sn":"_state","box":function ($v) { return Bridge.box($v, PA.PAGame.FlowState, System.Enum.toStringFn(PA.PAGame.FlowState));}},{"a":1,"n":"_tutDone","t":4,"rt":$n[0].Boolean,"sn":"_tutDone","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_tutWallDone","t":4,"rt":$n[0].Boolean,"sn":"_tutWallDone","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_winTitleRect","t":4,"rt":$n[1].RectTransform,"sn":"_winTitleRect"},{"a":1,"n":"_winTitleScale","t":4,"rt":$n[1].Vector3,"sn":"_winTitleScale"},{"at":[new UnityEngine.HeaderAttribute("Feel")],"a":2,"n":"aimTimeScale","t":4,"rt":$n[0].Single,"sn":"aimTimeScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"arrowPrefab","t":4,"rt":$n[1].GameObject,"sn":"arrowPrefab"},{"a":2,"n":"bloodCount","t":4,"rt":$n[0].Int32,"sn":"bloodCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"bloodMaterial","t":4,"rt":$n[1].Material,"sn":"bloodMaterial"},{"at":[new UnityEngine.HeaderAttribute("Blood (Luna-safe sprite pixels)")],"a":2,"n":"bloodPixel","t":4,"rt":$n[1].Sprite,"sn":"bloodPixel"},{"a":2,"n":"bloodVfx","t":4,"rt":$n[1].GameObject,"sn":"bloodVfx"},{"at":[new UnityEngine.HeaderAttribute("Camera")],"a":2,"n":"cam","t":4,"rt":$n[1].Camera,"sn":"cam"},{"a":2,"n":"cameraLead","t":4,"rt":$n[0].Single,"sn":"cameraLead","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"canvasScaler","t":4,"rt":$n[6].CanvasScaler,"sn":"canvasScaler"},{"a":2,"n":"comboWindow","t":4,"rt":$n[0].Single,"sn":"comboWindow","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"ctaOverlay","t":4,"rt":$n[6].Button,"sn":"ctaOverlay"},{"a":2,"n":"damageOverlay","t":4,"rt":$n[1].CanvasGroup,"sn":"damageOverlay"},{"at":[new UnityEngine.HeaderAttribute("Luna CTA")],"a":2,"n":"downloadButton","t":4,"rt":$n[6].Button,"sn":"downloadButton"},{"a":2,"n":"endCardActorImage","t":4,"rt":$n[1].GameObject,"sn":"endCardActorImage"},{"at":[new UnityEngine.TooltipAttribute("SpiderMan rig rendered into the RawImage on the end card")],"a":2,"n":"endCardActorRig","t":4,"rt":$n[1].GameObject,"sn":"endCardActorRig"},{"a":2,"n":"endCardButton","t":4,"rt":$n[6].Button,"sn":"endCardButton"},{"a":2,"n":"endCardRoot","t":4,"rt":$n[1].GameObject,"sn":"endCardRoot"},{"a":2,"n":"enemyCountText","t":4,"rt":$n[5].TMP_Text,"sn":"enemyCountText"},{"a":2,"n":"fadeDuration","t":4,"rt":$n[0].Single,"sn":"fadeDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"fadeOverlay","t":4,"rt":$n[6].Image,"sn":"fadeOverlay"},{"a":2,"n":"failCtaButton","t":4,"rt":$n[6].Button,"sn":"failCtaButton"},{"a":2,"n":"failCtaText","t":4,"rt":$n[5].TMP_Text,"sn":"failCtaText"},{"a":2,"n":"failPanel","t":4,"rt":$n[1].GameObject,"sn":"failPanel"},{"a":2,"n":"followSmooth","t":4,"rt":$n[0].Single,"sn":"followSmooth","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("UI")],"a":2,"n":"gameplayUI","t":4,"rt":$n[1].GameObject,"sn":"gameplayUI"},{"a":2,"n":"hitVfx","t":4,"rt":$n[1].GameObject,"sn":"hitVfx"},{"at":[new UnityEngine.TooltipAttribute("TMHF EnemyDeathVfxSettings: random Hit 1-7 above the enemy head")],"a":2,"n":"hitVfxs","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"hitVfxs"},{"a":2,"n":"hpIcons","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"hpIcons"},{"a":2,"n":"idleHintDelay","t":4,"rt":$n[0].Single,"sn":"idleHintDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"killSlowDuration","t":4,"rt":$n[0].Single,"sn":"killSlowDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"killTimeScale","t":4,"rt":$n[0].Single,"sn":"killTimeScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Orthographic size used when the screen is wider than tall")],"a":2,"n":"landscapeOrthoSize","t":4,"rt":$n[0].Single,"sn":"landscapeOrthoSize","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Idle delay before the hint re-appears on stage 2+.")],"a":2,"n":"laterStageHintDelay","t":4,"rt":$n[0].Single,"sn":"laterStageHintDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"minOrthoSize","t":4,"rt":$n[0].Single,"sn":"minOrthoSize","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"objectiveMessage","t":4,"rt":$n[0].String,"sn":"objectiveMessage"},{"at":[new UnityEngine.HeaderAttribute("Objective text")],"a":2,"n":"objectiveText","t":4,"rt":$n[5].TMP_Text,"sn":"objectiveText"},{"a":2,"n":"playerFaceLeftY","t":4,"rt":$n[0].Single,"sn":"playerFaceLeftY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Player visual setup")],"a":2,"n":"playerFaceRightY","t":4,"rt":$n[0].Single,"sn":"playerFaceRightY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"playerPrefab","t":4,"rt":$n[1].GameObject,"sn":"playerPrefab"},{"a":2,"n":"praiseMessages","t":4,"rt":$n[0].Array.type(System.String),"sn":"praiseMessages"},{"at":[new UnityEngine.HeaderAttribute("Stage clear praise")],"a":2,"n":"praiseText","t":4,"rt":$n[5].TMP_Text,"sn":"praiseText"},{"a":2,"n":"retryButton","t":4,"rt":$n[6].Button,"sn":"retryButton"},{"a":2,"n":"retryText","t":4,"rt":$n[5].TMP_Text,"sn":"retryText"},{"at":[new UnityEngine.TooltipAttribute("Stage 1 starts clinging to the wall level with the first enemy.")],"a":2,"n":"stage1StartOnWall","t":4,"rt":$n[0].Boolean,"sn":"stage1StartOnWall","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"stageText","t":4,"rt":$n[5].TMP_Text,"sn":"stageText"},{"at":[new UnityEngine.HeaderAttribute("Content")],"a":2,"n":"stages","t":4,"rt":System.Array.type(PA.PAStageCfg),"sn":"stages"},{"a":2,"n":"tutorial","t":4,"rt":$n[2].PATutorial,"sn":"tutorial"},{"a":2,"n":"viewWidth","t":4,"rt":$n[0].Single,"sn":"viewWidth","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"winButton","t":4,"rt":$n[6].Button,"sn":"winButton"},{"a":2,"n":"winButtonText","t":4,"rt":$n[5].TMP_Text,"sn":"winButtonText"},{"a":2,"n":"winPanel","t":4,"rt":$n[1].GameObject,"sn":"winPanel"},{"a":2,"n":"winTitle","t":4,"rt":$n[1].GameObject,"sn":"winTitle"},{"a":1,"backing":true,"n":"<Player>k__BackingField","t":4,"rt":$n[2].PAPlayer,"sn":"Player"}]}; }, $n);
    /*PA.PAGame end.*/

    /*PA.PAGame+FlowState start.*/
    $m("PA.PAGame.FlowState", function () { return {"td":$n[2].PAGame,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"End","is":true,"t":4,"rt":$n[2].PAGame.FlowState,"sn":"End","box":function ($v) { return Bridge.box($v, PA.PAGame.FlowState, System.Enum.toStringFn(PA.PAGame.FlowState));}},{"a":2,"n":"Loading","is":true,"t":4,"rt":$n[2].PAGame.FlowState,"sn":"Loading","box":function ($v) { return Bridge.box($v, PA.PAGame.FlowState, System.Enum.toStringFn(PA.PAGame.FlowState));}},{"a":2,"n":"Playing","is":true,"t":4,"rt":$n[2].PAGame.FlowState,"sn":"Playing","box":function ($v) { return Bridge.box($v, PA.PAGame.FlowState, System.Enum.toStringFn(PA.PAGame.FlowState));}},{"a":2,"n":"Result","is":true,"t":4,"rt":$n[2].PAGame.FlowState,"sn":"Result","box":function ($v) { return Bridge.box($v, PA.PAGame.FlowState, System.Enum.toStringFn(PA.PAGame.FlowState));}}]}; }, $n);
    /*PA.PAGame+FlowState end.*/

    /*PA.PAGame+RectState start.*/
    $m("PA.PAGame.RectState", function () { return {"td":$n[2].PAGame,"att":1048843,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"aMax","t":4,"rt":$n[1].Vector2,"sn":"aMax"},{"a":2,"n":"aMin","t":4,"rt":$n[1].Vector2,"sn":"aMin"},{"a":2,"n":"pivot","t":4,"rt":$n[1].Vector2,"sn":"pivot"},{"a":2,"n":"pos","t":4,"rt":$n[1].Vector2,"sn":"pos"},{"a":2,"n":"rt","t":4,"rt":$n[1].RectTransform,"sn":"rt"},{"a":2,"n":"scale","t":4,"rt":$n[1].Vector3,"sn":"scale"}]}; }, $n);
    /*PA.PAGame+RectState end.*/

    /*PA.PAPlayer start.*/
    $m("PA.PAPlayer", function () { return {"nested":[$n[2].PAPlayer.State],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"ApplyFlightPose","t":8,"pi":[{"n":"dir","pt":$n[1].Vector3,"ps":0},{"n":"kick","pt":$n[0].Boolean,"ps":1}],"sn":"ApplyFlightPose","rt":$n[0].Void,"p":[$n[1].Vector3,$n[0].Boolean]},{"a":1,"n":"ApplyPose","t":8,"pi":[{"n":"vrEuler","pt":$n[1].Vector3,"ps":0},{"n":"vrPos","pt":$n[1].Vector3,"ps":1}],"sn":"ApplyPose","rt":$n[0].Void,"p":[$n[1].Vector3,$n[1].Vector3]},{"a":1,"n":"ApplyPose","t":8,"pi":[{"n":"vrEuler","pt":$n[1].Vector3,"ps":0},{"n":"vrPos","pt":$n[1].Vector3,"ps":1},{"n":"worldExtra","pt":$n[1].Quaternion,"ps":2}],"sn":"ApplyPose$1","rt":$n[0].Void,"p":[$n[1].Vector3,$n[1].Vector3,$n[1].Quaternion]},{"a":1,"n":"Attach","t":8,"pi":[{"n":"point","pt":$n[1].Vector3,"ps":0},{"n":"normal","pt":$n[1].Vector3,"ps":1},{"n":"withFx","pt":$n[0].Boolean,"ps":2}],"sn":"Attach","rt":$n[0].Void,"p":[$n[1].Vector3,$n[1].Vector3,$n[0].Boolean]},{"a":2,"n":"AttachTo","t":8,"pi":[{"n":"point","pt":$n[1].Vector3,"ps":0},{"n":"normal","pt":$n[1].Vector3,"ps":1}],"sn":"AttachTo","rt":$n[0].Void,"p":[$n[1].Vector3,$n[1].Vector3]},{"a":1,"n":"CancelAim","t":8,"sn":"CancelAim","rt":$n[0].Void},{"a":1,"n":"CheckEnemyContact","t":8,"pi":[{"n":"center","pt":$n[1].Vector3,"ps":0}],"sn":"CheckEnemyContact","rt":$n[0].Boolean,"p":[$n[1].Vector3],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"DiagonalRebound","t":8,"pi":[{"n":"e","pt":$n[2].PAEnemy,"ps":0},{"n":"incoming","pt":$n[1].Vector3,"ps":1}],"sn":"DiagonalRebound","rt":$n[1].Vector3,"p":[$n[2].PAEnemy,$n[1].Vector3]},{"a":1,"n":"Die","t":8,"pi":[{"n":"dir","pt":$n[1].Vector3,"ps":0}],"sn":"Die","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":1,"n":"Face","t":8,"pi":[{"n":"dirX","pt":$n[0].Single,"ps":0}],"sn":"Face","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"FindDeep","is":true,"t":8,"pi":[{"n":"t","pt":$n[1].Transform,"ps":0},{"n":"lowerName","pt":$n[0].String,"ps":1}],"sn":"FindDeep","rt":$n[1].Transform,"p":[$n[1].Transform,$n[0].String]},{"a":1,"n":"FlyStep","t":8,"pi":[{"n":"step","pt":$n[0].Single,"ps":0}],"sn":"FlyStep","rt":$n[0].Boolean,"p":[$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"HandleInput","t":8,"sn":"HandleInput","rt":$n[0].Void},{"a":1,"n":"HitEnemy","t":8,"pi":[{"n":"e","pt":$n[2].PAEnemy,"ps":0}],"sn":"HitEnemy","rt":$n[0].Void,"p":[$n[2].PAEnemy]},{"a":2,"n":"Init","t":8,"sn":"Init","rt":$n[0].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":1,"n":"Launch","t":8,"pi":[{"n":"dir","pt":$n[1].Vector3,"ps":0}],"sn":"Launch","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":1,"n":"Mirror","is":true,"t":8,"pi":[{"n":"e","pt":$n[1].Vector3,"ps":0}],"sn":"Mirror","rt":$n[1].Vector3,"p":[$n[1].Vector3]},{"a":1,"n":"Pick","is":true,"t":8,"pi":[{"n":"right","pt":$n[1].Vector3,"ps":0},{"n":"faceRight","pt":$n[0].Boolean,"ps":1}],"sn":"Pick","rt":$n[1].Vector3,"p":[$n[1].Vector3,$n[0].Boolean]},{"a":1,"n":"Play","t":8,"pi":[{"n":"state","pt":$n[0].String,"ps":0}],"sn":"Play","rt":$n[0].Void,"p":[$n[0].String]},{"a":1,"n":"PlayHeld","t":8,"pi":[{"n":"state","pt":$n[0].String,"ps":0}],"sn":"PlayHeld","rt":$n[0].Void,"p":[$n[0].String]},{"a":2,"n":"PlayWin","t":8,"sn":"PlayWin","rt":$n[0].Void},{"a":1,"n":"SetWebs","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0}],"sn":"SetWebs","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"ShowArrow","t":8,"pi":[{"n":"dir","pt":$n[1].Vector3,"ps":0}],"sn":"ShowArrow","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":1,"n":"SnapToGround","t":8,"sn":"SnapToGround","rt":$n[0].Void},{"a":1,"n":"StartFalling","t":8,"pi":[{"n":"initialVelocity","pt":$n[1].Vector3,"ps":0}],"sn":"StartFalling","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":1,"n":"StartRebound","t":8,"pi":[{"n":"e","pt":$n[2].PAEnemy,"ps":0},{"n":"incoming","pt":$n[1].Vector3,"ps":1}],"sn":"StartRebound","rt":$n[0].Void,"p":[$n[2].PAEnemy,$n[1].Vector3]},{"a":2,"n":"TakeHit","t":8,"pi":[{"n":"dir","pt":$n[1].Vector3,"ps":0}],"sn":"TakeHit","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"UpdateBlink","t":8,"sn":"UpdateBlink","rt":$n[0].Void},{"a":1,"n":"UpdateDead","t":8,"sn":"UpdateDead","rt":$n[0].Void},{"a":1,"n":"UpdateFalling","t":8,"sn":"UpdateFalling","rt":$n[0].Void},{"a":1,"n":"UpdateFlying","t":8,"sn":"UpdateFlying","rt":$n[0].Void},{"a":1,"n":"UpdateRebound","t":8,"sn":"UpdateRebound","rt":$n[0].Void},{"a":1,"n":"UpdateWebs","t":8,"sn":"UpdateWebs","rt":$n[0].Void},{"a":2,"n":"BodyCenter","t":16,"rt":$n[1].Vector3,"g":{"a":2,"n":"get_BodyCenter","t":8,"rt":$n[1].Vector3,"fg":"BodyCenter"},"fn":"BodyCenter"},{"a":2,"n":"Center","t":16,"rt":$n[1].Vector3,"g":{"a":2,"n":"get_Center","t":8,"rt":$n[1].Vector3,"fg":"Center"},"fn":"Center"},{"a":2,"n":"Hp","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_Hp","t":8,"rt":$n[0].Single,"fg":"Hp","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"s":{"a":1,"n":"set_Hp","t":8,"p":[$n[0].Single],"rt":$n[0].Void,"fs":"Hp"},"fn":"Hp"},{"a":2,"n":"IsAiming","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsAiming","t":8,"rt":$n[0].Boolean,"fg":"IsAiming","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":1,"n":"set_IsAiming","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"IsAiming"},"fn":"IsAiming"},{"a":2,"n":"IsAlive","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsAlive","t":8,"rt":$n[0].Boolean,"fg":"IsAlive","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"IsAlive"},{"a":2,"n":"IsAttached","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsAttached","t":8,"rt":$n[0].Boolean,"fg":"IsAttached","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"IsAttached"},{"a":2,"n":"SurfaceNormal","t":16,"rt":$n[1].Vector3,"g":{"a":2,"n":"get_SurfaceNormal","t":8,"rt":$n[1].Vector3,"fg":"SurfaceNormal"},"fn":"SurfaceNormal"},{"a":1,"n":"Diagonals","is":true,"t":4,"rt":System.Array.type(UnityEngine.Vector3),"sn":"Diagonals","ro":true},{"a":1,"n":"EnemyMask","is":true,"t":4,"rt":$n[0].Int32,"sn":"EnemyMask","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"FlyR","is":true,"t":4,"rt":$n[1].Vector3,"sn":"FlyR","ro":true},{"a":1,"n":"KickL","is":true,"t":4,"rt":$n[1].Vector3,"sn":"KickL","ro":true},{"a":1,"n":"MapMask","is":true,"t":4,"rt":$n[0].Int32,"sn":"MapMask","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"WallR","is":true,"t":4,"rt":$n[1].Vector3,"sn":"WallR","ro":true},{"a":1,"n":"Y180","is":true,"t":4,"rt":$n[1].Quaternion,"sn":"Y180","ro":true},{"a":1,"n":"_aimDir","t":4,"rt":$n[1].Vector3,"sn":"_aimDir"},{"a":1,"n":"_blinkUntil","t":4,"rt":$n[0].Single,"sn":"_blinkUntil","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_faceRight","t":4,"rt":$n[0].Boolean,"sn":"_faceRight","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_flyDir","t":4,"rt":$n[1].Vector3,"sn":"_flyDir"},{"a":1,"n":"_head","t":4,"rt":$n[1].Transform,"sn":"_head"},{"a":1,"n":"_hip","t":4,"rt":$n[1].Transform,"sn":"_hip"},{"a":1,"n":"_hitThisTravel","t":4,"rt":$n[3].HashSet$1(PA.PAEnemy),"sn":"_hitThisTravel","ro":true},{"a":1,"n":"_invulnUntil","t":4,"rt":$n[0].Single,"sn":"_invulnUntil","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_pivotZ","t":4,"rt":$n[0].Single,"sn":"_pivotZ","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_pivotZCached","t":4,"rt":$n[0].Boolean,"sn":"_pivotZCached","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_pressPos","t":4,"rt":$n[1].Vector2,"sn":"_pressPos"},{"a":1,"n":"_pressed","t":4,"rt":$n[0].Boolean,"sn":"_pressed","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_reboundTime","t":4,"rt":$n[0].Single,"sn":"_reboundTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_renderers","t":4,"rt":System.Array.type(UnityEngine.Renderer),"sn":"_renderers"},{"a":1,"n":"_state","t":4,"rt":$n[2].PAPlayer.State,"sn":"_state","box":function ($v) { return Bridge.box($v, PA.PAPlayer.State, System.Enum.toStringFn(PA.PAPlayer.State));}},{"a":1,"n":"_surfaceNormal","t":4,"rt":$n[1].Vector3,"sn":"_surfaceNormal"},{"a":1,"n":"_target","t":4,"rt":$n[1].Vector3,"sn":"_target"},{"a":1,"n":"_targetEnemy","t":4,"rt":$n[2].PAEnemy,"sn":"_targetEnemy"},{"a":1,"n":"_targetIsSurface","t":4,"rt":$n[0].Boolean,"sn":"_targetIsSurface","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_targetNormal","t":4,"rt":$n[1].Vector3,"sn":"_targetNormal"},{"a":1,"n":"_velocity","t":4,"rt":$n[1].Vector3,"sn":"_velocity"},{"a":1,"n":"_webAnchor","t":4,"rt":$n[1].Vector3,"sn":"_webAnchor"},{"a":2,"n":"aimArrow","t":4,"rt":$n[1].Transform,"sn":"aimArrow"},{"a":2,"n":"animator","t":4,"rt":$n[1].Animator,"sn":"animator"},{"a":2,"n":"bodyCenter","t":4,"rt":$n[0].Single,"sn":"bodyCenter","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"ceilingOffset","t":4,"rt":$n[0].Single,"sn":"ceilingOffset","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"debugLog","is":true,"t":4,"rt":$n[0].Boolean,"sn":"debugLog","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"dragThresholdPixels","t":4,"rt":$n[0].Single,"sn":"dragThresholdPixels","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"faceLeftY","t":4,"rt":$n[0].Single,"sn":"faceLeftY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"faceRightY","t":4,"rt":$n[0].Single,"sn":"faceRightY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"invulnerableTime","t":4,"rt":$n[0].Single,"sn":"invulnerableTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"maxHp","t":4,"rt":$n[0].Single,"sn":"maxHp","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"reboundSpeed","t":4,"rt":$n[0].Single,"sn":"reboundSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"speed","t":4,"rt":$n[0].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"visual","t":4,"rt":$n[1].Transform,"sn":"visual"},{"a":2,"n":"wallClingYaw","t":4,"rt":$n[0].Single,"sn":"wallClingYaw","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Dedicated wall / ceiling poses (root stays upright like TMHF)")],"a":2,"n":"wallOffset","t":4,"rt":$n[1].Vector2,"sn":"wallOffset"},{"a":2,"n":"webs","t":4,"rt":System.Array.type(UnityEngine.LineRenderer),"sn":"webs"},{"a":1,"backing":true,"n":"<Hp>k__BackingField","t":4,"rt":$n[0].Single,"sn":"Hp","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"backing":true,"n":"<IsAiming>k__BackingField","t":4,"rt":$n[0].Boolean,"sn":"IsAiming","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*PA.PAPlayer end.*/

    /*PA.PAPlayer+State start.*/
    $m("PA.PAPlayer.State", function () { return {"td":$n[2].PAPlayer,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Attached","is":true,"t":4,"rt":$n[2].PAPlayer.State,"sn":"Attached","box":function ($v) { return Bridge.box($v, PA.PAPlayer.State, System.Enum.toStringFn(PA.PAPlayer.State));}},{"a":2,"n":"Dead","is":true,"t":4,"rt":$n[2].PAPlayer.State,"sn":"Dead","box":function ($v) { return Bridge.box($v, PA.PAPlayer.State, System.Enum.toStringFn(PA.PAPlayer.State));}},{"a":2,"n":"Falling","is":true,"t":4,"rt":$n[2].PAPlayer.State,"sn":"Falling","box":function ($v) { return Bridge.box($v, PA.PAPlayer.State, System.Enum.toStringFn(PA.PAPlayer.State));}},{"a":2,"n":"Flying","is":true,"t":4,"rt":$n[2].PAPlayer.State,"sn":"Flying","box":function ($v) { return Bridge.box($v, PA.PAPlayer.State, System.Enum.toStringFn(PA.PAPlayer.State));}},{"a":2,"n":"Rebounding","is":true,"t":4,"rt":$n[2].PAPlayer.State,"sn":"Rebounding","box":function ($v) { return Bridge.box($v, PA.PAPlayer.State, System.Enum.toStringFn(PA.PAPlayer.State));}}]}; }, $n);
    /*PA.PAPlayer+State end.*/

    /*PA.PATutorial start.*/
    $m("PA.PATutorial", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"Hide","t":8,"sn":"Hide","rt":$n[0].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":1,"n":"SetVisible","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0}],"sn":"SetVisible","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":2,"n":"Show","t":8,"sn":"Show","rt":$n[0].Void},{"a":1,"n":"ToCanvas","t":8,"pi":[{"n":"screen","pt":$n[1].Vector3,"ps":0}],"sn":"ToCanvas","rt":$n[1].Vector2,"p":[$n[1].Vector3]},{"a":2,"n":"Visible","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Visible","t":8,"rt":$n[0].Boolean,"fg":"Visible","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"Visible"},{"a":1,"n":"_handBaseScale","t":4,"rt":$n[1].Vector3,"sn":"_handBaseScale"},{"a":1,"n":"_handGroup","t":4,"rt":$n[1].CanvasGroup,"sn":"_handGroup"},{"a":1,"n":"_t","t":4,"rt":$n[0].Single,"sn":"_t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_visible","t":4,"rt":$n[0].Boolean,"sn":"_visible","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"canvasRect","t":4,"rt":$n[1].RectTransform,"sn":"canvasRect"},{"a":2,"n":"dragPixels","t":4,"rt":$n[0].Single,"sn":"dragPixels","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"hand","t":4,"rt":$n[1].RectTransform,"sn":"hand"},{"a":2,"n":"loopDuration","t":4,"rt":$n[0].Single,"sn":"loopDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"taskText","t":4,"rt":$n[5].TMP_Text,"sn":"taskText"},{"a":2,"n":"youHeight","t":4,"rt":$n[0].Single,"sn":"youHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"youLabel","t":4,"rt":$n[5].TMP_Text,"sn":"youLabel"}]}; }, $n);
    /*PA.PATutorial end.*/

    }});

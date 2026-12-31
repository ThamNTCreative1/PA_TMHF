if ( TRACE ) { TRACE( JSON.parse( '["AudioController#init","AudioController#PlayThrow","AudioController#PlayWeb","AudioController#PlayHitWall","AudioController#PlayKill","AudioController#PlayKickKill","AudioController#PlayExplosion","AudioController#PlayFail","AudioController#SayHeadshot","AudioController#SayMasterKill","AudioController#SayDoubleKill","AudioController#Say","AudioController#SayLater","Barrel#Active#get","Barrel#Center#get","Barrel#Half#get","Barrel#init","Barrel#Init","Barrel#Light","Barrel#Update","Barrel#Explode","Block#Center#get","Block#Half#get","Bob#init","Bob#Awake","Bob#Update","CameraRig#SpaceAboveRoom#get","CameraRig#init","CameraRig#Snap","CameraRig#Shake","CameraRig#Wanted","CameraRig#LateUpdate","CharacterLibrary#Create","CharacterLibrary#IconOf","CharacterView#SetPose","CharacterView#SetTint","CharacterView#StopAnimation","Enemy#Center#get","Enemy#Pivot#get","Enemy#Half#get","Enemy#init","Enemy#Init","Enemy#Kill","Enemy#Update","FxController#Play","FxController#Explosion","FxController#Hit","FxController#Smoke","FxController#Soul","FxController#Dust","FxController#Confetti","GameController#Room#get","GameController#Mechanic#get","GameController#init","GameController#Start","GameController#CreateSkin","GameController#LoadStage","GameController#Update","GameController#PointerDown","GameController#PointerDrag","GameController#PointerUp","GameController#OnThrow","GameController#OnTeleport","GameController#OnKunaiMove","GameController#OnPlayerFly","GameController#OnKunaiWall","GameController#OnExplosion","GameController#HitAt","GameController#HitEnemyAt","GameController#KillEnemy","GameController#WinStage","GameController#Lose","InputZone#OnPointerDown","InputZone#OnDrag","InputZone#OnPointerUp","Kunai#Position#get","Kunai#init","Kunai#Init","Kunai#Throw","Kunai#Hide","Kunai#Aim","Kunai#Update","Kunai#HitTargets","LayoutController#init","LayoutController#Awake","LayoutController#Update","LayoutController#LateUpdate","LayoutController#Apply","LunaController#TimeLeft#get","LunaController#TimeUp#get","LunaController#init","LunaController#Awake","LunaController#Start","LunaController#StageStarted","LunaController#StopMusic","LunaController#SkinOf","LunaController#ClickCTA","LunaController#Update","Player#Position#get","Player#InAir#get","Player#Resting#get","Player#KunaiOut#get","Player#KunaiPosition#get","Player#KunaiMode#get","Player#init","Player#Init","Player#Place","Player#PointerDown","Player#Aim","Player#PointArrow","Player#Release","Player#CancelAim","Player#Win","Player#ShowArrow","Player#Update","Player#TickAir","Player#TickFly","Player#Land","Player#Strike","Player#DrawWeb","Player#SetMotion","Player#SetPosition","Player#ApplyView","PopIn#init","PopIn#Show","PopIn#Hide","PopIn#Update","RetryPanel#init","RetryPanel#Init","RetryPanel#Show","RetryPanel#Play","Stage#init","Stage#CastBlock","Stage#Overlap","Stage#Enemies#get","Stage#Barrels#get","Stage#PlayerStart#get","Stage#GuideCount#get","Stage#CameraColor#get","Stage#Height#get","Stage#init","Stage#Init","Stage#GuideEnemy","Stage#GuidePoint","Stage#AliveCount","Stage#Cast","Stage#Slide","Stage#FitBox","StageCard#Init","StageCard#Show","StageCard#Select","TimerView#init","TimerView#Show","Tutorial#init","Tutorial#PlaceSprite","Tutorial#ShowText","Tutorial#Angle","Tutorial#Hold","Tutorial#Tap","Tutorial#Smooth","Tutorial#init","Tutorial#Init","Tutorial#Begin","Tutorial#End","Tutorial#SetAiming","Tutorial#RemindDrag","Tutorial#RemindTap","Tutorial#Track","Tutorial#SetMode","Tutorial#Update","Tutorial#PlayMark","Tutorial#PlayFull","Tutorial#PlayKunaiDemo","Tutorial#PlayKickDemo","Tutorial#PlayAim","Tutorial#PlayTap","Tutorial#MoveHand","Tutorial#DrawArrow","Tutorial#DrawWeb","Tutorial#ShowGhost","Tutorial#PoseGhost","Wipe#init","Wipe#Moving#get","Wipe#init","Wipe#Awake","Wipe#Cover","Wipe#Reveal","Wipe#Update","Wipe#Place"]' ) ); }
/**
 * @version 1.0.9859.27942
 * @copyright anton
 * @compiler Bridge.NET 17.9.42-luna
 */
Bridge.assembly("UnityScriptsCompiler", function ($asm, globals) {
    "use strict";

    /*AudioController start.*/
    /**
     * Sound effects. Same moments as the reference: throw, hit, voice half a second after the hit, fail.
     *
     * @public
     * @class AudioController
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("AudioController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            source: null,
            voiceSource: null,
            throwClip: null,
            webClip: null,
            hitWallClip: null,
            hitWallVolume: 0,
            killClip: null,
            kickKillClip: null,
            explosionClip: null,
            failClip: null,
            headshotVoice: null,
            masterKillVoice: null,
            doubleKillVoice: null,
            voiceDelay: 0,
            voice: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "AudioController#init", this ); }

                this.hitWallVolume = 0.5;
                this.voiceDelay = 0.5;
            }
        },
        methods: {
            /*AudioController.PlayThrow start.*/
            PlayThrow: function () {
if ( TRACE ) { TRACE( "AudioController#PlayThrow", this ); }

                this.source.PlayOneShot(this.throwClip);
            },
            /*AudioController.PlayThrow end.*/

            /*AudioController.PlayWeb start.*/
            PlayWeb: function () {
if ( TRACE ) { TRACE( "AudioController#PlayWeb", this ); }

                this.source.PlayOneShot(this.webClip);
            },
            /*AudioController.PlayWeb end.*/

            /*AudioController.PlayHitWall start.*/
            PlayHitWall: function () {
if ( TRACE ) { TRACE( "AudioController#PlayHitWall", this ); }

                this.source.PlayOneShot$1(this.hitWallClip, this.hitWallVolume);
            },
            /*AudioController.PlayHitWall end.*/

            /*AudioController.PlayKill start.*/
            PlayKill: function () {
if ( TRACE ) { TRACE( "AudioController#PlayKill", this ); }

                this.source.PlayOneShot(this.killClip);
            },
            /*AudioController.PlayKill end.*/

            /*AudioController.PlayKickKill start.*/
            PlayKickKill: function () {
if ( TRACE ) { TRACE( "AudioController#PlayKickKill", this ); }

                this.source.PlayOneShot(this.kickKillClip);
            },
            /*AudioController.PlayKickKill end.*/

            /*AudioController.PlayExplosion start.*/
            PlayExplosion: function () {
if ( TRACE ) { TRACE( "AudioController#PlayExplosion", this ); }

                this.source.PlayOneShot(this.explosionClip);
            },
            /*AudioController.PlayExplosion end.*/

            /*AudioController.PlayFail start.*/
            PlayFail: function () {
if ( TRACE ) { TRACE( "AudioController#PlayFail", this ); }

                this.source.PlayOneShot(this.failClip);
            },
            /*AudioController.PlayFail end.*/

            /*AudioController.SayHeadshot start.*/
            SayHeadshot: function () {
if ( TRACE ) { TRACE( "AudioController#SayHeadshot", this ); }

                this.Say(this.headshotVoice);
            },
            /*AudioController.SayHeadshot end.*/

            /*AudioController.SayMasterKill start.*/
            SayMasterKill: function () {
if ( TRACE ) { TRACE( "AudioController#SayMasterKill", this ); }

                this.Say(this.masterKillVoice);
            },
            /*AudioController.SayMasterKill end.*/

            /*AudioController.SayDoubleKill start.*/
            SayDoubleKill: function () {
if ( TRACE ) { TRACE( "AudioController#SayDoubleKill", this ); }

                this.Say(this.doubleKillVoice);
            },
            /*AudioController.SayDoubleKill end.*/

            /*AudioController.Say start.*/
            Say: function (clip) {
if ( TRACE ) { TRACE( "AudioController#Say", this ); }

                if (this.voice != null) {
                    this.StopCoroutine$2(this.voice);
                }
                this.voice = this.StartCoroutine$1(this.SayLater(clip));
            },
            /*AudioController.Say end.*/

            /*AudioController.SayLater start.*/
            SayLater: function (clip) {
if ( TRACE ) { TRACE( "AudioController#SayLater", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = new UnityEngine.WaitForSecondsRealtime(this.voiceDelay);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.voiceSource.clip = clip;
                                        this.voiceSource.Play();
                                        this.voice = null;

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
            /*AudioController.SayLater end.*/


        }
    });
    /*AudioController end.*/

    /*Barrel start.*/
    /**
     * Explodes when hit: kills enemies around it and sets off other barrels.
     *
     * @public
     * @class Barrel
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("Barrel", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            half: null,
            radius: 0,
            chainDelay: 0,
            game: null,
            stage: null,
            fuse: 0
        },
        props: {
            Active: {
                get: function () {
if ( TRACE ) { TRACE( "Barrel#Active#get", this ); }

                    return this.gameObject.activeSelf && this.fuse < 0.0;
                }
            },
            Center: {
                get: function () {
if ( TRACE ) { TRACE( "Barrel#Center#get", this ); }

                    return UnityEngine.Vector2.FromVector3(this.transform.position.$clone());
                }
            },
            Half: {
                get: function () {
if ( TRACE ) { TRACE( "Barrel#Half#get", this ); }

                    return this.half.$clone();
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "Barrel#init", this ); }

                this.half = new UnityEngine.Vector2();
                this.half = new pc.Vec2( 0.3, 0.36 );
                this.radius = 1.7;
                this.chainDelay = 0.12;
                this.fuse = -1.0;
            }
        },
        methods: {
            /*Barrel.Init start.*/
            Init: function (owner, room) {
if ( TRACE ) { TRACE( "Barrel#Init", this ); }

                this.game = owner;
                this.stage = room;
            },
            /*Barrel.Init end.*/

            /*Barrel.Light start.*/
            Light: function (delay) {
if ( TRACE ) { TRACE( "Barrel#Light", this ); }

                if (this.Active) {
                    this.fuse = delay;
                }
            },
            /*Barrel.Light end.*/

            /*Barrel.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "Barrel#Update", this ); }

                if (this.fuse < 0.0) {
                    return;
                }
                this.fuse -= UnityEngine.Time.deltaTime;
                if (this.fuse > 0.0) {
                    return;
                }
                this.fuse = 0.0;
                this.Explode();
            },
            /*Barrel.Update end.*/

            /*Barrel.Explode start.*/
            Explode: function () {
if ( TRACE ) { TRACE( "Barrel#Explode", this ); }

                this.game.OnExplosion(this.Center);
                var enemies = this.stage.Enemies;
                for (var i = 0; i < enemies.length; i = (i + 1) | 0) {
                    var d = enemies[i].Center.$clone().sub( this.Center );
                    if (enemies[i].Alive && d.length() < this.radius) {
                        this.game.KillEnemy(enemies[i], d, true);
                    }
                }
                var others = this.stage.Barrels;
                for (var i1 = 0; i1 < others.length; i1 = (i1 + 1) | 0) {
                    if (UnityEngine.MonoBehaviour.op_Inequality(others[i1], this) && (others[i1].Center.$clone().sub( this.Center )).length() < this.radius) {
                        others[i1].Light(this.chainDelay);
                    }
                }
                this.gameObject.SetActive(false);
            },
            /*Barrel.Explode end.*/


        }
    });
    /*Barrel end.*/

    /*Block start.*/
    /**
     * Solid rectangle: position = centre, local scale = size.
     *
     * @public
     * @class Block
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("Block", {
        inherits: [UnityEngine.MonoBehaviour],
        props: {
            Center: {
                get: function () {
if ( TRACE ) { TRACE( "Block#Center#get", this ); }

                    return UnityEngine.Vector2.FromVector3(this.transform.position.$clone());
                }
            },
            Half: {
                get: function () {
if ( TRACE ) { TRACE( "Block#Half#get", this ); }

                    return UnityEngine.Vector2.FromVector3(this.transform.lossyScale.$clone().clone().scale( 0.5 ));
                }
            }
        }
    });
    /*Block end.*/

    /*Bob start.*/
    /**
     * Moves up and down around its start position.
     *
     * @public
     * @class Bob
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("Bob", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            offset: null,
            speed: 0,
            start: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "Bob#init", this ); }

                this.offset = new UnityEngine.Vector3();
                this.start = new UnityEngine.Vector3();
                this.offset = new pc.Vec3( 0.0, 0.2, 0.0 );
                this.speed = 5.0;
            }
        },
        methods: {
            /*Bob.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "Bob#Awake", this ); }

                this.start = this.transform.localPosition.$clone();
            },
            /*Bob.Awake end.*/

            /*Bob.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "Bob#Update", this ); }

                this.transform.localPosition = this.start.$clone().add( this.offset.$clone().clone().scale( Math.sin(UnityEngine.Time.unscaledTime * this.speed) ) );
            },
            /*Bob.Update end.*/


        }
    });
    /*Bob end.*/

    /*CameraRig start.*/
    /**
     * Follows the player up and down inside the room, and shakes.
     *
     * @public
     * @class CameraRig
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("CameraRig", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            cam: null,
            target: null,
            lookUp: 0,
            marginBelow: 0,
            marginAbove: 0,
            follow: 0,
            room: null,
            y: 0,
            shake: 0
        },
        props: {
            /**
             * World height on the screen over the ceiling of the room, without the shake. 0 when the ceiling is off screen.
             *
             * @instance
             * @public
             * @readonly
             * @memberof CameraRig
             * @function SpaceAboveRoom
             * @type number
             */
            SpaceAboveRoom: {
                get: function () {
if ( TRACE ) { TRACE( "CameraRig#SpaceAboveRoom#get", this ); }

                    return UnityEngine.MonoBehaviour.op_Equality(this.room, null) ? 0.0 : UnityEngine.Mathf.Max(0.0, this.y + this.cam.orthographicSize - this.room.Height);
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CameraRig#init", this ); }

                this.lookUp = 1.2;
                this.marginBelow = 0.16;
                this.marginAbove = 0.09;
                this.follow = 5.0;
            }
        },
        methods: {
            /*CameraRig.Snap start.*/
            Snap: function (stage) {
if ( TRACE ) { TRACE( "CameraRig#Snap", this ); }

                this.room = stage;
                this.cam.backgroundColor = stage.CameraColor.$clone();
                this.y = this.Wanted();
                this.shake = 0.0;
            },
            /*CameraRig.Snap end.*/

            /*CameraRig.Shake start.*/
            Shake: function (power) {
if ( TRACE ) { TRACE( "CameraRig#Shake", this ); }

                this.shake = UnityEngine.Mathf.Max(this.shake, power);
            },
            /*CameraRig.Shake end.*/

            /*CameraRig.Wanted start.*/
            Wanted: function () {
if ( TRACE ) { TRACE( "CameraRig#Wanted", this ); }

                var size = this.cam.orthographicSize;
                var low = size - this.marginBelow * size * 2.0;
                var high = this.room.Height + this.marginAbove * size * 2.0 - size;
                if (low > high) {
                    return low;
                }
                return Math.max(low, Math.min(this.target.position.y + this.lookUp, high));
            },
            /*CameraRig.Wanted end.*/

            /*CameraRig.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "CameraRig#LateUpdate", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.room, null)) {
                    return;
                }
                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.unscaledDeltaTime, 0.1);
                this.y = pc.math.lerp(this.y, this.Wanted(), 1.0 - UnityEngine.Mathf.Exp(-this.follow * dt));
                this.shake = UnityEngine.Mathf.MoveTowards(this.shake, 0.0, dt * 0.7);
                var a = UnityEngine.Time.unscaledTime * 60.0;
                this.transform.position = new pc.Vec3( Math.sin(a) * this.shake, this.y + Math.sin(a * 1.3) * this.shake, this.transform.position.z );
            },
            /*CameraRig.LateUpdate end.*/


        }
    });
    /*CameraRig end.*/

    /*CharacterLibrary start.*/
    /**
     * All skins, in the order of CharacterSkin.
     *
     * @public
     * @class CharacterLibrary
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("CharacterLibrary", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            prefabs: null,
            icons: null
        },
        methods: {
            /*CharacterLibrary.Create start.*/
            Create: function (skin, parent) {
if ( TRACE ) { TRACE( "CharacterLibrary#Create", this ); }

                var view = UnityEngine.Object.Instantiate(CharacterView, this.prefabs[skin], parent);
                view.transform.localPosition = pc.Vec3.ZERO.clone();
                view.transform.localRotation = pc.Quat.IDENTITY.clone();
                view.transform.localScale = new pc.Vec3( 1, 1, 1 );
                return view;
            },
            /*CharacterLibrary.Create end.*/

            /*CharacterLibrary.IconOf start.*/
            IconOf: function (skin) {
if ( TRACE ) { TRACE( "CharacterLibrary#IconOf", this ); }

                return this.icons[skin];
            },
            /*CharacterLibrary.IconOf end.*/


        }
    });
    /*CharacterLibrary end.*/

    /*CharacterPose start.*/
    Bridge.define("CharacterPose", {
        $kind: 6,
        statics: {
            fields: {
                Idle: 0,
                Throw: 1,
                Air: 2,
                Kick: 3,
                Land: 4,
                Wall: 5,
                Ceil: 6,
                Win: 7
            }
        }
    });
    /*CharacterPose end.*/

    /*CharacterSkin start.*/
    /**
     * Index into CharacterLibrary. All 39 skins of the game's skin panel and 5 monsters.
     *
     * @public
     * @class CharacterSkin
     */
    Bridge.define("CharacterSkin", {
        $kind: 6,
        statics: {
            fields: {
                SpiderMan: 0,
                BatMan: 1,
                Dream: 2,
                Argentina: 3,
                Portugal: 4,
                Suit930: 5,
                Suit566: 6,
                Suit742: 7,
                Suit799: 8,
                Suit922: 9,
                Zombie: 10,
                Skeleton: 11,
                Creeper: 12,
                Piglin: 13,
                Dragon: 14,
                Suit801: 15,
                Suit720: 16,
                Suit737: 17,
                Suit694: 18,
                Suit778: 19,
                Suit616: 20,
                Suit767: 21,
                Suit634: 22,
                Suit714: 23,
                Suit552: 24,
                Suit564: 25,
                Suit567: 26,
                Suit798: 27,
                Suit664: 28,
                Suit796: 29,
                Suit838: 30,
                Suit635: 31,
                Suit550: 32,
                Suit837: 33,
                Suit733: 34,
                Suit771: 35,
                Suit950: 36,
                Suit715: 37,
                Suit660: 38,
                Suit792: 39,
                Suit819: 40,
                Suit751: 41,
                Suit815: 42,
                Suit679: 43
            }
        }
    });
    /*CharacterSkin end.*/

    /*CharacterSlot start.*/
    Bridge.define("CharacterSlot", {
        $kind: 6,
        statics: {
            fields: {
                Player: 0,
                Stage1: 1,
                Stage2Top: 2,
                Stage2Bottom: 3,
                Boss: 4
            }
        }
    });
    /*CharacterSlot end.*/

    /*CharacterView start.*/
    /**
     * Visual of one skin. Forward of the root = +Z, whatever way the model was built.
     *
     * @public
     * @class CharacterView
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("CharacterView", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            animator: null,
            body: null,
            hasPoses: false
        },
        methods: {
            /*CharacterView.SetPose start.*/
            SetPose: function (pose) {
if ( TRACE ) { TRACE( "CharacterView#SetPose", this ); }

                if (this.hasPoses) {
                    this.animator.SetInteger$1("Pose", pose);
                }
            },
            /*CharacterView.SetPose end.*/

            /*CharacterView.SetTint start.*/
            /**
             * Alpha = how much of the tint covers the texture.
             *
             * @instance
             * @public
             * @this CharacterView
             * @memberof CharacterView
             * @param   {UnityEngine.Color}    tint
             * @return  {void}
             */
            SetTint: function (tint) {
if ( TRACE ) { TRACE( "CharacterView#SetTint", this ); }

                this.body.material.SetColor$1("_Tint", tint);
            },
            /*CharacterView.SetTint end.*/

            /*CharacterView.StopAnimation start.*/
            StopAnimation: function () {
if ( TRACE ) { TRACE( "CharacterView#StopAnimation", this ); }

                this.animator.enabled = false;
            },
            /*CharacterView.StopAnimation end.*/


        }
    });
    /*CharacterView end.*/

    /*Enemy start.*/
    /**
     * Stands still; one hit knocks it out: grey, thrown away, lying down.
     *
     * @public
     * @class Enemy
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("Enemy", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            slot: 0,
            pivot: null,
            feet: null,
            half: null,
            gravity: 0,
            standTime: 0,
            lieTime: 0,
            hitTint: null,
            deadTint: null,
            stage: null,
            view: null,
            velocity: null,
            deadTime: 0,
            fallSide: 0,
            Alive: false
        },
        props: {
            Center: {
                get: function () {
if ( TRACE ) { TRACE( "Enemy#Center#get", this ); }

                    return UnityEngine.Vector2.FromVector3(this.pivot.position.$clone());
                }
            },
            Pivot: {
                get: function () {
if ( TRACE ) { TRACE( "Enemy#Pivot#get", this ); }

                    return this.pivot;
                }
            },
            Half: {
                get: function () {
if ( TRACE ) { TRACE( "Enemy#Half#get", this ); }

                    return this.half.$clone();
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "Enemy#init", this ); }

                this.half = new UnityEngine.Vector2();
                this.hitTint = new UnityEngine.Color();
                this.deadTint = new UnityEngine.Color();
                this.velocity = new UnityEngine.Vector2();
                this.slot = CharacterSlot.Stage1;
                this.half = new pc.Vec2( 0.45, 0.65 );
                this.gravity = 9.0;
                this.standTime = 0.2;
                this.lieTime = 0.75;
                this.hitTint = new pc.Color( 0.5, 0.18, 0.95, 0.75 );
                this.deadTint = new pc.Color( 0.3, 0.29, 0.36, 0.75 );
            }
        },
        methods: {
            /*Enemy.Init start.*/
            Init: function (game, owner) {
if ( TRACE ) { TRACE( "Enemy#Init", this ); }

                this.stage = owner;
                this.view = game.CreateSkin(this.slot, this.feet);
                this.Alive = true;
            },
            /*Enemy.Init end.*/

            /*Enemy.Kill start.*/
            /**
             * A blast throws it away, a kunai or a kick makes it drop where it stands.
             *
             * @instance
             * @public
             * @this Enemy
             * @memberof Enemy
             * @param   {UnityEngine.Vector2}    direction    
             * @param   {boolean}                blast
             * @return  {void}
             */
            Kill: function (direction, blast) {
if ( TRACE ) { TRACE( "Enemy#Kill", this ); }

                if (!this.Alive) {
                    return;
                }
                this.Alive = false;
                this.fallSide = direction.x >= 0.0 ? 1.0 : -1.0;
                this.velocity = blast ? new pc.Vec2( this.fallSide * 2.0, 4.0 ) : new pc.Vec2( this.fallSide * 0.5, 0.0 );
                this.view.StopAnimation();
            },
            /*Enemy.Kill end.*/

            /*Enemy.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "Enemy#Update", this ); }

                if (this.Alive || UnityEngine.MonoBehaviour.op_Equality(this.stage, null)) {
                    return;
                }
                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.deltaTime, 0.05);
                this.deadTime += dt;
                var k = Math.max(0, Math.min(1, (this.deadTime - this.standTime) / this.lieTime));
                k *= k;
                var none = new pc.Color( this.hitTint.r, this.hitTint.g, this.hitTint.b, 0.0 );
                this.view.SetTint(pc.Color.lerp( pc.Color.lerp( none, this.hitTint, this.deadTime / 0.08 ), this.deadTint, (this.deadTime - 0.12) / 0.35 ));
                var box = new pc.Vec2( pc.math.lerp(this.half.x, this.half.y, k), pc.math.lerp(this.half.y, this.half.x * 0.6, k) );
                var p = { v : this.stage.FitBox(UnityEngine.Vector2.FromVector3(this.transform.position.$clone()), box.$clone()) };
                this.velocity.y -= this.gravity * dt;
                if (this.stage.Slide(p, Bridge.ref(this, "velocity"), box.$clone(), dt)) {
                    this.velocity.x = UnityEngine.Mathf.MoveTowards(this.velocity.x, 0.0, 12.0 * dt);
                }
                this.transform.position = new pc.Vec3( p.v.x, p.v.y, this.transform.position.z );
                this.pivot.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, -90.0 * this.fallSide * k );
            },
            /*Enemy.Update end.*/


        }
    });
    /*Enemy end.*/

    /*FxController start.*/
    /**
     * Particle effects, all placed in the scene and reused.
     *
     * @public
     * @class FxController
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("FxController", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            methods: {
                /*FxController.Play:static start.*/
                Play: function (list, i, p) {
if ( TRACE ) { TRACE( "FxController#Play", this ); }

                    list[i].transform.position = new pc.Vec3( p.x, p.y, list[i].transform.position.z );
                    list[i].Play();
                    return (((i + 1) | 0)) % list.length;
                },
                /*FxController.Play:static end.*/


            }
        },
        fields: {
            explosions: null,
            hits: null,
            smokes: null,
            dusts: null,
            souls: null,
            confetti: null,
            explosionIndex: 0,
            hitIndex: 0,
            smokeIndex: 0,
            dustIndex: 0,
            soulIndex: 0
        },
        methods: {
            /*FxController.Explosion start.*/
            Explosion: function (p) {
if ( TRACE ) { TRACE( "FxController#Explosion", this ); }

                this.explosionIndex = FxController.Play(this.explosions, this.explosionIndex, p);
            },
            /*FxController.Explosion end.*/

            /*FxController.Hit start.*/
            Hit: function (p) {
if ( TRACE ) { TRACE( "FxController#Hit", this ); }

                this.hitIndex = FxController.Play(this.hits, this.hitIndex, p);
            },
            /*FxController.Hit end.*/

            /*FxController.Smoke start.*/
            Smoke: function (p) {
if ( TRACE ) { TRACE( "FxController#Smoke", this ); }

                this.smokeIndex = FxController.Play(this.smokes, this.smokeIndex, p);
            },
            /*FxController.Smoke end.*/

            /*FxController.Soul start.*/
            Soul: function (p) {
if ( TRACE ) { TRACE( "FxController#Soul", this ); }

                this.soulIndex = FxController.Play(this.souls, this.soulIndex, p);
            },
            /*FxController.Soul end.*/

            /*FxController.Dust start.*/
            Dust: function (p) {
if ( TRACE ) { TRACE( "FxController#Dust", this ); }

                this.dustIndex = FxController.Play(this.dusts, this.dustIndex, p);
            },
            /*FxController.Dust end.*/

            /*FxController.Confetti start.*/
            Confetti: function () {
if ( TRACE ) { TRACE( "FxController#Confetti", this ); }

                for (var i = 0; i < this.confetti.length; i = (i + 1) | 0) {
                    this.confetti[i].Play();
                }
            },
            /*FxController.Confetti end.*/


        }
    });
    /*FxController end.*/

    /*GameController start.*/
    /**
     * Main flow: 3 stages, win / defeat when the clock runs out, hands clicks to LunaController.
     *
     * @public
     * @class GameController
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("GameController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            luna: null,
            library: null,
            cameraRig: null,
            sound: null,
            fx: null,
            player: null,
            tutorial: null,
            retryPanel: null,
            timer: null,
            stages: null,
            wipe: null,
            headshotText: null,
            masterText: null,
            doubleText: null,
            minDrag: 0,
            longDrag: 0,
            aimTimeScale: 0,
            killTimeScale: 0,
            killSlowTime: 0,
            confettiDelay: 0,
            winDelay: 0,
            hintDelay: 0,
            tapHintDelay: 0,
            index: 0,
            playing: false,
            holding: false,
            startPoint: null,
            idle: 0,
            slow: 0
        },
        props: {
            Room: {
                get: function () {
if ( TRACE ) { TRACE( "GameController#Room#get", this ); }

                    return this.stages[this.index];
                }
            },
            Mechanic: {
                get: function () {
if ( TRACE ) { TRACE( "GameController#Mechanic#get", this ); }

                    return this.luna.GameMechanic;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "GameController#init", this ); }

                this.startPoint = new UnityEngine.Vector2();
                this.minDrag = 0.025;
                this.longDrag = 0.12;
                this.aimTimeScale = 0.12;
                this.killTimeScale = 0.3;
                this.killSlowTime = 0.35;
                this.confettiDelay = 0.9;
                this.winDelay = 0.55;
                this.hintDelay = 3.0;
                this.tapHintDelay = 1.0;
            }
        },
        methods: {
            /*GameController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "GameController#Start", this ); }

                for (var i = 0; i < this.stages.length; i = (i + 1) | 0) {
                    this.stages[i].Init(this);
                }
                this.player.Init(this);
                this.tutorial.Init(this);
                this.retryPanel.Init(this.luna, this.library);
                this.timer.gameObject.SetActive(this.luna.LimitTimePlay);
                this.LoadStage(0);
                this.playing = true;
            },
            /*GameController.Start end.*/

            /*GameController.CreateSkin start.*/
            CreateSkin: function (slot, parent) {
if ( TRACE ) { TRACE( "GameController#CreateSkin", this ); }

                return this.library.Create(this.luna.SkinOf(slot), parent);
            },
            /*GameController.CreateSkin end.*/

            /*GameController.LoadStage start.*/
            LoadStage: function (next) {
if ( TRACE ) { TRACE( "GameController#LoadStage", this ); }

                this.index = next;
                for (var i = 0; i < this.stages.length; i = (i + 1) | 0) {
                    this.stages[i].gameObject.SetActive(i === this.index);
                }
                this.player.Place(this.Room.PlayerStart);
                this.cameraRig.Snap(this.Room);
                this.headshotText.Hide();
                this.masterText.Hide();
                this.doubleText.Hide();
                this.idle = 0.0;
                this.slow = 0.0;
                this.holding = false;
                this.tutorial.Begin(this.Room, this.player.Position, this.index === 0);
                this.luna.StageStarted(this.index);
            },
            /*GameController.LoadStage end.*/

            /*GameController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "GameController#Update", this ); }

                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.unscaledDeltaTime, 0.1);
                this.slow -= dt;
                var aiming = this.holding && !this.player.Resting;
                UnityEngine.Time.timeScale = aiming ? this.aimTimeScale : this.slow > 0.0 ? this.killTimeScale : 1.0;
                if (this.luna.LimitTimePlay) {
                    this.timer.Show(this.luna.TimeLeft);
                }
                if (!this.playing) {
                    return;
                }
                if (!this.holding) {
                    this.idle += dt;
                }
                if (this.player.KunaiOut) {
                    if (this.idle > this.tapHintDelay) {
                        this.tutorial.RemindTap(this.player.KunaiPosition);
                    }
                } else if (this.index === 0 && this.idle > this.hintDelay && this.player.Resting) {
                    this.tutorial.RemindDrag(this.player.Position);
                }
                if (this.luna.TimeUp) {
                    this.Lose();
                }
            },
            /*GameController.Update end.*/

            /*GameController.PointerDown start.*/
            PointerDown: function (point) {
if ( TRACE ) { TRACE( "GameController#PointerDown", this ); }

                if (!this.playing || this.holding) {
                    return;
                }
                this.holding = true;
                this.idle = 0.0;
                this.startPoint = point.$clone();
                this.tutorial.SetAiming(true);
                this.player.PointerDown();
            },
            /*GameController.PointerDown end.*/

            /*GameController.PointerDrag start.*/
            PointerDrag: function (point) {
if ( TRACE ) { TRACE( "GameController#PointerDrag", this ); }

                if (!this.playing || !this.holding) {
                    return;
                }
                var d = point.$clone().sub( this.startPoint );
                if (d.length() > this.minDrag * UnityEngine.Screen.height) {
                    this.player.Aim(d.clone().normalize(), Math.max(0, Math.min(1, d.length() / (this.longDrag * UnityEngine.Screen.height))));
                }
            },
            /*GameController.PointerDrag end.*/

            /*GameController.PointerUp start.*/
            PointerUp: function () {
if ( TRACE ) { TRACE( "GameController#PointerUp", this ); }

                if (!this.holding) {
                    return;
                }
                this.holding = false;
                this.idle = 0.0;
                if (!this.playing) {
                    return;
                }
                this.tutorial.SetAiming(false);
                this.player.Release();
            },
            /*GameController.PointerUp end.*/

            /*GameController.OnThrow start.*/
            OnThrow: function () {
if ( TRACE ) { TRACE( "GameController#OnThrow", this ); }

                if (this.Mechanic === PlayMechanic.Kunai) {
                    this.sound.PlayThrow();
                } else {
                    this.sound.PlayWeb();
                }
            },
            /*GameController.OnThrow end.*/

            /*GameController.OnTeleport start.*/
            OnTeleport: function (from, to) {
if ( TRACE ) { TRACE( "GameController#OnTeleport", this ); }

                this.fx.Smoke(from);
                this.fx.Smoke(to);
            },
            /*GameController.OnTeleport end.*/

            /*GameController.OnKunaiMove start.*/
            OnKunaiMove: function (point) {
if ( TRACE ) { TRACE( "GameController#OnKunaiMove", this ); }

                this.tutorial.Track(point);
            },
            /*GameController.OnKunaiMove end.*/

            /*GameController.OnPlayerFly start.*/
            OnPlayerFly: function (point) {
if ( TRACE ) { TRACE( "GameController#OnPlayerFly", this ); }

                this.tutorial.Track(point);
            },
            /*GameController.OnPlayerFly end.*/

            /*GameController.OnKunaiWall start.*/
            OnKunaiWall: function (point) {
if ( TRACE ) { TRACE( "GameController#OnKunaiWall", this ); }

                this.fx.Dust(point);
                if (this.Mechanic === PlayMechanic.Kick) {
                    this.sound.PlayHitWall();
                }
            },
            /*GameController.OnKunaiWall end.*/

            /*GameController.OnExplosion start.*/
            OnExplosion: function (point) {
if ( TRACE ) { TRACE( "GameController#OnExplosion", this ); }

                this.fx.Explosion(point);
                this.sound.PlayExplosion();
                this.cameraRig.Shake(0.28);
            },
            /*GameController.OnExplosion end.*/

            /*GameController.HitAt start.*/
            /**
             * Enemies and barrels touched by a box. Returns the enemy killed, if any.
             *
             * @instance
             * @public
             * @this GameController
             * @memberof GameController
             * @param   {UnityEngine.Vector2}    point        
             * @param   {UnityEngine.Vector2}    box          
             * @param   {UnityEngine.Vector2}    direction
             * @return  {Enemy}
             */
            HitAt: function (point, box, direction) {
if ( TRACE ) { TRACE( "GameController#HitAt", this ); }

                var killed = this.HitEnemyAt(point, box, direction);
                var barrels = this.Room.Barrels;
                for (var i = 0; i < barrels.length; i = (i + 1) | 0) {
                    if (barrels[i].Active && Stage.Overlap(point, box, barrels[i].Center, barrels[i].Half)) {
                        barrels[i].Light(0.0);
                    }
                }
                return killed;
            },
            /*GameController.HitAt end.*/

            /*GameController.HitEnemyAt start.*/
            HitEnemyAt: function (point, box, direction) {
if ( TRACE ) { TRACE( "GameController#HitEnemyAt", this ); }

                var killed = null;
                var enemies = this.Room.Enemies;
                for (var i = 0; i < enemies.length; i = (i + 1) | 0) {
                    if (!this.playing || !enemies[i].Alive || !Stage.Overlap(point, box, enemies[i].Center, enemies[i].Half)) {
                        continue;
                    }
                    this.KillEnemy(enemies[i], direction, false);
                    killed = enemies[i];
                }
                return killed;
            },
            /*GameController.HitEnemyAt end.*/

            /*GameController.KillEnemy start.*/
            KillEnemy: function (enemy, direction, blast) {
if ( TRACE ) { TRACE( "GameController#KillEnemy", this ); }

                if (!this.playing || !enemy.Alive) {
                    return;
                }
                enemy.Kill(direction, blast);
                this.fx.Hit(enemy.Center);
                this.fx.Soul(enemy.Center);
                if (this.Mechanic === PlayMechanic.Kunai) {
                    this.sound.PlayKill();
                } else {
                    this.sound.PlayKickKill();
                }
                this.cameraRig.Shake(0.14);
                this.slow = this.killSlowTime;
                var last = this.Room.AliveCount() === 0;
                if (this.Room.Enemies.length === 1) {
                    this.headshotText.Show();
                    this.sound.SayHeadshot();
                } else if (!last) {
                    this.masterText.Show();
                    this.sound.SayMasterKill();
                } else {
                    this.masterText.Hide();
                    this.doubleText.Show();
                    this.sound.SayDoubleKill();
                }
                if (!last) {
                    return;
                }
                this.tutorial.End();
                this.StartCoroutine$1(this.WinStage());
            },
            /*GameController.KillEnemy end.*/

            /*GameController.WinStage start.*/
            WinStage: function () {
if ( TRACE ) { TRACE( "GameController#WinStage", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this.playing = false;
                                        this.holding = false;
                                        this.player.Win();
                                        $enumerator.current = new UnityEngine.WaitForSecondsRealtime(this.confettiDelay);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.fx.Confetti();
                                        $enumerator.current = new UnityEngine.WaitForSecondsRealtime(this.winDelay);
                                        $step = 2;
                                        return true;
                                }
                                case 2: {
                                    this.headshotText.Hide();
                                        this.doubleText.Hide();
                                        this.wipe.Cover();
                                    $step = 3;
                                    continue;
                                }
                                case 3: {
                                    if ( this.wipe.Moving ) {
                                            $step = 4;
                                            continue;
                                        } 
                                        $step = 6;
                                        continue;
                                }
                                case 4: {
                                    $enumerator.current = null;
                                        $step = 5;
                                        return true;
                                }
                                case 5: {
                                    
                                        $step = 3;
                                        continue;
                                }
                                case 6: {
                                    this.LoadStage(UnityEngine.Mathf.Min(((this.index + 1) | 0), ((this.stages.length - 1) | 0)));
                                        this.wipe.Reveal();
                                    $step = 7;
                                    continue;
                                }
                                case 7: {
                                    if ( this.wipe.Moving ) {
                                            $step = 8;
                                            continue;
                                        } 
                                        $step = 10;
                                        continue;
                                }
                                case 8: {
                                    $enumerator.current = null;
                                        $step = 9;
                                        return true;
                                }
                                case 9: {
                                    
                                        $step = 7;
                                        continue;
                                }
                                case 10: {
                                    this.playing = true;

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
            /*GameController.WinStage end.*/

            /*GameController.Lose start.*/
            Lose: function () {
if ( TRACE ) { TRACE( "GameController#Lose", this ); }

                this.playing = false;
                this.holding = false;
                this.player.CancelAim();
                this.timer.gameObject.SetActive(false);
                this.tutorial.End();
                this.luna.StopMusic();
                this.sound.PlayFail();
                this.retryPanel.Show(this.index);
            },
            /*GameController.Lose end.*/


        }
    });
    /*GameController end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    Bridge.define("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", {
        inherits: [UnityEngine.MonoBehaviour]
    });
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*InputZone start.*/
    /**
     * Full screen touch area.
     *
     * @public
     * @class InputZone
     * @augments UnityEngine.MonoBehaviour
     * @implements  UnityEngine.EventSystems.IPointerDownHandler
     * @implements  UnityEngine.EventSystems.IDragHandler
     * @implements  UnityEngine.EventSystems.IPointerUpHandler
     */
    Bridge.define("InputZone", {
        inherits: [UnityEngine.MonoBehaviour,UnityEngine.EventSystems.IPointerDownHandler,UnityEngine.EventSystems.IDragHandler,UnityEngine.EventSystems.IPointerUpHandler],
        fields: {
            game: null
        },
        alias: [
            "OnPointerDown", "UnityEngine$EventSystems$IPointerDownHandler$OnPointerDown",
            "OnDrag", "UnityEngine$EventSystems$IDragHandler$OnDrag",
            "OnPointerUp", "UnityEngine$EventSystems$IPointerUpHandler$OnPointerUp"
        ],
        methods: {
            /*InputZone.OnPointerDown start.*/
            OnPointerDown: function (data) {
if ( TRACE ) { TRACE( "InputZone#OnPointerDown", this ); }

                this.game.PointerDown(data.position);
            },
            /*InputZone.OnPointerDown end.*/

            /*InputZone.OnDrag start.*/
            OnDrag: function (data) {
if ( TRACE ) { TRACE( "InputZone#OnDrag", this ); }

                this.game.PointerDrag(data.position);
            },
            /*InputZone.OnDrag end.*/

            /*InputZone.OnPointerUp start.*/
            OnPointerUp: function (data) {
if ( TRACE ) { TRACE( "InputZone#OnPointerUp", this ); }

                this.game.PointerUp();
            },
            /*InputZone.OnPointerUp end.*/


        }
    });
    /*InputZone end.*/

    /*Kunai start.*/
    /**
     * Flies straight, bounces off the first wall, then falls. The player teleports to it.
     *
     * @public
     * @class Kunai
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("Kunai", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            sprite: null,
            trail: null,
            speed: 0,
            gravity: 0,
            bounce: 0,
            radius: 0,
            hitRadius: 0,
            spin: 0,
            game: null,
            velocity: null,
            bounced: false,
            resting: false,
            victim: null,
            stickPoint: null,
            stickRotation: null,
            IsOut: false
        },
        props: {
            Position: {
                get: function () {
if ( TRACE ) { TRACE( "Kunai#Position#get", this ); }

                    return UnityEngine.Vector2.FromVector3(this.transform.position.$clone());
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "Kunai#init", this ); }

                this.velocity = new UnityEngine.Vector2();
                this.stickPoint = new UnityEngine.Vector3();
                this.stickRotation = new UnityEngine.Quaternion();
                this.speed = 9.0;
                this.gravity = 6.0;
                this.bounce = 0.3;
                this.radius = 0.12;
                this.hitRadius = 0.22;
                this.spin = 720.0;
            }
        },
        methods: {
            /*Kunai.Init start.*/
            Init: function (owner) {
if ( TRACE ) { TRACE( "Kunai#Init", this ); }

                this.game = owner;
                this.Hide();
            },
            /*Kunai.Init end.*/

            /*Kunai.Throw start.*/
            Throw: function (from, direction) {
if ( TRACE ) { TRACE( "Kunai#Throw", this ); }

                this.transform.position = new pc.Vec3( from.x, from.y, this.transform.position.z );
                this.velocity = direction.$clone().scale( this.speed );
                this.bounced = false;
                this.resting = false;
                this.victim = null;
                this.IsOut = true;
                this.sprite.enabled = true;
                this.Aim();
                this.trail.Play();
            },
            /*Kunai.Throw end.*/

            /*Kunai.Hide start.*/
            Hide: function () {
if ( TRACE ) { TRACE( "Kunai#Hide", this ); }

                this.IsOut = false;
                this.sprite.enabled = false;
                this.trail.Stop();
            },
            /*Kunai.Hide end.*/

            /*Kunai.Aim start.*/
            Aim: function () {
if ( TRACE ) { TRACE( "Kunai#Aim", this ); }

                this.transform.rotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, Math.atan2(this.velocity.y, this.velocity.x) * UnityEngine.Mathf.Rad2Deg );
            },
            /*Kunai.Aim end.*/

            /*Kunai.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "Kunai#Update", this ); }

                if (!this.IsOut) {
                    return;
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.victim, null)) {
                    var stick = this.victim.Pivot.TransformPoint$1(this.stickPoint);
                    this.transform.position = new pc.Vec3( stick.x, stick.y, this.transform.position.z );
                    this.transform.rotation = this.victim.Pivot.rotation.clone().mul( this.stickRotation );
                    return;
                }
                if (this.resting) {
                    return;
                }
                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.deltaTime, 0.05);
                if (this.bounced) {
                    this.velocity.y -= this.gravity * dt;
                }
                var p = UnityEngine.Vector2.FromVector3(this.transform.position.$clone());
                var delta = this.velocity.$clone().scale( dt );
                var box = new pc.Vec2( this.radius, this.radius );
                var t = { };
                var n = { v : new UnityEngine.Vector2() };
                var wall = this.game.Room.Cast(p, delta, box, t, n);
                var end = wall ? p.$clone().add( delta.$clone().scale( t.v ) ).add( n.v.$clone().scale( 0.01 ) ) : p.$clone().add( delta );
                if (this.HitTargets(p, end)) {
                    return;
                }
                p = end.$clone();
                this.game.OnKunaiMove(p);
                if (wall) {
                    if (!this.bounced) {
                        this.game.OnKunaiWall(p);
                    }
                    this.velocity = n.v.x !== 0.0 ? new pc.Vec2( -this.velocity.x * this.bounce, this.velocity.y * this.bounce ) : new pc.Vec2( this.velocity.x * this.bounce, -this.velocity.y * this.bounce );
                    this.bounced = true;
                    if (n.v.y > 0.5 && Math.abs(this.velocity.y) < 0.8) {
                        this.resting = true;
                        this.trail.Stop();
                        this.transform.rotation = pc.Quat.IDENTITY.clone();
                    }
                }
                this.transform.position = new pc.Vec3( p.x, p.y, this.transform.position.z );
                if (!this.resting && this.bounced) {
                    this.transform.Rotate(0.0, 0.0, this.spin * dt);
                }
            },
            /*Kunai.Update end.*/

            /*Kunai.HitTargets start.*/
            /**
             * True when it stays stuck in an enemy.
             *
             * @instance
             * @private
             * @this Kunai
             * @memberof Kunai
             * @param   {UnityEngine.Vector2}    from    
             * @param   {UnityEngine.Vector2}    to
             * @return  {boolean}
             */
            HitTargets: function (from, to) {
if ( TRACE ) { TRACE( "Kunai#HitTargets", this ); }

                var box = new pc.Vec2( this.hitRadius, this.hitRadius );
                var steps = (1 + Bridge.Int.clip32(((to.$clone().sub( from )).length() / 0.2))) | 0;
                for (var s = 1; s <= steps; s = (s + 1) | 0) {
                    var p = new pc.Vec2().lerp( from, to, s / steps );
                    var hit = this.game.HitAt(p, box, this.velocity);
                    if (UnityEngine.MonoBehaviour.op_Equality(hit, null)) {
                        continue;
                    }
                    this.victim = hit;
                    this.transform.position = new pc.Vec3( p.x, p.y, this.transform.position.z );
                    this.stickPoint = hit.Pivot.InverseTransformPoint(this.transform.position);
                    this.stickRotation = hit.Pivot.rotation.clone().invert().clone().mul( this.transform.rotation );
                    this.trail.Stop();
                    return true;
                }
                return false;
            },
            /*Kunai.HitTargets end.*/


        }
    });
    /*Kunai end.*/

    /*LayoutController start.*/
    /**
     * Fits camera and UI slots to the screen, portrait and landscape.
     *
     * @public
     * @class LayoutController
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("LayoutController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            cam: null,
            minWidth: 0,
            minHeight: 0,
            leftCorner: null,
            rightCorner: null,
            targets: null,
            portraitSlots: null,
            landscapeSlots: null,
            landscapeRoot: null,
            landscapeRowWidth: 0,
            canvasSize: null,
            tallHeight: 0,
            portraitOnly: null,
            places: null,
            portraitPlaces: null,
            landscapePlaces: null,
            cameraRig: null,
            roomTop: null,
            timer: null,
            killTexts: null,
            baseUnits: 0,
            units: 0,
            width: 0,
            height: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "LayoutController#init", this ); }

                this.canvasSize = new UnityEngine.Vector2();
                this.minWidth = 6.3;
                this.minHeight = 7.4;
                this.landscapeRowWidth = 2760.0;
                this.canvasSize = new pc.Vec2( 1080.0, 1920.0 );
                this.tallHeight = 10.2;
                this.baseUnits = 171.4;
            }
        },
        methods: {
            /*LayoutController.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "LayoutController#Awake", this ); }

                this.Apply();
            },
            /*LayoutController.Awake end.*/

            /*LayoutController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "LayoutController#Update", this ); }

                if (UnityEngine.Screen.width !== this.width || UnityEngine.Screen.height !== this.height) {
                    this.Apply();
                }
            },
            /*LayoutController.Update end.*/

            /*LayoutController.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "LayoutController#LateUpdate", this ); }

                this.roomTop.anchoredPosition = new pc.Vec2( 0.0, -this.cameraRig.SpaceAboveRoom * this.units );
            },
            /*LayoutController.LateUpdate end.*/

            /*LayoutController.Apply start.*/
            Apply: function () {
if ( TRACE ) { TRACE( "LayoutController#Apply", this ); }

                this.width = UnityEngine.Screen.width;
                this.height = UnityEngine.Screen.height;
                if (this.width <= 0 || this.height <= 0) {
                    return;
                }
                var aspect = this.width / this.height;
                var size = UnityEngine.Mathf.Max(this.minHeight, this.minWidth / aspect) * 0.5;
                this.cam.orthographicSize = size;
                this.leftCorner.localPosition = new pc.Vec3( -size * aspect, -size, this.leftCorner.localPosition.z );
                this.rightCorner.localPosition = new pc.Vec3( size * aspect, -size, this.rightCorner.localPosition.z );
                var landscape = this.width > this.height;
                var tall = size * 2.0 >= this.tallHeight;
                var canvasWidth = this.width / UnityEngine.Mathf.Min(this.width / this.canvasSize.x, this.height / this.canvasSize.y);
                var fit = UnityEngine.Mathf.Min(1.0, canvasWidth / this.landscapeRowWidth);
                this.landscapeRoot.localScale = new pc.Vec3( fit, fit, 1.0 );
                // same size against the room on every screen
                this.units = this.height / UnityEngine.Mathf.Min(this.width / this.canvasSize.x, this.height / this.canvasSize.y) / (size * 2.0);
                var timerScale = this.units / this.baseUnits;
                this.timer.localScale = new pc.Vec3( timerScale, timerScale, 1.0 );
                this.killTexts.anchoredPosition = new pc.Vec2( 0.0, -this.timer.sizeDelta.y * (timerScale - 1.0) );
                for (var i = 0; i < this.portraitOnly.length; i = (i + 1) | 0) {
                    this.portraitOnly[i].SetActive(tall);
                }
                for (var i1 = 0; i1 < this.places.length; i1 = (i1 + 1) | 0) {
                    this.places[i1].position = tall ? this.portraitPlaces[i1].position.$clone() : this.landscapePlaces[i1].position.$clone();
                }
                var slots = landscape ? this.landscapeSlots : this.portraitSlots;
                for (var i2 = 0; i2 < this.targets.length; i2 = (i2 + 1) | 0) {
                    this.targets[i2].SetParent(slots[i2], false);
                    this.targets[i2].anchorMin = pc.Vec2.ZERO.clone();
                    this.targets[i2].anchorMax = pc.Vec2.ONE.clone();
                    this.targets[i2].offsetMin = pc.Vec2.ZERO.clone();
                    this.targets[i2].offsetMax = pc.Vec2.ZERO.clone();
                }
            },
            /*LayoutController.Apply end.*/


        }
    });
    /*LayoutController end.*/

    /*LunaController start.*/
    /**
     * Luna Playworks only: playground settings, music, store buttons, end of time.
     *
     * @public
     * @class LunaController
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("LunaController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            GameMechanic: 0,
            OpenStoreAt: 0,
            LimitTimePlay: false,
            TimePlay: 0,
            SkinPlayer: 0,
            SkinStage1: 0,
            SkinStage2Top: 0,
            SkinStage2Bottom: 0,
            SkinBoss: 0,
            BGM: null,
            BGMVolume: 0,
            musicSource: null,
            CTA: null,
            storeZone: null,
            clock: 0,
            ended: false
        },
        props: {
            TimeLeft: {
                get: function () {
if ( TRACE ) { TRACE( "LunaController#TimeLeft#get", this ); }

                    return UnityEngine.Mathf.Max(0.0, this.TimePlay - this.clock);
                }
            },
            TimeUp: {
                get: function () {
if ( TRACE ) { TRACE( "LunaController#TimeUp#get", this ); }

                    return this.ended && this.LimitTimePlay;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "LunaController#init", this ); }

                this.GameMechanic = PlayMechanic.Kunai;
                this.OpenStoreAt = StoreStage.Stage3;
                this.LimitTimePlay = true;
                this.TimePlay = 30.0;
                this.SkinPlayer = PlayerSkin.SpiderMan;
                this.SkinStage1 = CharacterSkin.Zombie;
                this.SkinStage2Top = CharacterSkin.Skeleton;
                this.SkinStage2Bottom = CharacterSkin.Skeleton;
                this.SkinBoss = CharacterSkin.Dragon;
                this.BGMVolume = 0.6;
            }
        },
        methods: {
            /*LunaController.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "LunaController#Awake", this ); }

                this.storeZone.SetActive(false);
            },
            /*LunaController.Awake end.*/

            /*LunaController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "LunaController#Start", this ); }

                for (var i = 0; i < this.CTA.Count; i = (i + 1) | 0) {
                    this.CTA.getItem(i).onClick.AddListener(Bridge.fn.cacheBind(this, this.ClickCTA));
                }
                if (this.BGM != null) {
                    this.musicSource.clip = this.BGM;
                    this.musicSource.loop = true;
                    this.musicSource.volume = this.BGMVolume;
                    this.musicSource.Play();
                }
            },
            /*LunaController.Start end.*/

            /*LunaController.StageStarted start.*/
            /**
             * Called when a stage (0, 1, 2) starts: from the chosen stage on, any click opens the store.
             *
             * @instance
             * @public
             * @this LunaController
             * @memberof LunaController
             * @param   {number}    stage
             * @return  {void}
             */
            StageStarted: function (stage) {
if ( TRACE ) { TRACE( "LunaController#StageStarted", this ); }

                if (stage >= this.OpenStoreAt) {
                    this.storeZone.SetActive(true);
                }
            },
            /*LunaController.StageStarted end.*/

            /*LunaController.StopMusic start.*/
            StopMusic: function () {
if ( TRACE ) { TRACE( "LunaController#StopMusic", this ); }

                this.musicSource.Stop();
            },
            /*LunaController.StopMusic end.*/

            /*LunaController.SkinOf start.*/
            SkinOf: function (slot) {
if ( TRACE ) { TRACE( "LunaController#SkinOf", this ); }

                if (slot === CharacterSlot.Stage1) {
                    return this.SkinStage1;
                }
                if (slot === CharacterSlot.Stage2Top) {
                    return this.SkinStage2Top;
                }
                if (slot === CharacterSlot.Stage2Bottom) {
                    return this.SkinStage2Bottom;
                }
                if (slot === CharacterSlot.Boss) {
                    return this.SkinBoss;
                }
                return this.SkinPlayer;
            },
            /*LunaController.SkinOf end.*/

            /*LunaController.ClickCTA start.*/
            ClickCTA: function () {
if ( TRACE ) { TRACE( "LunaController#ClickCTA", this ); }

                Luna.Unity.Playable.InstallFullGame();
            },
            /*LunaController.ClickCTA end.*/

            /*LunaController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "LunaController#Update", this ); }

                if (this.ended) {
                    return;
                }
                this.clock += UnityEngine.Mathf.Min(UnityEngine.Time.unscaledDeltaTime, 0.1);
                if (this.clock < this.TimePlay) {
                    return;
                }
                this.ended = true;
                Luna.Unity.LifeCycle.GameEnded();
            },
            /*LunaController.Update end.*/


        }
    });
    /*LunaController end.*/

    /*Player start.*/
    /**
     * Drag to aim, release to act. Kunai: throw, then touch to teleport to it. Kick: fly feet first and cling.
     *
     * @public
     * @class Player
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("Player", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            viewRoot: null,
            feet: null,
            arrow: null,
            arrowSprite: null,
            heldKunai: null,
            web: null,
            kunai: null,
            half: null,
            kickHalf: null,
            kickReach: 0,
            gravity: 0,
            kickSpeed: 0,
            arrowDistance: 0,
            reach: 0,
            standOffset: 0,
            kickOffset: 0,
            ceilOffset: 0,
            game: null,
            view: null,
            motion: 0,
            velocity: null,
            aim: null,
            flyDirection: null,
            flyFrom: null,
            flyTo: null,
            aiming: false,
            dragged: false,
            arrowScale: null,
            ceiling: false,
            side: 0,
            yaw: 0,
            tilt: 0,
            poseTimer: 0,
            webTimer: 0
        },
        props: {
            Position: {
                get: function () {
if ( TRACE ) { TRACE( "Player#Position#get", this ); }

                    return UnityEngine.Vector2.FromVector3(this.transform.position.$clone());
                }
            },
            InAir: {
                get: function () {
if ( TRACE ) { TRACE( "Player#InAir#get", this ); }

                    return this.motion === Player.Motion.Air;
                }
            },
            Resting: {
                get: function () {
if ( TRACE ) { TRACE( "Player#Resting#get", this ); }

                    return this.motion === Player.Motion.Ground || this.motion === Player.Motion.Cling;
                }
            },
            KunaiOut: {
                get: function () {
if ( TRACE ) { TRACE( "Player#KunaiOut#get", this ); }

                    return this.kunai.IsOut;
                }
            },
            KunaiPosition: {
                get: function () {
if ( TRACE ) { TRACE( "Player#KunaiPosition#get", this ); }

                    return this.kunai.Position.$clone();
                }
            },
            KunaiMode: {
                get: function () {
if ( TRACE ) { TRACE( "Player#KunaiMode#get", this ); }

                    return this.game.Mechanic === PlayMechanic.Kunai;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "Player#init", this ); }

                this.half = new UnityEngine.Vector2();
                this.kickHalf = new UnityEngine.Vector2();
                this.velocity = new UnityEngine.Vector2();
                this.aim = new UnityEngine.Vector2();
                this.flyDirection = new UnityEngine.Vector2();
                this.flyFrom = new UnityEngine.Vector2();
                this.flyTo = new UnityEngine.Vector2();
                this.arrowScale = new UnityEngine.Vector3();
                this.half = new pc.Vec2( 0.28, 0.6 );
                this.kickHalf = new pc.Vec2( 0.2, 0.2 );
                this.kickReach = 0.4;
                this.gravity = 4.5;
                this.kickSpeed = 13.0;
                this.arrowDistance = 1.15;
                this.reach = 0.18;
                this.standOffset = -0.6;
                this.kickOffset = -0.4;
                this.ceilOffset = 0.0;
                this.side = 1.0;
                this.yaw = 180.0;
            }
        },
        methods: {
            /*Player.Init start.*/
            Init: function (owner) {
if ( TRACE ) { TRACE( "Player#Init", this ); }

                this.game = owner;
                this.view = this.game.CreateSkin(CharacterSlot.Player, this.feet);
                this.kunai.Init(owner);
                this.arrowScale = this.arrow.localScale.$clone();
            },
            /*Player.Init end.*/

            /*Player.Place start.*/
            Place: function (position) {
if ( TRACE ) { TRACE( "Player#Place", this ); }

                this.SetPosition(position);
                this.velocity = pc.Vec2.ZERO.clone();
                this.aiming = false;
                this.side = 1.0;
                this.yaw = 180.0;
                this.poseTimer = 0.0;
                this.webTimer = 0.0;
                this.kunai.Hide();
                this.ShowArrow(false);
                this.web.enabled = false;
                this.heldKunai.enabled = this.KunaiMode;
                this.SetMotion(Player.Motion.Ground, CharacterPose.Idle);
                this.ApplyView(1.0);
            },
            /*Player.Place end.*/

            /*Player.PointerDown start.*/
            PointerDown: function () {
if ( TRACE ) { TRACE( "Player#PointerDown", this ); }

                if (this.KunaiMode && this.kunai.IsOut) {
                    var from = this.Position.$clone();
                    this.SetPosition(this.game.Room.FitBox(this.kunai.Position.$clone(), this.half.$clone()));
                    this.kunai.Hide();
                    this.heldKunai.enabled = true;
                    this.velocity = pc.Vec2.ZERO.clone();
                    this.SetMotion(Player.Motion.Air, CharacterPose.Air);
                    this.game.OnTeleport(from, this.Position);
                    this.Strike();
                }
                this.dragged = false;
                this.PointArrow(pc.Vec2.UP.clone(), 0.0);
            },
            /*Player.PointerDown end.*/

            /*Player.Aim start.*/
            /**
             * Power 0..1 = how far the finger is, only for the length of the arrow.
             *
             * @instance
             * @public
             * @this Player
             * @memberof Player
             * @param   {UnityEngine.Vector2}    direction    
             * @param   {number}                 power
             * @return  {void}
             */
            Aim: function (direction, power) {
if ( TRACE ) { TRACE( "Player#Aim", this ); }

                this.dragged = true;
                this.PointArrow(direction, power);
            },
            /*Player.Aim end.*/

            /*Player.PointArrow start.*/
            PointArrow: function (direction, power) {
if ( TRACE ) { TRACE( "Player#PointArrow", this ); }

                var $t;
                this.aiming = true;
                this.aim = direction.$clone();
                if (Math.abs(this.aim.x) > 0.1) {
                    this.side = ($t = this.aim.x, ($t === 0 ? 1 : Math.sign($t)));
                }
                this.ShowArrow(true);
                this.arrow.localPosition = new pc.Vec3( this.aim.x * this.arrowDistance, this.aim.y * this.arrowDistance, this.arrow.localPosition.z );
                this.arrow.localScale = new pc.Vec3( this.arrowScale.x, this.arrowScale.y * pc.math.lerp(0.6, 1.0, power), this.arrowScale.z );
                this.arrow.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, Math.atan2(this.aim.y, this.aim.x) * UnityEngine.Mathf.Rad2Deg - 90.0 );
            },
            /*Player.PointArrow end.*/

            /*Player.Release start.*/
            Release: function () {
if ( TRACE ) { TRACE( "Player#Release", this ); }

                if (!this.aiming) {
                    return;
                }
                this.CancelAim();
                if (this.KunaiMode) {
                    this.kunai.Throw(this.Position, this.aim);
                    this.heldKunai.enabled = false;
                    this.game.OnThrow();
                    if (this.motion === Player.Motion.Ground) {
                        this.view.SetPose(CharacterPose.Throw);
                        this.poseTimer = 0.4;
                    }
                    return;
                }
                if (!this.dragged) {
                    return;
                }
                var t = { };
                var n = { v : new UnityEngine.Vector2() };
                var far = this.aim.$clone().scale( 30.0 );
                if (!this.game.Room.Cast(this.Position, far, this.kickHalf, t, n) || t.v * 30.0 < 0.1) {
                    return;
                }
                this.flyDirection = this.aim.$clone();
                this.flyFrom = this.Position.$clone();
                this.flyTo = this.Position.$clone().add( far.$clone().scale( t.v ) ).add( this.aim.$clone().scale( 0.3 ) );
                this.webTimer = 0.0;
                this.web.enabled = true;
                this.SetMotion(Player.Motion.Fly, CharacterPose.Kick);
                this.game.OnThrow();
            },
            /*Player.Release end.*/

            /*Player.CancelAim start.*/
            CancelAim: function () {
if ( TRACE ) { TRACE( "Player#CancelAim", this ); }

                this.aiming = false;
                this.ShowArrow(false);
            },
            /*Player.CancelAim end.*/

            /*Player.Win start.*/
            Win: function () {
if ( TRACE ) { TRACE( "Player#Win", this ); }

                this.CancelAim();
                this.web.enabled = false;
                this.side = 0.0;
                if (this.motion === Player.Motion.Ground) {
                    this.view.SetPose(CharacterPose.Win);
                }
            },
            /*Player.Win end.*/

            /*Player.ShowArrow start.*/
            ShowArrow: function (on) {
if ( TRACE ) { TRACE( "Player#ShowArrow", this ); }

                this.arrowSprite.enabled = on;
            },
            /*Player.ShowArrow end.*/

            /*Player.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "Player#Update", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.view, null)) {
                    return;
                }
                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.deltaTime, 0.05);
                if (this.motion === Player.Motion.Air) {
                    this.TickAir(dt);
                } else {
                    if (this.motion === Player.Motion.Fly) {
                        this.TickFly(dt);
                    }
                }
                if (this.poseTimer > 0.0) {
                    this.poseTimer -= dt;
                    if (this.poseTimer <= 0.0 && this.motion === Player.Motion.Ground) {
                        this.view.SetPose(this.side === 0.0 ? CharacterPose.Win : CharacterPose.Idle);
                    }
                }
                this.ApplyView(1.0 - UnityEngine.Mathf.Exp(-18.0 * UnityEngine.Time.unscaledDeltaTime));
            },
            /*Player.Update end.*/

            /*Player.TickAir start.*/
            TickAir: function (dt) {
if ( TRACE ) { TRACE( "Player#TickAir", this ); }

                this.velocity.y -= this.gravity * dt;
                var p = { v : this.Position.$clone() };
                var grounded = this.game.Room.Slide(p, Bridge.ref(this, "velocity"), this.half.$clone(), dt);
                this.SetPosition(p.v);
                this.Strike();
                if (grounded) {
                    this.Land();
                }
            },
            /*Player.TickAir end.*/

            /*Player.TickFly start.*/
            TickFly: function (dt) {
if ( TRACE ) { TRACE( "Player#TickFly", this ); }

                var p = this.Position.$clone();
                var delta = this.flyDirection.$clone().scale( this.kickSpeed ).scale( dt );
                var t = { };
                var n = { v : new UnityEngine.Vector2() };
                var hit = this.game.Room.Cast(p, delta, this.kickHalf, t, n);
                this.SetPosition(hit ? this.game.Room.FitBox(p.$clone().add( delta.$clone().scale( t.v ) ).add( n.v.$clone().scale( 0.01 ) ), this.half.$clone()) : p.$clone().add( delta ));
                this.Strike();
                this.game.OnPlayerFly(this.Position);
                this.DrawWeb(dt);
                if (!hit) {
                    return;
                }
                this.game.HitEnemyAt(this.Position, this.half.$clone().add( new pc.Vec2( this.kickReach, 0.1 ) ), this.flyDirection);
                this.web.enabled = false;
                this.game.OnKunaiWall(this.Position.$clone().sub( n.v.$clone().scale( this.half.y ) ));
                if (n.v.y > 0.5) {
                    this.Land();
                    return;
                }
                this.ceiling = n.v.y < -0.5;
                if (this.ceiling) {
                    this.SetMotion(Player.Motion.Cling, CharacterPose.Ceil);
                    return;
                }
                this.side = -n.v.x;
                this.SetMotion(Player.Motion.Cling, CharacterPose.Wall);
            },
            /*Player.TickFly end.*/

            /*Player.Land start.*/
            Land: function () {
if ( TRACE ) { TRACE( "Player#Land", this ); }

                this.SetMotion(Player.Motion.Ground, CharacterPose.Land);
                this.poseTimer = 0.3;
                this.velocity = pc.Vec2.ZERO.clone();
            },
            /*Player.Land end.*/

            /*Player.Strike start.*/
            Strike: function () {
if ( TRACE ) { TRACE( "Player#Strike", this ); }

                var direction = this.motion === Player.Motion.Fly ? this.flyDirection.$clone() : new pc.Vec2( this.side === 0.0 ? 1.0 : this.side, 0.0 );
                var box = this.half.$clone().add( new pc.Vec2( this.reach, 0.0 ) );
                if (this.motion === Player.Motion.Fly) {
                    this.game.HitAt(this.Position, box, direction);
                } else {
                    this.game.HitEnemyAt(this.Position, box, direction);
                }
            },
            /*Player.Strike end.*/

            /*Player.DrawWeb start.*/
            DrawWeb: function (dt) {
if ( TRACE ) { TRACE( "Player#DrawWeb", this ); }

                this.webTimer += dt;
                var from = this.Position.$clone();
                var tip = new pc.Vec2().lerp( this.flyFrom, this.flyTo, Math.max(0, Math.min(1, this.webTimer / 0.08)) );
                var d = tip.$clone().sub( from );
                this.web.transform.position = new pc.Vec3( from.x + d.x * 0.5, from.y + d.y * 0.5, this.web.transform.position.z );
                this.web.transform.rotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, Math.atan2(d.y, d.x) * UnityEngine.Mathf.Rad2Deg );
                this.web.transform.localScale = new pc.Vec3( d.length() / this.web.sprite.bounds.halfExtents.$clone().scale( 2 ).x, this.web.transform.localScale.y, 1.0 );
            },
            /*Player.DrawWeb end.*/

            /*Player.SetMotion start.*/
            SetMotion: function (next, pose) {
if ( TRACE ) { TRACE( "Player#SetMotion", this ); }

                this.motion = next;
                this.poseTimer = 0.0;
                this.view.SetPose(pose);
            },
            /*Player.SetMotion end.*/

            /*Player.SetPosition start.*/
            SetPosition: function (p) {
if ( TRACE ) { TRACE( "Player#SetPosition", this ); }

                this.transform.position = new pc.Vec3( p.x, p.y, this.transform.position.z );
            },
            /*Player.SetPosition end.*/

            /*Player.ApplyView start.*/
            ApplyView: function (k) {
if ( TRACE ) { TRACE( "Player#ApplyView", this ); }

                var wantedYaw = this.side === 0.0 ? 180.0 : this.side > 0.0 ? 140.0 : 220.0;
                var wantedTilt = 0.0;
                var offset = this.standOffset;
                if (this.motion === Player.Motion.Fly) {
                    wantedTilt = Math.atan2(this.flyDirection.y, this.flyDirection.x) * UnityEngine.Mathf.Rad2Deg + 90.0;
                    offset = this.kickOffset;
                } else if (this.motion === Player.Motion.Cling && this.ceiling) {
                    offset = this.ceilOffset;
                }
                this.yaw = pc.math.lerp(this.yaw, wantedYaw, k);
                this.tilt = UnityEngine.Mathf.LerpAngle(this.tilt, wantedTilt, k);
                this.viewRoot.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, this.tilt ).clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, this.yaw, 0.0 ) );
                this.feet.localPosition = new pc.Vec3( 0.0, offset, 0.0 );
            },
            /*Player.ApplyView end.*/


        }
    });
    /*Player end.*/

    /*Player+Motion start.*/
    Bridge.define("Player.Motion", {
        $kind: 1006,
        statics: {
            fields: {
                Ground: 0,
                Air: 1,
                Fly: 2,
                Cling: 3
            }
        }
    });
    /*Player+Motion end.*/

    /*PlayerSkin start.*/
    /**
     * Same numbers as CharacterSkin: the player can only be a human skin.
     *
     * @public
     * @class PlayerSkin
     */
    Bridge.define("PlayerSkin", {
        $kind: 6,
        statics: {
            fields: {
                SpiderMan: 0,
                BatMan: 1,
                Dream: 2,
                Argentina: 3,
                Portugal: 4,
                Suit930: 5,
                Suit566: 6,
                Suit742: 7,
                Suit799: 8,
                Suit922: 9,
                Suit801: 15,
                Suit720: 16,
                Suit737: 17,
                Suit694: 18,
                Suit778: 19,
                Suit616: 20,
                Suit767: 21,
                Suit634: 22,
                Suit714: 23,
                Suit552: 24,
                Suit564: 25,
                Suit567: 26,
                Suit798: 27,
                Suit664: 28,
                Suit796: 29,
                Suit838: 30,
                Suit635: 31,
                Suit550: 32,
                Suit837: 33,
                Suit733: 34,
                Suit771: 35,
                Suit950: 36,
                Suit715: 37,
                Suit660: 38,
                Suit792: 39,
                Suit819: 40,
                Suit751: 41,
                Suit815: 42,
                Suit679: 43
            }
        }
    });
    /*PlayerSkin end.*/

    /*PlayMechanic start.*/
    Bridge.define("PlayMechanic", {
        $kind: 6,
        statics: {
            fields: {
                Kunai: 0,
                Kick: 1
            }
        }
    });
    /*PlayMechanic end.*/

    /*PopIn start.*/
    /**
     * Pops up with a small bounce, then keeps pulsing.
     *
     * @public
     * @class PopIn
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("PopIn", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            time: 0,
            pulse: 0,
            pulseSpeed: 0,
            stay: 0,
            t: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "PopIn#init", this ); }

                this.time = 0.3;
                this.pulse = 0.04;
                this.pulseSpeed = 6.0;
                this.stay = 0.0;
            }
        },
        methods: {
            /*PopIn.Show start.*/
            Show: function () {
if ( TRACE ) { TRACE( "PopIn#Show", this ); }

                this.t = 0.0;
                this.transform.localScale = pc.Vec3.ZERO.clone();
                this.gameObject.SetActive(true);
            },
            /*PopIn.Show end.*/

            /*PopIn.Hide start.*/
            Hide: function () {
if ( TRACE ) { TRACE( "PopIn#Hide", this ); }

                this.gameObject.SetActive(false);
            },
            /*PopIn.Hide end.*/

            /*PopIn.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "PopIn#Update", this ); }

                this.t += UnityEngine.Mathf.Min(UnityEngine.Time.unscaledDeltaTime, 0.1);
                var k = Math.max(0, Math.min(1, this.t / this.time)) - 1.0;
                var s = 1.0 + k * k * k * 2.7 + k * k * 1.7;
                if (this.t > this.time) {
                    s += Math.sin((this.t - this.time) * this.pulseSpeed) * this.pulse;
                }
                if (this.stay > 0.0 && this.t > this.stay) {
                    s *= Math.max(0, Math.min(1, 1.0 - (this.t - this.stay) / 0.2));
                    if (s <= 0.0) {
                        this.Hide();
                    }
                }
                this.transform.localScale = new pc.Vec3( s, s, 1.0 );
            },
            /*PopIn.Update end.*/


        }
    });
    /*PopIn end.*/

    /*RetryPanel start.*/
    /**
     * DEFEAT, then the three stages with RETRY on the current one. The button is in LunaController's CTA list.
     *
     * @public
     * @class RetryPanel
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("RetryPanel", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            content: null,
            defeat: null,
            defeatIcon: null,
            cardsRoot: null,
            cards: null,
            defeatTime: 0,
            selectDelay: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "RetryPanel#init", this ); }

                this.defeatTime = 1.1;
                this.selectDelay = 0.45;
            }
        },
        methods: {
            /*RetryPanel.Init start.*/
            Init: function (luna, library) {
if ( TRACE ) { TRACE( "RetryPanel#Init", this ); }

                for (var i = 0; i < this.cards.length; i = (i + 1) | 0) {
                    this.cards[i].Init(luna, library);
                }
                this.defeatIcon.sprite = library.IconOf(luna.SkinOf(CharacterSlot.Player));
                this.content.SetActive(false);
            },
            /*RetryPanel.Init end.*/

            /*RetryPanel.Show start.*/
            Show: function (stage) {
if ( TRACE ) { TRACE( "RetryPanel#Show", this ); }

                this.content.SetActive(true);
                this.StartCoroutine$1(this.Play(stage));
            },
            /*RetryPanel.Show end.*/

            /*RetryPanel.Play start.*/
            Play: function (stage) {
if ( TRACE ) { TRACE( "RetryPanel#Play", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this.cardsRoot.SetActive(false);
                                        this.defeat.Show();
                                        $enumerator.current = new UnityEngine.WaitForSecondsRealtime(this.defeatTime);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.defeat.Hide();
                                        this.cardsRoot.SetActive(true);
                                        for (var i = 0; i < this.cards.length; i = (i + 1) | 0) {
                                            this.cards[i].Show();
                                        }
                                        $enumerator.current = new UnityEngine.WaitForSecondsRealtime(this.selectDelay);
                                        $step = 2;
                                        return true;
                                }
                                case 2: {
                                    this.cards[stage].Select();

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
            /*RetryPanel.Play end.*/


        }
    });
    /*RetryPanel end.*/

    /*Stage start.*/
    /**
     * One room: solid blocks, enemies, barrels. Own 2D collision, no Unity physics.
     *
     * @public
     * @class Stage
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("Stage", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Skin: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "Stage#init", this ); }

                    this.Skin = 0.01;
                }
            },
            methods: {
                /*Stage.CastBlock:static start.*/
                CastBlock: function (from, delta, center, half, t, normal) {
if ( TRACE ) { TRACE( "Stage#CastBlock", this ); }

                    t.v = 0.0;
                    normal.v = pc.Vec2.ZERO.clone();
                    var enter = -1000.0;
                    var exit = 1000.0;
                    for (var axis = 0; axis < 2; axis = (axis + 1) | 0) {
                        var p = axis === 0 ? from.x - center.x : from.y - center.y;
                        var d = axis === 0 ? delta.x : delta.y;
                        var h = axis === 0 ? half.x : half.y;
                        if (Math.abs(d) < 1E-06) {
                            if (Math.abs(p) >= h) {
                                return false;
                            }
                            continue;
                        }
                        var side = d > 0.0 ? -1.0 : 1.0;
                        var near = (side * h - p) / d;
                        var far = (-side * h - p) / d;
                        if (near > enter) {
                            enter = near;
                            normal.v = axis === 0 ? new pc.Vec2( side, 0.0 ) : new pc.Vec2( 0.0, side );
                        }
                        if (far < exit) {
                            exit = far;
                        }
                    }
                    if (enter > exit || enter < 0.0 || enter > 1.0) {
                        return false;
                    }
                    t.v = enter;
                    return true;
                },
                /*Stage.CastBlock:static end.*/

                /*Stage.Overlap:static start.*/
                Overlap: function (a, halfA, b, halfB) {
if ( TRACE ) { TRACE( "Stage#Overlap", this ); }

                    return Math.abs(a.x - b.x) < halfA.x + halfB.x && Math.abs(a.y - b.y) < halfA.y + halfB.y;
                },
                /*Stage.Overlap:static end.*/


            }
        },
        fields: {
            blocks: null,
            enemies: null,
            barrels: null,
            playerStart: null,
            guide: null,
            guideEnemies: null,
            cameraColor: null,
            height: 0
        },
        props: {
            Enemies: {
                get: function () {
if ( TRACE ) { TRACE( "Stage#Enemies#get", this ); }

                    return this.enemies;
                }
            },
            Barrels: {
                get: function () {
if ( TRACE ) { TRACE( "Stage#Barrels#get", this ); }

                    return this.barrels;
                }
            },
            PlayerStart: {
                get: function () {
if ( TRACE ) { TRACE( "Stage#PlayerStart#get", this ); }

                    return UnityEngine.Vector2.FromVector3(this.playerStart.position.$clone());
                }
            },
            GuideCount: {
                get: function () {
if ( TRACE ) { TRACE( "Stage#GuideCount#get", this ); }

                    return this.guide.length;
                }
            },
            CameraColor: {
                get: function () {
if ( TRACE ) { TRACE( "Stage#CameraColor#get", this ); }

                    return this.cameraColor.$clone();
                }
            },
            Height: {
                get: function () {
if ( TRACE ) { TRACE( "Stage#Height#get", this ); }

                    return this.height;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "Stage#init", this ); }

                this.cameraColor = new UnityEngine.Color();
                this.cameraColor = new pc.Color( 0.5, 0.5, 0.5, 1 );
                this.height = 9.0;
            }
        },
        methods: {
            /*Stage.Init start.*/
            Init: function (game) {
if ( TRACE ) { TRACE( "Stage#Init", this ); }

                for (var i = 0; i < this.enemies.length; i = (i + 1) | 0) {
                    this.enemies[i].Init(game, this);
                }
                for (var i1 = 0; i1 < this.barrels.length; i1 = (i1 + 1) | 0) {
                    this.barrels[i1].Init(game, this);
                }
            },
            /*Stage.Init end.*/

            /*Stage.GuideEnemy start.*/
            GuideEnemy: function (i) {
if ( TRACE ) { TRACE( "Stage#GuideEnemy", this ); }

                return this.guideEnemies[i];
            },
            /*Stage.GuideEnemy end.*/

            /*Stage.GuidePoint start.*/
            GuidePoint: function (i) {
if ( TRACE ) { TRACE( "Stage#GuidePoint", this ); }

                return UnityEngine.Vector2.FromVector3(this.guide[i].position.$clone());
            },
            /*Stage.GuidePoint end.*/

            /*Stage.AliveCount start.*/
            AliveCount: function () {
if ( TRACE ) { TRACE( "Stage#AliveCount", this ); }

                var n = 0;
                for (var i = 0; i < this.enemies.length; i = (i + 1) | 0) {
                    if (this.enemies[i].Alive) {
                        n = (n + 1) | 0;
                    }
                }
                return n;
            },
            /*Stage.AliveCount end.*/

            /*Stage.Cast start.*/
            /**
             * Sweep a box along delta. t = 0..1 of the first contact.
             *
             * @instance
             * @public
             * @this Stage
             * @memberof Stage
             * @param   {UnityEngine.Vector2}    from      
             * @param   {UnityEngine.Vector2}    delta     
             * @param   {UnityEngine.Vector2}    half      
             * @param   {System.Single}          t         
             * @param   {UnityEngine.Vector2}    normal
             * @return  {boolean}
             */
            Cast: function (from, delta, half, t, normal) {
if ( TRACE ) { TRACE( "Stage#Cast", this ); }

                t.v = 1.0;
                normal.v = pc.Vec2.ZERO.clone();
                var hit = false;
                for (var i = 0; i < this.blocks.length; i = (i + 1) | 0) {
                    var bt = { };
                    var bn = { v : new UnityEngine.Vector2() };
                    if (Stage.CastBlock(from, delta, this.blocks[i].Center, this.blocks[i].Half.$clone().add( half ), bt, bn) && (!hit || bt.v < t.v)) {
                        hit = true;
                        t.v = bt.v;
                        normal.v = bn.v.$clone();
                    }
                }
                return hit;
            },
            /*Stage.Cast end.*/

            /*Stage.Slide start.*/
            /**
             * Move a box and slide along what it touches. Returns true when it stands on something.
             *
             * @instance
             * @public
             * @this Stage
             * @memberof Stage
             * @param   {UnityEngine.Vector2}    position    
             * @param   {UnityEngine.Vector2}    velocity    
             * @param   {UnityEngine.Vector2}    half        
             * @param   {number}                 dt
             * @return  {boolean}
             */
            Slide: function (position, velocity, half, dt) {
if ( TRACE ) { TRACE( "Stage#Slide", this ); }

                var grounded = false;
                var delta = velocity.v.$clone().scale( dt );
                for (var i = 0; i < 3; i = (i + 1) | 0) {
                    var t = { };
                    var n = { v : new UnityEngine.Vector2() };
                    if (!this.Cast(position.v, delta, half, t, n)) {
                        position.v = position.v.$clone().add( delta.$clone() );
                        break;
                    }
                    position.v = position.v.$clone().add( delta.$clone().scale( t.v ).add( n.v.$clone().scale( Stage.Skin ) ) );
                    delta = delta.$clone().scale( 1.0 - t.v );
                    if (n.v.x !== 0.0) {
                        delta.x = 0.0;
                        velocity.v.x = 0.0;
                    } else {
                        delta.y = 0.0;
                        velocity.v.y = 0.0;
                    }
                    if (n.v.y > 0.5) {
                        grounded = true;
                    }
                }
                return grounded;
            },
            /*Stage.Slide end.*/

            /*Stage.FitBox start.*/
            /**
             * Room for a box around a free point: pushed out on the side where the point is.
             *
             * @instance
             * @public
             * @this Stage
             * @memberof Stage
             * @param   {UnityEngine.Vector2}    point    
             * @param   {UnityEngine.Vector2}    half
             * @return  {UnityEngine.Vector2}
             */
            FitBox: function (point, half) {
if ( TRACE ) { TRACE( "Stage#FitBox", this ); }

                var p = point.$clone();
                for (var pass = 0; pass < 2; pass = (pass + 1) | 0) {
                    for (var i = 0; i < this.blocks.length; i = (i + 1) | 0) {
                        var c = this.blocks[i].Center.$clone();
                        var h = this.blocks[i].Half.$clone();
                        if (Math.abs(p.x - c.x) >= h.x + half.x || Math.abs(p.y - c.y) >= h.y + half.y) {
                            continue;
                        }
                        if (point.y >= c.y + h.y) {
                            p.y = c.y + h.y + half.y + Stage.Skin;
                        } else {
                            if (point.y <= c.y - h.y) {
                                p.y = c.y - h.y - half.y - Stage.Skin;
                            } else {
                                if (point.x >= c.x) {
                                    p.x = c.x + h.x + half.x + Stage.Skin;
                                } else {
                                    p.x = c.x - h.x - half.x - Stage.Skin;
                                }
                            }
                        }
                    }
                }
                return p.$clone();
            },
            /*Stage.FitBox end.*/


        }
    });
    /*Stage end.*/

    /*StageCard start.*/
    /**
     * Stage thumbnail in the retry panel.
     *
     * @public
     * @class StageCard
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("StageCard", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            enemyIcons: null,
            enemySlots: null,
            playerIcon: null,
            cover: null,
            selected: null,
            pop: null
        },
        methods: {
            /*StageCard.Init start.*/
            Init: function (luna, library) {
if ( TRACE ) { TRACE( "StageCard#Init", this ); }

                for (var i = 0; i < this.enemyIcons.length; i = (i + 1) | 0) {
                    this.enemyIcons[i].sprite = library.IconOf(luna.SkinOf(this.enemySlots[i]));
                }
                this.playerIcon.sprite = library.IconOf(luna.SkinOf(CharacterSlot.Player));
            },
            /*StageCard.Init end.*/

            /*StageCard.Show start.*/
            Show: function () {
if ( TRACE ) { TRACE( "StageCard#Show", this ); }

                this.cover.SetActive(true);
                this.selected.SetActive(false);
                this.pop.Show();
            },
            /*StageCard.Show end.*/

            /*StageCard.Select start.*/
            Select: function () {
if ( TRACE ) { TRACE( "StageCard#Select", this ); }

                this.cover.SetActive(false);
                this.selected.SetActive(true);
            },
            /*StageCard.Select end.*/


        }
    });
    /*StageCard end.*/

    /*StoreStage start.*/
    Bridge.define("StoreStage", {
        $kind: 6,
        statics: {
            fields: {
                Stage1: 0,
                Stage2: 1,
                Stage3: 2
            }
        }
    });
    /*StoreStage end.*/

    /*TimerView start.*/
    /**
     * Countdown on the screen, two digits. Red and beating for the last seconds.
     *
     * @public
     * @class TimerView
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("TimerView", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            tens: null,
            ones: null,
            digits: null,
            beat: null,
            lastSeconds: 0,
            normalColor: null,
            lastColor: null,
            shown: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "TimerView#init", this ); }

                this.normalColor = new UnityEngine.Color();
                this.lastColor = new UnityEngine.Color();
                this.lastSeconds = 5.0;
                this.normalColor = new pc.Color( 1, 1, 1, 1 );
                this.lastColor = new pc.Color( 1.0, 0.25, 0.2, 1 );
                this.shown = -1;
            }
        },
        methods: {
            /*TimerView.Show start.*/
            Show: function (seconds) {
if ( TRACE ) { TRACE( "TimerView#Show", this ); }

                var last = seconds <= this.lastSeconds;
                var s = last && seconds > 0.0 ? 1.0 + 0.18 * Math.max(0, Math.min(1, 1.0 - (Math.ceil(seconds) - seconds) / 0.35)) : 1.0;
                this.beat.localScale = new pc.Vec3( s, s, 1.0 );
                var n = Math.max(0, Math.min(Math.ceil(seconds), 99));
                if (n === this.shown) {
                    return;
                }
                this.shown = n;
                this.tens.sprite = this.digits[((Bridge.Int.div(n, 10)) | 0)];
                this.ones.sprite = this.digits[n % 10];
                this.tens.color = last ? this.lastColor.$clone() : this.normalColor.$clone();
                this.ones.color = this.tens.color.$clone();
            },
            /*TimerView.Show end.*/


        }
    });
    /*TimerView end.*/

    /*Tutorial start.*/
    /**
     * Red mark that leads the player from step to step, and the hand that plays the move of the chosen mechanic.
     Kunai: drag to throw, tap to teleport, drag to throw at the enemy. Kick: drag to fly to the wall, drag to kick the enemy.
     *
     * @public
     * @class Tutorial
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("Tutorial", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Loop: 0,
                Press1: 0,
                Release1: 0,
                Press2: 0,
                Release2: 0,
                Fly: 0,
                DemoEnd: 0,
                AimLoop: 0,
                TapLoop: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "Tutorial#init", this ); }

                    this.Loop = 4.7;
                    this.Press1 = 0.3;
                    this.Release1 = 1.15;
                    this.Press2 = 2.05;
                    this.Release2 = 3.0;
                    this.Fly = 0.35;
                    this.DemoEnd = 4.0;
                    this.AimLoop = 1.8;
                    this.TapLoop = 0.9;
                }
            },
            methods: {
                /*Tutorial.PlaceSprite:static start.*/
                PlaceSprite: function (target, point, angle) {
if ( TRACE ) { TRACE( "Tutorial#PlaceSprite", this ); }

                    target.position = new pc.Vec3( point.x, point.y, target.position.z );
                    target.rotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, angle );
                },
                /*Tutorial.PlaceSprite:static end.*/

                /*Tutorial.ShowText:static start.*/
                ShowText: function (text, alpha) {
if ( TRACE ) { TRACE( "Tutorial#ShowText", this ); }

                    text.enabled = alpha > 0.0;
                    text.color = new pc.Color( 1.0, 1.0, 1.0, alpha );
                },
                /*Tutorial.ShowText:static end.*/

                /*Tutorial.Angle:static start.*/
                Angle: function (d) {
if ( TRACE ) { TRACE( "Tutorial#Angle", this ); }

                    return Math.atan2(d.y, d.x) * UnityEngine.Mathf.Rad2Deg;
                },
                /*Tutorial.Angle:static end.*/

                /*Tutorial.Hold:static start.*/
                /**
                 * 0 to 1 at from, back to 0 at to.
                 *
                 * @static
                 * @private
                 * @this Tutorial
                 * @memberof Tutorial
                 * @param   {number}    t       
                 * @param   {number}    from    
                 * @param   {number}    to
                 * @return  {number}
                 */
                Hold: function (t, from, to) {
if ( TRACE ) { TRACE( "Tutorial#Hold", this ); }

                    return Math.max(0, Math.min(1, (t - from) / 0.12)) * Math.max(0, Math.min(1, (to - t) / 0.12));
                },
                /*Tutorial.Hold:static end.*/

                /*Tutorial.Tap:static start.*/
                Tap: function (t, at) {
if ( TRACE ) { TRACE( "Tutorial#Tap", this ); }

                    return Math.max(0, Math.min(1, 1.0 - Math.abs(t - at - 0.15) / 0.15));
                },
                /*Tutorial.Tap:static end.*/

                /*Tutorial.Smooth:static start.*/
                Smooth: function (k) {
if ( TRACE ) { TRACE( "Tutorial#Smooth", this ); }

                    k = Math.max(0, Math.min(1, k));
                    return k * k * (3.0 - 2.0 * k);
                },
                /*Tutorial.Smooth:static end.*/


            }
        },
        fields: {
            mark: null,
            hand: null,
            tapRing: null,
            ghost: null,
            ghostFeet: null,
            dragText: null,
            tapText: null,
            demoArrow: null,
            demoKunai: null,
            demoWeb: null,
            dim: null,
            dimAlpha: 0,
            smallMark: 0,
            passDistance: 0,
            dragLength: 0,
            arrowDistance: 0,
            ghostTint: null,
            room: null,
            mechanic: 0,
            ghostView: null,
            firstTextPlace: null,
            secondTextPlace: null,
            arrowScale: null,
            start: null,
            step: 0,
            active: false,
            guiding: false,
            aiming: false,
            mode: 0,
            aimFrom: null,
            aimTarget: null,
            tapPoint: null,
            clock: 0,
            markPoint: null,
            markSize: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "Tutorial#init", this ); }

                this.ghostTint = new UnityEngine.Color();
                this.firstTextPlace = new UnityEngine.Vector3();
                this.secondTextPlace = new UnityEngine.Vector3();
                this.arrowScale = new UnityEngine.Vector3();
                this.start = new UnityEngine.Vector2();
                this.aimFrom = new UnityEngine.Vector2();
                this.aimTarget = new UnityEngine.Vector2();
                this.tapPoint = new UnityEngine.Vector2();
                this.markPoint = new UnityEngine.Vector2();
                this.dimAlpha = 0.3;
                this.smallMark = 0.55;
                this.passDistance = 0.6;
                this.dragLength = 2.3;
                this.arrowDistance = 1.15;
                this.ghostTint = new pc.Color( 0.9, 0.92, 0.95, 0.92 );
            }
        },
        methods: {
            /*Tutorial.Init start.*/
            Init: function (game) {
if ( TRACE ) { TRACE( "Tutorial#Init", this ); }

                this.mechanic = game.Mechanic;
                this.ghostView = game.CreateSkin(CharacterSlot.Player, this.ghostFeet);
                this.ghostView.SetTint(this.ghostTint);
                this.firstTextPlace = this.dragText.transform.position.$clone();
                this.secondTextPlace = this.tapText.transform.position.$clone();
                this.arrowScale = this.demoArrow.transform.localScale.$clone();
            },
            /*Tutorial.Init end.*/

            /*Tutorial.Begin start.*/
            Begin: function (stage, from, withHand) {
if ( TRACE ) { TRACE( "Tutorial#Begin", this ); }

                this.room = stage;
                this.start = from.$clone();
                this.step = 0;
                this.active = stage.GuideCount > 0;
                this.guiding = false;
                this.aiming = false;
                this.markSize = 0.0;
                this.mark.localScale = pc.Vec3.ZERO.clone();
                this.SetMode(withHand && this.active ? Tutorial.HandMode.Full : Tutorial.HandMode.None);
            },
            /*Tutorial.Begin end.*/

            /*Tutorial.End start.*/
            End: function () {
if ( TRACE ) { TRACE( "Tutorial#End", this ); }

                this.active = false;
                this.SetMode(Tutorial.HandMode.None);
            },
            /*Tutorial.End end.*/

            /*Tutorial.SetAiming start.*/
            SetAiming: function (on) {
if ( TRACE ) { TRACE( "Tutorial#SetAiming", this ); }

                this.aiming = on;
                if (on) {
                    this.SetMode(Tutorial.HandMode.None);
                } else {
                    this.guiding = true;
                }
            },
            /*Tutorial.SetAiming end.*/

            /*Tutorial.RemindDrag start.*/
            /**
             * Hand again: the whole demo at the start, else one drag from where the player is.
             *
             * @instance
             * @public
             * @this Tutorial
             * @memberof Tutorial
             * @param   {UnityEngine.Vector2}    player
             * @return  {void}
             */
            RemindDrag: function (player) {
if ( TRACE ) { TRACE( "Tutorial#RemindDrag", this ); }

                if (!this.active || this.mode !== Tutorial.HandMode.None) {
                    return;
                }
                if ((player.$clone().sub( this.start )).length() < 0.7) {
                    this.SetMode(Tutorial.HandMode.Full);
                    return;
                }
                this.aimFrom = player.$clone();
                var enemy = this.room.GuidePoint(1);
                var t = { };
                var n = { v : new UnityEngine.Vector2() };
                var blocked = this.room.Cast(player, enemy.$clone().sub( player ), new pc.Vec2( 0.2, 0.2 ), t, n);
                this.aimTarget = blocked ? this.room.GuidePoint(0) : enemy.$clone();
                this.SetMode(Tutorial.HandMode.Aim);
            },
            /*Tutorial.RemindDrag end.*/

            /*Tutorial.RemindTap start.*/
            /**
             * The kunai is out: tap to teleport to it.
             *
             * @instance
             * @public
             * @this Tutorial
             * @memberof Tutorial
             * @param   {UnityEngine.Vector2}    kunai
             * @return  {void}
             */
            RemindTap: function (kunai) {
if ( TRACE ) { TRACE( "Tutorial#RemindTap", this ); }

                if (!this.active) {
                    return;
                }
                this.tapPoint = kunai.$clone();
                if (this.mode === Tutorial.HandMode.None) {
                    this.SetMode(Tutorial.HandMode.Tap);
                }
            },
            /*Tutorial.RemindTap end.*/

            /*Tutorial.Track start.*/
            /**
             * Kunai or flying player went by: a mark on a wall is done when something reaches its height.
             *
             * @instance
             * @public
             * @this Tutorial
             * @memberof Tutorial
             * @param   {UnityEngine.Vector2}    point
             * @return  {void}
             */
            Track: function (point) {
if ( TRACE ) { TRACE( "Tutorial#Track", this ); }

                if (!this.active || this.step >= this.room.GuideCount || UnityEngine.MonoBehaviour.op_Inequality(this.room.GuideEnemy(this.step), null)) {
                    return;
                }
                if (Math.abs(point.y - this.room.GuidePoint(this.step).y) < this.passDistance) {
                    this.step = (this.step + 1) | 0;
                }
            },
            /*Tutorial.Track end.*/

            /*Tutorial.SetMode start.*/
            SetMode: function (next) {
if ( TRACE ) { TRACE( "Tutorial#SetMode", this ); }

                this.mode = next;
                this.clock = 0.0;
                var on = next !== Tutorial.HandMode.None;
                this.hand.gameObject.SetActive(on);
                this.tapRing.enabled = on;
                this.dim.enabled = next === Tutorial.HandMode.Full;
                this.dim.color = new pc.Color( 0, 0, 0, 0 );
                this.ghost.gameObject.SetActive(false);
                this.demoArrow.enabled = false;
                this.demoKunai.enabled = false;
                this.demoWeb.enabled = false;
                this.dragText.enabled = false;
                this.tapText.enabled = false;
                if (on) {
                    this.markSize = 0.0;
                }
            },
            /*Tutorial.SetMode end.*/

            /*Tutorial.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "Tutorial#Update", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.room, null)) {
                    return;
                }
                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.unscaledDeltaTime, 0.1);
                this.clock += dt;
                if (this.mode === Tutorial.HandMode.Full) {
                    this.PlayFull(this.clock % Tutorial.Loop);
                } else {
                    if (this.mode === Tutorial.HandMode.Aim) {
                        this.PlayAim(this.clock % Tutorial.AimLoop);
                    } else {
                        if (this.mode === Tutorial.HandMode.Tap) {
                            this.PlayTap(this.clock % Tutorial.TapLoop);
                        } else {
                            this.PlayMark(dt);
                        }
                    }
                }
                var s = UnityEngine.Mathf.Max(0.0, this.markSize);
                this.mark.localScale = new pc.Vec3( s, s, 1.0 );
                this.mark.position = new pc.Vec3( this.markPoint.x, this.markPoint.y, this.mark.position.z );
            },
            /*Tutorial.Update end.*/

            /*Tutorial.PlayMark start.*/
            PlayMark: function (dt) {
if ( TRACE ) { TRACE( "Tutorial#PlayMark", this ); }

                while (this.step < this.room.GuideCount && UnityEngine.MonoBehaviour.op_Inequality(this.room.GuideEnemy(this.step), null) && !this.room.GuideEnemy(this.step).Alive) {
                    this.step = (this.step + 1) | 0;
                }
                var on = this.active && this.guiding && this.step < this.room.GuideCount;
                if (on && this.aiming && UnityEngine.MonoBehaviour.op_Equality(this.room.GuideEnemy(this.step), null)) {
                    on = false;
                }
                var wanted = on ? this.room.GuidePoint(this.step) : this.markPoint.$clone();
                var moved = (wanted.$clone().sub( this.markPoint )).length() > 0.3;
                if (on && !moved) {
                    this.markPoint = wanted.$clone();
                }
                var target = on && !moved ? this.smallMark : 0.0;
                this.markSize = UnityEngine.Mathf.MoveTowards(this.markSize, target, dt * 4.0);
                if (on && moved && this.markSize <= 0.0) {
                    this.markPoint = wanted.$clone();
                }
            },
            /*Tutorial.PlayMark end.*/

            /*Tutorial.PlayFull start.*/
            PlayFull: function (t) {
if ( TRACE ) { TRACE( "Tutorial#PlayFull", this ); }

                var $t;
                var kunai = this.mechanic === PlayMechanic.Kunai;
                var wall = this.room.GuidePoint(0);
                var enemy = this.room.GuidePoint(1);
                var inside = ($t = this.start.x - wall.x, ($t === 0 ? 1 : Math.sign($t)));
                // the kunai bounces off the wall and drops a little, the player clings to it
                var second = kunai ? wall.$clone().add( new pc.Vec2( inside * 0.35, -0.3 ) ) : wall.$clone();
                var dir1 = (wall.$clone().sub( this.start )).clone().normalize().$clone();
                var dir2 = (enemy.$clone().sub( second )).clone().normalize().$clone();

                var drag1 = Tutorial.Smooth((t - Tutorial.Press1 - 0.15) / 0.5);
                var drag2 = Tutorial.Smooth((t - Tutorial.Press2 - 0.25) / 0.45);
                var h = this.start.$clone().add( dir1.$clone().scale( this.dragLength ).scale( drag1 ) );
                h = new pc.Vec2().lerp( h, second, Tutorial.Smooth((t - Tutorial.Release1 - 0.15) / 0.6) );
                h = h.$clone().add( dir2.$clone().scale( this.dragLength ).scale( drag2 ) );
                h = new pc.Vec2().lerp( h, this.start, Tutorial.Smooth((t - Tutorial.Release2 - 0.6) / 0.7) );
                this.MoveHand(h, UnityEngine.Mathf.Max(Tutorial.Hold(t, Tutorial.Press1, Tutorial.Release1), Tutorial.Hold(t, Tutorial.Press2, Tutorial.Release2)));

                if (t < Tutorial.Press2) {
                    this.DrawArrow(this.start, dir1, drag1, t > 0.450000018 && t < Tutorial.Release1);
                } else {
                    this.DrawArrow(second, dir2, drag2, t > 2.3 && t < Tutorial.Release2);
                }

                if (kunai) {
                    this.PlayKunaiDemo(t, wall, second, enemy, dir1, dir2);
                } else {
                    this.PlayKickDemo(t, second, enemy, dir1, dir2);
                }

                // the mark: wall first, then the enemy
                var atEnemy = t > Tutorial.Press2;
                this.markPoint = atEnemy ? enemy.$clone() : wall.$clone();
                var hit = atEnemy ? 3.35 : 1.5;
                var grow = atEnemy ? UnityEngine.Mathf.Min(t - Tutorial.Press2, Tutorial.DemoEnd - t) : UnityEngine.Mathf.Min(t + 0.05, hit + 0.25 - t);
                this.markSize = Math.max(0, Math.min(1, grow / 0.18)) * (1.0 + 0.2 * Tutorial.Tap(t, hit));

                var firstDrag = Tutorial.Hold(t, 0.350000024, 1.25);
                var tap = kunai ? Tutorial.Hold(t, 1.5999999, 2.3) : 0.0;
                var secondDrag = Tutorial.Hold(t, 2.3, 3.1);
                this.dragText.transform.position = t < Tutorial.Press2 ? this.firstTextPlace.$clone() : this.secondTextPlace.$clone();
                this.tapText.transform.position = this.secondTextPlace.$clone();
                Tutorial.ShowText(this.dragText, UnityEngine.Mathf.Max(firstDrag, secondDrag));
                Tutorial.ShowText(this.tapText, tap);
                this.dim.color = new pc.Color( 0.0, 0.0, 0.0, this.dimAlpha * Math.max(0, Math.min(1, this.clock / 0.3)) );
            },
            /*Tutorial.PlayFull end.*/

            /*Tutorial.PlayKunaiDemo start.*/
            /**
             * Kunai flies to the wall, the ghost appears on it, a second kunai flies to the enemy.
             *
             * @instance
             * @private
             * @this Tutorial
             * @memberof Tutorial
             * @param   {number}                 t         
             * @param   {UnityEngine.Vector2}    wall      
             * @param   {UnityEngine.Vector2}    second    
             * @param   {UnityEngine.Vector2}    enemy     
             * @param   {UnityEngine.Vector2}    dir1      
             * @param   {UnityEngine.Vector2}    dir2
             * @return  {void}
             */
            PlayKunaiDemo: function (t, wall, second, enemy, dir1, dir2) {
if ( TRACE ) { TRACE( "Tutorial#PlayKunaiDemo", this ); }

                var first = t > Tutorial.Release1 && t < 2.1;
                var last = t > Tutorial.Release2 && t < Tutorial.DemoEnd;
                this.demoKunai.enabled = first || last;
                if (first) {
                    var fall = Math.max(0, Math.min(1, (t - Tutorial.Release1 - Tutorial.Fly) / 0.4));
                    var p = new pc.Vec2().lerp( this.start, wall, (t - Tutorial.Release1) / Tutorial.Fly );
                    Tutorial.PlaceSprite(this.demoKunai.transform, new pc.Vec2().lerp( p, second, fall ), Tutorial.Angle(dir1) + 540.0 * fall);
                } else if (last) {
                    Tutorial.PlaceSprite(this.demoKunai.transform, new pc.Vec2().lerp( second, enemy, (t - Tutorial.Release2) / Tutorial.Fly ), Tutorial.Angle(dir2));
                }

                var shown = t > 2.1 && t < Tutorial.DemoEnd;
                this.ShowGhost(shown);
                if (!shown) {
                    return;
                }
                var size = Math.max(0, Math.min(1, (t - Tutorial.Press2 - 0.05) / 0.12));
                this.PoseGhost(second, CharacterPose.Air, dir2.x, 0.0, -0.6, size);
            },
            /*Tutorial.PlayKunaiDemo end.*/

            /*Tutorial.PlayKickDemo start.*/
            /**
             * The ghost itself flies feet first to the wall, clings, then kicks the enemy.
             *
             * @instance
             * @private
             * @this Tutorial
             * @memberof Tutorial
             * @param   {number}                 t        
             * @param   {UnityEngine.Vector2}    wall     
             * @param   {UnityEngine.Vector2}    enemy    
             * @param   {UnityEngine.Vector2}    dir1     
             * @param   {UnityEngine.Vector2}    dir2
             * @return  {void}
             */
            PlayKickDemo: function (t, wall, enemy, dir1, dir2) {
if ( TRACE ) { TRACE( "Tutorial#PlayKickDemo", this ); }

                var shown = t > Tutorial.Release1 && t < Tutorial.DemoEnd;
                this.ShowGhost(shown);
                var fly1 = shown && t < 1.5;
                var fly2 = shown && t > Tutorial.Release2;
                this.demoWeb.enabled = fly1 || (fly2 && t < 3.35);
                if (!shown) {
                    return;
                }
                if (fly1) {
                    var p = new pc.Vec2().lerp( this.start, wall, (t - Tutorial.Release1) / Tutorial.Fly );
                    this.PoseGhost(p, CharacterPose.Kick, dir1.x, Tutorial.Angle(dir1) + 90.0, -0.4, 1.0);
                    this.DrawWeb(p, wall);
                } else if (fly2) {
                    var p1 = new pc.Vec2().lerp( wall, enemy.$clone().sub( dir2.$clone().scale( 0.7 ) ), (t - Tutorial.Release2) / Tutorial.Fly );
                    this.PoseGhost(p1, CharacterPose.Kick, dir2.x, Tutorial.Angle(dir2) + 90.0, -0.4, 1.0);
                    this.DrawWeb(p1, enemy);
                } else {
                    this.PoseGhost(wall, CharacterPose.Wall, dir1.x, 0.0, -0.6, 1.0);
                }
            },
            /*Tutorial.PlayKickDemo end.*/

            /*Tutorial.PlayAim start.*/
            PlayAim: function (t) {
if ( TRACE ) { TRACE( "Tutorial#PlayAim", this ); }

                var dir = (this.aimTarget.$clone().sub( this.aimFrom )).clone().normalize().$clone();
                var drag = Tutorial.Smooth((t - 0.4) / 0.5);
                this.MoveHand(this.aimFrom.$clone().add( dir.$clone().scale( this.dragLength ).scale( drag ) ), Tutorial.Hold(t, 0.25, 1.25));
                this.DrawArrow(this.aimFrom, dir, drag, t > 0.4 && t < 1.25);
                this.markPoint = this.aimTarget.$clone();
                this.markSize = Math.max(0, Math.min(1, this.clock / 0.18)) * this.smallMark;
            },
            /*Tutorial.PlayAim end.*/

            /*Tutorial.PlayTap start.*/
            PlayTap: function (t) {
if ( TRACE ) { TRACE( "Tutorial#PlayTap", this ); }

                this.MoveHand(this.tapPoint, Tutorial.Tap(t, 0.3));
                // the text stays inside the room, above the kunai
                this.tapText.transform.position = new pc.Vec3( Math.max(-1.4, Math.min(this.tapPoint.x, 1.4)), this.tapPoint.y + 0.75, this.secondTextPlace.z );
                Tutorial.ShowText(this.tapText, Math.max(0, Math.min(1, this.clock / 0.2)));
            },
            /*Tutorial.PlayTap end.*/

            /*Tutorial.MoveHand start.*/
            MoveHand: function (point, press) {
if ( TRACE ) { TRACE( "Tutorial#MoveHand", this ); }

                var s = 1.0 - 0.16 * press;
                this.hand.localScale = new pc.Vec3( s, s, 1.0 );
                this.hand.position = new pc.Vec3( point.x, point.y, this.hand.position.z );
                var ring = 0.5 + 0.6 * press;
                this.tapRing.transform.localScale = new pc.Vec3( ring / s, ring / s, 1.0 );
                this.tapRing.color = new pc.Color( 1.0, 1.0, 1.0, press );
            },
            /*Tutorial.MoveHand end.*/

            /*Tutorial.DrawArrow start.*/
            DrawArrow: function (from, direction, power, on) {
if ( TRACE ) { TRACE( "Tutorial#DrawArrow", this ); }

                this.demoArrow.enabled = on;
                Tutorial.PlaceSprite(this.demoArrow.transform, from.$clone().add( direction.$clone().scale( this.arrowDistance ) ), Tutorial.Angle(direction) - 90.0);
                this.demoArrow.transform.localScale = new pc.Vec3( this.arrowScale.x, this.arrowScale.y * pc.math.lerp(0.6, 1.0, power), 1.0 );
            },
            /*Tutorial.DrawArrow end.*/

            /*Tutorial.DrawWeb start.*/
            DrawWeb: function (from, to) {
if ( TRACE ) { TRACE( "Tutorial#DrawWeb", this ); }

                var web = this.demoWeb.transform;
                var d = to.$clone().sub( from );
                Tutorial.PlaceSprite(web, from.$clone().add( d.$clone().scale( 0.5 ) ), Tutorial.Angle(d));
                web.localScale = new pc.Vec3( d.length() / this.demoWeb.sprite.bounds.halfExtents.$clone().scale( 2 ).x, web.localScale.y, 1.0 );
            },
            /*Tutorial.DrawWeb end.*/

            /*Tutorial.ShowGhost start.*/
            ShowGhost: function (on) {
if ( TRACE ) { TRACE( "Tutorial#ShowGhost", this ); }

                if (this.ghost.gameObject.activeSelf !== on) {
                    this.ghost.gameObject.SetActive(on);
                }
            },
            /*Tutorial.ShowGhost end.*/

            /*Tutorial.PoseGhost start.*/
            /**
             * Same turn and tilt as the real player.
             *
             * @instance
             * @private
             * @this Tutorial
             * @memberof Tutorial
             * @param   {UnityEngine.Vector2}    point    
             * @param   {CharacterPose}          pose     
             * @param   {number}                 side     
             * @param   {number}                 tilt     
             * @param   {number}                 feet     
             * @param   {number}                 size
             * @return  {void}
             */
            PoseGhost: function (point, pose, side, tilt, feet, size) {
if ( TRACE ) { TRACE( "Tutorial#PoseGhost", this ); }

                this.ghostView.SetPose(pose);
                this.ghost.position = new pc.Vec3( point.x, point.y, this.ghost.position.z );
                this.ghost.rotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 0.0, tilt ).clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, side > 0.0 ? 140.0 : 220.0, 0.0 ) );
                this.ghost.localScale = new pc.Vec3( size, size, size );
                this.ghostFeet.localPosition = new pc.Vec3( 0.0, feet, 0.0 );
            },
            /*Tutorial.PoseGhost end.*/


        }
    });
    /*Tutorial end.*/

    /*Tutorial+HandMode start.*/
    Bridge.define("Tutorial.HandMode", {
        $kind: 1006,
        statics: {
            fields: {
                None: 0,
                Full: 1,
                Aim: 2,
                Tap: 3
            }
        }
    });
    /*Tutorial+HandMode end.*/

    /*Wipe start.*/
    /**
     * Black spiky band that crosses the screen between two stages. Child of the camera, drawn under the confetti.
     Driven by Update: Luna hangs on coroutines nested in coroutines.
     *
     * @public
     * @class Wipe
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("Wipe", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Outside: 0,
                Covering: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "Wipe#init", this ); }

                    this.Outside = 1.9;
                    this.Covering = 0.14;
                }
            }
        },
        fields: {
            cam: null,
            body: null,
            coverTime: 0,
            holdTime: 0,
            phase: 0,
            t: 0
        },
        props: {
            /**
             * False when the screen is fully black after Cover, or fully clear after Reveal.
             *
             * @instance
             * @public
             * @readonly
             * @memberof Wipe
             * @function Moving
             * @type boolean
             */
            Moving: {
                get: function () {
if ( TRACE ) { TRACE( "Wipe#Moving#get", this ); }

                    return this.phase !== Wipe.Phase.None && this.phase !== Wipe.Phase.Covered;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "Wipe#init", this ); }

                this.coverTime = 0.3;
                this.holdTime = 0.2;
            }
        },
        methods: {
            /*Wipe.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "Wipe#Awake", this ); }

                this.body.gameObject.SetActive(false);
            },
            /*Wipe.Awake end.*/

            /*Wipe.Cover start.*/
            Cover: function () {
if ( TRACE ) { TRACE( "Wipe#Cover", this ); }

                this.phase = Wipe.Phase.Cover;
                this.t = 0.0;
                this.Place(-1.9);
                this.body.gameObject.SetActive(true);
            },
            /*Wipe.Cover end.*/

            /*Wipe.Reveal start.*/
            Reveal: function () {
if ( TRACE ) { TRACE( "Wipe#Reveal", this ); }

                this.phase = Wipe.Phase.Hold;
                this.t = 0.0;
            },
            /*Wipe.Reveal end.*/

            /*Wipe.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "Wipe#Update", this ); }

                if (!this.Moving) {
                    return;
                }
                this.t = UnityEngine.Mathf.Min(1.0, this.t + UnityEngine.Mathf.Min(UnityEngine.Time.unscaledDeltaTime, 0.1) / (this.phase === Wipe.Phase.Hold ? this.holdTime : this.coverTime));
                if (this.phase === Wipe.Phase.Cover) {
                    this.Place(pc.math.lerp(-1.9, -0.14, this.t));
                } else {
                    if (this.phase === Wipe.Phase.Hold) {
                        this.Place(pc.math.lerp(-0.14, Wipe.Covering, this.t));
                    } else {
                        this.Place(pc.math.lerp(Wipe.Covering, Wipe.Outside, this.t));
                    }
                }
                if (this.t < 1.0) {
                    return;
                }
                this.t = 0.0;
                if (this.phase === Wipe.Phase.Cover) {
                    this.phase = Wipe.Phase.Covered;
                } else {
                    if (this.phase === Wipe.Phase.Hold) {
                        this.phase = Wipe.Phase.Leave;
                    } else {
                        this.phase = Wipe.Phase.None;
                        this.body.gameObject.SetActive(false);
                    }
                }
            },
            /*Wipe.Update end.*/

            /*Wipe.Place start.*/
            Place: function (x) {
if ( TRACE ) { TRACE( "Wipe#Place", this ); }

                var height = this.cam.orthographicSize * 2.0;
                var width = height * this.cam.aspect;
                this.body.localScale = new pc.Vec3( width, height, 1.0 );
                this.body.localPosition = new pc.Vec3( x * width, 0.0, this.body.localPosition.z );
            },
            /*Wipe.Place end.*/


        }
    });
    /*Wipe end.*/

    /*Wipe+Phase start.*/
    Bridge.define("Wipe.Phase", {
        $kind: 1006,
        statics: {
            fields: {
                None: 0,
                Cover: 1,
                Covered: 2,
                Hold: 3,
                Leave: 4
            }
        }
    });
    /*Wipe+Phase end.*/

    if ( MODULE_reflection ) {
    var $m = Bridge.setMetadata,
        $n = ["System","UnityEngine","System.Collections","UnityEngine.EventSystems","UnityEngine.UI","System.Collections.Generic"];

    /*AudioController start.*/
    $m("AudioController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"PlayExplosion","t":8,"sn":"PlayExplosion","rt":$n[0].Void},{"a":2,"n":"PlayFail","t":8,"sn":"PlayFail","rt":$n[0].Void},{"a":2,"n":"PlayHitWall","t":8,"sn":"PlayHitWall","rt":$n[0].Void},{"a":2,"n":"PlayKickKill","t":8,"sn":"PlayKickKill","rt":$n[0].Void},{"a":2,"n":"PlayKill","t":8,"sn":"PlayKill","rt":$n[0].Void},{"a":2,"n":"PlayThrow","t":8,"sn":"PlayThrow","rt":$n[0].Void},{"a":2,"n":"PlayWeb","t":8,"sn":"PlayWeb","rt":$n[0].Void},{"a":1,"n":"Say","t":8,"pi":[{"n":"clip","pt":$n[1].AudioClip,"ps":0}],"sn":"Say","rt":$n[0].Void,"p":[$n[1].AudioClip]},{"a":2,"n":"SayDoubleKill","t":8,"sn":"SayDoubleKill","rt":$n[0].Void},{"a":2,"n":"SayHeadshot","t":8,"sn":"SayHeadshot","rt":$n[0].Void},{"a":1,"n":"SayLater","t":8,"pi":[{"n":"clip","pt":$n[1].AudioClip,"ps":0}],"sn":"SayLater","rt":$n[2].IEnumerator,"p":[$n[1].AudioClip]},{"a":2,"n":"SayMasterKill","t":8,"sn":"SayMasterKill","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"doubleKillVoice","t":4,"rt":$n[1].AudioClip,"sn":"doubleKillVoice"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"explosionClip","t":4,"rt":$n[1].AudioClip,"sn":"explosionClip"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"failClip","t":4,"rt":$n[1].AudioClip,"sn":"failClip"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"headshotVoice","t":4,"rt":$n[1].AudioClip,"sn":"headshotVoice"},{"at":[new UnityEngine.TooltipAttribute("Kick only: the player lands on a wall or a floor."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hitWallClip","t":4,"rt":$n[1].AudioClip,"sn":"hitWallClip"},{"at":[new UnityEngine.SerializeFieldAttribute(),new UnityEngine.RangeAttribute(0.0, 1.0)],"a":1,"n":"hitWallVolume","t":4,"rt":$n[0].Single,"sn":"hitWallVolume","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"kickKillClip","t":4,"rt":$n[1].AudioClip,"sn":"kickKillClip"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"killClip","t":4,"rt":$n[1].AudioClip,"sn":"killClip"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"masterKillVoice","t":4,"rt":$n[1].AudioClip,"sn":"masterKillVoice"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"source","t":4,"rt":$n[1].AudioSource,"sn":"source"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"throwClip","t":4,"rt":$n[1].AudioClip,"sn":"throwClip"},{"a":1,"n":"voice","t":4,"rt":$n[1].Coroutine,"sn":"voice"},{"at":[new UnityEngine.TooltipAttribute("Seconds between the hit and the voice."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"voiceDelay","t":4,"rt":$n[0].Single,"sn":"voiceDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Announcer only: a new voice cuts the one before."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"voiceSource","t":4,"rt":$n[1].AudioSource,"sn":"voiceSource"},{"at":[new UnityEngine.TooltipAttribute("Kick only."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"webClip","t":4,"rt":$n[1].AudioClip,"sn":"webClip"}]}; }, $n);
    /*AudioController end.*/

    /*GameController start.*/
    $m("GameController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"CreateSkin","t":8,"pi":[{"n":"slot","pt":CharacterSlot,"ps":0},{"n":"parent","pt":$n[1].Transform,"ps":1}],"sn":"CreateSkin","rt":CharacterView,"p":[CharacterSlot,$n[1].Transform]},{"a":2,"n":"HitAt","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0},{"n":"box","pt":$n[1].Vector2,"ps":1},{"n":"direction","pt":$n[1].Vector2,"ps":2}],"sn":"HitAt","rt":Enemy,"p":[$n[1].Vector2,$n[1].Vector2,$n[1].Vector2]},{"a":2,"n":"HitEnemyAt","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0},{"n":"box","pt":$n[1].Vector2,"ps":1},{"n":"direction","pt":$n[1].Vector2,"ps":2}],"sn":"HitEnemyAt","rt":Enemy,"p":[$n[1].Vector2,$n[1].Vector2,$n[1].Vector2]},{"a":2,"n":"KillEnemy","t":8,"pi":[{"n":"enemy","pt":Enemy,"ps":0},{"n":"direction","pt":$n[1].Vector2,"ps":1},{"n":"blast","pt":$n[0].Boolean,"ps":2}],"sn":"KillEnemy","rt":$n[0].Void,"p":[Enemy,$n[1].Vector2,$n[0].Boolean]},{"a":1,"n":"LoadStage","t":8,"pi":[{"n":"next","pt":$n[0].Int32,"ps":0}],"sn":"LoadStage","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":1,"n":"Lose","t":8,"sn":"Lose","rt":$n[0].Void},{"a":2,"n":"OnExplosion","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0}],"sn":"OnExplosion","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":2,"n":"OnKunaiMove","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0}],"sn":"OnKunaiMove","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":2,"n":"OnKunaiWall","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0}],"sn":"OnKunaiWall","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":2,"n":"OnPlayerFly","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0}],"sn":"OnPlayerFly","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":2,"n":"OnTeleport","t":8,"pi":[{"n":"from","pt":$n[1].Vector2,"ps":0},{"n":"to","pt":$n[1].Vector2,"ps":1}],"sn":"OnTeleport","rt":$n[0].Void,"p":[$n[1].Vector2,$n[1].Vector2]},{"a":2,"n":"OnThrow","t":8,"sn":"OnThrow","rt":$n[0].Void},{"a":2,"n":"PointerDown","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0}],"sn":"PointerDown","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":2,"n":"PointerDrag","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0}],"sn":"PointerDrag","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":2,"n":"PointerUp","t":8,"sn":"PointerUp","rt":$n[0].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"WinStage","t":8,"sn":"WinStage","rt":$n[2].IEnumerator},{"a":2,"n":"Mechanic","t":16,"rt":PlayMechanic,"g":{"a":2,"n":"get_Mechanic","t":8,"rt":PlayMechanic,"fg":"Mechanic","box":function ($v) { return Bridge.box($v, PlayMechanic, System.Enum.toStringFn(PlayMechanic));}},"fn":"Mechanic"},{"a":2,"n":"Room","t":16,"rt":Stage,"g":{"a":2,"n":"get_Room","t":8,"rt":Stage,"fg":"Room"},"fn":"Room"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"aimTimeScale","t":4,"rt":$n[0].Single,"sn":"aimTimeScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cameraRig","t":4,"rt":CameraRig,"sn":"cameraRig"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"confettiDelay","t":4,"rt":$n[0].Single,"sn":"confettiDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"doubleText","t":4,"rt":PopIn,"sn":"doubleText"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"fx","t":4,"rt":FxController,"sn":"fx"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"headshotText","t":4,"rt":PopIn,"sn":"headshotText"},{"at":[new UnityEngine.TooltipAttribute("Idle seconds before the hand shows again."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hintDelay","t":4,"rt":$n[0].Single,"sn":"hintDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"holding","t":4,"rt":$n[0].Boolean,"sn":"holding","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"idle","t":4,"rt":$n[0].Single,"sn":"idle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"index","t":4,"rt":$n[0].Int32,"sn":"index","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"killSlowTime","t":4,"rt":$n[0].Single,"sn":"killSlowTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"killTimeScale","t":4,"rt":$n[0].Single,"sn":"killTimeScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"library","t":4,"rt":CharacterLibrary,"sn":"library"},{"at":[new UnityEngine.TooltipAttribute("Drag that gives the longest arrow, in screen heights."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"longDrag","t":4,"rt":$n[0].Single,"sn":"longDrag","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"luna","t":4,"rt":LunaController,"sn":"luna"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"masterText","t":4,"rt":PopIn,"sn":"masterText"},{"at":[new UnityEngine.TooltipAttribute("Shortest drag, in screen heights."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"minDrag","t":4,"rt":$n[0].Single,"sn":"minDrag","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"player","t":4,"rt":Player,"sn":"player"},{"a":1,"n":"playing","t":4,"rt":$n[0].Boolean,"sn":"playing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"retryPanel","t":4,"rt":RetryPanel,"sn":"retryPanel"},{"a":1,"n":"slow","t":4,"rt":$n[0].Single,"sn":"slow","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"sound","t":4,"rt":AudioController,"sn":"sound"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"stages","t":4,"rt":System.Array.type(Stage),"sn":"stages"},{"a":1,"n":"startPoint","t":4,"rt":$n[1].Vector2,"sn":"startPoint"},{"at":[new UnityEngine.TooltipAttribute("Kunai only: idle seconds before the hand taps on the thrown kunai."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"tapHintDelay","t":4,"rt":$n[0].Single,"sn":"tapHintDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"timer","t":4,"rt":TimerView,"sn":"timer"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"tutorial","t":4,"rt":Tutorial,"sn":"tutorial"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"winDelay","t":4,"rt":$n[0].Single,"sn":"winDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"wipe","t":4,"rt":Wipe,"sn":"wipe"}]}; }, $n);
    /*GameController end.*/

    /*Barrel start.*/
    $m("Barrel", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Explode","t":8,"sn":"Explode","rt":$n[0].Void},{"a":2,"n":"Init","t":8,"pi":[{"n":"owner","pt":GameController,"ps":0},{"n":"room","pt":Stage,"ps":1}],"sn":"Init","rt":$n[0].Void,"p":[GameController,Stage]},{"a":2,"n":"Light","t":8,"pi":[{"n":"delay","pt":$n[0].Single,"ps":0}],"sn":"Light","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"Active","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Active","t":8,"rt":$n[0].Boolean,"fg":"Active","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"Active"},{"a":2,"n":"Center","t":16,"rt":$n[1].Vector2,"g":{"a":2,"n":"get_Center","t":8,"rt":$n[1].Vector2,"fg":"Center"},"fn":"Center"},{"a":2,"n":"Half","t":16,"rt":$n[1].Vector2,"g":{"a":2,"n":"get_Half","t":8,"rt":$n[1].Vector2,"fg":"Half"},"fn":"Half"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"chainDelay","t":4,"rt":$n[0].Single,"sn":"chainDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"fuse","t":4,"rt":$n[0].Single,"sn":"fuse","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"game","t":4,"rt":GameController,"sn":"game"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"half","t":4,"rt":$n[1].Vector2,"sn":"half"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"radius","t":4,"rt":$n[0].Single,"sn":"radius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"stage","t":4,"rt":Stage,"sn":"stage"}]}; }, $n);
    /*Barrel end.*/

    /*Block start.*/
    $m("Block", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Center","t":16,"rt":$n[1].Vector2,"g":{"a":2,"n":"get_Center","t":8,"rt":$n[1].Vector2,"fg":"Center"},"fn":"Center"},{"a":2,"n":"Half","t":16,"rt":$n[1].Vector2,"g":{"a":2,"n":"get_Half","t":8,"rt":$n[1].Vector2,"fg":"Half"},"fn":"Half"}]}; }, $n);
    /*Block end.*/

    /*Bob start.*/
    $m("Bob", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"offset","t":4,"rt":$n[1].Vector3,"sn":"offset"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"speed","t":4,"rt":$n[0].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"start","t":4,"rt":$n[1].Vector3,"sn":"start"}]}; }, $n);
    /*Bob end.*/

    /*CameraRig start.*/
    $m("CameraRig", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":2,"n":"Shake","t":8,"pi":[{"n":"power","pt":$n[0].Single,"ps":0}],"sn":"Shake","rt":$n[0].Void,"p":[$n[0].Single]},{"a":2,"n":"Snap","t":8,"pi":[{"n":"stage","pt":Stage,"ps":0}],"sn":"Snap","rt":$n[0].Void,"p":[Stage]},{"a":1,"n":"Wanted","t":8,"sn":"Wanted","rt":$n[0].Single,"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"SpaceAboveRoom","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_SpaceAboveRoom","t":8,"rt":$n[0].Single,"fg":"SpaceAboveRoom","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"SpaceAboveRoom"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cam","t":4,"rt":$n[1].Camera,"sn":"cam"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"follow","t":4,"rt":$n[0].Single,"sn":"follow","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"lookUp","t":4,"rt":$n[0].Single,"sn":"lookUp","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Wall visible over the ceiling, part of the screen height."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"marginAbove","t":4,"rt":$n[0].Single,"sn":"marginAbove","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Wall visible under the floor, part of the screen height."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"marginBelow","t":4,"rt":$n[0].Single,"sn":"marginBelow","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"room","t":4,"rt":Stage,"sn":"room"},{"a":1,"n":"shake","t":4,"rt":$n[0].Single,"sn":"shake","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"target","t":4,"rt":$n[1].Transform,"sn":"target"},{"a":1,"n":"y","t":4,"rt":$n[0].Single,"sn":"y","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*CameraRig end.*/

    /*CharacterLibrary start.*/
    $m("CharacterLibrary", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Create","t":8,"pi":[{"n":"skin","pt":CharacterSkin,"ps":0},{"n":"parent","pt":$n[1].Transform,"ps":1}],"sn":"Create","rt":CharacterView,"p":[CharacterSkin,$n[1].Transform]},{"a":2,"n":"IconOf","t":8,"pi":[{"n":"skin","pt":CharacterSkin,"ps":0}],"sn":"IconOf","rt":$n[1].Sprite,"p":[CharacterSkin]},{"at":[new UnityEngine.TooltipAttribute("Same order as Prefabs. Kept here: Luna can not read the fields of a prefab before it is instantiated."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"icons","t":4,"rt":System.Array.type(UnityEngine.Sprite),"sn":"icons"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"prefabs","t":4,"rt":System.Array.type(CharacterView),"sn":"prefabs"}]}; }, $n);
    /*CharacterLibrary end.*/

    /*CharacterView start.*/
    $m("CharacterView", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"SetPose","t":8,"pi":[{"n":"pose","pt":CharacterPose,"ps":0}],"sn":"SetPose","rt":$n[0].Void,"p":[CharacterPose]},{"a":2,"n":"SetTint","t":8,"pi":[{"n":"tint","pt":$n[1].Color,"ps":0}],"sn":"SetTint","rt":$n[0].Void,"p":[$n[1].Color]},{"a":2,"n":"StopAnimation","t":8,"sn":"StopAnimation","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"animator","t":4,"rt":$n[1].Animator,"sn":"animator"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"body","t":4,"rt":$n[1].SkinnedMeshRenderer,"sn":"body"},{"at":[new UnityEngine.TooltipAttribute("Human rig: has every pose. Monsters only have Idle."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hasPoses","t":4,"rt":$n[0].Boolean,"sn":"hasPoses","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*CharacterView end.*/

    /*Enemy start.*/
    $m("Enemy", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Init","t":8,"pi":[{"n":"game","pt":GameController,"ps":0},{"n":"owner","pt":Stage,"ps":1}],"sn":"Init","rt":$n[0].Void,"p":[GameController,Stage]},{"a":2,"n":"Kill","t":8,"pi":[{"n":"direction","pt":$n[1].Vector2,"ps":0},{"n":"blast","pt":$n[0].Boolean,"ps":1}],"sn":"Kill","rt":$n[0].Void,"p":[$n[1].Vector2,$n[0].Boolean]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"Alive","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Alive","t":8,"rt":$n[0].Boolean,"fg":"Alive","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":1,"n":"set_Alive","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"Alive"},"fn":"Alive"},{"a":2,"n":"Center","t":16,"rt":$n[1].Vector2,"g":{"a":2,"n":"get_Center","t":8,"rt":$n[1].Vector2,"fg":"Center"},"fn":"Center"},{"a":2,"n":"Half","t":16,"rt":$n[1].Vector2,"g":{"a":2,"n":"get_Half","t":8,"rt":$n[1].Vector2,"fg":"Half"},"fn":"Half"},{"a":2,"n":"Pivot","t":16,"rt":$n[1].Transform,"g":{"a":2,"n":"get_Pivot","t":8,"rt":$n[1].Transform,"fg":"Pivot"},"fn":"Pivot"},{"a":1,"n":"deadTime","t":4,"rt":$n[0].Single,"sn":"deadTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"deadTint","t":4,"rt":$n[1].Color,"sn":"deadTint"},{"a":1,"n":"fallSide","t":4,"rt":$n[0].Single,"sn":"fallSide","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"feet","t":4,"rt":$n[1].Transform,"sn":"feet"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"gravity","t":4,"rt":$n[0].Single,"sn":"gravity","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"half","t":4,"rt":$n[1].Vector2,"sn":"half"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hitTint","t":4,"rt":$n[1].Color,"sn":"hitTint"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"lieTime","t":4,"rt":$n[0].Single,"sn":"lieTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Pivot at the centre of the body; the skin is created under Feet."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pivot","t":4,"rt":$n[1].Transform,"sn":"pivot"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"slot","t":4,"rt":CharacterSlot,"sn":"slot","box":function ($v) { return Bridge.box($v, CharacterSlot, System.Enum.toStringFn(CharacterSlot));}},{"a":1,"n":"stage","t":4,"rt":Stage,"sn":"stage"},{"at":[new UnityEngine.TooltipAttribute("Stands hit for a moment, then falls over."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"standTime","t":4,"rt":$n[0].Single,"sn":"standTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"velocity","t":4,"rt":$n[1].Vector2,"sn":"velocity"},{"a":1,"n":"view","t":4,"rt":CharacterView,"sn":"view"},{"a":1,"backing":true,"n":"<Alive>k__BackingField","t":4,"rt":$n[0].Boolean,"sn":"Alive","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*Enemy end.*/

    /*FxController start.*/
    $m("FxController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Confetti","t":8,"sn":"Confetti","rt":$n[0].Void},{"a":2,"n":"Dust","t":8,"pi":[{"n":"p","pt":$n[1].Vector2,"ps":0}],"sn":"Dust","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":2,"n":"Explosion","t":8,"pi":[{"n":"p","pt":$n[1].Vector2,"ps":0}],"sn":"Explosion","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":2,"n":"Hit","t":8,"pi":[{"n":"p","pt":$n[1].Vector2,"ps":0}],"sn":"Hit","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":1,"n":"Play","is":true,"t":8,"pi":[{"n":"list","pt":System.Array.type(UnityEngine.ParticleSystem),"ps":0},{"n":"i","pt":$n[0].Int32,"ps":1},{"n":"p","pt":$n[1].Vector2,"ps":2}],"sn":"Play","rt":$n[0].Int32,"p":[System.Array.type(UnityEngine.ParticleSystem),$n[0].Int32,$n[1].Vector2],"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"Smoke","t":8,"pi":[{"n":"p","pt":$n[1].Vector2,"ps":0}],"sn":"Smoke","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":2,"n":"Soul","t":8,"pi":[{"n":"p","pt":$n[1].Vector2,"ps":0}],"sn":"Soul","rt":$n[0].Void,"p":[$n[1].Vector2]},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"confetti","t":4,"rt":System.Array.type(UnityEngine.ParticleSystem),"sn":"confetti"},{"a":1,"n":"dustIndex","t":4,"rt":$n[0].Int32,"sn":"dustIndex","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"dusts","t":4,"rt":System.Array.type(UnityEngine.ParticleSystem),"sn":"dusts"},{"a":1,"n":"explosionIndex","t":4,"rt":$n[0].Int32,"sn":"explosionIndex","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"explosions","t":4,"rt":System.Array.type(UnityEngine.ParticleSystem),"sn":"explosions"},{"a":1,"n":"hitIndex","t":4,"rt":$n[0].Int32,"sn":"hitIndex","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hits","t":4,"rt":System.Array.type(UnityEngine.ParticleSystem),"sn":"hits"},{"a":1,"n":"smokeIndex","t":4,"rt":$n[0].Int32,"sn":"smokeIndex","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"smokes","t":4,"rt":System.Array.type(UnityEngine.ParticleSystem),"sn":"smokes"},{"a":1,"n":"soulIndex","t":4,"rt":$n[0].Int32,"sn":"soulIndex","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.TooltipAttribute("Purple smoke of a killed enemy."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"souls","t":4,"rt":System.Array.type(UnityEngine.ParticleSystem),"sn":"souls"}]}; }, $n);
    /*FxController end.*/

    /*PlayMechanic start.*/
    $m("PlayMechanic", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Kick","is":true,"t":4,"rt":PlayMechanic,"sn":"Kick","box":function ($v) { return Bridge.box($v, PlayMechanic, System.Enum.toStringFn(PlayMechanic));}},{"a":2,"n":"Kunai","is":true,"t":4,"rt":PlayMechanic,"sn":"Kunai","box":function ($v) { return Bridge.box($v, PlayMechanic, System.Enum.toStringFn(PlayMechanic));}}]}; }, $n);
    /*PlayMechanic end.*/

    /*StoreStage start.*/
    $m("StoreStage", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Stage1","is":true,"t":4,"rt":StoreStage,"sn":"Stage1","box":function ($v) { return Bridge.box($v, StoreStage, System.Enum.toStringFn(StoreStage));}},{"a":2,"n":"Stage2","is":true,"t":4,"rt":StoreStage,"sn":"Stage2","box":function ($v) { return Bridge.box($v, StoreStage, System.Enum.toStringFn(StoreStage));}},{"a":2,"n":"Stage3","is":true,"t":4,"rt":StoreStage,"sn":"Stage3","box":function ($v) { return Bridge.box($v, StoreStage, System.Enum.toStringFn(StoreStage));}}]}; }, $n);
    /*StoreStage end.*/

    /*CharacterSlot start.*/
    $m("CharacterSlot", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Boss","is":true,"t":4,"rt":CharacterSlot,"sn":"Boss","box":function ($v) { return Bridge.box($v, CharacterSlot, System.Enum.toStringFn(CharacterSlot));}},{"a":2,"n":"Player","is":true,"t":4,"rt":CharacterSlot,"sn":"Player","box":function ($v) { return Bridge.box($v, CharacterSlot, System.Enum.toStringFn(CharacterSlot));}},{"a":2,"n":"Stage1","is":true,"t":4,"rt":CharacterSlot,"sn":"Stage1","box":function ($v) { return Bridge.box($v, CharacterSlot, System.Enum.toStringFn(CharacterSlot));}},{"a":2,"n":"Stage2Bottom","is":true,"t":4,"rt":CharacterSlot,"sn":"Stage2Bottom","box":function ($v) { return Bridge.box($v, CharacterSlot, System.Enum.toStringFn(CharacterSlot));}},{"a":2,"n":"Stage2Top","is":true,"t":4,"rt":CharacterSlot,"sn":"Stage2Top","box":function ($v) { return Bridge.box($v, CharacterSlot, System.Enum.toStringFn(CharacterSlot));}}]}; }, $n);
    /*CharacterSlot end.*/

    /*PlayerSkin start.*/
    $m("PlayerSkin", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Argentina","is":true,"t":4,"rt":PlayerSkin,"sn":"Argentina","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"BatMan","is":true,"t":4,"rt":PlayerSkin,"sn":"BatMan","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Dream","is":true,"t":4,"rt":PlayerSkin,"sn":"Dream","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Portugal","is":true,"t":4,"rt":PlayerSkin,"sn":"Portugal","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"SpiderMan","is":true,"t":4,"rt":PlayerSkin,"sn":"SpiderMan","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit550","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit550","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit552","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit552","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit564","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit564","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit566","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit566","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit567","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit567","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit616","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit616","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit634","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit634","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit635","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit635","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit660","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit660","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit664","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit664","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit679","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit679","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit694","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit694","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit714","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit714","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit715","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit715","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit720","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit720","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit733","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit733","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit737","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit737","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit742","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit742","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit751","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit751","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit767","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit767","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit771","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit771","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit778","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit778","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit792","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit792","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit796","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit796","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit798","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit798","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit799","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit799","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit801","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit801","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit815","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit815","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit819","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit819","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit837","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit837","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit838","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit838","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit922","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit922","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit930","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit930","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"a":2,"n":"Suit950","is":true,"t":4,"rt":PlayerSkin,"sn":"Suit950","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}}]}; }, $n);
    /*PlayerSkin end.*/

    /*CharacterSkin start.*/
    $m("CharacterSkin", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Argentina","is":true,"t":4,"rt":CharacterSkin,"sn":"Argentina","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"BatMan","is":true,"t":4,"rt":CharacterSkin,"sn":"BatMan","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Creeper","is":true,"t":4,"rt":CharacterSkin,"sn":"Creeper","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Dragon","is":true,"t":4,"rt":CharacterSkin,"sn":"Dragon","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Dream","is":true,"t":4,"rt":CharacterSkin,"sn":"Dream","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Piglin","is":true,"t":4,"rt":CharacterSkin,"sn":"Piglin","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Portugal","is":true,"t":4,"rt":CharacterSkin,"sn":"Portugal","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Skeleton","is":true,"t":4,"rt":CharacterSkin,"sn":"Skeleton","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"SpiderMan","is":true,"t":4,"rt":CharacterSkin,"sn":"SpiderMan","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit550","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit550","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit552","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit552","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit564","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit564","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit566","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit566","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit567","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit567","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit616","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit616","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit634","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit634","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit635","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit635","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit660","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit660","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit664","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit664","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit679","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit679","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit694","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit694","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit714","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit714","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit715","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit715","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit720","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit720","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit733","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit733","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit737","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit737","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit742","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit742","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit751","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit751","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit767","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit767","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit771","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit771","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit778","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit778","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit792","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit792","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit796","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit796","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit798","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit798","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit799","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit799","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit801","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit801","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit815","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit815","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit819","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit819","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit837","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit837","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit838","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit838","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit922","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit922","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit930","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit930","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Suit950","is":true,"t":4,"rt":CharacterSkin,"sn":"Suit950","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"Zombie","is":true,"t":4,"rt":CharacterSkin,"sn":"Zombie","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}}]}; }, $n);
    /*CharacterSkin end.*/

    /*CharacterPose start.*/
    $m("CharacterPose", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Air","is":true,"t":4,"rt":CharacterPose,"sn":"Air","box":function ($v) { return Bridge.box($v, CharacterPose, System.Enum.toStringFn(CharacterPose));}},{"a":2,"n":"Ceil","is":true,"t":4,"rt":CharacterPose,"sn":"Ceil","box":function ($v) { return Bridge.box($v, CharacterPose, System.Enum.toStringFn(CharacterPose));}},{"a":2,"n":"Idle","is":true,"t":4,"rt":CharacterPose,"sn":"Idle","box":function ($v) { return Bridge.box($v, CharacterPose, System.Enum.toStringFn(CharacterPose));}},{"a":2,"n":"Kick","is":true,"t":4,"rt":CharacterPose,"sn":"Kick","box":function ($v) { return Bridge.box($v, CharacterPose, System.Enum.toStringFn(CharacterPose));}},{"a":2,"n":"Land","is":true,"t":4,"rt":CharacterPose,"sn":"Land","box":function ($v) { return Bridge.box($v, CharacterPose, System.Enum.toStringFn(CharacterPose));}},{"a":2,"n":"Throw","is":true,"t":4,"rt":CharacterPose,"sn":"Throw","box":function ($v) { return Bridge.box($v, CharacterPose, System.Enum.toStringFn(CharacterPose));}},{"a":2,"n":"Wall","is":true,"t":4,"rt":CharacterPose,"sn":"Wall","box":function ($v) { return Bridge.box($v, CharacterPose, System.Enum.toStringFn(CharacterPose));}},{"a":2,"n":"Win","is":true,"t":4,"rt":CharacterPose,"sn":"Win","box":function ($v) { return Bridge.box($v, CharacterPose, System.Enum.toStringFn(CharacterPose));}}]}; }, $n);
    /*CharacterPose end.*/

    /*InputZone start.*/
    $m("InputZone", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"OnDrag","t":8,"pi":[{"n":"data","pt":$n[3].PointerEventData,"ps":0}],"sn":"OnDrag","rt":$n[0].Void,"p":[$n[3].PointerEventData]},{"a":2,"n":"OnPointerDown","t":8,"pi":[{"n":"data","pt":$n[3].PointerEventData,"ps":0}],"sn":"OnPointerDown","rt":$n[0].Void,"p":[$n[3].PointerEventData]},{"a":2,"n":"OnPointerUp","t":8,"pi":[{"n":"data","pt":$n[3].PointerEventData,"ps":0}],"sn":"OnPointerUp","rt":$n[0].Void,"p":[$n[3].PointerEventData]},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"game","t":4,"rt":GameController,"sn":"game"}]}; }, $n);
    /*InputZone end.*/

    /*Kunai start.*/
    $m("Kunai", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Aim","t":8,"sn":"Aim","rt":$n[0].Void},{"a":2,"n":"Hide","t":8,"sn":"Hide","rt":$n[0].Void},{"a":1,"n":"HitTargets","t":8,"pi":[{"n":"from","pt":$n[1].Vector2,"ps":0},{"n":"to","pt":$n[1].Vector2,"ps":1}],"sn":"HitTargets","rt":$n[0].Boolean,"p":[$n[1].Vector2,$n[1].Vector2],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"Init","t":8,"pi":[{"n":"owner","pt":GameController,"ps":0}],"sn":"Init","rt":$n[0].Void,"p":[GameController]},{"a":2,"n":"Throw","t":8,"pi":[{"n":"from","pt":$n[1].Vector2,"ps":0},{"n":"direction","pt":$n[1].Vector2,"ps":1}],"sn":"Throw","rt":$n[0].Void,"p":[$n[1].Vector2,$n[1].Vector2]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"IsOut","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsOut","t":8,"rt":$n[0].Boolean,"fg":"IsOut","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":1,"n":"set_IsOut","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"IsOut"},"fn":"IsOut"},{"a":2,"n":"Position","t":16,"rt":$n[1].Vector2,"g":{"a":2,"n":"get_Position","t":8,"rt":$n[1].Vector2,"fg":"Position"},"fn":"Position"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bounce","t":4,"rt":$n[0].Single,"sn":"bounce","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"bounced","t":4,"rt":$n[0].Boolean,"sn":"bounced","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"game","t":4,"rt":GameController,"sn":"game"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"gravity","t":4,"rt":$n[0].Single,"sn":"gravity","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hitRadius","t":4,"rt":$n[0].Single,"sn":"hitRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"radius","t":4,"rt":$n[0].Single,"sn":"radius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"resting","t":4,"rt":$n[0].Boolean,"sn":"resting","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"speed","t":4,"rt":$n[0].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"spin","t":4,"rt":$n[0].Single,"sn":"spin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"sprite","t":4,"rt":$n[1].SpriteRenderer,"sn":"sprite"},{"a":1,"n":"stickPoint","t":4,"rt":$n[1].Vector3,"sn":"stickPoint"},{"a":1,"n":"stickRotation","t":4,"rt":$n[1].Quaternion,"sn":"stickRotation"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"trail","t":4,"rt":$n[1].ParticleSystem,"sn":"trail"},{"a":1,"n":"velocity","t":4,"rt":$n[1].Vector2,"sn":"velocity"},{"a":1,"n":"victim","t":4,"rt":Enemy,"sn":"victim"},{"a":1,"backing":true,"n":"<IsOut>k__BackingField","t":4,"rt":$n[0].Boolean,"sn":"IsOut","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*Kunai end.*/

    /*Player start.*/
    $m("Player", function () { return {"nested":[Player.Motion],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Aim","t":8,"pi":[{"n":"direction","pt":$n[1].Vector2,"ps":0},{"n":"power","pt":$n[0].Single,"ps":1}],"sn":"Aim","rt":$n[0].Void,"p":[$n[1].Vector2,$n[0].Single]},{"a":1,"n":"ApplyView","t":8,"pi":[{"n":"k","pt":$n[0].Single,"ps":0}],"sn":"ApplyView","rt":$n[0].Void,"p":[$n[0].Single]},{"a":2,"n":"CancelAim","t":8,"sn":"CancelAim","rt":$n[0].Void},{"a":1,"n":"DrawWeb","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"DrawWeb","rt":$n[0].Void,"p":[$n[0].Single]},{"a":2,"n":"Init","t":8,"pi":[{"n":"owner","pt":GameController,"ps":0}],"sn":"Init","rt":$n[0].Void,"p":[GameController]},{"a":1,"n":"Land","t":8,"sn":"Land","rt":$n[0].Void},{"a":2,"n":"Place","t":8,"pi":[{"n":"position","pt":$n[1].Vector2,"ps":0}],"sn":"Place","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":1,"n":"PointArrow","t":8,"pi":[{"n":"direction","pt":$n[1].Vector2,"ps":0},{"n":"power","pt":$n[0].Single,"ps":1}],"sn":"PointArrow","rt":$n[0].Void,"p":[$n[1].Vector2,$n[0].Single]},{"a":2,"n":"PointerDown","t":8,"sn":"PointerDown","rt":$n[0].Void},{"a":2,"n":"Release","t":8,"sn":"Release","rt":$n[0].Void},{"a":1,"n":"SetMotion","t":8,"pi":[{"n":"next","pt":Player.Motion,"ps":0},{"n":"pose","pt":CharacterPose,"ps":1}],"sn":"SetMotion","rt":$n[0].Void,"p":[Player.Motion,CharacterPose]},{"a":1,"n":"SetPosition","t":8,"pi":[{"n":"p","pt":$n[1].Vector2,"ps":0}],"sn":"SetPosition","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":1,"n":"ShowArrow","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0}],"sn":"ShowArrow","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"Strike","t":8,"sn":"Strike","rt":$n[0].Void},{"a":1,"n":"TickAir","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"TickAir","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"TickFly","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"TickFly","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"Win","t":8,"sn":"Win","rt":$n[0].Void},{"a":2,"n":"InAir","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_InAir","t":8,"rt":$n[0].Boolean,"fg":"InAir","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"InAir"},{"a":1,"n":"KunaiMode","t":16,"rt":$n[0].Boolean,"g":{"a":1,"n":"get_KunaiMode","t":8,"rt":$n[0].Boolean,"fg":"KunaiMode","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"KunaiMode"},{"a":2,"n":"KunaiOut","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_KunaiOut","t":8,"rt":$n[0].Boolean,"fg":"KunaiOut","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"KunaiOut"},{"a":2,"n":"KunaiPosition","t":16,"rt":$n[1].Vector2,"g":{"a":2,"n":"get_KunaiPosition","t":8,"rt":$n[1].Vector2,"fg":"KunaiPosition"},"fn":"KunaiPosition"},{"a":2,"n":"Position","t":16,"rt":$n[1].Vector2,"g":{"a":2,"n":"get_Position","t":8,"rt":$n[1].Vector2,"fg":"Position"},"fn":"Position"},{"a":2,"n":"Resting","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Resting","t":8,"rt":$n[0].Boolean,"fg":"Resting","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"Resting"},{"a":1,"n":"aim","t":4,"rt":$n[1].Vector2,"sn":"aim"},{"a":1,"n":"aiming","t":4,"rt":$n[0].Boolean,"sn":"aiming","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"arrow","t":4,"rt":$n[1].Transform,"sn":"arrow"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"arrowDistance","t":4,"rt":$n[0].Single,"sn":"arrowDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"arrowScale","t":4,"rt":$n[1].Vector3,"sn":"arrowScale"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"arrowSprite","t":4,"rt":$n[1].SpriteRenderer,"sn":"arrowSprite"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"ceilOffset","t":4,"rt":$n[0].Single,"sn":"ceilOffset","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"ceiling","t":4,"rt":$n[0].Boolean,"sn":"ceiling","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"dragged","t":4,"rt":$n[0].Boolean,"sn":"dragged","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.TooltipAttribute("Feet of the skin, child of View Root."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"feet","t":4,"rt":$n[1].Transform,"sn":"feet"},{"a":1,"n":"flyDirection","t":4,"rt":$n[1].Vector2,"sn":"flyDirection"},{"a":1,"n":"flyFrom","t":4,"rt":$n[1].Vector2,"sn":"flyFrom"},{"a":1,"n":"flyTo","t":4,"rt":$n[1].Vector2,"sn":"flyTo"},{"a":1,"n":"game","t":4,"rt":GameController,"sn":"game"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"gravity","t":4,"rt":$n[0].Single,"sn":"gravity","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"half","t":4,"rt":$n[1].Vector2,"sn":"half"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"heldKunai","t":4,"rt":$n[1].SpriteRenderer,"sn":"heldKunai"},{"at":[new UnityEngine.TooltipAttribute("Smaller box while flying feet first, so edges do not catch."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"kickHalf","t":4,"rt":$n[1].Vector2,"sn":"kickHalf"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"kickOffset","t":4,"rt":$n[0].Single,"sn":"kickOffset","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Extra reach of the kick when it stops on a wall or an edge."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"kickReach","t":4,"rt":$n[0].Single,"sn":"kickReach","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"kickSpeed","t":4,"rt":$n[0].Single,"sn":"kickSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"kunai","t":4,"rt":Kunai,"sn":"kunai"},{"a":1,"n":"motion","t":4,"rt":Player.Motion,"sn":"motion","box":function ($v) { return Bridge.box($v, Player.Motion, System.Enum.toStringFn(Player.Motion));}},{"a":1,"n":"poseTimer","t":4,"rt":$n[0].Single,"sn":"poseTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"reach","t":4,"rt":$n[0].Single,"sn":"reach","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"side","t":4,"rt":$n[0].Single,"sn":"side","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Height of the feet under the centre for each group of poses."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"standOffset","t":4,"rt":$n[0].Single,"sn":"standOffset","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"tilt","t":4,"rt":$n[0].Single,"sn":"tilt","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"velocity","t":4,"rt":$n[1].Vector2,"sn":"velocity"},{"a":1,"n":"view","t":4,"rt":CharacterView,"sn":"view"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"viewRoot","t":4,"rt":$n[1].Transform,"sn":"viewRoot"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"web","t":4,"rt":$n[1].SpriteRenderer,"sn":"web"},{"a":1,"n":"webTimer","t":4,"rt":$n[0].Single,"sn":"webTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"yaw","t":4,"rt":$n[0].Single,"sn":"yaw","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*Player end.*/

    /*Player+Motion start.*/
    $m("Player.Motion", function () { return {"td":Player,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Air","is":true,"t":4,"rt":Player.Motion,"sn":"Air","box":function ($v) { return Bridge.box($v, Player.Motion, System.Enum.toStringFn(Player.Motion));}},{"a":2,"n":"Cling","is":true,"t":4,"rt":Player.Motion,"sn":"Cling","box":function ($v) { return Bridge.box($v, Player.Motion, System.Enum.toStringFn(Player.Motion));}},{"a":2,"n":"Fly","is":true,"t":4,"rt":Player.Motion,"sn":"Fly","box":function ($v) { return Bridge.box($v, Player.Motion, System.Enum.toStringFn(Player.Motion));}},{"a":2,"n":"Ground","is":true,"t":4,"rt":Player.Motion,"sn":"Ground","box":function ($v) { return Bridge.box($v, Player.Motion, System.Enum.toStringFn(Player.Motion));}}]}; }, $n);
    /*Player+Motion end.*/

    /*PopIn start.*/
    $m("PopIn", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Hide","t":8,"sn":"Hide","rt":$n[0].Void},{"a":2,"n":"Show","t":8,"sn":"Show","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pulse","t":4,"rt":$n[0].Single,"sn":"pulse","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pulseSpeed","t":4,"rt":$n[0].Single,"sn":"pulseSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Shrinks away after this many seconds, 0 = stays."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"stay","t":4,"rt":$n[0].Single,"sn":"stay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"t","t":4,"rt":$n[0].Single,"sn":"t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"time","t":4,"rt":$n[0].Single,"sn":"time","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*PopIn end.*/

    /*RetryPanel start.*/
    $m("RetryPanel", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Init","t":8,"pi":[{"n":"luna","pt":LunaController,"ps":0},{"n":"library","pt":CharacterLibrary,"ps":1}],"sn":"Init","rt":$n[0].Void,"p":[LunaController,CharacterLibrary]},{"a":1,"n":"Play","t":8,"pi":[{"n":"stage","pt":$n[0].Int32,"ps":0}],"sn":"Play","rt":$n[2].IEnumerator,"p":[$n[0].Int32]},{"a":2,"n":"Show","t":8,"pi":[{"n":"stage","pt":$n[0].Int32,"ps":0}],"sn":"Show","rt":$n[0].Void,"p":[$n[0].Int32]},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cards","t":4,"rt":System.Array.type(StageCard),"sn":"cards"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cardsRoot","t":4,"rt":$n[1].GameObject,"sn":"cardsRoot"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"content","t":4,"rt":$n[1].GameObject,"sn":"content"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"defeat","t":4,"rt":PopIn,"sn":"defeat"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"defeatIcon","t":4,"rt":$n[4].Image,"sn":"defeatIcon"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"defeatTime","t":4,"rt":$n[0].Single,"sn":"defeatTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"selectDelay","t":4,"rt":$n[0].Single,"sn":"selectDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*RetryPanel end.*/

    /*Stage start.*/
    $m("Stage", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"AliveCount","t":8,"sn":"AliveCount","rt":$n[0].Int32,"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"Cast","t":8,"pi":[{"n":"from","pt":$n[1].Vector2,"ps":0},{"n":"delta","pt":$n[1].Vector2,"ps":1},{"n":"half","pt":$n[1].Vector2,"ps":2},{"n":"t","out":true,"pt":$n[0].Single,"ps":3},{"n":"normal","out":true,"pt":$n[1].Vector2,"ps":4}],"sn":"Cast","rt":$n[0].Boolean,"p":[$n[1].Vector2,$n[1].Vector2,$n[1].Vector2,$n[0].Single,$n[1].Vector2],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"CastBlock","is":true,"t":8,"pi":[{"n":"from","pt":$n[1].Vector2,"ps":0},{"n":"delta","pt":$n[1].Vector2,"ps":1},{"n":"center","pt":$n[1].Vector2,"ps":2},{"n":"half","pt":$n[1].Vector2,"ps":3},{"n":"t","out":true,"pt":$n[0].Single,"ps":4},{"n":"normal","out":true,"pt":$n[1].Vector2,"ps":5}],"sn":"CastBlock","rt":$n[0].Boolean,"p":[$n[1].Vector2,$n[1].Vector2,$n[1].Vector2,$n[1].Vector2,$n[0].Single,$n[1].Vector2],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"FitBox","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0},{"n":"half","pt":$n[1].Vector2,"ps":1}],"sn":"FitBox","rt":$n[1].Vector2,"p":[$n[1].Vector2,$n[1].Vector2]},{"a":2,"n":"GuideEnemy","t":8,"pi":[{"n":"i","pt":$n[0].Int32,"ps":0}],"sn":"GuideEnemy","rt":Enemy,"p":[$n[0].Int32]},{"a":2,"n":"GuidePoint","t":8,"pi":[{"n":"i","pt":$n[0].Int32,"ps":0}],"sn":"GuidePoint","rt":$n[1].Vector2,"p":[$n[0].Int32]},{"a":2,"n":"Init","t":8,"pi":[{"n":"game","pt":GameController,"ps":0}],"sn":"Init","rt":$n[0].Void,"p":[GameController]},{"a":2,"n":"Overlap","is":true,"t":8,"pi":[{"n":"a","pt":$n[1].Vector2,"ps":0},{"n":"halfA","pt":$n[1].Vector2,"ps":1},{"n":"b","pt":$n[1].Vector2,"ps":2},{"n":"halfB","pt":$n[1].Vector2,"ps":3}],"sn":"Overlap","rt":$n[0].Boolean,"p":[$n[1].Vector2,$n[1].Vector2,$n[1].Vector2,$n[1].Vector2],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"Slide","t":8,"pi":[{"n":"position","ref":true,"pt":$n[1].Vector2,"ps":0},{"n":"velocity","ref":true,"pt":$n[1].Vector2,"ps":1},{"n":"half","pt":$n[1].Vector2,"ps":2},{"n":"dt","pt":$n[0].Single,"ps":3}],"sn":"Slide","rt":$n[0].Boolean,"p":[$n[1].Vector2,$n[1].Vector2,$n[1].Vector2,$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"Barrels","t":16,"rt":System.Array.type(Barrel),"g":{"a":2,"n":"get_Barrels","t":8,"rt":System.Array.type(Barrel),"fg":"Barrels"},"fn":"Barrels"},{"a":2,"n":"CameraColor","t":16,"rt":$n[1].Color,"g":{"a":2,"n":"get_CameraColor","t":8,"rt":$n[1].Color,"fg":"CameraColor"},"fn":"CameraColor"},{"a":2,"n":"Enemies","t":16,"rt":System.Array.type(Enemy),"g":{"a":2,"n":"get_Enemies","t":8,"rt":System.Array.type(Enemy),"fg":"Enemies"},"fn":"Enemies"},{"a":2,"n":"GuideCount","t":16,"rt":$n[0].Int32,"g":{"a":2,"n":"get_GuideCount","t":8,"rt":$n[0].Int32,"fg":"GuideCount","box":function ($v) { return Bridge.box($v, System.Int32);}},"fn":"GuideCount"},{"a":2,"n":"Height","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_Height","t":8,"rt":$n[0].Single,"fg":"Height","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"Height"},{"a":2,"n":"PlayerStart","t":16,"rt":$n[1].Vector2,"g":{"a":2,"n":"get_PlayerStart","t":8,"rt":$n[1].Vector2,"fg":"PlayerStart"},"fn":"PlayerStart"},{"a":1,"n":"Skin","is":true,"t":4,"rt":$n[0].Single,"sn":"Skin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"barrels","t":4,"rt":System.Array.type(Barrel),"sn":"barrels"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"blocks","t":4,"rt":System.Array.type(Block),"sn":"blocks"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cameraColor","t":4,"rt":$n[1].Color,"sn":"cameraColor"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"enemies","t":4,"rt":System.Array.type(Enemy),"sn":"enemies"},{"at":[new UnityEngine.TooltipAttribute("Path the red mark shows, step by step. A step with an enemy is done when it dies, else when something passes there."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"guide","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"guide"},{"at":[new UnityEngine.TooltipAttribute("Same size as Guide, empty for a wall step."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"guideEnemies","t":4,"rt":System.Array.type(Enemy),"sn":"guideEnemies"},{"at":[new UnityEngine.TooltipAttribute("Inside of the room, for the camera limits."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"height","t":4,"rt":$n[0].Single,"sn":"height","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"playerStart","t":4,"rt":$n[1].Transform,"sn":"playerStart"}]}; }, $n);
    /*Stage end.*/

    /*StageCard start.*/
    $m("StageCard", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Init","t":8,"pi":[{"n":"luna","pt":LunaController,"ps":0},{"n":"library","pt":CharacterLibrary,"ps":1}],"sn":"Init","rt":$n[0].Void,"p":[LunaController,CharacterLibrary]},{"a":2,"n":"Select","t":8,"sn":"Select","rt":$n[0].Void},{"a":2,"n":"Show","t":8,"sn":"Show","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cover","t":4,"rt":$n[1].GameObject,"sn":"cover"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"enemyIcons","t":4,"rt":System.Array.type(UnityEngine.UI.Image),"sn":"enemyIcons"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"enemySlots","t":4,"rt":System.Array.type(CharacterSlot),"sn":"enemySlots"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"playerIcon","t":4,"rt":$n[4].Image,"sn":"playerIcon"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pop","t":4,"rt":PopIn,"sn":"pop"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"selected","t":4,"rt":$n[1].GameObject,"sn":"selected"}]}; }, $n);
    /*StageCard end.*/

    /*TimerView start.*/
    $m("TimerView", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Show","t":8,"pi":[{"n":"seconds","pt":$n[0].Single,"ps":0}],"sn":"Show","rt":$n[0].Void,"p":[$n[0].Single]},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"beat","t":4,"rt":$n[1].Transform,"sn":"beat"},{"at":[new UnityEngine.TooltipAttribute("0 to 9."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"digits","t":4,"rt":System.Array.type(UnityEngine.Sprite),"sn":"digits"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"lastColor","t":4,"rt":$n[1].Color,"sn":"lastColor"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"lastSeconds","t":4,"rt":$n[0].Single,"sn":"lastSeconds","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"normalColor","t":4,"rt":$n[1].Color,"sn":"normalColor"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"ones","t":4,"rt":$n[4].Image,"sn":"ones"},{"a":1,"n":"shown","t":4,"rt":$n[0].Int32,"sn":"shown","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"tens","t":4,"rt":$n[4].Image,"sn":"tens"}]}; }, $n);
    /*TimerView end.*/

    /*Tutorial start.*/
    $m("Tutorial", function () { return {"nested":[Tutorial.HandMode],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Angle","is":true,"t":8,"pi":[{"n":"d","pt":$n[1].Vector2,"ps":0}],"sn":"Angle","rt":$n[0].Single,"p":[$n[1].Vector2],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"Begin","t":8,"pi":[{"n":"stage","pt":Stage,"ps":0},{"n":"from","pt":$n[1].Vector2,"ps":1},{"n":"withHand","pt":$n[0].Boolean,"ps":2}],"sn":"Begin","rt":$n[0].Void,"p":[Stage,$n[1].Vector2,$n[0].Boolean]},{"a":1,"n":"DrawArrow","t":8,"pi":[{"n":"from","pt":$n[1].Vector2,"ps":0},{"n":"direction","pt":$n[1].Vector2,"ps":1},{"n":"power","pt":$n[0].Single,"ps":2},{"n":"on","pt":$n[0].Boolean,"ps":3}],"sn":"DrawArrow","rt":$n[0].Void,"p":[$n[1].Vector2,$n[1].Vector2,$n[0].Single,$n[0].Boolean]},{"a":1,"n":"DrawWeb","t":8,"pi":[{"n":"from","pt":$n[1].Vector2,"ps":0},{"n":"to","pt":$n[1].Vector2,"ps":1}],"sn":"DrawWeb","rt":$n[0].Void,"p":[$n[1].Vector2,$n[1].Vector2]},{"a":2,"n":"End","t":8,"sn":"End","rt":$n[0].Void},{"a":1,"n":"Hold","is":true,"t":8,"pi":[{"n":"t","pt":$n[0].Single,"ps":0},{"n":"from","pt":$n[0].Single,"ps":1},{"n":"to","pt":$n[0].Single,"ps":2}],"sn":"Hold","rt":$n[0].Single,"p":[$n[0].Single,$n[0].Single,$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"Init","t":8,"pi":[{"n":"game","pt":GameController,"ps":0}],"sn":"Init","rt":$n[0].Void,"p":[GameController]},{"a":1,"n":"MoveHand","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0},{"n":"press","pt":$n[0].Single,"ps":1}],"sn":"MoveHand","rt":$n[0].Void,"p":[$n[1].Vector2,$n[0].Single]},{"a":1,"n":"PlaceSprite","is":true,"t":8,"pi":[{"n":"target","pt":$n[1].Transform,"ps":0},{"n":"point","pt":$n[1].Vector2,"ps":1},{"n":"angle","pt":$n[0].Single,"ps":2}],"sn":"PlaceSprite","rt":$n[0].Void,"p":[$n[1].Transform,$n[1].Vector2,$n[0].Single]},{"a":1,"n":"PlayAim","t":8,"pi":[{"n":"t","pt":$n[0].Single,"ps":0}],"sn":"PlayAim","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"PlayFull","t":8,"pi":[{"n":"t","pt":$n[0].Single,"ps":0}],"sn":"PlayFull","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"PlayKickDemo","t":8,"pi":[{"n":"t","pt":$n[0].Single,"ps":0},{"n":"wall","pt":$n[1].Vector2,"ps":1},{"n":"enemy","pt":$n[1].Vector2,"ps":2},{"n":"dir1","pt":$n[1].Vector2,"ps":3},{"n":"dir2","pt":$n[1].Vector2,"ps":4}],"sn":"PlayKickDemo","rt":$n[0].Void,"p":[$n[0].Single,$n[1].Vector2,$n[1].Vector2,$n[1].Vector2,$n[1].Vector2]},{"a":1,"n":"PlayKunaiDemo","t":8,"pi":[{"n":"t","pt":$n[0].Single,"ps":0},{"n":"wall","pt":$n[1].Vector2,"ps":1},{"n":"second","pt":$n[1].Vector2,"ps":2},{"n":"enemy","pt":$n[1].Vector2,"ps":3},{"n":"dir1","pt":$n[1].Vector2,"ps":4},{"n":"dir2","pt":$n[1].Vector2,"ps":5}],"sn":"PlayKunaiDemo","rt":$n[0].Void,"p":[$n[0].Single,$n[1].Vector2,$n[1].Vector2,$n[1].Vector2,$n[1].Vector2,$n[1].Vector2]},{"a":1,"n":"PlayMark","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"PlayMark","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"PlayTap","t":8,"pi":[{"n":"t","pt":$n[0].Single,"ps":0}],"sn":"PlayTap","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"PoseGhost","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0},{"n":"pose","pt":CharacterPose,"ps":1},{"n":"side","pt":$n[0].Single,"ps":2},{"n":"tilt","pt":$n[0].Single,"ps":3},{"n":"feet","pt":$n[0].Single,"ps":4},{"n":"size","pt":$n[0].Single,"ps":5}],"sn":"PoseGhost","rt":$n[0].Void,"p":[$n[1].Vector2,CharacterPose,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single]},{"a":2,"n":"RemindDrag","t":8,"pi":[{"n":"player","pt":$n[1].Vector2,"ps":0}],"sn":"RemindDrag","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":2,"n":"RemindTap","t":8,"pi":[{"n":"kunai","pt":$n[1].Vector2,"ps":0}],"sn":"RemindTap","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":2,"n":"SetAiming","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0}],"sn":"SetAiming","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"SetMode","t":8,"pi":[{"n":"next","pt":Tutorial.HandMode,"ps":0}],"sn":"SetMode","rt":$n[0].Void,"p":[Tutorial.HandMode]},{"a":1,"n":"ShowGhost","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0}],"sn":"ShowGhost","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"ShowText","is":true,"t":8,"pi":[{"n":"text","pt":$n[1].SpriteRenderer,"ps":0},{"n":"alpha","pt":$n[0].Single,"ps":1}],"sn":"ShowText","rt":$n[0].Void,"p":[$n[1].SpriteRenderer,$n[0].Single]},{"a":1,"n":"Smooth","is":true,"t":8,"pi":[{"n":"k","pt":$n[0].Single,"ps":0}],"sn":"Smooth","rt":$n[0].Single,"p":[$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Tap","is":true,"t":8,"pi":[{"n":"t","pt":$n[0].Single,"ps":0},{"n":"at","pt":$n[0].Single,"ps":1}],"sn":"Tap","rt":$n[0].Single,"p":[$n[0].Single,$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"Track","t":8,"pi":[{"n":"point","pt":$n[1].Vector2,"ps":0}],"sn":"Track","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"AimLoop","is":true,"t":4,"rt":$n[0].Single,"sn":"AimLoop","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"DemoEnd","is":true,"t":4,"rt":$n[0].Single,"sn":"DemoEnd","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Fly","is":true,"t":4,"rt":$n[0].Single,"sn":"Fly","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Loop","is":true,"t":4,"rt":$n[0].Single,"sn":"Loop","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Press1","is":true,"t":4,"rt":$n[0].Single,"sn":"Press1","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Press2","is":true,"t":4,"rt":$n[0].Single,"sn":"Press2","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Release1","is":true,"t":4,"rt":$n[0].Single,"sn":"Release1","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Release2","is":true,"t":4,"rt":$n[0].Single,"sn":"Release2","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"TapLoop","is":true,"t":4,"rt":$n[0].Single,"sn":"TapLoop","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"active","t":4,"rt":$n[0].Boolean,"sn":"active","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"aimFrom","t":4,"rt":$n[1].Vector2,"sn":"aimFrom"},{"a":1,"n":"aimTarget","t":4,"rt":$n[1].Vector2,"sn":"aimTarget"},{"a":1,"n":"aiming","t":4,"rt":$n[0].Boolean,"sn":"aiming","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"arrowDistance","t":4,"rt":$n[0].Single,"sn":"arrowDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"arrowScale","t":4,"rt":$n[1].Vector3,"sn":"arrowScale"},{"a":1,"n":"clock","t":4,"rt":$n[0].Single,"sn":"clock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"demoArrow","t":4,"rt":$n[1].SpriteRenderer,"sn":"demoArrow"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"demoKunai","t":4,"rt":$n[1].SpriteRenderer,"sn":"demoKunai"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"demoWeb","t":4,"rt":$n[1].SpriteRenderer,"sn":"demoWeb"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"dim","t":4,"rt":$n[1].SpriteRenderer,"sn":"dim"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"dimAlpha","t":4,"rt":$n[0].Single,"sn":"dimAlpha","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("How far the hand drags, in world units."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"dragLength","t":4,"rt":$n[0].Single,"sn":"dragLength","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"dragText","t":4,"rt":$n[1].SpriteRenderer,"sn":"dragText"},{"a":1,"n":"firstTextPlace","t":4,"rt":$n[1].Vector3,"sn":"firstTextPlace"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"ghost","t":4,"rt":$n[1].Transform,"sn":"ghost"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"ghostFeet","t":4,"rt":$n[1].Transform,"sn":"ghostFeet"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"ghostTint","t":4,"rt":$n[1].Color,"sn":"ghostTint"},{"a":1,"n":"ghostView","t":4,"rt":CharacterView,"sn":"ghostView"},{"a":1,"n":"guiding","t":4,"rt":$n[0].Boolean,"sn":"guiding","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hand","t":4,"rt":$n[1].Transform,"sn":"hand"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"mark","t":4,"rt":$n[1].Transform,"sn":"mark"},{"a":1,"n":"markPoint","t":4,"rt":$n[1].Vector2,"sn":"markPoint"},{"a":1,"n":"markSize","t":4,"rt":$n[0].Single,"sn":"markSize","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"mechanic","t":4,"rt":PlayMechanic,"sn":"mechanic","box":function ($v) { return Bridge.box($v, PlayMechanic, System.Enum.toStringFn(PlayMechanic));}},{"a":1,"n":"mode","t":4,"rt":Tutorial.HandMode,"sn":"mode","box":function ($v) { return Bridge.box($v, Tutorial.HandMode, System.Enum.toStringFn(Tutorial.HandMode));}},{"at":[new UnityEngine.TooltipAttribute("A wall step is done when something gets to this height difference."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"passDistance","t":4,"rt":$n[0].Single,"sn":"passDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"room","t":4,"rt":Stage,"sn":"room"},{"a":1,"n":"secondTextPlace","t":4,"rt":$n[1].Vector3,"sn":"secondTextPlace"},{"at":[new UnityEngine.TooltipAttribute("Size of the mark once the player has touched the screen."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"smallMark","t":4,"rt":$n[0].Single,"sn":"smallMark","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"start","t":4,"rt":$n[1].Vector2,"sn":"start"},{"a":1,"n":"step","t":4,"rt":$n[0].Int32,"sn":"step","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"tapPoint","t":4,"rt":$n[1].Vector2,"sn":"tapPoint"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"tapRing","t":4,"rt":$n[1].SpriteRenderer,"sn":"tapRing"},{"at":[new UnityEngine.TooltipAttribute("Its place in the scene is also the place of the text of the second move."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"tapText","t":4,"rt":$n[1].SpriteRenderer,"sn":"tapText"}]}; }, $n);
    /*Tutorial end.*/

    /*Tutorial+HandMode start.*/
    $m("Tutorial.HandMode", function () { return {"td":Tutorial,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Aim","is":true,"t":4,"rt":Tutorial.HandMode,"sn":"Aim","box":function ($v) { return Bridge.box($v, Tutorial.HandMode, System.Enum.toStringFn(Tutorial.HandMode));}},{"a":2,"n":"Full","is":true,"t":4,"rt":Tutorial.HandMode,"sn":"Full","box":function ($v) { return Bridge.box($v, Tutorial.HandMode, System.Enum.toStringFn(Tutorial.HandMode));}},{"a":2,"n":"None","is":true,"t":4,"rt":Tutorial.HandMode,"sn":"None","box":function ($v) { return Bridge.box($v, Tutorial.HandMode, System.Enum.toStringFn(Tutorial.HandMode));}},{"a":2,"n":"Tap","is":true,"t":4,"rt":Tutorial.HandMode,"sn":"Tap","box":function ($v) { return Bridge.box($v, Tutorial.HandMode, System.Enum.toStringFn(Tutorial.HandMode));}}]}; }, $n);
    /*Tutorial+HandMode end.*/

    /*Wipe start.*/
    $m("Wipe", function () { return {"nested":[Wipe.Phase],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"Cover","t":8,"sn":"Cover","rt":$n[0].Void},{"a":1,"n":"Place","t":8,"pi":[{"n":"x","pt":$n[0].Single,"ps":0}],"sn":"Place","rt":$n[0].Void,"p":[$n[0].Single]},{"a":2,"n":"Reveal","t":8,"sn":"Reveal","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"Moving","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Moving","t":8,"rt":$n[0].Boolean,"fg":"Moving","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"Moving"},{"a":1,"n":"Covering","is":true,"t":4,"rt":$n[0].Single,"sn":"Covering","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Outside","is":true,"t":4,"rt":$n[0].Single,"sn":"Outside","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Built for a 1 x 1 screen: black centre 1.3 wide, spikes 0.7 on both sides."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"body","t":4,"rt":$n[1].Transform,"sn":"body"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cam","t":4,"rt":$n[1].Camera,"sn":"cam"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"coverTime","t":4,"rt":$n[0].Single,"sn":"coverTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"holdTime","t":4,"rt":$n[0].Single,"sn":"holdTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"phase","t":4,"rt":Wipe.Phase,"sn":"phase","box":function ($v) { return Bridge.box($v, Wipe.Phase, System.Enum.toStringFn(Wipe.Phase));}},{"a":1,"n":"t","t":4,"rt":$n[0].Single,"sn":"t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*Wipe end.*/

    /*Wipe+Phase start.*/
    $m("Wipe.Phase", function () { return {"td":Wipe,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Cover","is":true,"t":4,"rt":Wipe.Phase,"sn":"Cover","box":function ($v) { return Bridge.box($v, Wipe.Phase, System.Enum.toStringFn(Wipe.Phase));}},{"a":2,"n":"Covered","is":true,"t":4,"rt":Wipe.Phase,"sn":"Covered","box":function ($v) { return Bridge.box($v, Wipe.Phase, System.Enum.toStringFn(Wipe.Phase));}},{"a":2,"n":"Hold","is":true,"t":4,"rt":Wipe.Phase,"sn":"Hold","box":function ($v) { return Bridge.box($v, Wipe.Phase, System.Enum.toStringFn(Wipe.Phase));}},{"a":2,"n":"Leave","is":true,"t":4,"rt":Wipe.Phase,"sn":"Leave","box":function ($v) { return Bridge.box($v, Wipe.Phase, System.Enum.toStringFn(Wipe.Phase));}},{"a":2,"n":"None","is":true,"t":4,"rt":Wipe.Phase,"sn":"None","box":function ($v) { return Bridge.box($v, Wipe.Phase, System.Enum.toStringFn(Wipe.Phase));}}]}; }, $n);
    /*Wipe+Phase end.*/

    /*LayoutController start.*/
    $m("LayoutController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Apply","t":8,"sn":"Apply","rt":$n[0].Void},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"at":[new UnityEngine.TooltipAttribute("Canvas units per world unit where the clock has its scene size."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"baseUnits","t":4,"rt":$n[0].Single,"sn":"baseUnits","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cam","t":4,"rt":$n[1].Camera,"sn":"cam"},{"at":[new UnityEngine.HeaderAttribute("Clock and kill texts, kept at the top of the room"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cameraRig","t":4,"rt":CameraRig,"sn":"cameraRig"},{"at":[new UnityEngine.TooltipAttribute("Reference resolution of the Canvas Scaler (Expand)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"canvasSize","t":4,"rt":$n[1].Vector2,"sn":"canvasSize"},{"a":1,"n":"height","t":4,"rt":$n[0].Int32,"sn":"height","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.TooltipAttribute("Parent of the kill texts, always under the clock."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"killTexts","t":4,"rt":$n[1].RectTransform,"sn":"killTexts"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"landscapePlaces","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"landscapePlaces"},{"at":[new UnityEngine.TooltipAttribute("Parent of Landscape Slots, made smaller when the row is wider than the screen."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"landscapeRoot","t":4,"rt":$n[1].RectTransform,"sn":"landscapeRoot"},{"at":[new UnityEngine.TooltipAttribute("Width of the row of cards with its margins, in canvas units."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"landscapeRowWidth","t":4,"rt":$n[0].Single,"sn":"landscapeRowWidth","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"landscapeSlots","t":4,"rt":System.Array.type(UnityEngine.RectTransform),"sn":"landscapeSlots"},{"at":[new UnityEngine.TooltipAttribute("Confetti cannons, kept at the bottom corners of the screen."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"leftCorner","t":4,"rt":$n[1].Transform,"sn":"leftCorner"},{"at":[new UnityEngine.TooltipAttribute("World height that must always be visible."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"minHeight","t":4,"rt":$n[0].Single,"sn":"minHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("World width that must always be visible."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"minWidth","t":4,"rt":$n[0].Single,"sn":"minWidth","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("World objects with another place in landscape. Same order in the three lists."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"places","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"places"},{"at":[new UnityEngine.TooltipAttribute("Shown in portrait only."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"portraitOnly","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"portraitOnly"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"portraitPlaces","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"portraitPlaces"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"portraitSlots","t":4,"rt":System.Array.type(UnityEngine.RectTransform),"sn":"portraitSlots"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rightCorner","t":4,"rt":$n[1].Transform,"sn":"rightCorner"},{"at":[new UnityEngine.TooltipAttribute("Full screen parent, moved down to the ceiling of the room."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"roomTop","t":4,"rt":$n[1].RectTransform,"sn":"roomTop"},{"at":[new UnityEngine.TooltipAttribute("World height that must be visible to use the portrait places."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"tallHeight","t":4,"rt":$n[0].Single,"sn":"tallHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Same order in the three lists."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"targets","t":4,"rt":System.Array.type(UnityEngine.RectTransform),"sn":"targets"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"timer","t":4,"rt":$n[1].RectTransform,"sn":"timer"},{"a":1,"n":"units","t":4,"rt":$n[0].Single,"sn":"units","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"width","t":4,"rt":$n[0].Int32,"sn":"width","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*LayoutController end.*/

    /*LunaController start.*/
    $m("LunaController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"ClickCTA","t":8,"sn":"ClickCTA","rt":$n[0].Void},{"a":2,"n":"SkinOf","t":8,"pi":[{"n":"slot","pt":CharacterSlot,"ps":0}],"sn":"SkinOf","rt":CharacterSkin,"p":[CharacterSlot],"box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"a":2,"n":"StageStarted","t":8,"pi":[{"n":"stage","pt":$n[0].Int32,"ps":0}],"sn":"StageStarted","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":2,"n":"StopMusic","t":8,"sn":"StopMusic","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"TimeLeft","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_TimeLeft","t":8,"rt":$n[0].Single,"fg":"TimeLeft","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"TimeLeft"},{"a":2,"n":"TimeUp","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_TimeUp","t":8,"rt":$n[0].Boolean,"fg":"TimeUp","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"TimeUp"},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("Background Music", 1, "Audio")],"a":2,"n":"BGM","t":4,"rt":$n[1].AudioClip,"sn":"BGM"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Music Volume", 2, "Audio", false, null),new UnityEngine.RangeAttribute(0.0, 1.0)],"a":2,"n":"BGMVolume","t":4,"rt":$n[0].Single,"sn":"BGMVolume","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Every button that opens the store."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"CTA","t":4,"rt":$n[5].List$1(UnityEngine.UI.Button),"sn":"CTA"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Mechanic", 1, "Gameplay", false, null)],"a":2,"n":"GameMechanic","t":4,"rt":PlayMechanic,"sn":"GameMechanic","box":function ($v) { return Bridge.box($v, PlayMechanic, System.Enum.toStringFn(PlayMechanic));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("LimitTimePlay", 3, "Gameplay", false, null)],"a":2,"n":"LimitTimePlay","t":4,"rt":$n[0].Boolean,"sn":"LimitTimePlay","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("First Click Opens Store At", 2, "Gameplay", false, null)],"a":2,"n":"OpenStoreAt","t":4,"rt":StoreStage,"sn":"OpenStoreAt","box":function ($v) { return Bridge.box($v, StoreStage, System.Enum.toStringFn(StoreStage));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Stage 3 Boss", 5, "Skins", false, null)],"a":2,"n":"SkinBoss","t":4,"rt":CharacterSkin,"sn":"SkinBoss","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Player", 1, "Skins", false, null)],"a":2,"n":"SkinPlayer","t":4,"rt":PlayerSkin,"sn":"SkinPlayer","box":function ($v) { return Bridge.box($v, PlayerSkin, System.Enum.toStringFn(PlayerSkin));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Stage 1 Enemy", 2, "Skins", false, null)],"a":2,"n":"SkinStage1","t":4,"rt":CharacterSkin,"sn":"SkinStage1","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Stage 2 Enemy Bottom", 4, "Skins", false, null)],"a":2,"n":"SkinStage2Bottom","t":4,"rt":CharacterSkin,"sn":"SkinStage2Bottom","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Stage 2 Enemy Top", 3, "Skins", false, null)],"a":2,"n":"SkinStage2Top","t":4,"rt":CharacterSkin,"sn":"SkinStage2Top","box":function ($v) { return Bridge.box($v, CharacterSkin, System.Enum.toStringFn(CharacterSkin));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Time Play", 4, "Gameplay", false, null)],"a":2,"n":"TimePlay","t":4,"rt":$n[0].Single,"sn":"TimePlay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"clock","t":4,"rt":$n[0].Single,"sn":"clock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"ended","t":4,"rt":$n[0].Boolean,"sn":"ended","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"musicSource","t":4,"rt":$n[1].AudioSource,"sn":"musicSource"},{"at":[new UnityEngine.TooltipAttribute("Transparent full screen store button."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"storeZone","t":4,"rt":$n[1].GameObject,"sn":"storeZone"}]}; }, $n);
    /*LunaController end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    $m("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"}]}; }, $n);
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    }});

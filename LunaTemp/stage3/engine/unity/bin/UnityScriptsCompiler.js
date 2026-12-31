if ( TRACE ) { TRACE( JSON.parse( '["AudioController#Start","AudioController#PlayClick","GameController#init","GameController#Start","GameController#OnTabClicked","GameController#OnCardClicked","GameController#ShowTab","GameController#Select","LayoutController#init","LayoutController#LateUpdate","LayoutController#Fit","LayoutController#FitBackground","LunaController#ShowMarvelDC#get","LunaController#init","LunaController#Start","LunaController#AddClick","LunaController#ShowEndCard","LunaController#ClickCTA","LunaController#EndAfterTime","PulseScale#init","PulseScale#Update","SkinCard#SkinPrefab#get","SkinCard#init","SkinCard#Init","SkinCard#SetSelected","SkinCard#OnClick","SkinPreview#init","SkinPreview#Awake","SkinPreview#Show","SkinPreview#HideHint","SkinPreview#OnPointerDown","SkinPreview#OnDrag","SkinPreview#Update","SkinPreview#Apply","SkinTab#Init","SkinTab#SetSelected","SkinTab#OnClick"]' ) ); }
/**
 * @version 1.0.9859.24941
 * @copyright anton
 * @compiler Bridge.NET 17.9.42-luna
 */
Bridge.assembly("UnityScriptsCompiler", function ($asm, globals) {
    "use strict";

    /*AudioController start.*/
    Bridge.define("AudioController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            luna: null,
            music: null,
            sfx: null,
            click: null
        },
        methods: {
            /*AudioController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "AudioController#Start", this ); }

                this.music.clip = this.luna.BGM;
                this.music.volume = this.luna.BGMVolume;
                if (this.luna.BGM != null) {
                    this.music.Play();
                }
            },
            /*AudioController.Start end.*/

            /*AudioController.PlayClick start.*/
            PlayClick: function () {
if ( TRACE ) { TRACE( "AudioController#PlayClick", this ); }

                this.sfx.PlayOneShot(this.click);
            },
            /*AudioController.PlayClick end.*/


        }
    });
    /*AudioController end.*/

    /*GameController start.*/
    /**
     * Choose-skin flow: rarity tabs, skin cards, 3D preview.
     *
     * @public
     * @class GameController
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("GameController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            luna: null,
            layout: null,
            sound: null,
            preview: null,
            background: null,
            title: null,
            tabs: null,
            cards: null,
            startTab: 0,
            startCard: null,
            startCardNoMarvelDC: null,
            selected: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "GameController#init", this ); }

                this.startTab = 2;
            }
        },
        methods: {
            /*GameController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "GameController#Start", this ); }

                for (var i = 0; i < this.tabs.length; i = (i + 1) | 0) {
                    this.tabs[i].Init(this, i);
                }
                for (var i1 = 0; i1 < this.cards.length; i1 = (i1 + 1) | 0) {
                    this.cards[i1].Init(this);
                }
                this.title.text = this.luna.TitleText;
                this.title.color = this.luna.TitleColor.$clone();
                this.title.fontMaterial.SetColor$1("_OutlineColor", this.luna.TitleOutlineColor);
                this.background.texture = this.luna.BGImage;
                this.layout.FitBackground();
                this.ShowTab(this.startTab);
                this.Select(this.luna.ShowMarvelDC ? this.startCard : this.startCardNoMarvelDC);
            },
            /*GameController.Start end.*/

            /*GameController.OnTabClicked start.*/
            OnTabClicked: function (index) {
if ( TRACE ) { TRACE( "GameController#OnTabClicked", this ); }

                this.sound.PlayClick();
                this.ShowTab(index);
            },
            /*GameController.OnTabClicked end.*/

            /*GameController.OnCardClicked start.*/
            OnCardClicked: function (card) {
if ( TRACE ) { TRACE( "GameController#OnCardClicked", this ); }

                this.sound.PlayClick();
                if (UnityEngine.MonoBehaviour.op_Inequality(card, this.selected)) {
                    this.Select(card);
                }
                this.preview.HideHint();
                this.luna.AddClick();
            },
            /*GameController.OnCardClicked end.*/

            /*GameController.ShowTab start.*/
            ShowTab: function (index) {
if ( TRACE ) { TRACE( "GameController#ShowTab", this ); }

                for (var i = 0; i < this.tabs.length; i = (i + 1) | 0) {
                    this.tabs[i].SetSelected(i === index, this.luna.ShowMarvelDC);
                }
            },
            /*GameController.ShowTab end.*/

            /*GameController.Select start.*/
            Select: function (card) {
if ( TRACE ) { TRACE( "GameController#Select", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.selected, null)) {
                    this.selected.SetSelected(false);
                }
                this.selected = card;
                this.selected.SetSelected(true);
                this.preview.Show(card.SkinPrefab);
            },
            /*GameController.Select end.*/


        }
    });
    /*GameController end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    Bridge.define("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", {
        inherits: [UnityEngine.MonoBehaviour]
    });
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*LayoutController start.*/
    /**
     * Fits every panel into its portrait or landscape slot. Move the slots in the scene to change the layout.
     *
     * @public
     * @class LayoutController
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("LayoutController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            items: null,
            screenRect: null,
            background: null,
            modelStage: null,
            feetAnchor: null,
            modelDepth: 0,
            modelScale: 0,
            lastSize: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "LayoutController#init", this ); }

                this.lastSize = new UnityEngine.Vector2();
                this.modelDepth = 10.0;
                this.modelScale = 300.0;
            }
        },
        methods: {
            /*LayoutController.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "LayoutController#LateUpdate", this ); }

                var screen = this.screenRect.rect.$clone();
                var size = new pc.Vec2( screen.width, screen.height );
                if (pc.Vec2.equals( size, this.lastSize )) {
                    return;
                }
                this.lastSize = size.$clone();
                this.Fit();
            },
            /*LayoutController.LateUpdate end.*/

            /*LayoutController.Fit start.*/
            Fit: function () {
if ( TRACE ) { TRACE( "LayoutController#Fit", this ); }

                var screen = this.screenRect.rect.$clone();
                var landscape = screen.width > screen.height;
                for (var i = 0; i < this.items.length; i = (i + 1) | 0) {
                    var item = this.items[i];
                    var slot = landscape ? item.landscapeSlot : item.portraitSlot;
                    var area = slot.rect.$clone();
                    item.target.position = slot.TransformPoint$1(UnityEngine.Vector3.FromVector2(area.center));
                    if (item.stretch) {
                        item.target.sizeDelta = new pc.Vec2( area.width, area.height );
                        continue;
                    }
                    var design = item.target.sizeDelta.$clone();
                    var scale = UnityEngine.Mathf.Min(area.width / design.x, area.height / design.y);
                    item.target.localScale = new pc.Vec3( scale, scale, 1.0 );
                }

                var feet = this.feetAnchor.position.$clone();
                this.modelStage.position = new pc.Vec3( feet.x, feet.y, this.modelDepth );
                this.modelStage.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (this.feetAnchor.lossyScale.x * this.modelScale) );
                this.FitBackground();
            },
            /*LayoutController.Fit end.*/

            /*LayoutController.FitBackground start.*/
            /**
             * Covers the preview area without stretching the picture.
             *
             * @instance
             * @public
             * @this LayoutController
             * @memberof LayoutController
             * @return  {void}
             */
            FitBackground: function () {
if ( TRACE ) { TRACE( "LayoutController#FitBackground", this ); }

                var texture = this.background.texture;
                var area = this.background.rectTransform.rect.$clone();
                if (texture == null || area.height <= 0.0) {
                    return;
                }
                var ratio = (area.width / area.height) / (texture.width / texture.height);
                var w = UnityEngine.Mathf.Min(1.0, ratio);
                var h = UnityEngine.Mathf.Min(1.0, 1.0 / ratio);
                this.background.uvRect = new UnityEngine.Rect.$ctor1((1.0 - w) * 0.5, (1.0 - h) * 0.5, w, h);
            },
            /*LayoutController.FitBackground end.*/


        }
    });
    /*LayoutController end.*/

    /*LayoutController+Item start.*/
    Bridge.define("LayoutController.Item", {
        $kind: 1002,
        fields: {
            target: null,
            portraitSlot: null,
            landscapeSlot: null,
            stretch: false
        }
    });
    /*LayoutController+Item end.*/

    /*LunaController start.*/
    /**
     * Luna Playworks only: playground settings, limits, CTA buttons, end card.
     *
     * @public
     * @class LunaController
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("LunaController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            BGImage: null,
            TitleText: null,
            TitleColor: null,
            TitleOutlineColor: null,
            BGM: null,
            BGMVolume: 0,
            MarvelDC: 0,
            LimitClick: false,
            MaxClick: 0,
            LimitTimePlay: false,
            TimePlay: 0,
            CTA: null,
            endCard: null,
            clickCount: 0
        },
        props: {
            /**
             * False: hide every Marvel and DC skin.
             *
             * @instance
             * @public
             * @readonly
             * @memberof LunaController
             * @function ShowMarvelDC
             * @type boolean
             */
            ShowMarvelDC: {
                get: function () {
if ( TRACE ) { TRACE( "LunaController#ShowMarvelDC#get", this ); }

                    return this.MarvelDC === MarvelDCOption.On;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "LunaController#init", this ); }

                this.TitleColor = new UnityEngine.Color();
                this.TitleOutlineColor = new UnityEngine.Color();
                this.TitleText = "Choose your hero";
                this.TitleColor = new pc.Color( 1, 1, 1, 1 );
                this.TitleOutlineColor = new pc.Color( 0, 0, 0, 1 );
                this.BGMVolume = 0.5;
                this.MarvelDC = MarvelDCOption.On;
                this.LimitClick = true;
                this.MaxClick = 10;
                this.LimitTimePlay = true;
                this.TimePlay = 30.0;
            }
        },
        methods: {
            /*LunaController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "LunaController#Start", this ); }

                this.endCard.SetActive(false);
                for (var i = 0; i < this.CTA.Count; i = (i + 1) | 0) {
                    this.CTA.getItem(i).onClick.AddListener(Bridge.fn.cacheBind(this, this.ClickCTA));
                }
                this.StartCoroutine$1(this.EndAfterTime());
            },
            /*LunaController.Start end.*/

            /*LunaController.AddClick start.*/
            /**
             * One skin pick = one click.
             *
             * @instance
             * @public
             * @this LunaController
             * @memberof LunaController
             * @return  {void}
             */
            AddClick: function () {
if ( TRACE ) { TRACE( "LunaController#AddClick", this ); }

                this.clickCount = (this.clickCount + 1) | 0;
                if (this.LimitClick && this.clickCount >= this.MaxClick) {
                    this.ShowEndCard();
                }
            },
            /*LunaController.AddClick end.*/

            /*LunaController.ShowEndCard start.*/
            ShowEndCard: function () {
if ( TRACE ) { TRACE( "LunaController#ShowEndCard", this ); }

                this.endCard.SetActive(true);
            },
            /*LunaController.ShowEndCard end.*/

            /*LunaController.ClickCTA start.*/
            ClickCTA: function () {
if ( TRACE ) { TRACE( "LunaController#ClickCTA", this ); }

                Luna.Unity.Playable.InstallFullGame();
            },
            /*LunaController.ClickCTA end.*/

            /*LunaController.EndAfterTime start.*/
            EndAfterTime: function () {
if ( TRACE ) { TRACE( "LunaController#EndAfterTime", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(this.TimePlay);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    Luna.Unity.LifeCycle.GameEnded();
                                        if (this.LimitTimePlay) {
                                            this.ShowEndCard();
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
            /*LunaController.EndAfterTime end.*/


        }
    });
    /*LunaController end.*/

    /*MarvelDCOption start.*/
    Bridge.define("MarvelDCOption", {
        $kind: 6,
        statics: {
            fields: {
                On: 0,
                Off: 1
            }
        }
    });
    /*MarvelDCOption end.*/

    /*PulseScale start.*/
    /**
     * Soft breathing scale for the call-to-action button.
     *
     * @public
     * @class PulseScale
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("PulseScale", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            amount: 0,
            speed: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "PulseScale#init", this ); }

                this.amount = 0.06;
                this.speed = 5.0;
            }
        },
        methods: {
            /*PulseScale.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "PulseScale#Update", this ); }

                this.transform.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (1.0 + Math.sin(UnityEngine.Time.time * this.speed) * this.amount) );
            },
            /*PulseScale.Update end.*/


        }
    });
    /*PulseScale end.*/

    /*SkinCard start.*/
    Bridge.define("SkinCard", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            button: null,
            visual: null,
            selectedFrame: null,
            skinPrefab: null,
            selectedScale: 0,
            game: null
        },
        props: {
            SkinPrefab: {
                get: function () {
if ( TRACE ) { TRACE( "SkinCard#SkinPrefab#get", this ); }

                    return this.skinPrefab;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "SkinCard#init", this ); }

                this.selectedScale = 1.12;
            }
        },
        methods: {
            /*SkinCard.Init start.*/
            Init: function (owner) {
if ( TRACE ) { TRACE( "SkinCard#Init", this ); }

                this.game = owner;
                this.button.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnClick));
                this.SetSelected(false);
            },
            /*SkinCard.Init end.*/

            /*SkinCard.SetSelected start.*/
            SetSelected: function (value) {
if ( TRACE ) { TRACE( "SkinCard#SetSelected", this ); }

                this.selectedFrame.SetActive(value);
                this.visual.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (value ? this.selectedScale : 1.0) );
                if (value) {
                    this.transform.SetAsLastSibling();
                }
            },
            /*SkinCard.SetSelected end.*/

            /*SkinCard.OnClick start.*/
            OnClick: function () {
if ( TRACE ) { TRACE( "SkinCard#OnClick", this ); }

                this.game.OnCardClicked(this);
            },
            /*SkinCard.OnClick end.*/


        }
    });
    /*SkinCard end.*/

    /*SkinPreview start.*/
    /**
     * Shows the chosen skin and turns it when the player drags over the preview zone.
     *
     * @public
     * @class SkinPreview
     * @augments UnityEngine.MonoBehaviour
     * @implements  UnityEngine.EventSystems.IPointerDownHandler
     * @implements  UnityEngine.EventSystems.IDragHandler
     */
    Bridge.define("SkinPreview", {
        inherits: [UnityEngine.MonoBehaviour,UnityEngine.EventSystems.IPointerDownHandler,UnityEngine.EventSystems.IDragHandler],
        fields: {
            pivot: null,
            hint: null,
            frontAngle: 0,
            degreesPerScreen: 0,
            popTime: 0,
            hintDistance: 0,
            hintSpeed: 0,
            prefabs: null,
            models: null,
            current: null,
            angle: 0,
            popTimer: 0,
            hintActive: false,
            hintOrigin: null
        },
        alias: [
            "OnPointerDown", "UnityEngine$EventSystems$IPointerDownHandler$OnPointerDown",
            "OnDrag", "UnityEngine$EventSystems$IDragHandler$OnDrag"
        ],
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "SkinPreview#init", this ); }

                this.hintOrigin = new UnityEngine.Vector2();
                this.frontAngle = 180.0;
                this.degreesPerScreen = 360.0;
                this.popTime = 0.25;
                this.hintDistance = 170.0;
                this.hintSpeed = 2.5;
                this.prefabs = new (System.Collections.Generic.List$1(UnityEngine.GameObject)).ctor();
                this.models = new (System.Collections.Generic.List$1(UnityEngine.GameObject)).ctor();
                this.hintActive = true;
            }
        },
        methods: {
            /*SkinPreview.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "SkinPreview#Awake", this ); }

                this.hintOrigin = this.hint.anchoredPosition.$clone();
            },
            /*SkinPreview.Awake end.*/

            /*SkinPreview.Show start.*/
            Show: function (prefab) {
if ( TRACE ) { TRACE( "SkinPreview#Show", this ); }

                if (UnityEngine.GameObject.op_Inequality(this.current, null)) {
                    this.current.SetActive(false);
                }
                var index = this.prefabs.indexOf(prefab);
                if (index < 0) {
                    index = this.prefabs.Count;
                    var model = UnityEngine.Object.Instantiate(UnityEngine.GameObject, prefab, this.pivot);
                    model.transform.localPosition = pc.Vec3.ZERO.clone();
                    model.transform.localRotation = pc.Quat.IDENTITY.clone();
                    this.prefabs.add(prefab);
                    this.models.add(model);
                }
                this.current = this.models.getItem(index);
                this.current.SetActive(true);
                this.popTimer = 0.0;
                this.angle = this.frontAngle;
                this.Apply();
            },
            /*SkinPreview.Show end.*/

            /*SkinPreview.HideHint start.*/
            HideHint: function () {
if ( TRACE ) { TRACE( "SkinPreview#HideHint", this ); }

                this.hintActive = false;
                this.hint.gameObject.SetActive(false);
            },
            /*SkinPreview.HideHint end.*/

            /*SkinPreview.OnPointerDown start.*/
            OnPointerDown: function (eventData) {
if ( TRACE ) { TRACE( "SkinPreview#OnPointerDown", this ); }

                this.HideHint();
            },
            /*SkinPreview.OnPointerDown end.*/

            /*SkinPreview.OnDrag start.*/
            OnDrag: function (eventData) {
if ( TRACE ) { TRACE( "SkinPreview#OnDrag", this ); }

                this.angle -= eventData.delta.x / UnityEngine.Mathf.Min(UnityEngine.Screen.width, UnityEngine.Screen.height) * this.degreesPerScreen;
                this.Apply();
            },
            /*SkinPreview.OnDrag end.*/

            /*SkinPreview.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "SkinPreview#Update", this ); }

                if (this.popTimer < this.popTime) {
                    this.popTimer += UnityEngine.Time.deltaTime;
                    this.Apply();
                }
                if (this.hintActive) {
                    this.hint.anchoredPosition = this.hintOrigin.$clone().add( new pc.Vec2( Math.sin(UnityEngine.Time.time * this.hintSpeed) * this.hintDistance, 0.0 ) );
                }
            },
            /*SkinPreview.Update end.*/

            /*SkinPreview.Apply start.*/
            Apply: function () {
if ( TRACE ) { TRACE( "SkinPreview#Apply", this ); }

                var t = Math.max(0, Math.min(1, this.popTimer / this.popTime));
                var scale = pc.math.lerp(0.8, 1.0, t) + Math.sin(t * UnityEngine.Mathf.PI) * 0.08;
                this.pivot.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( scale );
                this.pivot.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, this.angle, 0.0 );
            },
            /*SkinPreview.Apply end.*/


        }
    });
    /*SkinPreview end.*/

    /*SkinTab start.*/
    Bridge.define("SkinTab", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            button: null,
            normal: null,
            highlight: null,
            list: null,
            listNoMarvelDC: null,
            game: null,
            index: 0
        },
        methods: {
            /*SkinTab.Init start.*/
            Init: function (owner, tabIndex) {
if ( TRACE ) { TRACE( "SkinTab#Init", this ); }

                this.game = owner;
                this.index = tabIndex;
                this.button.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnClick));
            },
            /*SkinTab.Init end.*/

            /*SkinTab.SetSelected start.*/
            SetSelected: function (value, showMarvelDC) {
if ( TRACE ) { TRACE( "SkinTab#SetSelected", this ); }

                this.normal.SetActive(!value);
                this.highlight.SetActive(value);
                this.list.SetActive(false);
                this.listNoMarvelDC.SetActive(false);
                if (value) {
                    (showMarvelDC ? this.list : this.listNoMarvelDC).SetActive(true);
                }
            },
            /*SkinTab.SetSelected end.*/

            /*SkinTab.OnClick start.*/
            OnClick: function () {
if ( TRACE ) { TRACE( "SkinTab#OnClick", this ); }

                this.game.OnTabClicked(this.index);
            },
            /*SkinTab.OnClick end.*/


        }
    });
    /*SkinTab end.*/

    if ( MODULE_reflection ) {
    var $m = Bridge.setMetadata,
        $n = ["System","UnityEngine","UnityEngine.UI","TMPro","System.Collections","System.Collections.Generic","UnityEngine.EventSystems"];

    /*AudioController start.*/
    $m("AudioController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"PlayClick","t":8,"sn":"PlayClick","rt":$n[0].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"click","t":4,"rt":$n[1].AudioClip,"sn":"click"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"luna","t":4,"rt":LunaController,"sn":"luna"},{"at":[new UnityEngine.TooltipAttribute("Clip and volume come from LunaController."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"music","t":4,"rt":$n[1].AudioSource,"sn":"music"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"sfx","t":4,"rt":$n[1].AudioSource,"sn":"sfx"}]}; }, $n);
    /*AudioController end.*/

    /*GameController start.*/
    $m("GameController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"OnCardClicked","t":8,"pi":[{"n":"card","pt":SkinCard,"ps":0}],"sn":"OnCardClicked","rt":$n[0].Void,"p":[SkinCard]},{"a":2,"n":"OnTabClicked","t":8,"pi":[{"n":"index","pt":$n[0].Int32,"ps":0}],"sn":"OnTabClicked","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":1,"n":"Select","t":8,"pi":[{"n":"card","pt":SkinCard,"ps":0}],"sn":"Select","rt":$n[0].Void,"p":[SkinCard]},{"a":1,"n":"ShowTab","t":8,"pi":[{"n":"index","pt":$n[0].Int32,"ps":0}],"sn":"ShowTab","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"background","t":4,"rt":$n[2].RawImage,"sn":"background"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cards","t":4,"rt":System.Array.type(SkinCard),"sn":"cards"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"layout","t":4,"rt":LayoutController,"sn":"layout"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"luna","t":4,"rt":LunaController,"sn":"luna"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"preview","t":4,"rt":SkinPreview,"sn":"preview"},{"a":1,"n":"selected","t":4,"rt":SkinCard,"sn":"selected"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"sound","t":4,"rt":AudioController,"sn":"sound"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"startCard","t":4,"rt":SkinCard,"sn":"startCard"},{"at":[new UnityEngine.TooltipAttribute("First card when Marvel&DC is Off."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"startCardNoMarvelDC","t":4,"rt":SkinCard,"sn":"startCardNoMarvelDC"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"startTab","t":4,"rt":$n[0].Int32,"sn":"startTab","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.TooltipAttribute("Order: Common, Rare, Epic."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"tabs","t":4,"rt":System.Array.type(SkinTab),"sn":"tabs"},{"at":[new UnityEngine.TooltipAttribute("Line above the 3D model. Text and colors come from LunaController."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"title","t":4,"rt":$n[3].TextMeshProUGUI,"sn":"title"}]}; }, $n);
    /*GameController end.*/

    /*LayoutController start.*/
    $m("LayoutController", function () { return {"nested":[LayoutController.Item],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"at":[new UnityEngine.ContextMenu.ctor("Fit")],"a":2,"n":"Fit","t":8,"sn":"Fit","rt":$n[0].Void},{"a":2,"n":"FitBackground","t":8,"sn":"FitBackground","rt":$n[0].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"at":[new UnityEngine.TooltipAttribute("Picture behind the 3D model. Its area comes from its slots in Items."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"background","t":4,"rt":$n[2].RawImage,"sn":"background"},{"at":[new UnityEngine.TooltipAttribute("UI point where the feet of the model stand."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"feetAnchor","t":4,"rt":$n[1].RectTransform,"sn":"feetAnchor"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"items","t":4,"rt":System.Array.type(LayoutController.Item),"sn":"items"},{"a":1,"n":"lastSize","t":4,"rt":$n[1].Vector2,"sn":"lastSize"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"modelDepth","t":4,"rt":$n[0].Single,"sn":"modelDepth","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("UI units per model unit."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"modelScale","t":4,"rt":$n[0].Single,"sn":"modelScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("3D model"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"modelStage","t":4,"rt":$n[1].Transform,"sn":"modelStage"},{"at":[new UnityEngine.TooltipAttribute("Root rect of the canvas: gives the screen size."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"screenRect","t":4,"rt":$n[1].RectTransform,"sn":"screenRect"}]}; }, $n);
    /*LayoutController end.*/

    /*LayoutController+Item start.*/
    $m("LayoutController.Item", function () { return {"td":LayoutController,"att":1056770,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"landscapeSlot","t":4,"rt":$n[1].RectTransform,"sn":"landscapeSlot"},{"a":2,"n":"portraitSlot","t":4,"rt":$n[1].RectTransform,"sn":"portraitSlot"},{"at":[new UnityEngine.TooltipAttribute("On: resize to the slot. Off: keep the size and scale to fit inside the slot.")],"a":2,"n":"stretch","t":4,"rt":$n[0].Boolean,"sn":"stretch","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"target","t":4,"rt":$n[1].RectTransform,"sn":"target"}]}; }, $n);
    /*LayoutController+Item end.*/

    /*MarvelDCOption start.*/
    $m("MarvelDCOption", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Off","is":true,"t":4,"rt":MarvelDCOption,"sn":"Off","box":function ($v) { return Bridge.box($v, MarvelDCOption, System.Enum.toStringFn(MarvelDCOption));}},{"a":2,"n":"On","is":true,"t":4,"rt":MarvelDCOption,"sn":"On","box":function ($v) { return Bridge.box($v, MarvelDCOption, System.Enum.toStringFn(MarvelDCOption));}}]}; }, $n);
    /*MarvelDCOption end.*/

    /*LunaController start.*/
    $m("LunaController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"AddClick","t":8,"sn":"AddClick","rt":$n[0].Void},{"a":1,"n":"ClickCTA","t":8,"sn":"ClickCTA","rt":$n[0].Void},{"a":1,"n":"EndAfterTime","t":8,"sn":"EndAfterTime","rt":$n[4].IEnumerator},{"a":1,"n":"ShowEndCard","t":8,"sn":"ShowEndCard","rt":$n[0].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":2,"n":"ShowMarvelDC","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_ShowMarvelDC","t":8,"rt":$n[0].Boolean,"fg":"ShowMarvelDC","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"ShowMarvelDC"},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("BG Image", 1, "Background")],"a":2,"n":"BGImage","t":4,"rt":$n[1].Texture2D,"sn":"BGImage"},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("BGM", 1, "Audio")],"a":2,"n":"BGM","t":4,"rt":$n[1].AudioClip,"sn":"BGM"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("BGM Volume", 2, "Audio", false, null),new UnityEngine.RangeAttribute(0.0, 1.0)],"a":2,"n":"BGMVolume","t":4,"rt":$n[0].Single,"sn":"BGMVolume","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Every button that opens the store."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"CTA","t":4,"rt":$n[5].List$1(UnityEngine.UI.Button),"sn":"CTA"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Limit Click?", 1, "End Card", false, null)],"a":2,"n":"LimitClick","t":4,"rt":$n[0].Boolean,"sn":"LimitClick","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Limit Time Play?", 3, "End Card", false, null)],"a":2,"n":"LimitTimePlay","t":4,"rt":$n[0].Boolean,"sn":"LimitTimePlay","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Marvel&DC", 1, "Skin", false, null)],"a":2,"n":"MarvelDC","t":4,"rt":MarvelDCOption,"sn":"MarvelDC","box":function ($v) { return Bridge.box($v, MarvelDCOption, System.Enum.toStringFn(MarvelDCOption));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Max Click", 2, "End Card", false, null)],"a":2,"n":"MaxClick","t":4,"rt":$n[0].Int32,"sn":"MaxClick","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Time Play", 4, "End Card", false, null)],"a":2,"n":"TimePlay","t":4,"rt":$n[0].Single,"sn":"TimePlay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Title Color", 2, "Title", false, null)],"a":2,"n":"TitleColor","t":4,"rt":$n[1].Color,"sn":"TitleColor"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Title Outline Color", 3, "Title", false, null)],"a":2,"n":"TitleOutlineColor","t":4,"rt":$n[1].Color,"sn":"TitleOutlineColor"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Title Text", 1, "Title", false, null)],"a":2,"n":"TitleText","t":4,"rt":$n[0].String,"sn":"TitleText"},{"a":1,"n":"clickCount","t":4,"rt":$n[0].Int32,"sn":"clickCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.TooltipAttribute("Transparent full screen button."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"endCard","t":4,"rt":$n[1].GameObject,"sn":"endCard"}]}; }, $n);
    /*LunaController end.*/

    /*PulseScale start.*/
    $m("PulseScale", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"amount","t":4,"rt":$n[0].Single,"sn":"amount","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"speed","t":4,"rt":$n[0].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*PulseScale end.*/

    /*SkinCard start.*/
    $m("SkinCard", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Init","t":8,"pi":[{"n":"owner","pt":GameController,"ps":0}],"sn":"Init","rt":$n[0].Void,"p":[GameController]},{"a":1,"n":"OnClick","t":8,"sn":"OnClick","rt":$n[0].Void},{"a":2,"n":"SetSelected","t":8,"pi":[{"n":"value","pt":$n[0].Boolean,"ps":0}],"sn":"SetSelected","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":2,"n":"SkinPrefab","t":16,"rt":$n[1].GameObject,"g":{"a":2,"n":"get_SkinPrefab","t":8,"rt":$n[1].GameObject,"fg":"SkinPrefab"},"fn":"SkinPrefab"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"button","t":4,"rt":$n[2].Button,"sn":"button"},{"a":1,"n":"game","t":4,"rt":GameController,"sn":"game"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"selectedFrame","t":4,"rt":$n[1].GameObject,"sn":"selectedFrame"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"selectedScale","t":4,"rt":$n[0].Single,"sn":"selectedScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"skinPrefab","t":4,"rt":$n[1].GameObject,"sn":"skinPrefab"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"visual","t":4,"rt":$n[1].RectTransform,"sn":"visual"}]}; }, $n);
    /*SkinCard end.*/

    /*SkinPreview start.*/
    $m("SkinPreview", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Apply","t":8,"sn":"Apply","rt":$n[0].Void},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"HideHint","t":8,"sn":"HideHint","rt":$n[0].Void},{"a":2,"n":"OnDrag","t":8,"pi":[{"n":"eventData","pt":$n[6].PointerEventData,"ps":0}],"sn":"OnDrag","rt":$n[0].Void,"p":[$n[6].PointerEventData]},{"a":2,"n":"OnPointerDown","t":8,"pi":[{"n":"eventData","pt":$n[6].PointerEventData,"ps":0}],"sn":"OnPointerDown","rt":$n[0].Void,"p":[$n[6].PointerEventData]},{"a":2,"n":"Show","t":8,"pi":[{"n":"prefab","pt":$n[1].GameObject,"ps":0}],"sn":"Show","rt":$n[0].Void,"p":[$n[1].GameObject]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"angle","t":4,"rt":$n[0].Single,"sn":"angle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"current","t":4,"rt":$n[1].GameObject,"sn":"current"},{"at":[new UnityEngine.TooltipAttribute("Degrees turned by a drag across the shorter screen side."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"degreesPerScreen","t":4,"rt":$n[0].Single,"sn":"degreesPerScreen","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"frontAngle","t":4,"rt":$n[0].Single,"sn":"frontAngle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hint","t":4,"rt":$n[1].RectTransform,"sn":"hint"},{"a":1,"n":"hintActive","t":4,"rt":$n[0].Boolean,"sn":"hintActive","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hintDistance","t":4,"rt":$n[0].Single,"sn":"hintDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"hintOrigin","t":4,"rt":$n[1].Vector2,"sn":"hintOrigin"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hintSpeed","t":4,"rt":$n[0].Single,"sn":"hintSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"models","t":4,"rt":$n[5].List$1(UnityEngine.GameObject),"sn":"models","ro":true},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pivot","t":4,"rt":$n[1].Transform,"sn":"pivot"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"popTime","t":4,"rt":$n[0].Single,"sn":"popTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"popTimer","t":4,"rt":$n[0].Single,"sn":"popTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"prefabs","t":4,"rt":$n[5].List$1(UnityEngine.GameObject),"sn":"prefabs","ro":true}]}; }, $n);
    /*SkinPreview end.*/

    /*SkinTab start.*/
    $m("SkinTab", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Init","t":8,"pi":[{"n":"owner","pt":GameController,"ps":0},{"n":"tabIndex","pt":$n[0].Int32,"ps":1}],"sn":"Init","rt":$n[0].Void,"p":[GameController,$n[0].Int32]},{"a":1,"n":"OnClick","t":8,"sn":"OnClick","rt":$n[0].Void},{"a":2,"n":"SetSelected","t":8,"pi":[{"n":"value","pt":$n[0].Boolean,"ps":0},{"n":"showMarvelDC","pt":$n[0].Boolean,"ps":1}],"sn":"SetSelected","rt":$n[0].Void,"p":[$n[0].Boolean,$n[0].Boolean]},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"button","t":4,"rt":$n[2].Button,"sn":"button"},{"a":1,"n":"game","t":4,"rt":GameController,"sn":"game"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"highlight","t":4,"rt":$n[1].GameObject,"sn":"highlight"},{"a":1,"n":"index","t":4,"rt":$n[0].Int32,"sn":"index","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.TooltipAttribute("Card list shown while this tab is open."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"list","t":4,"rt":$n[1].GameObject,"sn":"list"},{"at":[new UnityEngine.TooltipAttribute("Shown instead when Marvel&DC is Off. Same object as List if the tab has no such skin."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"listNoMarvelDC","t":4,"rt":$n[1].GameObject,"sn":"listNoMarvelDC"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"normal","t":4,"rt":$n[1].GameObject,"sn":"normal"}]}; }, $n);
    /*SkinTab end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    $m("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"}]}; }, $n);
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    }});

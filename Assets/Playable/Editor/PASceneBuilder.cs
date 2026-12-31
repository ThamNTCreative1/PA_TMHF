#if UNITY_EDITOR
using System.Collections.Generic;
using TMPro;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;

namespace PA.EditorTools
{
    public static class PASceneBuilder
    {
        const string ScenePath = "Assets/Scenes/PA_TMHF.unity";
        const string Prefabs = "Assets/PlayableExport/Prefabs/";
        const string Sfx = "Assets/Game/SFX/";
        const string SfxGen = "Assets/Game/SFX/Generated/";

        [MenuItem("PA/Build TMHF Playable Scene")]
        public static void Build()
        {
            var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);

            // Camera
            var camGo = new GameObject("Main Camera");
            camGo.tag = "MainCamera";
            var cam = camGo.AddComponent<Camera>();
            cam.orthographic = true;
            cam.orthographicSize = 5.6f;
            cam.clearFlags = CameraClearFlags.SolidColor;
            cam.backgroundColor = new Color(0.192f, 0.302f, 0.475f, 1f);
            cam.nearClipPlane = 0.1f;
            cam.farClipPlane = 50f;
            camGo.transform.position = new Vector3(-5.9f, -22f, -10f);
            camGo.AddComponent<AudioListener>();

            // Light
            var lightGo = new GameObject("Directional Light");
            var light = lightGo.AddComponent<Light>();
            light.type = LightType.Directional;
            light.intensity = 1.1f;
            lightGo.transform.rotation = Quaternion.Euler(40f, -30f, 0f);
            RenderSettings.ambientMode = UnityEngine.Rendering.AmbientMode.Flat;
            RenderSettings.ambientLight = new Color(0.65f, 0.65f, 0.7f);

            // EventSystem
            var es = new GameObject("EventSystem");
            es.AddComponent<EventSystem>();
            es.AddComponent<StandaloneInputModule>();

            // UI
            var uiPrefab = AssetDatabase.LoadAssetAtPath<GameObject>(Prefabs + "PA_UI.prefab");
            var ui = (GameObject)PrefabUtility.InstantiatePrefab(uiPrefab);
            PrefabUtility.UnpackPrefabInstance(ui, PrefabUnpackMode.Completely, InteractionMode.AutomatedAction);
            ui.name = "Canvas UI";
            var canvas = ui.transform;

            // Audio
            var audioGo = new GameObject("Audio");
            var audio = audioGo.AddComponent<PAAudio>();
            audio.music = audioGo.AddComponent<AudioSource>();
            audio.music.playOnAwake = false;
            audio.sfx = audioGo.AddComponent<AudioSource>();
            audio.sfx.playOnAwake = false;
            audio.bgm = Clip(Sfx + "background.wav");
            audio.click = Clip(Sfx + "click.wav");
            audio.win = Clip(Sfx + "ui_win.wav");
            audio.fail = Clip(Sfx + "ui_failed.wav");
            audio.shoot = Clips(Sfx + "shoot to pull 1.wav", Sfx + "shoot to pull 2.wav");
            audio.attach = Clips(SfxGen + "tentacle_attach_01.wav", SfxGen + "tentacle_attach_02.wav", SfxGen + "tentacle_attach_03.wav");
            audio.enemyHurt = Clips(SfxGen + "enemy_hurt_01.wav", SfxGen + "enemy_hurt_02.wav", SfxGen + "enemy_hurt_03.wav");
            audio.enemyKill = Clips(SfxGen + "enemy_kill_01.wav", SfxGen + "enemy_kill_02.wav", SfxGen + "enemy_kill_03.wav");
            audio.alert = Clip(SfxGen + "enemy_alert_01.wav");
            audio.swipe = Clip(SfxGen + "enemy_swipe_01.wav");
            audio.wallAttach = Clip(SfxGen + "player_wall_attach_01.wav");
            audio.playerHurt = Clip(Sfx + "rhino_wall_impact_01.wav");
            audio.playerDeath = Clip(Sfx + "Spiderman_death_02.wav");
            audio.arrowShot = Clip(Sfx + "ninja_throw_02.wav");
            audio.doubleKill = Clip(Sfx + "double kill 2.wav");
            audio.tripleKill = Clip(Sfx + "triple kill 2.wav");
            audio.land = Clip(Sfx + "main_land_map1_01.wav");

            // Game
            var gameGo = new GameObject("PAGame");
            var game = gameGo.AddComponent<PAGame>();
            game.cam = cam;
            game.canvasScaler = ui.GetComponent<CanvasScaler>();
            game.playerPrefab = AssetDatabase.LoadAssetAtPath<GameObject>(Prefabs + "PA_Player.prefab");
            game.arrowPrefab = AssetDatabase.LoadAssetAtPath<GameObject>(Prefabs + "PA_Arrow.prefab");
            game.hitVfx = AssetDatabase.LoadAssetAtPath<GameObject>(Prefabs + "PA_Hit.prefab");
            game.bloodVfx = AssetDatabase.LoadAssetAtPath<GameObject>(Prefabs + "PA_Blood.prefab");
            var hits = new List<GameObject>();
            for (int h = 1; h <= 7; h++) { var hp = AssetDatabase.LoadAssetAtPath<GameObject>(Prefabs + "PA_Hit" + h + ".prefab"); if (hp != null) hits.Add(hp); }
            game.hitVfxs = hits.ToArray();

            var json = AssetDatabase.LoadAssetAtPath<TextAsset>("Assets/PlayableExport/Data/pa_stages.json");
            var file = JsonUtility.FromJson<PAStageFile>(json.text);
            for (int i = 0; i < file.stages.Length; i++)
                file.stages[i].prefab = AssetDatabase.LoadAssetAtPath<GameObject>(Prefabs + file.stages[i].name + ".prefab");
            game.stages = file.stages;

            // ---- UI wiring ----
            var gameplay = canvas.Find("GamePlay");
            game.gameplayUI = gameplay.gameObject;
            ForceVisible(gameplay.gameObject);
            Hide(gameplay, "Booter Button");
            Hide(gameplay, "Combo Frame");
            Hide(gameplay, "HP");
            game.hpIcons = new GameObject[0];
            game.enemyCountText = gameplay.Find("Enemy Frame/Text (TMP)").GetComponent<TMP_Text>();

            game.stageText = canvas.Find("Text STAGE").GetComponent<TMP_Text>();

            canvas.Find("TUT Panel").gameObject.SetActive(false);
            canvas.Find("MainMenu").gameObject.SetActive(false);
            game.tutorial = BuildTutorial(canvas as RectTransform, game.stageText);

            var win = canvas.Find("WIN Panel");
            ForceVisible(win.gameObject);
            Hide(win, "New Skin");
            Hide(win, "Multiplier Slider");
            Hide(win, "claim Button");
            game.winPanel = win.gameObject;
            game.winTitle = win.Find("Title").gameObject;
            var mainBtn = win.Find("Reward ADS Button");
            mainBtn.gameObject.SetActive(true);
            foreach (Transform c in mainBtn) c.gameObject.SetActive(c.name == "Text (TMP)");
            game.winButton = mainBtn.GetComponent<Button>();
            UsePlainButtonSprite(mainBtn);
            game.winButtonText = mainBtn.Find("Text (TMP)").GetComponent<TMP_Text>();
            FitButtonText(game.winButtonText, "CONTINUE");

            // end card: transparent full-screen click layer inside win panel (behind its button)
            var endGo = new GameObject("EndCard Click", typeof(RectTransform), typeof(Image), typeof(Button));
            var endRt = (RectTransform)endGo.transform;
            endRt.SetParent(win, false);
            endRt.SetAsFirstSibling();
            endRt.anchorMin = Vector2.zero; endRt.anchorMax = Vector2.one;
            endRt.offsetMin = new Vector2(-2000, -2000); endRt.offsetMax = new Vector2(2000, 2000);
            endGo.GetComponent<Image>().color = new Color(0, 0, 0, 0.01f);
            game.endCardRoot = endGo;
            game.endCardButton = endGo.GetComponent<Button>();

            var fail = canvas.Find("FAILED Panel");
            ForceVisible(fail.gameObject);
            game.failPanel = fail.gameObject;
            var revive = fail.Find("Revive Button");
            foreach (Transform c in revive) c.gameObject.SetActive(c.name == "Text (TMP)");
            game.retryButton = revive.GetComponent<Button>();
            UsePlainButtonSprite(revive);
            game.retryText = revive.Find("Text (TMP)").GetComponent<TMP_Text>();
            FitButtonText(game.retryText, "TRY AGAIN");
            var no = fail.Find("No Button");
            game.failCtaButton = no.GetComponent<Button>();
            game.failCtaText = no.Find("Text (TMP)").GetComponent<TMP_Text>();
            FitButtonText(game.failCtaText, "DOWNLOAD");

            var dmg = canvas.Find("Damage Screen Overlay");
            if (dmg != null)
            {
                var cg = dmg.GetComponent<CanvasGroup>();
                if (cg == null) cg = dmg.gameObject.AddComponent<CanvasGroup>();
                cg.alpha = 0f; cg.blocksRaycasts = false; cg.interactable = false;
                foreach (var g in dmg.GetComponentsInChildren<Graphic>(true)) g.raycastTarget = false;
                game.damageOverlay = cg;
            }

            BuildEndCardActor(game, cam, win);

            // full-screen black fade used between stages (top-most)
            var fadeGo = new GameObject("PA Fade", typeof(RectTransform), typeof(Image));
            var frt = (RectTransform)fadeGo.transform;
            frt.SetParent(canvas, false);
            frt.anchorMin = Vector2.zero; frt.anchorMax = Vector2.one;
            frt.offsetMin = new Vector2(-50f, -50f); frt.offsetMax = new Vector2(50f, 50f);
            frt.SetAsLastSibling();
            var fimg = fadeGo.GetComponent<Image>();
            fimg.color = new Color(0f, 0f, 0f, 0f);
            fimg.raycastTarget = false;
            fadeGo.SetActive(false);
            game.fadeOverlay = fimg;

            EditorSceneManager.SaveScene(scene, ScenePath);
            EditorBuildSettings.scenes = new[] { new EditorBuildSettingsScene(ScenePath, true) };
            Debug.Log("[PA] Built " + ScenePath);
        }

        static PATutorial BuildTutorial(RectTransform canvas, TMP_Text styleSource)
        {
            var root = new GameObject("PA Tutorial", typeof(RectTransform));
            var rt = (RectTransform)root.transform;
            rt.SetParent(canvas, false);
            rt.anchorMin = Vector2.zero; rt.anchorMax = Vector2.one;
            rt.offsetMin = Vector2.zero; rt.offsetMax = Vector2.zero;
            rt.SetSiblingIndex(canvas.Find("WIN Panel").GetSiblingIndex());
            var tut = root.AddComponent<PATutorial>();
            tut.canvasRect = canvas;

            // HOLD TO MOVE
            var task = MakeText("Task Text", canvas, styleSource, "HOLD TO MOVE", 110f);
            var trt = task.rectTransform;
            trt.anchorMin = trt.anchorMax = new Vector2(0.5f, 0f);
            trt.pivot = new Vector2(0.5f, 0.5f);
            trt.anchoredPosition = new Vector2(0f, 230f);
            trt.sizeDelta = new Vector2(1000f, 160f);
            tut.taskText = task;

            // YOU label above the hero (positioned at runtime, canvas-centre anchors)
            var you = MakeText("You Label", canvas, styleSource, "YOU", 80f);
            you.color = new Color(1f, 0.85f, 0.2f);
            var yrt = you.rectTransform;
            yrt.anchorMin = yrt.anchorMax = new Vector2(0.5f, 0.5f);
            yrt.sizeDelta = new Vector2(300f, 110f);
            tut.youLabel = you;

            // Hand (canvas-centre anchors, pivot at the fingertip)
            var handGo = new GameObject("Hand", typeof(RectTransform), typeof(Image));
            var hrt = (RectTransform)handGo.transform;
            hrt.SetParent(canvas, false);
            hrt.anchorMin = hrt.anchorMax = new Vector2(0.5f, 0.5f);
            hrt.pivot = new Vector2(0.3f, 0.92f);
            var img = handGo.GetComponent<Image>();
            img.sprite = AssetDatabase.LoadAssetAtPath<Sprite>("Assets/Playable/UI/PA_Hand.png");
            img.raycastTarget = false;
            img.preserveAspect = true;
            hrt.sizeDelta = new Vector2(180f, 225f);
            tut.hand = hrt;

            foreach (var t in new Transform[] { trt, yrt, hrt }) { t.SetParent(rt, false); t.localScale = Vector3.one; }
            return tut;
        }

        static TMP_Text MakeText(string name, RectTransform canvas, TMP_Text style, string value, float size)
        {
            var go = new GameObject(name, typeof(RectTransform), typeof(TextMeshProUGUI));
            go.transform.SetParent(canvas, false);
            var t = go.GetComponent<TextMeshProUGUI>();
            if (style != null) { t.font = style.font; t.fontSharedMaterial = style.fontSharedMaterial; }
            t.text = value;
            t.fontSize = size;
            t.alignment = TextAlignmentOptions.Center;
            t.textWrappingMode = TextWrappingModes.NoWrap;
            t.raycastTarget = false;
            return t;
        }

        static AudioClip Clip(string p)
        {
            var c = AssetDatabase.LoadAssetAtPath<AudioClip>(p);
            if (c == null) Debug.LogWarning("[PA] missing clip " + p);
            return c;
        }

        static AudioClip[] Clips(params string[] paths)
        {
            var list = new List<AudioClip>();
            foreach (var p in paths) { var c = Clip(p); if (c != null) list.Add(c); }
            return list.ToArray();
        }

        static void Hide(Transform parent, string child)
        {
            var t = parent.Find(child);
            if (t != null) t.gameObject.SetActive(false);
        }

        static void ForceVisible(GameObject go)
        {
            var cg = go.GetComponent<CanvasGroup>();
            if (cg != null) { cg.alpha = 1f; cg.interactable = true; cg.blocksRaycasts = true; }
        }

        static void BuildEndCardActor(PAGame game, Camera mainCam, Transform winPanel)
        {
            const int layer = 10; // "EndCardActor" (TagManager)
            mainCam.cullingMask &= ~(1 << layer);

            const string rtPath = "Assets/Playable/UI/PA_EndCardActor.renderTexture";
            var rt = AssetDatabase.LoadAssetAtPath<RenderTexture>(rtPath);
            if (rt == null)
            {
                rt = new RenderTexture(512, 640, 16, RenderTextureFormat.ARGB32);
                rt.name = "PA_EndCardActor";
                AssetDatabase.CreateAsset(rt, rtPath);
            }

            // rig far away from the level
            var rig = new GameObject("EndCard Actor Rig");
            rig.transform.position = new Vector3(300f, 0f, 0f);
            var pivot = new GameObject("FacePivot").transform;
            pivot.SetParent(rig.transform, false);
            var prefab = AssetDatabase.LoadAssetAtPath<GameObject>(Prefabs + "PA_Player.prefab");
            var model = (GameObject)PrefabUtility.InstantiatePrefab(prefab);
            PrefabUtility.UnpackPrefabInstance(model, PrefabUnpackMode.Completely, InteractionMode.AutomatedAction);
            model.transform.SetParent(pivot, false);
            model.transform.localPosition = Vector3.zero;
            model.transform.localRotation = prefab.transform.localRotation;
            foreach (var lr in model.GetComponentsInChildren<LineRenderer>(true)) lr.gameObject.SetActive(false);
            var arrow = model.transform.Find("arrow"); if (arrow != null) arrow.gameObject.SetActive(false);
            var ind = model.transform.Find("AimIndicator"); if (ind != null) ind.gameObject.SetActive(false);
            foreach (var t in rig.GetComponentsInChildren<Transform>(true)) t.gameObject.layer = layer;
            var actor = rig.AddComponent<PAEndCardActor>();
            actor.animator = model.GetComponent<Animator>();

            var camGo = new GameObject("EndCard Actor Camera");
            camGo.transform.SetParent(rig.transform, false);
            camGo.transform.localPosition = new Vector3(0f, 0.55f, -6f);
            var c = camGo.AddComponent<Camera>();
            c.orthographic = true;
            c.orthographicSize = 0.85f;
            c.clearFlags = CameraClearFlags.SolidColor;
            c.backgroundColor = new Color(0f, 0f, 0f, 0f);
            c.cullingMask = 1 << layer;
            c.nearClipPlane = 0.1f; c.farClipPlane = 20f;
            c.targetTexture = rt;
            c.depth = mainCam.depth - 1;
            rig.SetActive(false);

            // RawImage in the empty area between the title and the button
            var imgGo = new GameObject("EndCard Actor", typeof(RectTransform), typeof(RawImage));
            var irt = (RectTransform)imgGo.transform;
            irt.SetParent(winPanel, false);
            irt.anchorMin = irt.anchorMax = new Vector2(0.5f, 1f);
            irt.pivot = new Vector2(0.5f, 0.5f);
            irt.anchoredPosition = new Vector2(0f, -575f);
            irt.sizeDelta = new Vector2(512f, 640f);
            var raw = imgGo.GetComponent<RawImage>();
            raw.texture = rt;
            raw.raycastTarget = false;
            imgGo.SetActive(false);

            game.endCardActorRig = rig;
            game.endCardActorImage = imgGo;
        }

        static void UsePlainButtonSprite(Transform button)
        {
            // TMHF button art Group 26/28 has an ad icon baked in; the START button art does not.
            Sprite plain = null;
            foreach (var guid in AssetDatabase.FindAssets("Group 7 t:Sprite"))
            {
                var path = AssetDatabase.GUIDToAssetPath(guid);
                var sp = AssetDatabase.LoadAssetAtPath<Sprite>(path);
                if (sp != null && sp.name == "Group 7 1") { plain = sp; break; }
            }
            var img = button.GetComponent<Image>();
            if (plain != null && img != null) img.sprite = plain;
        }

        static void FitButtonText(TMP_Text t, string value)
        {
            t.text = value;
            var rt = t.rectTransform;
            rt.anchorMin = Vector2.zero; rt.anchorMax = Vector2.one;
            rt.offsetMin = new Vector2(20f, 8f); rt.offsetMax = new Vector2(-20f, -8f);
            t.alignment = TextAlignmentOptions.Center;
            t.textWrappingMode = TextWrappingModes.NoWrap;
            t.enableAutoSizing = true;
            t.fontSizeMin = 20f; t.fontSizeMax = 72f;
        }

        static void CenterHorizontally(RectTransform rt)
        {
            if (rt == null) return;
            var p = rt.anchoredPosition;
            rt.anchorMin = new Vector2(0.5f, rt.anchorMin.y);
            rt.anchorMax = new Vector2(0.5f, rt.anchorMax.y);
            rt.anchoredPosition = new Vector2(0f, p.y);
        }
    }
}
#endif

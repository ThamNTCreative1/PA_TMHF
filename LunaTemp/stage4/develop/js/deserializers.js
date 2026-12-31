var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i2860 = root || request.c( 'UnityEngine.JointSpring' )
  var i2861 = data
  i2860.spring = i2861[0]
  i2860.damper = i2861[1]
  i2860.targetPosition = i2861[2]
  return i2860
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i2862 = root || request.c( 'UnityEngine.JointMotor' )
  var i2863 = data
  i2862.m_TargetVelocity = i2863[0]
  i2862.m_Force = i2863[1]
  i2862.m_FreeSpin = i2863[2]
  return i2862
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i2864 = root || request.c( 'UnityEngine.JointLimits' )
  var i2865 = data
  i2864.m_Min = i2865[0]
  i2864.m_Max = i2865[1]
  i2864.m_Bounciness = i2865[2]
  i2864.m_BounceMinVelocity = i2865[3]
  i2864.m_ContactDistance = i2865[4]
  i2864.minBounce = i2865[5]
  i2864.maxBounce = i2865[6]
  return i2864
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i2866 = root || request.c( 'UnityEngine.JointDrive' )
  var i2867 = data
  i2866.m_PositionSpring = i2867[0]
  i2866.m_PositionDamper = i2867[1]
  i2866.m_MaximumForce = i2867[2]
  i2866.m_UseAcceleration = i2867[3]
  return i2866
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i2868 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i2869 = data
  i2868.m_Spring = i2869[0]
  i2868.m_Damper = i2869[1]
  return i2868
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i2870 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i2871 = data
  i2870.m_Limit = i2871[0]
  i2870.m_Bounciness = i2871[1]
  i2870.m_ContactDistance = i2871[2]
  return i2870
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i2872 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i2873 = data
  i2872.m_ExtremumSlip = i2873[0]
  i2872.m_ExtremumValue = i2873[1]
  i2872.m_AsymptoteSlip = i2873[2]
  i2872.m_AsymptoteValue = i2873[3]
  i2872.m_Stiffness = i2873[4]
  return i2872
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i2874 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i2875 = data
  i2874.m_LowerAngle = i2875[0]
  i2874.m_UpperAngle = i2875[1]
  return i2874
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i2876 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i2877 = data
  i2876.m_MotorSpeed = i2877[0]
  i2876.m_MaximumMotorTorque = i2877[1]
  return i2876
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i2878 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i2879 = data
  i2878.m_DampingRatio = i2879[0]
  i2878.m_Frequency = i2879[1]
  i2878.m_Angle = i2879[2]
  return i2878
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i2880 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i2881 = data
  i2880.m_LowerTranslation = i2881[0]
  i2880.m_UpperTranslation = i2881[1]
  return i2880
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i2882 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i2883 = data
  i2882.name = i2883[0]
  i2882.width = i2883[1]
  i2882.height = i2883[2]
  i2882.mipmapCount = i2883[3]
  i2882.anisoLevel = i2883[4]
  i2882.filterMode = i2883[5]
  i2882.hdr = !!i2883[6]
  i2882.format = i2883[7]
  i2882.wrapMode = i2883[8]
  i2882.alphaIsTransparency = !!i2883[9]
  i2882.alphaSource = i2883[10]
  i2882.graphicsFormat = i2883[11]
  i2882.sRGBTexture = !!i2883[12]
  i2882.desiredColorSpace = i2883[13]
  i2882.wrapU = i2883[14]
  i2882.wrapV = i2883[15]
  return i2882
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i2884 = root || new pc.UnityMaterial()
  var i2885 = data
  i2884.name = i2885[0]
  request.r(i2885[1], i2885[2], 0, i2884, 'shader')
  i2884.renderQueue = i2885[3]
  i2884.enableInstancing = !!i2885[4]
  var i2887 = i2885[5]
  var i2886 = []
  for(var i = 0; i < i2887.length; i += 1) {
    i2886.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i2887[i + 0]) );
  }
  i2884.floatParameters = i2886
  var i2889 = i2885[6]
  var i2888 = []
  for(var i = 0; i < i2889.length; i += 1) {
    i2888.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i2889[i + 0]) );
  }
  i2884.colorParameters = i2888
  var i2891 = i2885[7]
  var i2890 = []
  for(var i = 0; i < i2891.length; i += 1) {
    i2890.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i2891[i + 0]) );
  }
  i2884.vectorParameters = i2890
  var i2893 = i2885[8]
  var i2892 = []
  for(var i = 0; i < i2893.length; i += 1) {
    i2892.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i2893[i + 0]) );
  }
  i2884.textureParameters = i2892
  var i2895 = i2885[9]
  var i2894 = []
  for(var i = 0; i < i2895.length; i += 1) {
    i2894.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i2895[i + 0]) );
  }
  i2884.materialFlags = i2894
  return i2884
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i2898 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i2899 = data
  i2898.name = i2899[0]
  i2898.value = i2899[1]
  return i2898
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i2902 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i2903 = data
  i2902.name = i2903[0]
  i2902.value = new pc.Color(i2903[1], i2903[2], i2903[3], i2903[4])
  return i2902
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i2906 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i2907 = data
  i2906.name = i2907[0]
  i2906.value = new pc.Vec4( i2907[1], i2907[2], i2907[3], i2907[4] )
  return i2906
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i2910 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i2911 = data
  i2910.name = i2911[0]
  request.r(i2911[1], i2911[2], 0, i2910, 'value')
  return i2910
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i2914 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i2915 = data
  i2914.name = i2915[0]
  i2914.enabled = !!i2915[1]
  return i2914
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i2916 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i2917 = data
  i2916.position = new pc.Vec3( i2917[0], i2917[1], i2917[2] )
  i2916.scale = new pc.Vec3( i2917[3], i2917[4], i2917[5] )
  i2916.rotation = new pc.Quat(i2917[6], i2917[7], i2917[8], i2917[9])
  return i2916
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i2918 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i2919 = data
  request.r(i2919[0], i2919[1], 0, i2918, 'animatorController')
  request.r(i2919[2], i2919[3], 0, i2918, 'avatar')
  i2918.updateMode = i2919[4]
  i2918.hasTransformHierarchy = !!i2919[5]
  i2918.applyRootMotion = !!i2919[6]
  var i2921 = i2919[7]
  var i2920 = []
  for(var i = 0; i < i2921.length; i += 2) {
  request.r(i2921[i + 0], i2921[i + 1], 2, i2920, '')
  }
  i2918.humanBones = i2920
  i2918.enabled = !!i2919[8]
  return i2918
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i2924 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i2925 = data
  i2924.name = i2925[0]
  i2924.tagId = i2925[1]
  i2924.enabled = !!i2925[2]
  i2924.isStatic = !!i2925[3]
  i2924.layer = i2925[4]
  return i2924
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i2926 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i2927 = data
  request.r(i2927[0], i2927[1], 0, i2926, 'sharedMesh')
  var i2929 = i2927[2]
  var i2928 = []
  for(var i = 0; i < i2929.length; i += 2) {
  request.r(i2929[i + 0], i2929[i + 1], 2, i2928, '')
  }
  i2926.bones = i2928
  i2926.updateWhenOffscreen = !!i2927[3]
  i2926.localBounds = i2927[4]
  request.r(i2927[5], i2927[6], 0, i2926, 'rootBone')
  var i2931 = i2927[7]
  var i2930 = []
  for(var i = 0; i < i2931.length; i += 1) {
    i2930.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i2931[i + 0]) );
  }
  i2926.blendShapesWeights = i2930
  i2926.enabled = !!i2927[8]
  request.r(i2927[9], i2927[10], 0, i2926, 'sharedMaterial')
  var i2933 = i2927[11]
  var i2932 = []
  for(var i = 0; i < i2933.length; i += 2) {
  request.r(i2933[i + 0], i2933[i + 1], 2, i2932, '')
  }
  i2926.sharedMaterials = i2932
  i2926.receiveShadows = !!i2927[12]
  i2926.shadowCastingMode = i2927[13]
  i2926.sortingLayerID = i2927[14]
  i2926.sortingOrder = i2927[15]
  i2926.lightmapIndex = i2927[16]
  i2926.lightmapSceneIndex = i2927[17]
  i2926.lightmapScaleOffset = new pc.Vec4( i2927[18], i2927[19], i2927[20], i2927[21] )
  i2926.lightProbeUsage = i2927[22]
  i2926.reflectionProbeUsage = i2927[23]
  return i2926
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i2936 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i2937 = data
  i2936.weight = i2937[0]
  return i2936
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i2940 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i2941 = data
  i2940.name = i2941[0]
  i2940.halfPrecision = !!i2941[1]
  i2940.useSimplification = !!i2941[2]
  i2940.useUInt32IndexFormat = !!i2941[3]
  i2940.vertexCount = i2941[4]
  i2940.aabb = i2941[5]
  var i2943 = i2941[6]
  var i2942 = []
  for(var i = 0; i < i2943.length; i += 1) {
    i2942.push( !!i2943[i + 0] );
  }
  i2940.streams = i2942
  i2940.vertices = i2941[7]
  var i2945 = i2941[8]
  var i2944 = []
  for(var i = 0; i < i2945.length; i += 1) {
    i2944.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i2945[i + 0]) );
  }
  i2940.subMeshes = i2944
  var i2947 = i2941[9]
  var i2946 = []
  for(var i = 0; i < i2947.length; i += 16) {
    i2946.push( new pc.Mat4().setData(i2947[i + 0], i2947[i + 1], i2947[i + 2], i2947[i + 3],  i2947[i + 4], i2947[i + 5], i2947[i + 6], i2947[i + 7],  i2947[i + 8], i2947[i + 9], i2947[i + 10], i2947[i + 11],  i2947[i + 12], i2947[i + 13], i2947[i + 14], i2947[i + 15]) );
  }
  i2940.bindposes = i2946
  var i2949 = i2941[10]
  var i2948 = []
  for(var i = 0; i < i2949.length; i += 1) {
    i2948.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i2949[i + 0]) );
  }
  i2940.blendShapes = i2948
  return i2940
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i2954 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i2955 = data
  i2954.triangles = i2955[0]
  return i2954
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i2960 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i2961 = data
  i2960.name = i2961[0]
  var i2963 = i2961[1]
  var i2962 = []
  for(var i = 0; i < i2963.length; i += 1) {
    i2962.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i2963[i + 0]) );
  }
  i2960.frames = i2962
  return i2960
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i2964 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i2965 = data
  i2964.name = i2965[0]
  i2964.index = i2965[1]
  i2964.startup = !!i2965[2]
  return i2964
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i2966 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i2967 = data
  i2966.aspect = i2967[0]
  i2966.orthographic = !!i2967[1]
  i2966.orthographicSize = i2967[2]
  i2966.backgroundColor = new pc.Color(i2967[3], i2967[4], i2967[5], i2967[6])
  i2966.nearClipPlane = i2967[7]
  i2966.farClipPlane = i2967[8]
  i2966.fieldOfView = i2967[9]
  i2966.depth = i2967[10]
  i2966.clearFlags = i2967[11]
  i2966.cullingMask = i2967[12]
  i2966.rect = i2967[13]
  request.r(i2967[14], i2967[15], 0, i2966, 'targetTexture')
  i2966.usePhysicalProperties = !!i2967[16]
  i2966.focalLength = i2967[17]
  i2966.sensorSize = new pc.Vec2( i2967[18], i2967[19] )
  i2966.lensShift = new pc.Vec2( i2967[20], i2967[21] )
  i2966.gateFit = i2967[22]
  i2966.commandBufferCount = i2967[23]
  i2966.cameraType = i2967[24]
  i2966.enabled = !!i2967[25]
  return i2966
}

Deserializers["LunaController"] = function (request, data, root) {
  var i2968 = root || request.c( 'LunaController' )
  var i2969 = data
  request.r(i2969[0], i2969[1], 0, i2968, 'BGImage')
  request.r(i2969[2], i2969[3], 0, i2968, 'BGM')
  i2968.BGMVolume = i2969[4]
  i2968.MarvelDC = i2969[5]
  i2968.LimitClick = !!i2969[6]
  i2968.MaxClick = i2969[7]
  i2968.LimitTimePlay = !!i2969[8]
  i2968.TimePlay = i2969[9]
  var i2971 = i2969[10]
  var i2970 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i2971.length; i += 2) {
  request.r(i2971[i + 0], i2971[i + 1], 1, i2970, '')
  }
  i2968.CTA = i2970
  request.r(i2969[11], i2969[12], 0, i2968, 'endCard')
  return i2968
}

Deserializers["GameController"] = function (request, data, root) {
  var i2974 = root || request.c( 'GameController' )
  var i2975 = data
  request.r(i2975[0], i2975[1], 0, i2974, 'luna')
  request.r(i2975[2], i2975[3], 0, i2974, 'layout')
  request.r(i2975[4], i2975[5], 0, i2974, 'sound')
  request.r(i2975[6], i2975[7], 0, i2974, 'preview')
  request.r(i2975[8], i2975[9], 0, i2974, 'background')
  var i2977 = i2975[10]
  var i2976 = []
  for(var i = 0; i < i2977.length; i += 2) {
  request.r(i2977[i + 0], i2977[i + 1], 2, i2976, '')
  }
  i2974.tabs = i2976
  var i2979 = i2975[11]
  var i2978 = []
  for(var i = 0; i < i2979.length; i += 2) {
  request.r(i2979[i + 0], i2979[i + 1], 2, i2978, '')
  }
  i2974.cards = i2978
  i2974.startTab = i2975[12]
  request.r(i2975[13], i2975[14], 0, i2974, 'startCard')
  request.r(i2975[15], i2975[16], 0, i2974, 'startCardNoMarvelDC')
  return i2974
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i2984 = root || request.c( 'LayoutController' )
  var i2985 = data
  var i2987 = i2985[0]
  var i2986 = []
  for(var i = 0; i < i2987.length; i += 1) {
    i2986.push( request.d('LayoutController+Item', i2987[i + 0]) );
  }
  i2984.items = i2986
  request.r(i2985[1], i2985[2], 0, i2984, 'screenRect')
  request.r(i2985[3], i2985[4], 0, i2984, 'background')
  request.r(i2985[5], i2985[6], 0, i2984, 'modelStage')
  request.r(i2985[7], i2985[8], 0, i2984, 'feetAnchor')
  i2984.modelDepth = i2985[9]
  i2984.modelScale = i2985[10]
  return i2984
}

Deserializers["LayoutController+Item"] = function (request, data, root) {
  var i2990 = root || request.c( 'LayoutController+Item' )
  var i2991 = data
  request.r(i2991[0], i2991[1], 0, i2990, 'target')
  request.r(i2991[2], i2991[3], 0, i2990, 'portraitSlot')
  request.r(i2991[4], i2991[5], 0, i2990, 'landscapeSlot')
  i2990.stretch = !!i2991[6]
  return i2990
}

Deserializers["AudioController"] = function (request, data, root) {
  var i2992 = root || request.c( 'AudioController' )
  var i2993 = data
  request.r(i2993[0], i2993[1], 0, i2992, 'luna')
  request.r(i2993[2], i2993[3], 0, i2992, 'music')
  request.r(i2993[4], i2993[5], 0, i2992, 'sfx')
  request.r(i2993[6], i2993[7], 0, i2992, 'click')
  return i2992
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i2994 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i2995 = data
  request.r(i2995[0], i2995[1], 0, i2994, 'clip')
  request.r(i2995[2], i2995[3], 0, i2994, 'outputAudioMixerGroup')
  i2994.playOnAwake = !!i2995[4]
  i2994.loop = !!i2995[5]
  i2994.time = i2995[6]
  i2994.volume = i2995[7]
  i2994.pitch = i2995[8]
  i2994.enabled = !!i2995[9]
  return i2994
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i2996 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i2997 = data
  i2996.pivot = new pc.Vec2( i2997[0], i2997[1] )
  i2996.anchorMin = new pc.Vec2( i2997[2], i2997[3] )
  i2996.anchorMax = new pc.Vec2( i2997[4], i2997[5] )
  i2996.sizeDelta = new pc.Vec2( i2997[6], i2997[7] )
  i2996.anchoredPosition3D = new pc.Vec3( i2997[8], i2997[9], i2997[10] )
  i2996.rotation = new pc.Quat(i2997[11], i2997[12], i2997[13], i2997[14])
  i2996.scale = new pc.Vec3( i2997[15], i2997[16], i2997[17] )
  return i2996
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i2998 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i2999 = data
  i2998.planeDistance = i2999[0]
  i2998.referencePixelsPerUnit = i2999[1]
  i2998.isFallbackOverlay = !!i2999[2]
  i2998.renderMode = i2999[3]
  i2998.renderOrder = i2999[4]
  i2998.sortingLayerName = i2999[5]
  i2998.sortingOrder = i2999[6]
  i2998.scaleFactor = i2999[7]
  request.r(i2999[8], i2999[9], 0, i2998, 'worldCamera')
  i2998.overrideSorting = !!i2999[10]
  i2998.pixelPerfect = !!i2999[11]
  i2998.targetDisplay = i2999[12]
  i2998.overridePixelPerfect = !!i2999[13]
  i2998.enabled = !!i2999[14]
  return i2998
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i3000 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i3001 = data
  i3000.m_UiScaleMode = i3001[0]
  i3000.m_ReferencePixelsPerUnit = i3001[1]
  i3000.m_ScaleFactor = i3001[2]
  i3000.m_ReferenceResolution = new pc.Vec2( i3001[3], i3001[4] )
  i3000.m_ScreenMatchMode = i3001[5]
  i3000.m_MatchWidthOrHeight = i3001[6]
  i3000.m_PhysicalUnit = i3001[7]
  i3000.m_FallbackScreenDPI = i3001[8]
  i3000.m_DefaultSpriteDPI = i3001[9]
  i3000.m_DynamicPixelsPerUnit = i3001[10]
  i3000.m_PresetInfoIsWorld = !!i3001[11]
  return i3000
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i3002 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i3003 = data
  i3002.cullTransparentMesh = !!i3003[0]
  return i3002
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i3004 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i3005 = data
  request.r(i3005[0], i3005[1], 0, i3004, 'm_Texture')
  i3004.m_UVRect = UnityEngine.Rect.MinMaxRect(i3005[2], i3005[3], i3005[4], i3005[5])
  request.r(i3005[6], i3005[7], 0, i3004, 'm_Material')
  i3004.m_Maskable = !!i3005[8]
  i3004.m_Color = new pc.Color(i3005[9], i3005[10], i3005[11], i3005[12])
  i3004.m_RaycastTarget = !!i3005[13]
  i3004.m_RaycastPadding = new pc.Vec4( i3005[14], i3005[15], i3005[16], i3005[17] )
  return i3004
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i3006 = root || request.c( 'UnityEngine.UI.Image' )
  var i3007 = data
  request.r(i3007[0], i3007[1], 0, i3006, 'm_Sprite')
  i3006.m_Type = i3007[2]
  i3006.m_PreserveAspect = !!i3007[3]
  i3006.m_FillCenter = !!i3007[4]
  i3006.m_FillMethod = i3007[5]
  i3006.m_FillAmount = i3007[6]
  i3006.m_FillClockwise = !!i3007[7]
  i3006.m_FillOrigin = i3007[8]
  i3006.m_UseSpriteMesh = !!i3007[9]
  i3006.m_PixelsPerUnitMultiplier = i3007[10]
  request.r(i3007[11], i3007[12], 0, i3006, 'm_Material')
  i3006.m_Maskable = !!i3007[13]
  i3006.m_Color = new pc.Color(i3007[14], i3007[15], i3007[16], i3007[17])
  i3006.m_RaycastTarget = !!i3007[18]
  i3006.m_RaycastPadding = new pc.Vec4( i3007[19], i3007[20], i3007[21], i3007[22] )
  return i3006
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i3008 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i3009 = data
  i3008.m_IgnoreReversedGraphics = !!i3009[0]
  i3008.m_BlockingObjects = i3009[1]
  i3008.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i3009[2] )
  return i3008
}

Deserializers["SkinPreview"] = function (request, data, root) {
  var i3010 = root || request.c( 'SkinPreview' )
  var i3011 = data
  request.r(i3011[0], i3011[1], 0, i3010, 'pivot')
  request.r(i3011[2], i3011[3], 0, i3010, 'hint')
  i3010.frontAngle = i3011[4]
  i3010.degreesPerScreen = i3011[5]
  i3010.popTime = i3011[6]
  i3010.hintDistance = i3011[7]
  i3010.hintSpeed = i3011[8]
  return i3010
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i3012 = root || request.c( 'UnityEngine.UI.Button' )
  var i3013 = data
  i3012.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i3013[0], i3012.m_OnClick)
  i3012.m_Navigation = request.d('UnityEngine.UI.Navigation', i3013[1], i3012.m_Navigation)
  i3012.m_Transition = i3013[2]
  i3012.m_Colors = request.d('UnityEngine.UI.ColorBlock', i3013[3], i3012.m_Colors)
  i3012.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i3013[4], i3012.m_SpriteState)
  i3012.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i3013[5], i3012.m_AnimationTriggers)
  i3012.m_Interactable = !!i3013[6]
  request.r(i3013[7], i3013[8], 0, i3012, 'm_TargetGraphic')
  return i3012
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i3014 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i3015 = data
  i3014.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i3015[0], i3014.m_PersistentCalls)
  return i3014
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i3016 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i3017 = data
  var i3019 = i3017[0]
  var i3018 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i3019.length; i += 1) {
    i3018.add(request.d('UnityEngine.Events.PersistentCall', i3019[i + 0]));
  }
  i3016.m_Calls = i3018
  return i3016
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i3022 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i3023 = data
  request.r(i3023[0], i3023[1], 0, i3022, 'm_Target')
  i3022.m_TargetAssemblyTypeName = i3023[2]
  i3022.m_MethodName = i3023[3]
  i3022.m_Mode = i3023[4]
  i3022.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i3023[5], i3022.m_Arguments)
  i3022.m_CallState = i3023[6]
  return i3022
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i3024 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i3025 = data
  i3024.m_Mode = i3025[0]
  i3024.m_WrapAround = !!i3025[1]
  request.r(i3025[2], i3025[3], 0, i3024, 'm_SelectOnUp')
  request.r(i3025[4], i3025[5], 0, i3024, 'm_SelectOnDown')
  request.r(i3025[6], i3025[7], 0, i3024, 'm_SelectOnLeft')
  request.r(i3025[8], i3025[9], 0, i3024, 'm_SelectOnRight')
  return i3024
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i3026 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i3027 = data
  i3026.m_NormalColor = new pc.Color(i3027[0], i3027[1], i3027[2], i3027[3])
  i3026.m_HighlightedColor = new pc.Color(i3027[4], i3027[5], i3027[6], i3027[7])
  i3026.m_PressedColor = new pc.Color(i3027[8], i3027[9], i3027[10], i3027[11])
  i3026.m_SelectedColor = new pc.Color(i3027[12], i3027[13], i3027[14], i3027[15])
  i3026.m_DisabledColor = new pc.Color(i3027[16], i3027[17], i3027[18], i3027[19])
  i3026.m_ColorMultiplier = i3027[20]
  i3026.m_FadeDuration = i3027[21]
  return i3026
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i3028 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i3029 = data
  request.r(i3029[0], i3029[1], 0, i3028, 'm_HighlightedSprite')
  request.r(i3029[2], i3029[3], 0, i3028, 'm_PressedSprite')
  request.r(i3029[4], i3029[5], 0, i3028, 'm_SelectedSprite')
  request.r(i3029[6], i3029[7], 0, i3028, 'm_DisabledSprite')
  return i3028
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i3030 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i3031 = data
  i3030.m_NormalTrigger = i3031[0]
  i3030.m_HighlightedTrigger = i3031[1]
  i3030.m_PressedTrigger = i3031[2]
  i3030.m_SelectedTrigger = i3031[3]
  i3030.m_DisabledTrigger = i3031[4]
  return i3030
}

Deserializers["SkinTab"] = function (request, data, root) {
  var i3032 = root || request.c( 'SkinTab' )
  var i3033 = data
  request.r(i3033[0], i3033[1], 0, i3032, 'button')
  request.r(i3033[2], i3033[3], 0, i3032, 'normal')
  request.r(i3033[4], i3033[5], 0, i3032, 'highlight')
  request.r(i3033[6], i3033[7], 0, i3032, 'list')
  request.r(i3033[8], i3033[9], 0, i3032, 'listNoMarvelDC')
  return i3032
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i3034 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i3035 = data
  i3034.m_hasFontAssetChanged = !!i3035[0]
  request.r(i3035[1], i3035[2], 0, i3034, 'm_baseMaterial')
  i3034.m_maskOffset = new pc.Vec4( i3035[3], i3035[4], i3035[5], i3035[6] )
  i3034.m_text = i3035[7]
  i3034.m_isRightToLeft = !!i3035[8]
  request.r(i3035[9], i3035[10], 0, i3034, 'm_fontAsset')
  request.r(i3035[11], i3035[12], 0, i3034, 'm_sharedMaterial')
  var i3037 = i3035[13]
  var i3036 = []
  for(var i = 0; i < i3037.length; i += 2) {
  request.r(i3037[i + 0], i3037[i + 1], 2, i3036, '')
  }
  i3034.m_fontSharedMaterials = i3036
  request.r(i3035[14], i3035[15], 0, i3034, 'm_fontMaterial')
  var i3039 = i3035[16]
  var i3038 = []
  for(var i = 0; i < i3039.length; i += 2) {
  request.r(i3039[i + 0], i3039[i + 1], 2, i3038, '')
  }
  i3034.m_fontMaterials = i3038
  i3034.m_fontColor32 = UnityEngine.Color32.ConstructColor(i3035[17], i3035[18], i3035[19], i3035[20])
  i3034.m_fontColor = new pc.Color(i3035[21], i3035[22], i3035[23], i3035[24])
  i3034.m_enableVertexGradient = !!i3035[25]
  i3034.m_colorMode = i3035[26]
  i3034.m_fontColorGradient = request.d('TMPro.VertexGradient', i3035[27], i3034.m_fontColorGradient)
  request.r(i3035[28], i3035[29], 0, i3034, 'm_fontColorGradientPreset')
  request.r(i3035[30], i3035[31], 0, i3034, 'm_spriteAsset')
  i3034.m_tintAllSprites = !!i3035[32]
  request.r(i3035[33], i3035[34], 0, i3034, 'm_StyleSheet')
  i3034.m_TextStyleHashCode = i3035[35]
  i3034.m_overrideHtmlColors = !!i3035[36]
  i3034.m_faceColor = UnityEngine.Color32.ConstructColor(i3035[37], i3035[38], i3035[39], i3035[40])
  i3034.m_fontSize = i3035[41]
  i3034.m_fontSizeBase = i3035[42]
  i3034.m_fontWeight = i3035[43]
  i3034.m_enableAutoSizing = !!i3035[44]
  i3034.m_fontSizeMin = i3035[45]
  i3034.m_fontSizeMax = i3035[46]
  i3034.m_fontStyle = i3035[47]
  i3034.m_HorizontalAlignment = i3035[48]
  i3034.m_VerticalAlignment = i3035[49]
  i3034.m_textAlignment = i3035[50]
  i3034.m_characterSpacing = i3035[51]
  i3034.m_characterHorizontalScale = i3035[52]
  i3034.m_wordSpacing = i3035[53]
  i3034.m_lineSpacing = i3035[54]
  i3034.m_lineSpacingMax = i3035[55]
  i3034.m_paragraphSpacing = i3035[56]
  i3034.m_charWidthMaxAdj = i3035[57]
  i3034.m_TextWrappingMode = i3035[58]
  i3034.m_wordWrappingRatios = i3035[59]
  i3034.m_overflowMode = i3035[60]
  request.r(i3035[61], i3035[62], 0, i3034, 'm_linkedTextComponent')
  request.r(i3035[63], i3035[64], 0, i3034, 'parentLinkedComponent')
  i3034.m_enableKerning = !!i3035[65]
  var i3041 = i3035[66]
  var i3040 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i3041.length; i += 1) {
    i3040.add(i3041[i + 0]);
  }
  i3034.m_ActiveFontFeatures = i3040
  i3034.m_enableExtraPadding = !!i3035[67]
  i3034.checkPaddingRequired = !!i3035[68]
  i3034.m_isRichText = !!i3035[69]
  i3034.m_parseCtrlCharacters = !!i3035[70]
  i3034.m_isOrthographic = !!i3035[71]
  i3034.m_isCullingEnabled = !!i3035[72]
  i3034.m_horizontalMapping = i3035[73]
  i3034.m_verticalMapping = i3035[74]
  i3034.m_uvLineOffset = i3035[75]
  i3034.m_geometrySortingOrder = i3035[76]
  i3034.m_IsTextObjectScaleStatic = !!i3035[77]
  i3034.m_VertexBufferAutoSizeReduction = !!i3035[78]
  i3034.m_useMaxVisibleDescender = !!i3035[79]
  i3034.m_pageToDisplay = i3035[80]
  i3034.m_margin = new pc.Vec4( i3035[81], i3035[82], i3035[83], i3035[84] )
  i3034.m_isUsingLegacyAnimationComponent = !!i3035[85]
  i3034.m_isVolumetricText = !!i3035[86]
  request.r(i3035[87], i3035[88], 0, i3034, 'm_Material')
  i3034.m_EmojiFallbackSupport = !!i3035[89]
  i3034.m_Maskable = !!i3035[90]
  i3034.m_Color = new pc.Color(i3035[91], i3035[92], i3035[93], i3035[94])
  i3034.m_RaycastTarget = !!i3035[95]
  i3034.m_RaycastPadding = new pc.Vec4( i3035[96], i3035[97], i3035[98], i3035[99] )
  return i3034
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i3042 = root || request.c( 'TMPro.VertexGradient' )
  var i3043 = data
  i3042.topLeft = new pc.Color(i3043[0], i3043[1], i3043[2], i3043[3])
  i3042.topRight = new pc.Color(i3043[4], i3043[5], i3043[6], i3043[7])
  i3042.bottomLeft = new pc.Color(i3043[8], i3043[9], i3043[10], i3043[11])
  i3042.bottomRight = new pc.Color(i3043[12], i3043[13], i3043[14], i3043[15])
  return i3042
}

Deserializers["SkinCard"] = function (request, data, root) {
  var i3046 = root || request.c( 'SkinCard' )
  var i3047 = data
  request.r(i3047[0], i3047[1], 0, i3046, 'button')
  request.r(i3047[2], i3047[3], 0, i3046, 'visual')
  request.r(i3047[4], i3047[5], 0, i3046, 'selectedFrame')
  request.r(i3047[6], i3047[7], 0, i3046, 'skinPrefab')
  i3046.selectedScale = i3047[8]
  return i3046
}

Deserializers["PulseScale"] = function (request, data, root) {
  var i3048 = root || request.c( 'PulseScale' )
  var i3049 = data
  i3048.amount = i3049[0]
  i3048.speed = i3049[1]
  return i3048
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i3050 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i3051 = data
  request.r(i3051[0], i3051[1], 0, i3050, 'm_FirstSelected')
  i3050.m_sendNavigationEvents = !!i3051[2]
  i3050.m_DragThreshold = i3051[3]
  return i3050
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i3052 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i3053 = data
  i3052.m_HorizontalAxis = i3053[0]
  i3052.m_VerticalAxis = i3053[1]
  i3052.m_SubmitButton = i3053[2]
  i3052.m_CancelButton = i3053[3]
  i3052.m_InputActionsPerSecond = i3053[4]
  i3052.m_RepeatDelay = i3053[5]
  i3052.m_ForceModuleActive = !!i3053[6]
  i3052.m_SendPointerHoverToParent = !!i3053[7]
  return i3052
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i3054 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i3055 = data
  i3054.ambientIntensity = i3055[0]
  i3054.reflectionIntensity = i3055[1]
  i3054.ambientMode = i3055[2]
  i3054.ambientLight = new pc.Color(i3055[3], i3055[4], i3055[5], i3055[6])
  i3054.ambientSkyColor = new pc.Color(i3055[7], i3055[8], i3055[9], i3055[10])
  i3054.ambientGroundColor = new pc.Color(i3055[11], i3055[12], i3055[13], i3055[14])
  i3054.ambientEquatorColor = new pc.Color(i3055[15], i3055[16], i3055[17], i3055[18])
  i3054.fogColor = new pc.Color(i3055[19], i3055[20], i3055[21], i3055[22])
  i3054.fogEndDistance = i3055[23]
  i3054.fogStartDistance = i3055[24]
  i3054.fogDensity = i3055[25]
  i3054.fog = !!i3055[26]
  request.r(i3055[27], i3055[28], 0, i3054, 'skybox')
  i3054.fogMode = i3055[29]
  var i3057 = i3055[30]
  var i3056 = []
  for(var i = 0; i < i3057.length; i += 1) {
    i3056.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i3057[i + 0]) );
  }
  i3054.lightmaps = i3056
  i3054.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i3055[31], i3054.lightProbes)
  i3054.lightmapsMode = i3055[32]
  i3054.mixedBakeMode = i3055[33]
  i3054.environmentLightingMode = i3055[34]
  i3054.ambientProbe = new pc.SphericalHarmonicsL2(i3055[35])
  request.r(i3055[36], i3055[37], 0, i3054, 'customReflection')
  request.r(i3055[38], i3055[39], 0, i3054, 'defaultReflection')
  i3054.defaultReflectionMode = i3055[40]
  i3054.defaultReflectionResolution = i3055[41]
  i3054.sunLightObjectId = i3055[42]
  i3054.pixelLightCount = i3055[43]
  i3054.defaultReflectionHDR = !!i3055[44]
  i3054.hasLightDataAsset = !!i3055[45]
  i3054.hasManualGenerate = !!i3055[46]
  return i3054
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i3060 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i3061 = data
  request.r(i3061[0], i3061[1], 0, i3060, 'lightmapColor')
  request.r(i3061[2], i3061[3], 0, i3060, 'lightmapDirection')
  request.r(i3061[4], i3061[5], 0, i3060, 'shadowMask')
  return i3060
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i3062 = root || new UnityEngine.LightProbes()
  var i3063 = data
  return i3062
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i3070 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i3071 = data
  var i3073 = i3071[0]
  var i3072 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i3073.length; i += 1) {
    i3072.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i3073[i + 0]));
  }
  i3070.ShaderCompilationErrors = i3072
  i3070.name = i3071[1]
  i3070.guid = i3071[2]
  var i3075 = i3071[3]
  var i3074 = []
  for(var i = 0; i < i3075.length; i += 1) {
    i3074.push( i3075[i + 0] );
  }
  i3070.shaderDefinedKeywords = i3074
  var i3077 = i3071[4]
  var i3076 = []
  for(var i = 0; i < i3077.length; i += 1) {
    i3076.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i3077[i + 0]) );
  }
  i3070.passes = i3076
  var i3079 = i3071[5]
  var i3078 = []
  for(var i = 0; i < i3079.length; i += 1) {
    i3078.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i3079[i + 0]) );
  }
  i3070.usePasses = i3078
  var i3081 = i3071[6]
  var i3080 = []
  for(var i = 0; i < i3081.length; i += 1) {
    i3080.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i3081[i + 0]) );
  }
  i3070.defaultParameterValues = i3080
  request.r(i3071[7], i3071[8], 0, i3070, 'unityFallbackShader')
  i3070.readDepth = !!i3071[9]
  i3070.hasDepthOnlyPass = !!i3071[10]
  i3070.isCreatedByShaderGraph = !!i3071[11]
  i3070.disableBatching = !!i3071[12]
  i3070.compiled = !!i3071[13]
  return i3070
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i3084 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i3085 = data
  i3084.shaderName = i3085[0]
  i3084.errorMessage = i3085[1]
  return i3084
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i3090 = root || new pc.UnityShaderPass()
  var i3091 = data
  i3090.id = i3091[0]
  i3090.subShaderIndex = i3091[1]
  i3090.name = i3091[2]
  i3090.passType = i3091[3]
  i3090.grabPassTextureName = i3091[4]
  i3090.usePass = !!i3091[5]
  i3090.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3091[6], i3090.zTest)
  i3090.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3091[7], i3090.zWrite)
  i3090.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3091[8], i3090.culling)
  i3090.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i3091[9], i3090.blending)
  i3090.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i3091[10], i3090.alphaBlending)
  i3090.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3091[11], i3090.colorWriteMask)
  i3090.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3091[12], i3090.offsetUnits)
  i3090.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3091[13], i3090.offsetFactor)
  i3090.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3091[14], i3090.stencilRef)
  i3090.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3091[15], i3090.stencilReadMask)
  i3090.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3091[16], i3090.stencilWriteMask)
  i3090.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i3091[17], i3090.stencilOp)
  i3090.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i3091[18], i3090.stencilOpFront)
  i3090.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i3091[19], i3090.stencilOpBack)
  var i3093 = i3091[20]
  var i3092 = []
  for(var i = 0; i < i3093.length; i += 1) {
    i3092.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i3093[i + 0]) );
  }
  i3090.tags = i3092
  var i3095 = i3091[21]
  var i3094 = []
  for(var i = 0; i < i3095.length; i += 1) {
    i3094.push( i3095[i + 0] );
  }
  i3090.passDefinedKeywords = i3094
  var i3097 = i3091[22]
  var i3096 = []
  for(var i = 0; i < i3097.length; i += 1) {
    i3096.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i3097[i + 0]) );
  }
  i3090.passDefinedKeywordGroups = i3096
  var i3099 = i3091[23]
  var i3098 = []
  for(var i = 0; i < i3099.length; i += 1) {
    i3098.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i3099[i + 0]) );
  }
  i3090.variants = i3098
  var i3101 = i3091[24]
  var i3100 = []
  for(var i = 0; i < i3101.length; i += 1) {
    i3100.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i3101[i + 0]) );
  }
  i3090.excludedVariants = i3100
  i3090.hasDepthReader = !!i3091[25]
  return i3090
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i3102 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i3103 = data
  i3102.val = i3103[0]
  i3102.name = i3103[1]
  return i3102
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i3104 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i3105 = data
  i3104.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3105[0], i3104.src)
  i3104.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3105[1], i3104.dst)
  i3104.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3105[2], i3104.op)
  return i3104
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i3106 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i3107 = data
  i3106.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3107[0], i3106.pass)
  i3106.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3107[1], i3106.fail)
  i3106.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3107[2], i3106.zFail)
  i3106.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3107[3], i3106.comp)
  return i3106
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i3110 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i3111 = data
  i3110.name = i3111[0]
  i3110.value = i3111[1]
  return i3110
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i3114 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i3115 = data
  var i3117 = i3115[0]
  var i3116 = []
  for(var i = 0; i < i3117.length; i += 1) {
    i3116.push( i3117[i + 0] );
  }
  i3114.keywords = i3116
  i3114.hasDiscard = !!i3115[1]
  return i3114
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i3120 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i3121 = data
  i3120.passId = i3121[0]
  i3120.subShaderIndex = i3121[1]
  var i3123 = i3121[2]
  var i3122 = []
  for(var i = 0; i < i3123.length; i += 1) {
    i3122.push( i3123[i + 0] );
  }
  i3120.keywords = i3122
  i3120.vertexProgram = i3121[3]
  i3120.fragmentProgram = i3121[4]
  i3120.exportedForWebGl2 = !!i3121[5]
  i3120.readDepth = !!i3121[6]
  return i3120
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i3126 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i3127 = data
  request.r(i3127[0], i3127[1], 0, i3126, 'shader')
  i3126.pass = i3127[2]
  return i3126
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i3130 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i3131 = data
  i3130.name = i3131[0]
  i3130.type = i3131[1]
  i3130.value = new pc.Vec4( i3131[2], i3131[3], i3131[4], i3131[5] )
  i3130.textureValue = i3131[6]
  i3130.shaderPropertyFlag = i3131[7]
  return i3130
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i3132 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i3133 = data
  i3132.name = i3133[0]
  request.r(i3133[1], i3133[2], 0, i3132, 'texture')
  i3132.aabb = i3133[3]
  i3132.vertices = i3133[4]
  i3132.triangles = i3133[5]
  i3132.textureRect = UnityEngine.Rect.MinMaxRect(i3133[6], i3133[7], i3133[8], i3133[9])
  i3132.packedRect = UnityEngine.Rect.MinMaxRect(i3133[10], i3133[11], i3133[12], i3133[13])
  i3132.border = new pc.Vec4( i3133[14], i3133[15], i3133[16], i3133[17] )
  i3132.transparency = i3133[18]
  i3132.bounds = i3133[19]
  i3132.pixelsPerUnit = i3133[20]
  i3132.textureWidth = i3133[21]
  i3132.textureHeight = i3133[22]
  i3132.nativeSize = new pc.Vec2( i3133[23], i3133[24] )
  i3132.pivot = new pc.Vec2( i3133[25], i3133[26] )
  i3132.textureRectOffset = new pc.Vec2( i3133[27], i3133[28] )
  return i3132
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i3134 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i3135 = data
  i3134.name = i3135[0]
  return i3134
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i3136 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i3137 = data
  i3136.name = i3137[0]
  i3136.wrapMode = i3137[1]
  i3136.isLooping = !!i3137[2]
  i3136.length = i3137[3]
  var i3139 = i3137[4]
  var i3138 = []
  for(var i = 0; i < i3139.length; i += 1) {
    i3138.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i3139[i + 0]) );
  }
  i3136.curves = i3138
  var i3141 = i3137[5]
  var i3140 = []
  for(var i = 0; i < i3141.length; i += 1) {
    i3140.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i3141[i + 0]) );
  }
  i3136.events = i3140
  i3136.halfPrecision = !!i3137[6]
  i3136._frameRate = i3137[7]
  i3136.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i3137[8], i3136.localBounds)
  i3136.hasMuscleCurves = !!i3137[9]
  var i3143 = i3137[10]
  var i3142 = []
  for(var i = 0; i < i3143.length; i += 1) {
    i3142.push( i3143[i + 0] );
  }
  i3136.clipMuscleConstant = i3142
  i3136.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i3137[11], i3136.clipBindingConstant)
  return i3136
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i3146 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i3147 = data
  i3146.path = i3147[0]
  i3146.hash = i3147[1]
  i3146.componentType = i3147[2]
  i3146.property = i3147[3]
  i3146.keys = i3147[4]
  var i3149 = i3147[5]
  var i3148 = []
  for(var i = 0; i < i3149.length; i += 1) {
    i3148.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i3149[i + 0]) );
  }
  i3146.objectReferenceKeys = i3148
  return i3146
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i3152 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i3153 = data
  i3152.time = i3153[0]
  request.r(i3153[1], i3153[2], 0, i3152, 'value')
  return i3152
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i3156 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i3157 = data
  i3156.functionName = i3157[0]
  i3156.floatParameter = i3157[1]
  i3156.intParameter = i3157[2]
  i3156.stringParameter = i3157[3]
  request.r(i3157[4], i3157[5], 0, i3156, 'objectReferenceParameter')
  i3156.time = i3157[6]
  return i3156
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i3158 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i3159 = data
  i3158.center = new pc.Vec3( i3159[0], i3159[1], i3159[2] )
  i3158.extends = new pc.Vec3( i3159[3], i3159[4], i3159[5] )
  return i3158
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i3162 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i3163 = data
  var i3165 = i3163[0]
  var i3164 = []
  for(var i = 0; i < i3165.length; i += 1) {
    i3164.push( i3165[i + 0] );
  }
  i3162.genericBindings = i3164
  var i3167 = i3163[1]
  var i3166 = []
  for(var i = 0; i < i3167.length; i += 1) {
    i3166.push( i3167[i + 0] );
  }
  i3162.pptrCurveMapping = i3166
  return i3162
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i3168 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i3169 = data
  i3168.name = i3169[0]
  var i3171 = i3169[1]
  var i3170 = []
  for(var i = 0; i < i3171.length; i += 1) {
    i3170.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i3171[i + 0]) );
  }
  i3168.layers = i3170
  var i3173 = i3169[2]
  var i3172 = []
  for(var i = 0; i < i3173.length; i += 1) {
    i3172.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i3173[i + 0]) );
  }
  i3168.parameters = i3172
  i3168.animationClips = i3169[3]
  i3168.avatarUnsupported = i3169[4]
  return i3168
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i3176 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i3177 = data
  i3176.name = i3177[0]
  i3176.defaultWeight = i3177[1]
  i3176.blendingMode = i3177[2]
  i3176.avatarMask = i3177[3]
  i3176.syncedLayerIndex = i3177[4]
  i3176.syncedLayerAffectsTiming = !!i3177[5]
  i3176.syncedLayers = i3177[6]
  i3176.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i3177[7], i3176.stateMachine)
  return i3176
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i3178 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i3179 = data
  i3178.id = i3179[0]
  i3178.name = i3179[1]
  i3178.path = i3179[2]
  var i3181 = i3179[3]
  var i3180 = []
  for(var i = 0; i < i3181.length; i += 1) {
    i3180.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i3181[i + 0]) );
  }
  i3178.states = i3180
  var i3183 = i3179[4]
  var i3182 = []
  for(var i = 0; i < i3183.length; i += 1) {
    i3182.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i3183[i + 0]) );
  }
  i3178.machines = i3182
  var i3185 = i3179[5]
  var i3184 = []
  for(var i = 0; i < i3185.length; i += 1) {
    i3184.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i3185[i + 0]) );
  }
  i3178.entryStateTransitions = i3184
  var i3187 = i3179[6]
  var i3186 = []
  for(var i = 0; i < i3187.length; i += 1) {
    i3186.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i3187[i + 0]) );
  }
  i3178.exitStateTransitions = i3186
  var i3189 = i3179[7]
  var i3188 = []
  for(var i = 0; i < i3189.length; i += 1) {
    i3188.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i3189[i + 0]) );
  }
  i3178.anyStateTransitions = i3188
  i3178.defaultStateId = i3179[8]
  return i3178
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i3192 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i3193 = data
  i3192.id = i3193[0]
  i3192.name = i3193[1]
  i3192.cycleOffset = i3193[2]
  i3192.cycleOffsetParameter = i3193[3]
  i3192.cycleOffsetParameterActive = !!i3193[4]
  i3192.mirror = !!i3193[5]
  i3192.mirrorParameter = i3193[6]
  i3192.mirrorParameterActive = !!i3193[7]
  i3192.motionId = i3193[8]
  i3192.nameHash = i3193[9]
  i3192.fullPathHash = i3193[10]
  i3192.speed = i3193[11]
  i3192.speedParameter = i3193[12]
  i3192.speedParameterActive = !!i3193[13]
  i3192.tag = i3193[14]
  i3192.tagHash = i3193[15]
  i3192.writeDefaultValues = !!i3193[16]
  var i3195 = i3193[17]
  var i3194 = []
  for(var i = 0; i < i3195.length; i += 2) {
  request.r(i3195[i + 0], i3195[i + 1], 2, i3194, '')
  }
  i3192.behaviours = i3194
  var i3197 = i3193[18]
  var i3196 = []
  for(var i = 0; i < i3197.length; i += 1) {
    i3196.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i3197[i + 0]) );
  }
  i3192.transitions = i3196
  return i3192
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i3202 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i3203 = data
  i3202.fullPath = i3203[0]
  i3202.canTransitionToSelf = !!i3203[1]
  i3202.duration = i3203[2]
  i3202.exitTime = i3203[3]
  i3202.hasExitTime = !!i3203[4]
  i3202.hasFixedDuration = !!i3203[5]
  i3202.interruptionSource = i3203[6]
  i3202.offset = i3203[7]
  i3202.orderedInterruption = !!i3203[8]
  i3202.destinationStateId = i3203[9]
  i3202.isExit = !!i3203[10]
  i3202.mute = !!i3203[11]
  i3202.solo = !!i3203[12]
  var i3205 = i3203[13]
  var i3204 = []
  for(var i = 0; i < i3205.length; i += 1) {
    i3204.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i3205[i + 0]) );
  }
  i3202.conditions = i3204
  return i3202
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i3210 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i3211 = data
  i3210.destinationStateId = i3211[0]
  i3210.isExit = !!i3211[1]
  i3210.mute = !!i3211[2]
  i3210.solo = !!i3211[3]
  var i3213 = i3211[4]
  var i3212 = []
  for(var i = 0; i < i3213.length; i += 1) {
    i3212.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i3213[i + 0]) );
  }
  i3210.conditions = i3212
  return i3210
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i3216 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i3217 = data
  i3216.defaultBool = !!i3217[0]
  i3216.defaultFloat = i3217[1]
  i3216.defaultInt = i3217[2]
  i3216.name = i3217[3]
  i3216.nameHash = i3217[4]
  i3216.type = i3217[5]
  return i3216
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i3218 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i3219 = data
  i3218.name = i3219[0]
  i3218.bytes64 = i3219[1]
  i3218.data = i3219[2]
  return i3218
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i3220 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i3221 = data
  i3220.normalStyle = i3221[0]
  i3220.normalSpacingOffset = i3221[1]
  i3220.boldStyle = i3221[2]
  i3220.boldSpacing = i3221[3]
  i3220.italicStyle = i3221[4]
  i3220.tabSize = i3221[5]
  request.r(i3221[6], i3221[7], 0, i3220, 'atlas')
  i3220.m_SourceFontFileGUID = i3221[8]
  i3220.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i3221[9], i3220.m_CreationSettings)
  request.r(i3221[10], i3221[11], 0, i3220, 'm_SourceFontFile')
  i3220.m_SourceFontFilePath = i3221[12]
  i3220.m_AtlasPopulationMode = i3221[13]
  i3220.InternalDynamicOS = !!i3221[14]
  var i3223 = i3221[15]
  var i3222 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i3223.length; i += 1) {
    i3222.add(request.d('UnityEngine.TextCore.Glyph', i3223[i + 0]));
  }
  i3220.m_GlyphTable = i3222
  var i3225 = i3221[16]
  var i3224 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i3225.length; i += 1) {
    i3224.add(request.d('TMPro.TMP_Character', i3225[i + 0]));
  }
  i3220.m_CharacterTable = i3224
  var i3227 = i3221[17]
  var i3226 = []
  for(var i = 0; i < i3227.length; i += 2) {
  request.r(i3227[i + 0], i3227[i + 1], 2, i3226, '')
  }
  i3220.m_AtlasTextures = i3226
  i3220.m_AtlasTextureIndex = i3221[18]
  i3220.m_IsMultiAtlasTexturesEnabled = !!i3221[19]
  i3220.m_GetFontFeatures = !!i3221[20]
  i3220.m_ClearDynamicDataOnBuild = !!i3221[21]
  i3220.m_AtlasWidth = i3221[22]
  i3220.m_AtlasHeight = i3221[23]
  i3220.m_AtlasPadding = i3221[24]
  i3220.m_AtlasRenderMode = i3221[25]
  var i3229 = i3221[26]
  var i3228 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i3229.length; i += 1) {
    i3228.add(request.d('UnityEngine.TextCore.GlyphRect', i3229[i + 0]));
  }
  i3220.m_UsedGlyphRects = i3228
  var i3231 = i3221[27]
  var i3230 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i3231.length; i += 1) {
    i3230.add(request.d('UnityEngine.TextCore.GlyphRect', i3231[i + 0]));
  }
  i3220.m_FreeGlyphRects = i3230
  i3220.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i3221[28], i3220.m_FontFeatureTable)
  i3220.m_ShouldReimportFontFeatures = !!i3221[29]
  var i3233 = i3221[30]
  var i3232 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i3233.length; i += 2) {
  request.r(i3233[i + 0], i3233[i + 1], 1, i3232, '')
  }
  i3220.m_FallbackFontAssetTable = i3232
  var i3235 = i3221[31]
  var i3234 = []
  for(var i = 0; i < i3235.length; i += 1) {
    i3234.push( request.d('TMPro.TMP_FontWeightPair', i3235[i + 0]) );
  }
  i3220.m_FontWeightTable = i3234
  var i3237 = i3221[32]
  var i3236 = []
  for(var i = 0; i < i3237.length; i += 1) {
    i3236.push( request.d('TMPro.TMP_FontWeightPair', i3237[i + 0]) );
  }
  i3220.fontWeights = i3236
  i3220.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i3221[33], i3220.m_fontInfo)
  var i3239 = i3221[34]
  var i3238 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i3239.length; i += 1) {
    i3238.add(request.d('TMPro.TMP_Glyph', i3239[i + 0]));
  }
  i3220.m_glyphInfoList = i3238
  i3220.m_KerningTable = request.d('TMPro.KerningTable', i3221[35], i3220.m_KerningTable)
  var i3241 = i3221[36]
  var i3240 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i3241.length; i += 2) {
  request.r(i3241[i + 0], i3241[i + 1], 1, i3240, '')
  }
  i3220.fallbackFontAssets = i3240
  i3220.m_Version = i3221[37]
  i3220.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i3221[38], i3220.m_FaceInfo)
  request.r(i3221[39], i3221[40], 0, i3220, 'm_Material')
  return i3220
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i3242 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i3243 = data
  i3242.sourceFontFileName = i3243[0]
  i3242.sourceFontFileGUID = i3243[1]
  i3242.faceIndex = i3243[2]
  i3242.pointSizeSamplingMode = i3243[3]
  i3242.pointSize = i3243[4]
  i3242.padding = i3243[5]
  i3242.paddingMode = i3243[6]
  i3242.packingMode = i3243[7]
  i3242.atlasWidth = i3243[8]
  i3242.atlasHeight = i3243[9]
  i3242.characterSetSelectionMode = i3243[10]
  i3242.characterSequence = i3243[11]
  i3242.referencedFontAssetGUID = i3243[12]
  i3242.referencedTextAssetGUID = i3243[13]
  i3242.fontStyle = i3243[14]
  i3242.fontStyleModifier = i3243[15]
  i3242.renderMode = i3243[16]
  i3242.includeFontFeatures = !!i3243[17]
  return i3242
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i3246 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i3247 = data
  i3246.m_Index = i3247[0]
  i3246.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i3247[1], i3246.m_Metrics)
  i3246.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i3247[2], i3246.m_GlyphRect)
  i3246.m_Scale = i3247[3]
  i3246.m_AtlasIndex = i3247[4]
  i3246.m_ClassDefinitionType = i3247[5]
  return i3246
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i3248 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i3249 = data
  i3248.m_Width = i3249[0]
  i3248.m_Height = i3249[1]
  i3248.m_HorizontalBearingX = i3249[2]
  i3248.m_HorizontalBearingY = i3249[3]
  i3248.m_HorizontalAdvance = i3249[4]
  return i3248
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i3250 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i3251 = data
  i3250.m_X = i3251[0]
  i3250.m_Y = i3251[1]
  i3250.m_Width = i3251[2]
  i3250.m_Height = i3251[3]
  return i3250
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i3254 = root || request.c( 'TMPro.TMP_Character' )
  var i3255 = data
  i3254.m_ElementType = i3255[0]
  i3254.m_Unicode = i3255[1]
  i3254.m_GlyphIndex = i3255[2]
  i3254.m_Scale = i3255[3]
  return i3254
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i3260 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i3261 = data
  var i3263 = i3261[0]
  var i3262 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i3263.length; i += 1) {
    i3262.add(request.d('TMPro.MultipleSubstitutionRecord', i3263[i + 0]));
  }
  i3260.m_MultipleSubstitutionRecords = i3262
  var i3265 = i3261[1]
  var i3264 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i3265.length; i += 1) {
    i3264.add(request.d('TMPro.LigatureSubstitutionRecord', i3265[i + 0]));
  }
  i3260.m_LigatureSubstitutionRecords = i3264
  var i3267 = i3261[2]
  var i3266 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i3267.length; i += 1) {
    i3266.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i3267[i + 0]));
  }
  i3260.m_GlyphPairAdjustmentRecords = i3266
  var i3269 = i3261[3]
  var i3268 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i3269.length; i += 1) {
    i3268.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i3269[i + 0]));
  }
  i3260.m_MarkToBaseAdjustmentRecords = i3268
  var i3271 = i3261[4]
  var i3270 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i3271.length; i += 1) {
    i3270.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i3271[i + 0]));
  }
  i3260.m_MarkToMarkAdjustmentRecords = i3270
  return i3260
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i3274 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i3275 = data
  i3274.m_TargetGlyphID = i3275[0]
  i3274.m_SubstituteGlyphIDs = i3275[1]
  return i3274
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i3278 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i3279 = data
  i3278.m_ComponentGlyphIDs = i3279[0]
  i3278.m_LigatureGlyphID = i3279[1]
  return i3278
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i3282 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i3283 = data
  i3282.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i3283[0], i3282.m_FirstAdjustmentRecord)
  i3282.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i3283[1], i3282.m_SecondAdjustmentRecord)
  i3282.m_FeatureLookupFlags = i3283[2]
  return i3282
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i3284 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i3285 = data
  i3284.m_GlyphIndex = i3285[0]
  i3284.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i3285[1], i3284.m_GlyphValueRecord)
  return i3284
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i3286 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i3287 = data
  i3286.m_XPlacement = i3287[0]
  i3286.m_YPlacement = i3287[1]
  i3286.m_XAdvance = i3287[2]
  i3286.m_YAdvance = i3287[3]
  return i3286
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i3290 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i3291 = data
  i3290.m_BaseGlyphID = i3291[0]
  i3290.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i3291[1], i3290.m_BaseGlyphAnchorPoint)
  i3290.m_MarkGlyphID = i3291[2]
  i3290.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i3291[3], i3290.m_MarkPositionAdjustment)
  return i3290
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i3294 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i3295 = data
  i3294.m_BaseMarkGlyphID = i3295[0]
  i3294.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i3295[1], i3294.m_BaseMarkGlyphAnchorPoint)
  i3294.m_CombiningMarkGlyphID = i3295[2]
  i3294.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i3295[3], i3294.m_CombiningMarkPositionAdjustment)
  return i3294
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i3300 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i3301 = data
  request.r(i3301[0], i3301[1], 0, i3300, 'regularTypeface')
  request.r(i3301[2], i3301[3], 0, i3300, 'italicTypeface')
  return i3300
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i3302 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i3303 = data
  i3302.Name = i3303[0]
  i3302.PointSize = i3303[1]
  i3302.Scale = i3303[2]
  i3302.CharacterCount = i3303[3]
  i3302.LineHeight = i3303[4]
  i3302.Baseline = i3303[5]
  i3302.Ascender = i3303[6]
  i3302.CapHeight = i3303[7]
  i3302.Descender = i3303[8]
  i3302.CenterLine = i3303[9]
  i3302.SuperscriptOffset = i3303[10]
  i3302.SubscriptOffset = i3303[11]
  i3302.SubSize = i3303[12]
  i3302.Underline = i3303[13]
  i3302.UnderlineThickness = i3303[14]
  i3302.strikethrough = i3303[15]
  i3302.strikethroughThickness = i3303[16]
  i3302.TabWidth = i3303[17]
  i3302.Padding = i3303[18]
  i3302.AtlasWidth = i3303[19]
  i3302.AtlasHeight = i3303[20]
  return i3302
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i3306 = root || request.c( 'TMPro.TMP_Glyph' )
  var i3307 = data
  i3306.id = i3307[0]
  i3306.x = i3307[1]
  i3306.y = i3307[2]
  i3306.width = i3307[3]
  i3306.height = i3307[4]
  i3306.xOffset = i3307[5]
  i3306.yOffset = i3307[6]
  i3306.xAdvance = i3307[7]
  i3306.scale = i3307[8]
  return i3306
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i3308 = root || request.c( 'TMPro.KerningTable' )
  var i3309 = data
  var i3311 = i3309[0]
  var i3310 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i3311.length; i += 1) {
    i3310.add(request.d('TMPro.KerningPair', i3311[i + 0]));
  }
  i3308.kerningPairs = i3310
  return i3308
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i3314 = root || request.c( 'TMPro.KerningPair' )
  var i3315 = data
  i3314.xOffset = i3315[0]
  i3314.m_FirstGlyph = i3315[1]
  i3314.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i3315[2], i3314.m_FirstGlyphAdjustments)
  i3314.m_SecondGlyph = i3315[3]
  i3314.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i3315[4], i3314.m_SecondGlyphAdjustments)
  i3314.m_IgnoreSpacingAdjustments = !!i3315[5]
  return i3314
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i3316 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i3317 = data
  i3316.m_FaceIndex = i3317[0]
  i3316.m_FamilyName = i3317[1]
  i3316.m_StyleName = i3317[2]
  i3316.m_PointSize = i3317[3]
  i3316.m_Scale = i3317[4]
  i3316.m_UnitsPerEM = i3317[5]
  i3316.m_LineHeight = i3317[6]
  i3316.m_AscentLine = i3317[7]
  i3316.m_CapLine = i3317[8]
  i3316.m_MeanLine = i3317[9]
  i3316.m_Baseline = i3317[10]
  i3316.m_DescentLine = i3317[11]
  i3316.m_SuperscriptOffset = i3317[12]
  i3316.m_SuperscriptSize = i3317[13]
  i3316.m_SubscriptOffset = i3317[14]
  i3316.m_SubscriptSize = i3317[15]
  i3316.m_UnderlineOffset = i3317[16]
  i3316.m_UnderlineThickness = i3317[17]
  i3316.m_StrikethroughOffset = i3317[18]
  i3316.m_StrikethroughThickness = i3317[19]
  i3316.m_TabWidth = i3317[20]
  return i3316
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i3318 = root || request.c( 'TMPro.TMP_Settings' )
  var i3319 = data
  i3318.assetVersion = i3319[0]
  i3318.m_TextWrappingMode = i3319[1]
  i3318.m_enableKerning = !!i3319[2]
  var i3321 = i3319[3]
  var i3320 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i3321.length; i += 1) {
    i3320.add(i3321[i + 0]);
  }
  i3318.m_ActiveFontFeatures = i3320
  i3318.m_enableExtraPadding = !!i3319[4]
  i3318.m_enableTintAllSprites = !!i3319[5]
  i3318.m_enableParseEscapeCharacters = !!i3319[6]
  i3318.m_EnableRaycastTarget = !!i3319[7]
  i3318.m_GetFontFeaturesAtRuntime = !!i3319[8]
  i3318.m_missingGlyphCharacter = i3319[9]
  i3318.m_ClearDynamicDataOnBuild = !!i3319[10]
  i3318.m_warningsDisabled = !!i3319[11]
  request.r(i3319[12], i3319[13], 0, i3318, 'm_defaultFontAsset')
  i3318.m_defaultFontAssetPath = i3319[14]
  i3318.m_defaultFontSize = i3319[15]
  i3318.m_defaultAutoSizeMinRatio = i3319[16]
  i3318.m_defaultAutoSizeMaxRatio = i3319[17]
  i3318.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i3319[18], i3319[19] )
  i3318.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i3319[20], i3319[21] )
  i3318.m_autoSizeTextContainer = !!i3319[22]
  i3318.m_IsTextObjectScaleStatic = !!i3319[23]
  var i3323 = i3319[24]
  var i3322 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i3323.length; i += 2) {
  request.r(i3323[i + 0], i3323[i + 1], 1, i3322, '')
  }
  i3318.m_fallbackFontAssets = i3322
  i3318.m_matchMaterialPreset = !!i3319[25]
  i3318.m_HideSubTextObjects = !!i3319[26]
  request.r(i3319[27], i3319[28], 0, i3318, 'm_defaultSpriteAsset')
  i3318.m_defaultSpriteAssetPath = i3319[29]
  i3318.m_enableEmojiSupport = !!i3319[30]
  i3318.m_MissingCharacterSpriteUnicode = i3319[31]
  var i3325 = i3319[32]
  var i3324 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i3325.length; i += 2) {
  request.r(i3325[i + 0], i3325[i + 1], 1, i3324, '')
  }
  i3318.m_EmojiFallbackTextAssets = i3324
  i3318.m_defaultColorGradientPresetsPath = i3319[33]
  request.r(i3319[34], i3319[35], 0, i3318, 'm_defaultStyleSheet')
  i3318.m_StyleSheetsResourcePath = i3319[36]
  request.r(i3319[37], i3319[38], 0, i3318, 'm_leadingCharacters')
  request.r(i3319[39], i3319[40], 0, i3318, 'm_followingCharacters')
  i3318.m_UseModernHangulLineBreakingRules = !!i3319[41]
  return i3318
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i3328 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i3329 = data
  request.r(i3329[0], i3329[1], 0, i3328, 'spriteSheet')
  var i3331 = i3329[2]
  var i3330 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i3331.length; i += 1) {
    i3330.add(request.d('TMPro.TMP_Sprite', i3331[i + 0]));
  }
  i3328.spriteInfoList = i3330
  var i3333 = i3329[3]
  var i3332 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i3333.length; i += 2) {
  request.r(i3333[i + 0], i3333[i + 1], 1, i3332, '')
  }
  i3328.fallbackSpriteAssets = i3332
  var i3335 = i3329[4]
  var i3334 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i3335.length; i += 1) {
    i3334.add(request.d('TMPro.TMP_SpriteCharacter', i3335[i + 0]));
  }
  i3328.m_SpriteCharacterTable = i3334
  var i3337 = i3329[5]
  var i3336 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i3337.length; i += 1) {
    i3336.add(request.d('TMPro.TMP_SpriteGlyph', i3337[i + 0]));
  }
  i3328.m_GlyphTable = i3336
  i3328.m_Version = i3329[6]
  i3328.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i3329[7], i3328.m_FaceInfo)
  request.r(i3329[8], i3329[9], 0, i3328, 'm_Material')
  return i3328
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i3340 = root || request.c( 'TMPro.TMP_Sprite' )
  var i3341 = data
  i3340.name = i3341[0]
  i3340.hashCode = i3341[1]
  i3340.unicode = i3341[2]
  i3340.pivot = new pc.Vec2( i3341[3], i3341[4] )
  request.r(i3341[5], i3341[6], 0, i3340, 'sprite')
  i3340.id = i3341[7]
  i3340.x = i3341[8]
  i3340.y = i3341[9]
  i3340.width = i3341[10]
  i3340.height = i3341[11]
  i3340.xOffset = i3341[12]
  i3340.yOffset = i3341[13]
  i3340.xAdvance = i3341[14]
  i3340.scale = i3341[15]
  return i3340
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i3346 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i3347 = data
  i3346.m_Name = i3347[0]
  i3346.m_ElementType = i3347[1]
  i3346.m_Unicode = i3347[2]
  i3346.m_GlyphIndex = i3347[3]
  i3346.m_Scale = i3347[4]
  return i3346
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i3350 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i3351 = data
  request.r(i3351[0], i3351[1], 0, i3350, 'sprite')
  i3350.m_Index = i3351[2]
  i3350.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i3351[3], i3350.m_Metrics)
  i3350.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i3351[4], i3350.m_GlyphRect)
  i3350.m_Scale = i3351[5]
  i3350.m_AtlasIndex = i3351[6]
  i3350.m_ClassDefinitionType = i3351[7]
  return i3350
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i3352 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i3353 = data
  var i3355 = i3353[0]
  var i3354 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i3355.length; i += 1) {
    i3354.add(request.d('TMPro.TMP_Style', i3355[i + 0]));
  }
  i3352.m_StyleList = i3354
  return i3352
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i3358 = root || request.c( 'TMPro.TMP_Style' )
  var i3359 = data
  i3358.m_Name = i3359[0]
  i3358.m_HashCode = i3359[1]
  i3358.m_OpeningDefinition = i3359[2]
  i3358.m_ClosingDefinition = i3359[3]
  i3358.m_OpeningTagArray = i3359[4]
  i3358.m_ClosingTagArray = i3359[5]
  return i3358
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i3360 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i3361 = data
  var i3363 = i3361[0]
  var i3362 = []
  for(var i = 0; i < i3363.length; i += 1) {
    i3362.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i3363[i + 0]) );
  }
  i3360.files = i3362
  i3360.componentToPrefabIds = i3361[1]
  return i3360
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i3366 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i3367 = data
  i3366.path = i3367[0]
  request.r(i3367[1], i3367[2], 0, i3366, 'unityObject')
  return i3366
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i3368 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i3369 = data
  var i3371 = i3369[0]
  var i3370 = []
  for(var i = 0; i < i3371.length; i += 1) {
    i3370.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i3371[i + 0]) );
  }
  i3368.scriptsExecutionOrder = i3370
  var i3373 = i3369[1]
  var i3372 = []
  for(var i = 0; i < i3373.length; i += 1) {
    i3372.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i3373[i + 0]) );
  }
  i3368.sortingLayers = i3372
  var i3375 = i3369[2]
  var i3374 = []
  for(var i = 0; i < i3375.length; i += 1) {
    i3374.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i3375[i + 0]) );
  }
  i3368.cullingLayers = i3374
  i3368.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i3369[3], i3368.timeSettings)
  i3368.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i3369[4], i3368.physicsSettings)
  i3368.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i3369[5], i3368.physics2DSettings)
  i3368.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i3369[6], i3368.qualitySettings)
  i3368.enableRealtimeShadows = !!i3369[7]
  i3368.enableAutoInstancing = !!i3369[8]
  i3368.enableStaticBatching = !!i3369[9]
  i3368.enableDynamicBatching = !!i3369[10]
  i3368.usePreservativeDynamicBatching = !!i3369[11]
  i3368.lightmapEncodingQuality = i3369[12]
  i3368.desiredColorSpace = i3369[13]
  var i3377 = i3369[14]
  var i3376 = []
  for(var i = 0; i < i3377.length; i += 1) {
    i3376.push( i3377[i + 0] );
  }
  i3368.allTags = i3376
  return i3368
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i3380 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i3381 = data
  i3380.name = i3381[0]
  i3380.value = i3381[1]
  return i3380
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i3384 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i3385 = data
  i3384.id = i3385[0]
  i3384.name = i3385[1]
  i3384.value = i3385[2]
  return i3384
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i3388 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i3389 = data
  i3388.id = i3389[0]
  i3388.name = i3389[1]
  return i3388
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i3390 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i3391 = data
  i3390.fixedDeltaTime = i3391[0]
  i3390.maximumDeltaTime = i3391[1]
  i3390.timeScale = i3391[2]
  i3390.maximumParticleTimestep = i3391[3]
  return i3390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i3392 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i3393 = data
  i3392.gravity = new pc.Vec3( i3393[0], i3393[1], i3393[2] )
  i3392.defaultSolverIterations = i3393[3]
  i3392.bounceThreshold = i3393[4]
  i3392.autoSyncTransforms = !!i3393[5]
  i3392.autoSimulation = !!i3393[6]
  var i3395 = i3393[7]
  var i3394 = []
  for(var i = 0; i < i3395.length; i += 1) {
    i3394.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i3395[i + 0]) );
  }
  i3392.collisionMatrix = i3394
  return i3392
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i3398 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i3399 = data
  i3398.enabled = !!i3399[0]
  i3398.layerId = i3399[1]
  i3398.otherLayerId = i3399[2]
  return i3398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i3400 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i3401 = data
  request.r(i3401[0], i3401[1], 0, i3400, 'material')
  i3400.gravity = new pc.Vec2( i3401[2], i3401[3] )
  i3400.positionIterations = i3401[4]
  i3400.velocityIterations = i3401[5]
  i3400.velocityThreshold = i3401[6]
  i3400.maxLinearCorrection = i3401[7]
  i3400.maxAngularCorrection = i3401[8]
  i3400.maxTranslationSpeed = i3401[9]
  i3400.maxRotationSpeed = i3401[10]
  i3400.baumgarteScale = i3401[11]
  i3400.baumgarteTOIScale = i3401[12]
  i3400.timeToSleep = i3401[13]
  i3400.linearSleepTolerance = i3401[14]
  i3400.angularSleepTolerance = i3401[15]
  i3400.defaultContactOffset = i3401[16]
  i3400.autoSimulation = !!i3401[17]
  i3400.queriesHitTriggers = !!i3401[18]
  i3400.queriesStartInColliders = !!i3401[19]
  i3400.callbacksOnDisable = !!i3401[20]
  i3400.reuseCollisionCallbacks = !!i3401[21]
  i3400.autoSyncTransforms = !!i3401[22]
  var i3403 = i3401[23]
  var i3402 = []
  for(var i = 0; i < i3403.length; i += 1) {
    i3402.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i3403[i + 0]) );
  }
  i3400.collisionMatrix = i3402
  return i3400
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i3406 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i3407 = data
  i3406.enabled = !!i3407[0]
  i3406.layerId = i3407[1]
  i3406.otherLayerId = i3407[2]
  return i3406
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i3408 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i3409 = data
  var i3411 = i3409[0]
  var i3410 = []
  for(var i = 0; i < i3411.length; i += 1) {
    i3410.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i3411[i + 0]) );
  }
  i3408.qualityLevels = i3410
  var i3413 = i3409[1]
  var i3412 = []
  for(var i = 0; i < i3413.length; i += 1) {
    i3412.push( i3413[i + 0] );
  }
  i3408.names = i3412
  i3408.shadows = i3409[2]
  i3408.anisotropicFiltering = i3409[3]
  i3408.antiAliasing = i3409[4]
  i3408.lodBias = i3409[5]
  i3408.shadowCascades = i3409[6]
  i3408.shadowDistance = i3409[7]
  i3408.shadowmaskMode = i3409[8]
  i3408.shadowProjection = i3409[9]
  i3408.shadowResolution = i3409[10]
  i3408.softParticles = !!i3409[11]
  i3408.softVegetation = !!i3409[12]
  i3408.activeColorSpace = i3409[13]
  i3408.desiredColorSpace = i3409[14]
  i3408.masterTextureLimit = i3409[15]
  i3408.maxQueuedFrames = i3409[16]
  i3408.particleRaycastBudget = i3409[17]
  i3408.pixelLightCount = i3409[18]
  i3408.realtimeReflectionProbes = !!i3409[19]
  i3408.shadowCascade2Split = i3409[20]
  i3408.shadowCascade4Split = new pc.Vec3( i3409[21], i3409[22], i3409[23] )
  i3408.streamingMipmapsActive = !!i3409[24]
  i3408.vSyncCount = i3409[25]
  i3408.asyncUploadBufferSize = i3409[26]
  i3408.asyncUploadTimeSlice = i3409[27]
  i3408.billboardsFaceCameraPosition = !!i3409[28]
  i3408.shadowNearPlaneOffset = i3409[29]
  i3408.streamingMipmapsMemoryBudget = i3409[30]
  i3408.maximumLODLevel = i3409[31]
  i3408.streamingMipmapsAddAllCameras = !!i3409[32]
  i3408.streamingMipmapsMaxLevelReduction = i3409[33]
  i3408.streamingMipmapsRenderersPerFrame = i3409[34]
  i3408.resolutionScalingFixedDPIFactor = i3409[35]
  i3408.streamingMipmapsMaxFileIORequests = i3409[36]
  i3408.currentQualityLevel = i3409[37]
  return i3408
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i3418 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i3419 = data
  i3418.weight = i3419[0]
  i3418.vertices = i3419[1]
  i3418.normals = i3419[2]
  i3418.tangents = i3419[3]
  return i3418
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i3420 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i3421 = data
  request.r(i3421[0], i3421[1], 0, i3420, 'm_ObjectArgument')
  i3420.m_ObjectArgumentAssemblyTypeName = i3421[2]
  i3420.m_IntArgument = i3421[3]
  i3420.m_FloatArgument = i3421[4]
  i3420.m_StringArgument = i3421[5]
  i3420.m_BoolArgument = !!i3421[6]
  return i3420
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i3424 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i3425 = data
  i3424.mode = i3425[0]
  i3424.parameter = i3425[1]
  i3424.threshold = i3425[2]
  return i3424
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i3426 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i3427 = data
  i3426.m_XCoordinate = i3427[0]
  i3426.m_YCoordinate = i3427[1]
  return i3426
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i3428 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i3429 = data
  i3428.m_XPositionAdjustment = i3429[0]
  i3428.m_YPositionAdjustment = i3429[1]
  return i3428
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i3430 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i3431 = data
  i3430.xPlacement = i3431[0]
  i3430.yPlacement = i3431[1]
  i3430.xAdvance = i3431[2]
  i3430.yAdvance = i3431[3]
  return i3430
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2}}

Deserializers.requiredComponents = {"40":[41],"42":[41],"43":[41],"44":[41],"45":[41],"46":[41],"47":[5],"48":[8],"49":[50],"51":[50],"52":[50],"53":[50],"54":[50],"55":[50],"56":[57],"58":[57],"59":[57],"60":[57],"61":[57],"62":[57],"63":[57],"64":[57],"65":[57],"66":[57],"67":[57],"68":[57],"69":[57],"70":[8],"71":[72],"73":[74],"75":[74],"24":[22],"76":[22],"77":[27,22],"78":[72],"79":[27,22],"80":[22],"81":[22],"82":[72,22],"31":[22,27],"83":[84],"85":[84],"86":[84],"87":[22],"88":[22],"30":[24],"28":[27,22],"89":[22],"26":[24],"90":[22],"91":[22],"92":[22],"93":[22],"94":[22],"95":[22],"96":[22],"97":[22],"98":[22],"19":[27,22],"99":[22],"100":[22],"101":[22],"102":[22],"103":[27,22],"104":[22],"105":[34],"106":[34],"35":[34],"107":[34],"108":[8],"109":[8]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Transform","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","UnityEngine.SkinnedMeshRenderer","UnityEngine.Mesh","UnityEngine.Material","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.MonoBehaviour","LunaController","UnityEngine.AudioClip","UnityEngine.UI.Button","UnityEngine.GameObject","GameController","LayoutController","AudioController","SkinPreview","UnityEngine.UI.RawImage","SkinTab","SkinCard","UnityEngine.RectTransform","UnityEngine.AudioSource","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.Sprite","UnityEngine.UI.GraphicRaycaster","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","PulseScale","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "TMHF_V02";

Deserializers.lunaInitializationTime = "12/29/2026 04:56:44";

Deserializers.lunaDaysRunning = "0.1";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_TamNTM_TMHF_V02_YenTTH";

Deserializers.lunaAppID = "0";

Deserializers.projectId = "9f495fc464173c8469d1a34177721c77";

Deserializers.packagesInfo = "com.unity.timeline: 1.8.12\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "True";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "True";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1709";

Deserializers.runtimeAnalysisExcludedMethodsCount = "3785";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, physics2d, particle-system, reflection";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "Android";

Deserializers.applicationIdentifier = "com.DefaultCompany.TMHF_V02";

Deserializers.disableAntiAliasing = false;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "5c1205b6-d19c-4f6b-a68f-1afaf308c865";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()


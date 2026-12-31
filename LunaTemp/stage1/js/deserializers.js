var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i572 = root || request.c( 'UnityEngine.JointSpring' )
  var i573 = data
  i572.spring = i573[0]
  i572.damper = i573[1]
  i572.targetPosition = i573[2]
  return i572
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i574 = root || request.c( 'UnityEngine.JointMotor' )
  var i575 = data
  i574.m_TargetVelocity = i575[0]
  i574.m_Force = i575[1]
  i574.m_FreeSpin = i575[2]
  return i574
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i576 = root || request.c( 'UnityEngine.JointLimits' )
  var i577 = data
  i576.m_Min = i577[0]
  i576.m_Max = i577[1]
  i576.m_Bounciness = i577[2]
  i576.m_BounceMinVelocity = i577[3]
  i576.m_ContactDistance = i577[4]
  i576.minBounce = i577[5]
  i576.maxBounce = i577[6]
  return i576
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i578 = root || request.c( 'UnityEngine.JointDrive' )
  var i579 = data
  i578.m_PositionSpring = i579[0]
  i578.m_PositionDamper = i579[1]
  i578.m_MaximumForce = i579[2]
  i578.m_UseAcceleration = i579[3]
  return i578
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i580 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i581 = data
  i580.m_Spring = i581[0]
  i580.m_Damper = i581[1]
  return i580
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i582 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i583 = data
  i582.m_Limit = i583[0]
  i582.m_Bounciness = i583[1]
  i582.m_ContactDistance = i583[2]
  return i582
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i584 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i585 = data
  i584.m_ExtremumSlip = i585[0]
  i584.m_ExtremumValue = i585[1]
  i584.m_AsymptoteSlip = i585[2]
  i584.m_AsymptoteValue = i585[3]
  i584.m_Stiffness = i585[4]
  return i584
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i586 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i587 = data
  i586.m_LowerAngle = i587[0]
  i586.m_UpperAngle = i587[1]
  return i586
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i588 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i589 = data
  i588.m_MotorSpeed = i589[0]
  i588.m_MaximumMotorTorque = i589[1]
  return i588
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i590 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i591 = data
  i590.m_DampingRatio = i591[0]
  i590.m_Frequency = i591[1]
  i590.m_Angle = i591[2]
  return i590
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i592 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i593 = data
  i592.m_LowerTranslation = i593[0]
  i592.m_UpperTranslation = i593[1]
  return i592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i594 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i595 = data
  i594.name = i595[0]
  i594.width = i595[1]
  i594.height = i595[2]
  i594.mipmapCount = i595[3]
  i594.anisoLevel = i595[4]
  i594.filterMode = i595[5]
  i594.hdr = !!i595[6]
  i594.format = i595[7]
  i594.wrapMode = i595[8]
  i594.alphaIsTransparency = !!i595[9]
  i594.alphaSource = i595[10]
  i594.graphicsFormat = i595[11]
  i594.sRGBTexture = !!i595[12]
  i594.desiredColorSpace = i595[13]
  i594.wrapU = i595[14]
  i594.wrapV = i595[15]
  return i594
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i596 = root || new pc.UnityMaterial()
  var i597 = data
  i596.name = i597[0]
  request.r(i597[1], i597[2], 0, i596, 'shader')
  i596.renderQueue = i597[3]
  i596.enableInstancing = !!i597[4]
  var i599 = i597[5]
  var i598 = []
  for(var i = 0; i < i599.length; i += 1) {
    i598.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i599[i + 0]) );
  }
  i596.floatParameters = i598
  var i601 = i597[6]
  var i600 = []
  for(var i = 0; i < i601.length; i += 1) {
    i600.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i601[i + 0]) );
  }
  i596.colorParameters = i600
  var i603 = i597[7]
  var i602 = []
  for(var i = 0; i < i603.length; i += 1) {
    i602.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i603[i + 0]) );
  }
  i596.vectorParameters = i602
  var i605 = i597[8]
  var i604 = []
  for(var i = 0; i < i605.length; i += 1) {
    i604.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i605[i + 0]) );
  }
  i596.textureParameters = i604
  var i607 = i597[9]
  var i606 = []
  for(var i = 0; i < i607.length; i += 1) {
    i606.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i607[i + 0]) );
  }
  i596.materialFlags = i606
  return i596
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i610 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i611 = data
  i610.name = i611[0]
  i610.value = i611[1]
  return i610
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i614 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i615 = data
  i614.name = i615[0]
  i614.value = new pc.Color(i615[1], i615[2], i615[3], i615[4])
  return i614
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i618 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i619 = data
  i618.name = i619[0]
  i618.value = new pc.Vec4( i619[1], i619[2], i619[3], i619[4] )
  return i618
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i622 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i623 = data
  i622.name = i623[0]
  request.r(i623[1], i623[2], 0, i622, 'value')
  return i622
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i626 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i627 = data
  i626.name = i627[0]
  i626.enabled = !!i627[1]
  return i626
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i628 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i629 = data
  i628.position = new pc.Vec3( i629[0], i629[1], i629[2] )
  i628.scale = new pc.Vec3( i629[3], i629[4], i629[5] )
  i628.rotation = new pc.Quat(i629[6], i629[7], i629[8], i629[9])
  return i628
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i630 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i631 = data
  request.r(i631[0], i631[1], 0, i630, 'animatorController')
  request.r(i631[2], i631[3], 0, i630, 'avatar')
  i630.updateMode = i631[4]
  i630.hasTransformHierarchy = !!i631[5]
  i630.applyRootMotion = !!i631[6]
  var i633 = i631[7]
  var i632 = []
  for(var i = 0; i < i633.length; i += 2) {
  request.r(i633[i + 0], i633[i + 1], 2, i632, '')
  }
  i630.humanBones = i632
  i630.enabled = !!i631[8]
  return i630
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i636 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i637 = data
  i636.name = i637[0]
  i636.tagId = i637[1]
  i636.enabled = !!i637[2]
  i636.isStatic = !!i637[3]
  i636.layer = i637[4]
  return i636
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i638 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i639 = data
  request.r(i639[0], i639[1], 0, i638, 'sharedMesh')
  var i641 = i639[2]
  var i640 = []
  for(var i = 0; i < i641.length; i += 2) {
  request.r(i641[i + 0], i641[i + 1], 2, i640, '')
  }
  i638.bones = i640
  i638.updateWhenOffscreen = !!i639[3]
  i638.localBounds = i639[4]
  request.r(i639[5], i639[6], 0, i638, 'rootBone')
  var i643 = i639[7]
  var i642 = []
  for(var i = 0; i < i643.length; i += 1) {
    i642.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i643[i + 0]) );
  }
  i638.blendShapesWeights = i642
  i638.enabled = !!i639[8]
  request.r(i639[9], i639[10], 0, i638, 'sharedMaterial')
  var i645 = i639[11]
  var i644 = []
  for(var i = 0; i < i645.length; i += 2) {
  request.r(i645[i + 0], i645[i + 1], 2, i644, '')
  }
  i638.sharedMaterials = i644
  i638.receiveShadows = !!i639[12]
  i638.shadowCastingMode = i639[13]
  i638.sortingLayerID = i639[14]
  i638.sortingOrder = i639[15]
  i638.lightmapIndex = i639[16]
  i638.lightmapSceneIndex = i639[17]
  i638.lightmapScaleOffset = new pc.Vec4( i639[18], i639[19], i639[20], i639[21] )
  i638.lightProbeUsage = i639[22]
  i638.reflectionProbeUsage = i639[23]
  return i638
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i648 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i649 = data
  i648.weight = i649[0]
  return i648
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i652 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i653 = data
  i652.name = i653[0]
  i652.halfPrecision = !!i653[1]
  i652.useSimplification = !!i653[2]
  i652.useUInt32IndexFormat = !!i653[3]
  i652.vertexCount = i653[4]
  i652.aabb = i653[5]
  var i655 = i653[6]
  var i654 = []
  for(var i = 0; i < i655.length; i += 1) {
    i654.push( !!i655[i + 0] );
  }
  i652.streams = i654
  i652.vertices = i653[7]
  var i657 = i653[8]
  var i656 = []
  for(var i = 0; i < i657.length; i += 1) {
    i656.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i657[i + 0]) );
  }
  i652.subMeshes = i656
  var i659 = i653[9]
  var i658 = []
  for(var i = 0; i < i659.length; i += 16) {
    i658.push( new pc.Mat4().setData(i659[i + 0], i659[i + 1], i659[i + 2], i659[i + 3],  i659[i + 4], i659[i + 5], i659[i + 6], i659[i + 7],  i659[i + 8], i659[i + 9], i659[i + 10], i659[i + 11],  i659[i + 12], i659[i + 13], i659[i + 14], i659[i + 15]) );
  }
  i652.bindposes = i658
  var i661 = i653[10]
  var i660 = []
  for(var i = 0; i < i661.length; i += 1) {
    i660.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i661[i + 0]) );
  }
  i652.blendShapes = i660
  return i652
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i666 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i667 = data
  i666.triangles = i667[0]
  return i666
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i672 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i673 = data
  i672.name = i673[0]
  var i675 = i673[1]
  var i674 = []
  for(var i = 0; i < i675.length; i += 1) {
    i674.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i675[i + 0]) );
  }
  i672.frames = i674
  return i672
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i676 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i677 = data
  i676.name = i677[0]
  i676.index = i677[1]
  i676.startup = !!i677[2]
  return i676
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i678 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i679 = data
  i678.aspect = i679[0]
  i678.orthographic = !!i679[1]
  i678.orthographicSize = i679[2]
  i678.backgroundColor = new pc.Color(i679[3], i679[4], i679[5], i679[6])
  i678.nearClipPlane = i679[7]
  i678.farClipPlane = i679[8]
  i678.fieldOfView = i679[9]
  i678.depth = i679[10]
  i678.clearFlags = i679[11]
  i678.cullingMask = i679[12]
  i678.rect = i679[13]
  request.r(i679[14], i679[15], 0, i678, 'targetTexture')
  i678.usePhysicalProperties = !!i679[16]
  i678.focalLength = i679[17]
  i678.sensorSize = new pc.Vec2( i679[18], i679[19] )
  i678.lensShift = new pc.Vec2( i679[20], i679[21] )
  i678.gateFit = i679[22]
  i678.commandBufferCount = i679[23]
  i678.cameraType = i679[24]
  i678.enabled = !!i679[25]
  return i678
}

Deserializers["LunaController"] = function (request, data, root) {
  var i680 = root || request.c( 'LunaController' )
  var i681 = data
  request.r(i681[0], i681[1], 0, i680, 'BGImage')
  i680.TitleText = i681[2]
  i680.TitleColor = new pc.Color(i681[3], i681[4], i681[5], i681[6])
  i680.TitleOutlineColor = new pc.Color(i681[7], i681[8], i681[9], i681[10])
  request.r(i681[11], i681[12], 0, i680, 'BGM')
  i680.BGMVolume = i681[13]
  i680.MarvelDC = i681[14]
  i680.LimitClick = !!i681[15]
  i680.MaxClick = i681[16]
  i680.LimitTimePlay = !!i681[17]
  i680.TimePlay = i681[18]
  var i683 = i681[19]
  var i682 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i683.length; i += 2) {
  request.r(i683[i + 0], i683[i + 1], 1, i682, '')
  }
  i680.CTA = i682
  request.r(i681[20], i681[21], 0, i680, 'endCard')
  return i680
}

Deserializers["GameController"] = function (request, data, root) {
  var i686 = root || request.c( 'GameController' )
  var i687 = data
  request.r(i687[0], i687[1], 0, i686, 'luna')
  request.r(i687[2], i687[3], 0, i686, 'layout')
  request.r(i687[4], i687[5], 0, i686, 'sound')
  request.r(i687[6], i687[7], 0, i686, 'preview')
  request.r(i687[8], i687[9], 0, i686, 'background')
  request.r(i687[10], i687[11], 0, i686, 'title')
  var i689 = i687[12]
  var i688 = []
  for(var i = 0; i < i689.length; i += 2) {
  request.r(i689[i + 0], i689[i + 1], 2, i688, '')
  }
  i686.tabs = i688
  var i691 = i687[13]
  var i690 = []
  for(var i = 0; i < i691.length; i += 2) {
  request.r(i691[i + 0], i691[i + 1], 2, i690, '')
  }
  i686.cards = i690
  i686.startTab = i687[14]
  request.r(i687[15], i687[16], 0, i686, 'startCard')
  request.r(i687[17], i687[18], 0, i686, 'startCardNoMarvelDC')
  return i686
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i696 = root || request.c( 'LayoutController' )
  var i697 = data
  var i699 = i697[0]
  var i698 = []
  for(var i = 0; i < i699.length; i += 1) {
    i698.push( request.d('LayoutController+Item', i699[i + 0]) );
  }
  i696.items = i698
  request.r(i697[1], i697[2], 0, i696, 'screenRect')
  request.r(i697[3], i697[4], 0, i696, 'background')
  request.r(i697[5], i697[6], 0, i696, 'modelStage')
  request.r(i697[7], i697[8], 0, i696, 'feetAnchor')
  i696.modelDepth = i697[9]
  i696.modelScale = i697[10]
  return i696
}

Deserializers["LayoutController+Item"] = function (request, data, root) {
  var i702 = root || request.c( 'LayoutController+Item' )
  var i703 = data
  request.r(i703[0], i703[1], 0, i702, 'target')
  request.r(i703[2], i703[3], 0, i702, 'portraitSlot')
  request.r(i703[4], i703[5], 0, i702, 'landscapeSlot')
  i702.stretch = !!i703[6]
  return i702
}

Deserializers["AudioController"] = function (request, data, root) {
  var i704 = root || request.c( 'AudioController' )
  var i705 = data
  request.r(i705[0], i705[1], 0, i704, 'luna')
  request.r(i705[2], i705[3], 0, i704, 'music')
  request.r(i705[4], i705[5], 0, i704, 'sfx')
  request.r(i705[6], i705[7], 0, i704, 'click')
  return i704
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i706 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i707 = data
  request.r(i707[0], i707[1], 0, i706, 'clip')
  request.r(i707[2], i707[3], 0, i706, 'outputAudioMixerGroup')
  i706.playOnAwake = !!i707[4]
  i706.loop = !!i707[5]
  i706.time = i707[6]
  i706.volume = i707[7]
  i706.pitch = i707[8]
  i706.enabled = !!i707[9]
  return i706
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i708 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i709 = data
  i708.pivot = new pc.Vec2( i709[0], i709[1] )
  i708.anchorMin = new pc.Vec2( i709[2], i709[3] )
  i708.anchorMax = new pc.Vec2( i709[4], i709[5] )
  i708.sizeDelta = new pc.Vec2( i709[6], i709[7] )
  i708.anchoredPosition3D = new pc.Vec3( i709[8], i709[9], i709[10] )
  i708.rotation = new pc.Quat(i709[11], i709[12], i709[13], i709[14])
  i708.scale = new pc.Vec3( i709[15], i709[16], i709[17] )
  return i708
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i710 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i711 = data
  i710.planeDistance = i711[0]
  i710.referencePixelsPerUnit = i711[1]
  i710.isFallbackOverlay = !!i711[2]
  i710.renderMode = i711[3]
  i710.renderOrder = i711[4]
  i710.sortingLayerName = i711[5]
  i710.sortingOrder = i711[6]
  i710.scaleFactor = i711[7]
  request.r(i711[8], i711[9], 0, i710, 'worldCamera')
  i710.overrideSorting = !!i711[10]
  i710.pixelPerfect = !!i711[11]
  i710.targetDisplay = i711[12]
  i710.overridePixelPerfect = !!i711[13]
  i710.enabled = !!i711[14]
  return i710
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i712 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i713 = data
  i712.m_UiScaleMode = i713[0]
  i712.m_ReferencePixelsPerUnit = i713[1]
  i712.m_ScaleFactor = i713[2]
  i712.m_ReferenceResolution = new pc.Vec2( i713[3], i713[4] )
  i712.m_ScreenMatchMode = i713[5]
  i712.m_MatchWidthOrHeight = i713[6]
  i712.m_PhysicalUnit = i713[7]
  i712.m_FallbackScreenDPI = i713[8]
  i712.m_DefaultSpriteDPI = i713[9]
  i712.m_DynamicPixelsPerUnit = i713[10]
  i712.m_PresetInfoIsWorld = !!i713[11]
  return i712
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i714 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i715 = data
  i714.cullTransparentMesh = !!i715[0]
  return i714
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i716 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i717 = data
  request.r(i717[0], i717[1], 0, i716, 'm_Texture')
  i716.m_UVRect = UnityEngine.Rect.MinMaxRect(i717[2], i717[3], i717[4], i717[5])
  request.r(i717[6], i717[7], 0, i716, 'm_Material')
  i716.m_Maskable = !!i717[8]
  i716.m_Color = new pc.Color(i717[9], i717[10], i717[11], i717[12])
  i716.m_RaycastTarget = !!i717[13]
  i716.m_RaycastPadding = new pc.Vec4( i717[14], i717[15], i717[16], i717[17] )
  return i716
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i718 = root || request.c( 'UnityEngine.UI.Image' )
  var i719 = data
  request.r(i719[0], i719[1], 0, i718, 'm_Sprite')
  i718.m_Type = i719[2]
  i718.m_PreserveAspect = !!i719[3]
  i718.m_FillCenter = !!i719[4]
  i718.m_FillMethod = i719[5]
  i718.m_FillAmount = i719[6]
  i718.m_FillClockwise = !!i719[7]
  i718.m_FillOrigin = i719[8]
  i718.m_UseSpriteMesh = !!i719[9]
  i718.m_PixelsPerUnitMultiplier = i719[10]
  request.r(i719[11], i719[12], 0, i718, 'm_Material')
  i718.m_Maskable = !!i719[13]
  i718.m_Color = new pc.Color(i719[14], i719[15], i719[16], i719[17])
  i718.m_RaycastTarget = !!i719[18]
  i718.m_RaycastPadding = new pc.Vec4( i719[19], i719[20], i719[21], i719[22] )
  return i718
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i720 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i721 = data
  i720.m_IgnoreReversedGraphics = !!i721[0]
  i720.m_BlockingObjects = i721[1]
  i720.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i721[2] )
  return i720
}

Deserializers["SkinPreview"] = function (request, data, root) {
  var i722 = root || request.c( 'SkinPreview' )
  var i723 = data
  request.r(i723[0], i723[1], 0, i722, 'pivot')
  request.r(i723[2], i723[3], 0, i722, 'hint')
  i722.frontAngle = i723[4]
  i722.degreesPerScreen = i723[5]
  i722.popTime = i723[6]
  i722.hintDistance = i723[7]
  i722.hintSpeed = i723[8]
  return i722
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i724 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i725 = data
  i724.m_hasFontAssetChanged = !!i725[0]
  request.r(i725[1], i725[2], 0, i724, 'm_baseMaterial')
  i724.m_maskOffset = new pc.Vec4( i725[3], i725[4], i725[5], i725[6] )
  i724.m_text = i725[7]
  i724.m_isRightToLeft = !!i725[8]
  request.r(i725[9], i725[10], 0, i724, 'm_fontAsset')
  request.r(i725[11], i725[12], 0, i724, 'm_sharedMaterial')
  var i727 = i725[13]
  var i726 = []
  for(var i = 0; i < i727.length; i += 2) {
  request.r(i727[i + 0], i727[i + 1], 2, i726, '')
  }
  i724.m_fontSharedMaterials = i726
  request.r(i725[14], i725[15], 0, i724, 'm_fontMaterial')
  var i729 = i725[16]
  var i728 = []
  for(var i = 0; i < i729.length; i += 2) {
  request.r(i729[i + 0], i729[i + 1], 2, i728, '')
  }
  i724.m_fontMaterials = i728
  i724.m_fontColor32 = UnityEngine.Color32.ConstructColor(i725[17], i725[18], i725[19], i725[20])
  i724.m_fontColor = new pc.Color(i725[21], i725[22], i725[23], i725[24])
  i724.m_enableVertexGradient = !!i725[25]
  i724.m_colorMode = i725[26]
  i724.m_fontColorGradient = request.d('TMPro.VertexGradient', i725[27], i724.m_fontColorGradient)
  request.r(i725[28], i725[29], 0, i724, 'm_fontColorGradientPreset')
  request.r(i725[30], i725[31], 0, i724, 'm_spriteAsset')
  i724.m_tintAllSprites = !!i725[32]
  request.r(i725[33], i725[34], 0, i724, 'm_StyleSheet')
  i724.m_TextStyleHashCode = i725[35]
  i724.m_overrideHtmlColors = !!i725[36]
  i724.m_faceColor = UnityEngine.Color32.ConstructColor(i725[37], i725[38], i725[39], i725[40])
  i724.m_fontSize = i725[41]
  i724.m_fontSizeBase = i725[42]
  i724.m_fontWeight = i725[43]
  i724.m_enableAutoSizing = !!i725[44]
  i724.m_fontSizeMin = i725[45]
  i724.m_fontSizeMax = i725[46]
  i724.m_fontStyle = i725[47]
  i724.m_HorizontalAlignment = i725[48]
  i724.m_VerticalAlignment = i725[49]
  i724.m_textAlignment = i725[50]
  i724.m_characterSpacing = i725[51]
  i724.m_characterHorizontalScale = i725[52]
  i724.m_wordSpacing = i725[53]
  i724.m_lineSpacing = i725[54]
  i724.m_lineSpacingMax = i725[55]
  i724.m_paragraphSpacing = i725[56]
  i724.m_charWidthMaxAdj = i725[57]
  i724.m_TextWrappingMode = i725[58]
  i724.m_wordWrappingRatios = i725[59]
  i724.m_overflowMode = i725[60]
  request.r(i725[61], i725[62], 0, i724, 'm_linkedTextComponent')
  request.r(i725[63], i725[64], 0, i724, 'parentLinkedComponent')
  i724.m_enableKerning = !!i725[65]
  var i731 = i725[66]
  var i730 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i731.length; i += 1) {
    i730.add(i731[i + 0]);
  }
  i724.m_ActiveFontFeatures = i730
  i724.m_enableExtraPadding = !!i725[67]
  i724.checkPaddingRequired = !!i725[68]
  i724.m_isRichText = !!i725[69]
  i724.m_parseCtrlCharacters = !!i725[70]
  i724.m_isOrthographic = !!i725[71]
  i724.m_isCullingEnabled = !!i725[72]
  i724.m_horizontalMapping = i725[73]
  i724.m_verticalMapping = i725[74]
  i724.m_uvLineOffset = i725[75]
  i724.m_geometrySortingOrder = i725[76]
  i724.m_IsTextObjectScaleStatic = !!i725[77]
  i724.m_VertexBufferAutoSizeReduction = !!i725[78]
  i724.m_useMaxVisibleDescender = !!i725[79]
  i724.m_pageToDisplay = i725[80]
  i724.m_margin = new pc.Vec4( i725[81], i725[82], i725[83], i725[84] )
  i724.m_isUsingLegacyAnimationComponent = !!i725[85]
  i724.m_isVolumetricText = !!i725[86]
  request.r(i725[87], i725[88], 0, i724, 'm_Material')
  i724.m_EmojiFallbackSupport = !!i725[89]
  i724.m_Maskable = !!i725[90]
  i724.m_Color = new pc.Color(i725[91], i725[92], i725[93], i725[94])
  i724.m_RaycastTarget = !!i725[95]
  i724.m_RaycastPadding = new pc.Vec4( i725[96], i725[97], i725[98], i725[99] )
  return i724
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i732 = root || request.c( 'TMPro.VertexGradient' )
  var i733 = data
  i732.topLeft = new pc.Color(i733[0], i733[1], i733[2], i733[3])
  i732.topRight = new pc.Color(i733[4], i733[5], i733[6], i733[7])
  i732.bottomLeft = new pc.Color(i733[8], i733[9], i733[10], i733[11])
  i732.bottomRight = new pc.Color(i733[12], i733[13], i733[14], i733[15])
  return i732
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i736 = root || request.c( 'UnityEngine.UI.Button' )
  var i737 = data
  i736.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i737[0], i736.m_OnClick)
  i736.m_Navigation = request.d('UnityEngine.UI.Navigation', i737[1], i736.m_Navigation)
  i736.m_Transition = i737[2]
  i736.m_Colors = request.d('UnityEngine.UI.ColorBlock', i737[3], i736.m_Colors)
  i736.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i737[4], i736.m_SpriteState)
  i736.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i737[5], i736.m_AnimationTriggers)
  i736.m_Interactable = !!i737[6]
  request.r(i737[7], i737[8], 0, i736, 'm_TargetGraphic')
  return i736
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i738 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i739 = data
  i738.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i739[0], i738.m_PersistentCalls)
  return i738
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i740 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i741 = data
  var i743 = i741[0]
  var i742 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i743.length; i += 1) {
    i742.add(request.d('UnityEngine.Events.PersistentCall', i743[i + 0]));
  }
  i740.m_Calls = i742
  return i740
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i746 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i747 = data
  request.r(i747[0], i747[1], 0, i746, 'm_Target')
  i746.m_TargetAssemblyTypeName = i747[2]
  i746.m_MethodName = i747[3]
  i746.m_Mode = i747[4]
  i746.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i747[5], i746.m_Arguments)
  i746.m_CallState = i747[6]
  return i746
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i748 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i749 = data
  i748.m_Mode = i749[0]
  i748.m_WrapAround = !!i749[1]
  request.r(i749[2], i749[3], 0, i748, 'm_SelectOnUp')
  request.r(i749[4], i749[5], 0, i748, 'm_SelectOnDown')
  request.r(i749[6], i749[7], 0, i748, 'm_SelectOnLeft')
  request.r(i749[8], i749[9], 0, i748, 'm_SelectOnRight')
  return i748
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i750 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i751 = data
  i750.m_NormalColor = new pc.Color(i751[0], i751[1], i751[2], i751[3])
  i750.m_HighlightedColor = new pc.Color(i751[4], i751[5], i751[6], i751[7])
  i750.m_PressedColor = new pc.Color(i751[8], i751[9], i751[10], i751[11])
  i750.m_SelectedColor = new pc.Color(i751[12], i751[13], i751[14], i751[15])
  i750.m_DisabledColor = new pc.Color(i751[16], i751[17], i751[18], i751[19])
  i750.m_ColorMultiplier = i751[20]
  i750.m_FadeDuration = i751[21]
  return i750
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i752 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i753 = data
  request.r(i753[0], i753[1], 0, i752, 'm_HighlightedSprite')
  request.r(i753[2], i753[3], 0, i752, 'm_PressedSprite')
  request.r(i753[4], i753[5], 0, i752, 'm_SelectedSprite')
  request.r(i753[6], i753[7], 0, i752, 'm_DisabledSprite')
  return i752
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i754 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i755 = data
  i754.m_NormalTrigger = i755[0]
  i754.m_HighlightedTrigger = i755[1]
  i754.m_PressedTrigger = i755[2]
  i754.m_SelectedTrigger = i755[3]
  i754.m_DisabledTrigger = i755[4]
  return i754
}

Deserializers["SkinTab"] = function (request, data, root) {
  var i756 = root || request.c( 'SkinTab' )
  var i757 = data
  request.r(i757[0], i757[1], 0, i756, 'button')
  request.r(i757[2], i757[3], 0, i756, 'normal')
  request.r(i757[4], i757[5], 0, i756, 'highlight')
  request.r(i757[6], i757[7], 0, i756, 'list')
  request.r(i757[8], i757[9], 0, i756, 'listNoMarvelDC')
  return i756
}

Deserializers["SkinCard"] = function (request, data, root) {
  var i758 = root || request.c( 'SkinCard' )
  var i759 = data
  request.r(i759[0], i759[1], 0, i758, 'button')
  request.r(i759[2], i759[3], 0, i758, 'visual')
  request.r(i759[4], i759[5], 0, i758, 'selectedFrame')
  request.r(i759[6], i759[7], 0, i758, 'skinPrefab')
  i758.selectedScale = i759[8]
  return i758
}

Deserializers["PulseScale"] = function (request, data, root) {
  var i760 = root || request.c( 'PulseScale' )
  var i761 = data
  i760.amount = i761[0]
  i760.speed = i761[1]
  return i760
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i762 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i763 = data
  request.r(i763[0], i763[1], 0, i762, 'm_FirstSelected')
  i762.m_sendNavigationEvents = !!i763[2]
  i762.m_DragThreshold = i763[3]
  return i762
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i764 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i765 = data
  i764.m_HorizontalAxis = i765[0]
  i764.m_VerticalAxis = i765[1]
  i764.m_SubmitButton = i765[2]
  i764.m_CancelButton = i765[3]
  i764.m_InputActionsPerSecond = i765[4]
  i764.m_RepeatDelay = i765[5]
  i764.m_ForceModuleActive = !!i765[6]
  i764.m_SendPointerHoverToParent = !!i765[7]
  return i764
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i766 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i767 = data
  i766.ambientIntensity = i767[0]
  i766.reflectionIntensity = i767[1]
  i766.ambientMode = i767[2]
  i766.ambientLight = new pc.Color(i767[3], i767[4], i767[5], i767[6])
  i766.ambientSkyColor = new pc.Color(i767[7], i767[8], i767[9], i767[10])
  i766.ambientGroundColor = new pc.Color(i767[11], i767[12], i767[13], i767[14])
  i766.ambientEquatorColor = new pc.Color(i767[15], i767[16], i767[17], i767[18])
  i766.fogColor = new pc.Color(i767[19], i767[20], i767[21], i767[22])
  i766.fogEndDistance = i767[23]
  i766.fogStartDistance = i767[24]
  i766.fogDensity = i767[25]
  i766.fog = !!i767[26]
  request.r(i767[27], i767[28], 0, i766, 'skybox')
  i766.fogMode = i767[29]
  var i769 = i767[30]
  var i768 = []
  for(var i = 0; i < i769.length; i += 1) {
    i768.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i769[i + 0]) );
  }
  i766.lightmaps = i768
  i766.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i767[31], i766.lightProbes)
  i766.lightmapsMode = i767[32]
  i766.mixedBakeMode = i767[33]
  i766.environmentLightingMode = i767[34]
  i766.ambientProbe = new pc.SphericalHarmonicsL2(i767[35])
  request.r(i767[36], i767[37], 0, i766, 'customReflection')
  request.r(i767[38], i767[39], 0, i766, 'defaultReflection')
  i766.defaultReflectionMode = i767[40]
  i766.defaultReflectionResolution = i767[41]
  i766.sunLightObjectId = i767[42]
  i766.pixelLightCount = i767[43]
  i766.defaultReflectionHDR = !!i767[44]
  i766.hasLightDataAsset = !!i767[45]
  i766.hasManualGenerate = !!i767[46]
  return i766
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i772 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i773 = data
  request.r(i773[0], i773[1], 0, i772, 'lightmapColor')
  request.r(i773[2], i773[3], 0, i772, 'lightmapDirection')
  request.r(i773[4], i773[5], 0, i772, 'shadowMask')
  return i772
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i774 = root || new UnityEngine.LightProbes()
  var i775 = data
  return i774
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i782 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i783 = data
  var i785 = i783[0]
  var i784 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i785.length; i += 1) {
    i784.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i785[i + 0]));
  }
  i782.ShaderCompilationErrors = i784
  i782.name = i783[1]
  i782.guid = i783[2]
  var i787 = i783[3]
  var i786 = []
  for(var i = 0; i < i787.length; i += 1) {
    i786.push( i787[i + 0] );
  }
  i782.shaderDefinedKeywords = i786
  var i789 = i783[4]
  var i788 = []
  for(var i = 0; i < i789.length; i += 1) {
    i788.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i789[i + 0]) );
  }
  i782.passes = i788
  var i791 = i783[5]
  var i790 = []
  for(var i = 0; i < i791.length; i += 1) {
    i790.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i791[i + 0]) );
  }
  i782.usePasses = i790
  var i793 = i783[6]
  var i792 = []
  for(var i = 0; i < i793.length; i += 1) {
    i792.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i793[i + 0]) );
  }
  i782.defaultParameterValues = i792
  request.r(i783[7], i783[8], 0, i782, 'unityFallbackShader')
  i782.readDepth = !!i783[9]
  i782.hasDepthOnlyPass = !!i783[10]
  i782.isCreatedByShaderGraph = !!i783[11]
  i782.disableBatching = !!i783[12]
  i782.compiled = !!i783[13]
  return i782
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i796 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i797 = data
  i796.shaderName = i797[0]
  i796.errorMessage = i797[1]
  return i796
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i802 = root || new pc.UnityShaderPass()
  var i803 = data
  i802.id = i803[0]
  i802.subShaderIndex = i803[1]
  i802.name = i803[2]
  i802.passType = i803[3]
  i802.grabPassTextureName = i803[4]
  i802.usePass = !!i803[5]
  i802.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i803[6], i802.zTest)
  i802.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i803[7], i802.zWrite)
  i802.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i803[8], i802.culling)
  i802.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i803[9], i802.blending)
  i802.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i803[10], i802.alphaBlending)
  i802.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i803[11], i802.colorWriteMask)
  i802.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i803[12], i802.offsetUnits)
  i802.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i803[13], i802.offsetFactor)
  i802.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i803[14], i802.stencilRef)
  i802.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i803[15], i802.stencilReadMask)
  i802.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i803[16], i802.stencilWriteMask)
  i802.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i803[17], i802.stencilOp)
  i802.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i803[18], i802.stencilOpFront)
  i802.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i803[19], i802.stencilOpBack)
  var i805 = i803[20]
  var i804 = []
  for(var i = 0; i < i805.length; i += 1) {
    i804.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i805[i + 0]) );
  }
  i802.tags = i804
  var i807 = i803[21]
  var i806 = []
  for(var i = 0; i < i807.length; i += 1) {
    i806.push( i807[i + 0] );
  }
  i802.passDefinedKeywords = i806
  var i809 = i803[22]
  var i808 = []
  for(var i = 0; i < i809.length; i += 1) {
    i808.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i809[i + 0]) );
  }
  i802.passDefinedKeywordGroups = i808
  var i811 = i803[23]
  var i810 = []
  for(var i = 0; i < i811.length; i += 1) {
    i810.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i811[i + 0]) );
  }
  i802.variants = i810
  var i813 = i803[24]
  var i812 = []
  for(var i = 0; i < i813.length; i += 1) {
    i812.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i813[i + 0]) );
  }
  i802.excludedVariants = i812
  i802.hasDepthReader = !!i803[25]
  return i802
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i814 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i815 = data
  i814.val = i815[0]
  i814.name = i815[1]
  return i814
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i816 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i817 = data
  i816.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i817[0], i816.src)
  i816.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i817[1], i816.dst)
  i816.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i817[2], i816.op)
  return i816
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i818 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i819 = data
  i818.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i819[0], i818.pass)
  i818.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i819[1], i818.fail)
  i818.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i819[2], i818.zFail)
  i818.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i819[3], i818.comp)
  return i818
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i822 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i823 = data
  i822.name = i823[0]
  i822.value = i823[1]
  return i822
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i826 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i827 = data
  var i829 = i827[0]
  var i828 = []
  for(var i = 0; i < i829.length; i += 1) {
    i828.push( i829[i + 0] );
  }
  i826.keywords = i828
  i826.hasDiscard = !!i827[1]
  return i826
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i832 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i833 = data
  i832.passId = i833[0]
  i832.subShaderIndex = i833[1]
  var i835 = i833[2]
  var i834 = []
  for(var i = 0; i < i835.length; i += 1) {
    i834.push( i835[i + 0] );
  }
  i832.keywords = i834
  i832.vertexProgram = i833[3]
  i832.fragmentProgram = i833[4]
  i832.exportedForWebGl2 = !!i833[5]
  i832.readDepth = !!i833[6]
  return i832
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i838 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i839 = data
  request.r(i839[0], i839[1], 0, i838, 'shader')
  i838.pass = i839[2]
  return i838
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i842 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i843 = data
  i842.name = i843[0]
  i842.type = i843[1]
  i842.value = new pc.Vec4( i843[2], i843[3], i843[4], i843[5] )
  i842.textureValue = i843[6]
  i842.shaderPropertyFlag = i843[7]
  return i842
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i844 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i845 = data
  i844.name = i845[0]
  request.r(i845[1], i845[2], 0, i844, 'texture')
  i844.aabb = i845[3]
  i844.vertices = i845[4]
  i844.triangles = i845[5]
  i844.textureRect = UnityEngine.Rect.MinMaxRect(i845[6], i845[7], i845[8], i845[9])
  i844.packedRect = UnityEngine.Rect.MinMaxRect(i845[10], i845[11], i845[12], i845[13])
  i844.border = new pc.Vec4( i845[14], i845[15], i845[16], i845[17] )
  i844.transparency = i845[18]
  i844.bounds = i845[19]
  i844.pixelsPerUnit = i845[20]
  i844.textureWidth = i845[21]
  i844.textureHeight = i845[22]
  i844.nativeSize = new pc.Vec2( i845[23], i845[24] )
  i844.pivot = new pc.Vec2( i845[25], i845[26] )
  i844.textureRectOffset = new pc.Vec2( i845[27], i845[28] )
  return i844
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i846 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i847 = data
  i846.name = i847[0]
  return i846
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i848 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i849 = data
  i848.name = i849[0]
  i848.wrapMode = i849[1]
  i848.isLooping = !!i849[2]
  i848.length = i849[3]
  var i851 = i849[4]
  var i850 = []
  for(var i = 0; i < i851.length; i += 1) {
    i850.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i851[i + 0]) );
  }
  i848.curves = i850
  var i853 = i849[5]
  var i852 = []
  for(var i = 0; i < i853.length; i += 1) {
    i852.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i853[i + 0]) );
  }
  i848.events = i852
  i848.halfPrecision = !!i849[6]
  i848._frameRate = i849[7]
  i848.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i849[8], i848.localBounds)
  i848.hasMuscleCurves = !!i849[9]
  var i855 = i849[10]
  var i854 = []
  for(var i = 0; i < i855.length; i += 1) {
    i854.push( i855[i + 0] );
  }
  i848.clipMuscleConstant = i854
  i848.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i849[11], i848.clipBindingConstant)
  return i848
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i858 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i859 = data
  i858.path = i859[0]
  i858.hash = i859[1]
  i858.componentType = i859[2]
  i858.property = i859[3]
  i858.keys = i859[4]
  var i861 = i859[5]
  var i860 = []
  for(var i = 0; i < i861.length; i += 1) {
    i860.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i861[i + 0]) );
  }
  i858.objectReferenceKeys = i860
  return i858
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i864 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i865 = data
  i864.time = i865[0]
  request.r(i865[1], i865[2], 0, i864, 'value')
  return i864
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i868 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i869 = data
  i868.functionName = i869[0]
  i868.floatParameter = i869[1]
  i868.intParameter = i869[2]
  i868.stringParameter = i869[3]
  request.r(i869[4], i869[5], 0, i868, 'objectReferenceParameter')
  i868.time = i869[6]
  return i868
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i870 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i871 = data
  i870.center = new pc.Vec3( i871[0], i871[1], i871[2] )
  i870.extends = new pc.Vec3( i871[3], i871[4], i871[5] )
  return i870
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i874 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i875 = data
  var i877 = i875[0]
  var i876 = []
  for(var i = 0; i < i877.length; i += 1) {
    i876.push( i877[i + 0] );
  }
  i874.genericBindings = i876
  var i879 = i875[1]
  var i878 = []
  for(var i = 0; i < i879.length; i += 1) {
    i878.push( i879[i + 0] );
  }
  i874.pptrCurveMapping = i878
  return i874
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i880 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i881 = data
  i880.name = i881[0]
  var i883 = i881[1]
  var i882 = []
  for(var i = 0; i < i883.length; i += 1) {
    i882.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i883[i + 0]) );
  }
  i880.layers = i882
  var i885 = i881[2]
  var i884 = []
  for(var i = 0; i < i885.length; i += 1) {
    i884.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i885[i + 0]) );
  }
  i880.parameters = i884
  i880.animationClips = i881[3]
  i880.avatarUnsupported = i881[4]
  return i880
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i888 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i889 = data
  i888.name = i889[0]
  i888.defaultWeight = i889[1]
  i888.blendingMode = i889[2]
  i888.avatarMask = i889[3]
  i888.syncedLayerIndex = i889[4]
  i888.syncedLayerAffectsTiming = !!i889[5]
  i888.syncedLayers = i889[6]
  i888.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i889[7], i888.stateMachine)
  return i888
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i890 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i891 = data
  i890.id = i891[0]
  i890.name = i891[1]
  i890.path = i891[2]
  var i893 = i891[3]
  var i892 = []
  for(var i = 0; i < i893.length; i += 1) {
    i892.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i893[i + 0]) );
  }
  i890.states = i892
  var i895 = i891[4]
  var i894 = []
  for(var i = 0; i < i895.length; i += 1) {
    i894.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i895[i + 0]) );
  }
  i890.machines = i894
  var i897 = i891[5]
  var i896 = []
  for(var i = 0; i < i897.length; i += 1) {
    i896.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i897[i + 0]) );
  }
  i890.entryStateTransitions = i896
  var i899 = i891[6]
  var i898 = []
  for(var i = 0; i < i899.length; i += 1) {
    i898.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i899[i + 0]) );
  }
  i890.exitStateTransitions = i898
  var i901 = i891[7]
  var i900 = []
  for(var i = 0; i < i901.length; i += 1) {
    i900.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i901[i + 0]) );
  }
  i890.anyStateTransitions = i900
  i890.defaultStateId = i891[8]
  return i890
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i904 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i905 = data
  i904.id = i905[0]
  i904.name = i905[1]
  i904.cycleOffset = i905[2]
  i904.cycleOffsetParameter = i905[3]
  i904.cycleOffsetParameterActive = !!i905[4]
  i904.mirror = !!i905[5]
  i904.mirrorParameter = i905[6]
  i904.mirrorParameterActive = !!i905[7]
  i904.motionId = i905[8]
  i904.nameHash = i905[9]
  i904.fullPathHash = i905[10]
  i904.speed = i905[11]
  i904.speedParameter = i905[12]
  i904.speedParameterActive = !!i905[13]
  i904.tag = i905[14]
  i904.tagHash = i905[15]
  i904.writeDefaultValues = !!i905[16]
  var i907 = i905[17]
  var i906 = []
  for(var i = 0; i < i907.length; i += 2) {
  request.r(i907[i + 0], i907[i + 1], 2, i906, '')
  }
  i904.behaviours = i906
  var i909 = i905[18]
  var i908 = []
  for(var i = 0; i < i909.length; i += 1) {
    i908.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i909[i + 0]) );
  }
  i904.transitions = i908
  return i904
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i914 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i915 = data
  i914.fullPath = i915[0]
  i914.canTransitionToSelf = !!i915[1]
  i914.duration = i915[2]
  i914.exitTime = i915[3]
  i914.hasExitTime = !!i915[4]
  i914.hasFixedDuration = !!i915[5]
  i914.interruptionSource = i915[6]
  i914.offset = i915[7]
  i914.orderedInterruption = !!i915[8]
  i914.destinationStateId = i915[9]
  i914.isExit = !!i915[10]
  i914.mute = !!i915[11]
  i914.solo = !!i915[12]
  var i917 = i915[13]
  var i916 = []
  for(var i = 0; i < i917.length; i += 1) {
    i916.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i917[i + 0]) );
  }
  i914.conditions = i916
  return i914
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i922 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i923 = data
  i922.destinationStateId = i923[0]
  i922.isExit = !!i923[1]
  i922.mute = !!i923[2]
  i922.solo = !!i923[3]
  var i925 = i923[4]
  var i924 = []
  for(var i = 0; i < i925.length; i += 1) {
    i924.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i925[i + 0]) );
  }
  i922.conditions = i924
  return i922
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i928 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i929 = data
  i928.defaultBool = !!i929[0]
  i928.defaultFloat = i929[1]
  i928.defaultInt = i929[2]
  i928.name = i929[3]
  i928.nameHash = i929[4]
  i928.type = i929[5]
  return i928
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i930 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i931 = data
  i930.name = i931[0]
  i930.bytes64 = i931[1]
  i930.data = i931[2]
  return i930
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i932 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i933 = data
  i932.normalStyle = i933[0]
  i932.normalSpacingOffset = i933[1]
  i932.boldStyle = i933[2]
  i932.boldSpacing = i933[3]
  i932.italicStyle = i933[4]
  i932.tabSize = i933[5]
  request.r(i933[6], i933[7], 0, i932, 'atlas')
  i932.m_SourceFontFileGUID = i933[8]
  i932.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i933[9], i932.m_CreationSettings)
  request.r(i933[10], i933[11], 0, i932, 'm_SourceFontFile')
  i932.m_SourceFontFilePath = i933[12]
  i932.m_AtlasPopulationMode = i933[13]
  i932.InternalDynamicOS = !!i933[14]
  var i935 = i933[15]
  var i934 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i935.length; i += 1) {
    i934.add(request.d('UnityEngine.TextCore.Glyph', i935[i + 0]));
  }
  i932.m_GlyphTable = i934
  var i937 = i933[16]
  var i936 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i937.length; i += 1) {
    i936.add(request.d('TMPro.TMP_Character', i937[i + 0]));
  }
  i932.m_CharacterTable = i936
  var i939 = i933[17]
  var i938 = []
  for(var i = 0; i < i939.length; i += 2) {
  request.r(i939[i + 0], i939[i + 1], 2, i938, '')
  }
  i932.m_AtlasTextures = i938
  i932.m_AtlasTextureIndex = i933[18]
  i932.m_IsMultiAtlasTexturesEnabled = !!i933[19]
  i932.m_GetFontFeatures = !!i933[20]
  i932.m_ClearDynamicDataOnBuild = !!i933[21]
  i932.m_AtlasWidth = i933[22]
  i932.m_AtlasHeight = i933[23]
  i932.m_AtlasPadding = i933[24]
  i932.m_AtlasRenderMode = i933[25]
  var i941 = i933[26]
  var i940 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i941.length; i += 1) {
    i940.add(request.d('UnityEngine.TextCore.GlyphRect', i941[i + 0]));
  }
  i932.m_UsedGlyphRects = i940
  var i943 = i933[27]
  var i942 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i943.length; i += 1) {
    i942.add(request.d('UnityEngine.TextCore.GlyphRect', i943[i + 0]));
  }
  i932.m_FreeGlyphRects = i942
  i932.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i933[28], i932.m_FontFeatureTable)
  i932.m_ShouldReimportFontFeatures = !!i933[29]
  var i945 = i933[30]
  var i944 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i945.length; i += 2) {
  request.r(i945[i + 0], i945[i + 1], 1, i944, '')
  }
  i932.m_FallbackFontAssetTable = i944
  var i947 = i933[31]
  var i946 = []
  for(var i = 0; i < i947.length; i += 1) {
    i946.push( request.d('TMPro.TMP_FontWeightPair', i947[i + 0]) );
  }
  i932.m_FontWeightTable = i946
  var i949 = i933[32]
  var i948 = []
  for(var i = 0; i < i949.length; i += 1) {
    i948.push( request.d('TMPro.TMP_FontWeightPair', i949[i + 0]) );
  }
  i932.fontWeights = i948
  i932.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i933[33], i932.m_fontInfo)
  var i951 = i933[34]
  var i950 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i951.length; i += 1) {
    i950.add(request.d('TMPro.TMP_Glyph', i951[i + 0]));
  }
  i932.m_glyphInfoList = i950
  i932.m_KerningTable = request.d('TMPro.KerningTable', i933[35], i932.m_KerningTable)
  var i953 = i933[36]
  var i952 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i953.length; i += 2) {
  request.r(i953[i + 0], i953[i + 1], 1, i952, '')
  }
  i932.fallbackFontAssets = i952
  i932.m_Version = i933[37]
  i932.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i933[38], i932.m_FaceInfo)
  request.r(i933[39], i933[40], 0, i932, 'm_Material')
  return i932
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i954 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i955 = data
  i954.sourceFontFileName = i955[0]
  i954.sourceFontFileGUID = i955[1]
  i954.faceIndex = i955[2]
  i954.pointSizeSamplingMode = i955[3]
  i954.pointSize = i955[4]
  i954.padding = i955[5]
  i954.paddingMode = i955[6]
  i954.packingMode = i955[7]
  i954.atlasWidth = i955[8]
  i954.atlasHeight = i955[9]
  i954.characterSetSelectionMode = i955[10]
  i954.characterSequence = i955[11]
  i954.referencedFontAssetGUID = i955[12]
  i954.referencedTextAssetGUID = i955[13]
  i954.fontStyle = i955[14]
  i954.fontStyleModifier = i955[15]
  i954.renderMode = i955[16]
  i954.includeFontFeatures = !!i955[17]
  return i954
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i958 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i959 = data
  i958.m_Index = i959[0]
  i958.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i959[1], i958.m_Metrics)
  i958.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i959[2], i958.m_GlyphRect)
  i958.m_Scale = i959[3]
  i958.m_AtlasIndex = i959[4]
  i958.m_ClassDefinitionType = i959[5]
  return i958
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i960 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i961 = data
  i960.m_Width = i961[0]
  i960.m_Height = i961[1]
  i960.m_HorizontalBearingX = i961[2]
  i960.m_HorizontalBearingY = i961[3]
  i960.m_HorizontalAdvance = i961[4]
  return i960
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i962 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i963 = data
  i962.m_X = i963[0]
  i962.m_Y = i963[1]
  i962.m_Width = i963[2]
  i962.m_Height = i963[3]
  return i962
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i966 = root || request.c( 'TMPro.TMP_Character' )
  var i967 = data
  i966.m_ElementType = i967[0]
  i966.m_Unicode = i967[1]
  i966.m_GlyphIndex = i967[2]
  i966.m_Scale = i967[3]
  return i966
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i972 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i973 = data
  var i975 = i973[0]
  var i974 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i975.length; i += 1) {
    i974.add(request.d('TMPro.MultipleSubstitutionRecord', i975[i + 0]));
  }
  i972.m_MultipleSubstitutionRecords = i974
  var i977 = i973[1]
  var i976 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i977.length; i += 1) {
    i976.add(request.d('TMPro.LigatureSubstitutionRecord', i977[i + 0]));
  }
  i972.m_LigatureSubstitutionRecords = i976
  var i979 = i973[2]
  var i978 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i979.length; i += 1) {
    i978.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i979[i + 0]));
  }
  i972.m_GlyphPairAdjustmentRecords = i978
  var i981 = i973[3]
  var i980 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i981.length; i += 1) {
    i980.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i981[i + 0]));
  }
  i972.m_MarkToBaseAdjustmentRecords = i980
  var i983 = i973[4]
  var i982 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i983.length; i += 1) {
    i982.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i983[i + 0]));
  }
  i972.m_MarkToMarkAdjustmentRecords = i982
  return i972
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i986 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i987 = data
  i986.m_TargetGlyphID = i987[0]
  i986.m_SubstituteGlyphIDs = i987[1]
  return i986
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i990 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i991 = data
  i990.m_ComponentGlyphIDs = i991[0]
  i990.m_LigatureGlyphID = i991[1]
  return i990
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i994 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i995 = data
  i994.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i995[0], i994.m_FirstAdjustmentRecord)
  i994.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i995[1], i994.m_SecondAdjustmentRecord)
  i994.m_FeatureLookupFlags = i995[2]
  return i994
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i998 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i999 = data
  i998.m_BaseGlyphID = i999[0]
  i998.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i999[1], i998.m_BaseGlyphAnchorPoint)
  i998.m_MarkGlyphID = i999[2]
  i998.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i999[3], i998.m_MarkPositionAdjustment)
  return i998
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1002 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1003 = data
  i1002.m_BaseMarkGlyphID = i1003[0]
  i1002.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1003[1], i1002.m_BaseMarkGlyphAnchorPoint)
  i1002.m_CombiningMarkGlyphID = i1003[2]
  i1002.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1003[3], i1002.m_CombiningMarkPositionAdjustment)
  return i1002
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1008 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1009 = data
  request.r(i1009[0], i1009[1], 0, i1008, 'regularTypeface')
  request.r(i1009[2], i1009[3], 0, i1008, 'italicTypeface')
  return i1008
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1010 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1011 = data
  i1010.Name = i1011[0]
  i1010.PointSize = i1011[1]
  i1010.Scale = i1011[2]
  i1010.CharacterCount = i1011[3]
  i1010.LineHeight = i1011[4]
  i1010.Baseline = i1011[5]
  i1010.Ascender = i1011[6]
  i1010.CapHeight = i1011[7]
  i1010.Descender = i1011[8]
  i1010.CenterLine = i1011[9]
  i1010.SuperscriptOffset = i1011[10]
  i1010.SubscriptOffset = i1011[11]
  i1010.SubSize = i1011[12]
  i1010.Underline = i1011[13]
  i1010.UnderlineThickness = i1011[14]
  i1010.strikethrough = i1011[15]
  i1010.strikethroughThickness = i1011[16]
  i1010.TabWidth = i1011[17]
  i1010.Padding = i1011[18]
  i1010.AtlasWidth = i1011[19]
  i1010.AtlasHeight = i1011[20]
  return i1010
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1014 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1015 = data
  i1014.id = i1015[0]
  i1014.x = i1015[1]
  i1014.y = i1015[2]
  i1014.width = i1015[3]
  i1014.height = i1015[4]
  i1014.xOffset = i1015[5]
  i1014.yOffset = i1015[6]
  i1014.xAdvance = i1015[7]
  i1014.scale = i1015[8]
  return i1014
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1016 = root || request.c( 'TMPro.KerningTable' )
  var i1017 = data
  var i1019 = i1017[0]
  var i1018 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1019.length; i += 1) {
    i1018.add(request.d('TMPro.KerningPair', i1019[i + 0]));
  }
  i1016.kerningPairs = i1018
  return i1016
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1022 = root || request.c( 'TMPro.KerningPair' )
  var i1023 = data
  i1022.xOffset = i1023[0]
  i1022.m_FirstGlyph = i1023[1]
  i1022.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1023[2], i1022.m_FirstGlyphAdjustments)
  i1022.m_SecondGlyph = i1023[3]
  i1022.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1023[4], i1022.m_SecondGlyphAdjustments)
  i1022.m_IgnoreSpacingAdjustments = !!i1023[5]
  return i1022
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1024 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1025 = data
  i1024.m_FaceIndex = i1025[0]
  i1024.m_FamilyName = i1025[1]
  i1024.m_StyleName = i1025[2]
  i1024.m_PointSize = i1025[3]
  i1024.m_Scale = i1025[4]
  i1024.m_UnitsPerEM = i1025[5]
  i1024.m_LineHeight = i1025[6]
  i1024.m_AscentLine = i1025[7]
  i1024.m_CapLine = i1025[8]
  i1024.m_MeanLine = i1025[9]
  i1024.m_Baseline = i1025[10]
  i1024.m_DescentLine = i1025[11]
  i1024.m_SuperscriptOffset = i1025[12]
  i1024.m_SuperscriptSize = i1025[13]
  i1024.m_SubscriptOffset = i1025[14]
  i1024.m_SubscriptSize = i1025[15]
  i1024.m_UnderlineOffset = i1025[16]
  i1024.m_UnderlineThickness = i1025[17]
  i1024.m_StrikethroughOffset = i1025[18]
  i1024.m_StrikethroughThickness = i1025[19]
  i1024.m_TabWidth = i1025[20]
  return i1024
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1026 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1027 = data
  i1026.m_GlyphIndex = i1027[0]
  i1026.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1027[1], i1026.m_GlyphValueRecord)
  return i1026
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1028 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1029 = data
  i1028.m_XPlacement = i1029[0]
  i1028.m_YPlacement = i1029[1]
  i1028.m_XAdvance = i1029[2]
  i1028.m_YAdvance = i1029[3]
  return i1028
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1030 = root || request.c( 'TMPro.TMP_Settings' )
  var i1031 = data
  i1030.assetVersion = i1031[0]
  i1030.m_TextWrappingMode = i1031[1]
  i1030.m_enableKerning = !!i1031[2]
  var i1033 = i1031[3]
  var i1032 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1033.length; i += 1) {
    i1032.add(i1033[i + 0]);
  }
  i1030.m_ActiveFontFeatures = i1032
  i1030.m_enableExtraPadding = !!i1031[4]
  i1030.m_enableTintAllSprites = !!i1031[5]
  i1030.m_enableParseEscapeCharacters = !!i1031[6]
  i1030.m_EnableRaycastTarget = !!i1031[7]
  i1030.m_GetFontFeaturesAtRuntime = !!i1031[8]
  i1030.m_missingGlyphCharacter = i1031[9]
  i1030.m_ClearDynamicDataOnBuild = !!i1031[10]
  i1030.m_warningsDisabled = !!i1031[11]
  request.r(i1031[12], i1031[13], 0, i1030, 'm_defaultFontAsset')
  i1030.m_defaultFontAssetPath = i1031[14]
  i1030.m_defaultFontSize = i1031[15]
  i1030.m_defaultAutoSizeMinRatio = i1031[16]
  i1030.m_defaultAutoSizeMaxRatio = i1031[17]
  i1030.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1031[18], i1031[19] )
  i1030.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1031[20], i1031[21] )
  i1030.m_autoSizeTextContainer = !!i1031[22]
  i1030.m_IsTextObjectScaleStatic = !!i1031[23]
  var i1035 = i1031[24]
  var i1034 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1035.length; i += 2) {
  request.r(i1035[i + 0], i1035[i + 1], 1, i1034, '')
  }
  i1030.m_fallbackFontAssets = i1034
  i1030.m_matchMaterialPreset = !!i1031[25]
  i1030.m_HideSubTextObjects = !!i1031[26]
  request.r(i1031[27], i1031[28], 0, i1030, 'm_defaultSpriteAsset')
  i1030.m_defaultSpriteAssetPath = i1031[29]
  i1030.m_enableEmojiSupport = !!i1031[30]
  i1030.m_MissingCharacterSpriteUnicode = i1031[31]
  var i1037 = i1031[32]
  var i1036 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1037.length; i += 2) {
  request.r(i1037[i + 0], i1037[i + 1], 1, i1036, '')
  }
  i1030.m_EmojiFallbackTextAssets = i1036
  i1030.m_defaultColorGradientPresetsPath = i1031[33]
  request.r(i1031[34], i1031[35], 0, i1030, 'm_defaultStyleSheet')
  i1030.m_StyleSheetsResourcePath = i1031[36]
  request.r(i1031[37], i1031[38], 0, i1030, 'm_leadingCharacters')
  request.r(i1031[39], i1031[40], 0, i1030, 'm_followingCharacters')
  i1030.m_UseModernHangulLineBreakingRules = !!i1031[41]
  return i1030
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1040 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1041 = data
  request.r(i1041[0], i1041[1], 0, i1040, 'spriteSheet')
  var i1043 = i1041[2]
  var i1042 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1043.length; i += 1) {
    i1042.add(request.d('TMPro.TMP_Sprite', i1043[i + 0]));
  }
  i1040.spriteInfoList = i1042
  var i1045 = i1041[3]
  var i1044 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1045.length; i += 2) {
  request.r(i1045[i + 0], i1045[i + 1], 1, i1044, '')
  }
  i1040.fallbackSpriteAssets = i1044
  var i1047 = i1041[4]
  var i1046 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1047.length; i += 1) {
    i1046.add(request.d('TMPro.TMP_SpriteCharacter', i1047[i + 0]));
  }
  i1040.m_SpriteCharacterTable = i1046
  var i1049 = i1041[5]
  var i1048 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1049.length; i += 1) {
    i1048.add(request.d('TMPro.TMP_SpriteGlyph', i1049[i + 0]));
  }
  i1040.m_GlyphTable = i1048
  i1040.m_Version = i1041[6]
  i1040.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1041[7], i1040.m_FaceInfo)
  request.r(i1041[8], i1041[9], 0, i1040, 'm_Material')
  return i1040
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1052 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1053 = data
  i1052.name = i1053[0]
  i1052.hashCode = i1053[1]
  i1052.unicode = i1053[2]
  i1052.pivot = new pc.Vec2( i1053[3], i1053[4] )
  request.r(i1053[5], i1053[6], 0, i1052, 'sprite')
  i1052.id = i1053[7]
  i1052.x = i1053[8]
  i1052.y = i1053[9]
  i1052.width = i1053[10]
  i1052.height = i1053[11]
  i1052.xOffset = i1053[12]
  i1052.yOffset = i1053[13]
  i1052.xAdvance = i1053[14]
  i1052.scale = i1053[15]
  return i1052
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1058 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1059 = data
  i1058.m_Name = i1059[0]
  i1058.m_ElementType = i1059[1]
  i1058.m_Unicode = i1059[2]
  i1058.m_GlyphIndex = i1059[3]
  i1058.m_Scale = i1059[4]
  return i1058
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1062 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1063 = data
  request.r(i1063[0], i1063[1], 0, i1062, 'sprite')
  i1062.m_Index = i1063[2]
  i1062.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1063[3], i1062.m_Metrics)
  i1062.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1063[4], i1062.m_GlyphRect)
  i1062.m_Scale = i1063[5]
  i1062.m_AtlasIndex = i1063[6]
  i1062.m_ClassDefinitionType = i1063[7]
  return i1062
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1064 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1065 = data
  var i1067 = i1065[0]
  var i1066 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1067.length; i += 1) {
    i1066.add(request.d('TMPro.TMP_Style', i1067[i + 0]));
  }
  i1064.m_StyleList = i1066
  return i1064
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1070 = root || request.c( 'TMPro.TMP_Style' )
  var i1071 = data
  i1070.m_Name = i1071[0]
  i1070.m_HashCode = i1071[1]
  i1070.m_OpeningDefinition = i1071[2]
  i1070.m_ClosingDefinition = i1071[3]
  i1070.m_OpeningTagArray = i1071[4]
  i1070.m_ClosingTagArray = i1071[5]
  return i1070
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1072 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1073 = data
  var i1075 = i1073[0]
  var i1074 = []
  for(var i = 0; i < i1075.length; i += 1) {
    i1074.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1075[i + 0]) );
  }
  i1072.files = i1074
  i1072.componentToPrefabIds = i1073[1]
  return i1072
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1078 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1079 = data
  i1078.path = i1079[0]
  request.r(i1079[1], i1079[2], 0, i1078, 'unityObject')
  return i1078
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1080 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1081 = data
  var i1083 = i1081[0]
  var i1082 = []
  for(var i = 0; i < i1083.length; i += 1) {
    i1082.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1083[i + 0]) );
  }
  i1080.scriptsExecutionOrder = i1082
  var i1085 = i1081[1]
  var i1084 = []
  for(var i = 0; i < i1085.length; i += 1) {
    i1084.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1085[i + 0]) );
  }
  i1080.sortingLayers = i1084
  var i1087 = i1081[2]
  var i1086 = []
  for(var i = 0; i < i1087.length; i += 1) {
    i1086.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1087[i + 0]) );
  }
  i1080.cullingLayers = i1086
  i1080.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1081[3], i1080.timeSettings)
  i1080.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1081[4], i1080.physicsSettings)
  i1080.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1081[5], i1080.physics2DSettings)
  i1080.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1081[6], i1080.qualitySettings)
  i1080.enableRealtimeShadows = !!i1081[7]
  i1080.enableAutoInstancing = !!i1081[8]
  i1080.enableStaticBatching = !!i1081[9]
  i1080.enableDynamicBatching = !!i1081[10]
  i1080.usePreservativeDynamicBatching = !!i1081[11]
  i1080.lightmapEncodingQuality = i1081[12]
  i1080.desiredColorSpace = i1081[13]
  var i1089 = i1081[14]
  var i1088 = []
  for(var i = 0; i < i1089.length; i += 1) {
    i1088.push( i1089[i + 0] );
  }
  i1080.allTags = i1088
  return i1080
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1092 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1093 = data
  i1092.name = i1093[0]
  i1092.value = i1093[1]
  return i1092
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1096 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1097 = data
  i1096.id = i1097[0]
  i1096.name = i1097[1]
  i1096.value = i1097[2]
  return i1096
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1100 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1101 = data
  i1100.id = i1101[0]
  i1100.name = i1101[1]
  return i1100
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1102 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1103 = data
  i1102.fixedDeltaTime = i1103[0]
  i1102.maximumDeltaTime = i1103[1]
  i1102.timeScale = i1103[2]
  i1102.maximumParticleTimestep = i1103[3]
  return i1102
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1104 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1105 = data
  i1104.gravity = new pc.Vec3( i1105[0], i1105[1], i1105[2] )
  i1104.defaultSolverIterations = i1105[3]
  i1104.bounceThreshold = i1105[4]
  i1104.autoSyncTransforms = !!i1105[5]
  i1104.autoSimulation = !!i1105[6]
  var i1107 = i1105[7]
  var i1106 = []
  for(var i = 0; i < i1107.length; i += 1) {
    i1106.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1107[i + 0]) );
  }
  i1104.collisionMatrix = i1106
  return i1104
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1110 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1111 = data
  i1110.enabled = !!i1111[0]
  i1110.layerId = i1111[1]
  i1110.otherLayerId = i1111[2]
  return i1110
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1112 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1113 = data
  request.r(i1113[0], i1113[1], 0, i1112, 'material')
  i1112.gravity = new pc.Vec2( i1113[2], i1113[3] )
  i1112.positionIterations = i1113[4]
  i1112.velocityIterations = i1113[5]
  i1112.velocityThreshold = i1113[6]
  i1112.maxLinearCorrection = i1113[7]
  i1112.maxAngularCorrection = i1113[8]
  i1112.maxTranslationSpeed = i1113[9]
  i1112.maxRotationSpeed = i1113[10]
  i1112.baumgarteScale = i1113[11]
  i1112.baumgarteTOIScale = i1113[12]
  i1112.timeToSleep = i1113[13]
  i1112.linearSleepTolerance = i1113[14]
  i1112.angularSleepTolerance = i1113[15]
  i1112.defaultContactOffset = i1113[16]
  i1112.autoSimulation = !!i1113[17]
  i1112.queriesHitTriggers = !!i1113[18]
  i1112.queriesStartInColliders = !!i1113[19]
  i1112.callbacksOnDisable = !!i1113[20]
  i1112.reuseCollisionCallbacks = !!i1113[21]
  i1112.autoSyncTransforms = !!i1113[22]
  var i1115 = i1113[23]
  var i1114 = []
  for(var i = 0; i < i1115.length; i += 1) {
    i1114.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1115[i + 0]) );
  }
  i1112.collisionMatrix = i1114
  return i1112
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1118 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1119 = data
  i1118.enabled = !!i1119[0]
  i1118.layerId = i1119[1]
  i1118.otherLayerId = i1119[2]
  return i1118
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1120 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1121 = data
  var i1123 = i1121[0]
  var i1122 = []
  for(var i = 0; i < i1123.length; i += 1) {
    i1122.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1123[i + 0]) );
  }
  i1120.qualityLevels = i1122
  var i1125 = i1121[1]
  var i1124 = []
  for(var i = 0; i < i1125.length; i += 1) {
    i1124.push( i1125[i + 0] );
  }
  i1120.names = i1124
  i1120.shadows = i1121[2]
  i1120.anisotropicFiltering = i1121[3]
  i1120.antiAliasing = i1121[4]
  i1120.lodBias = i1121[5]
  i1120.shadowCascades = i1121[6]
  i1120.shadowDistance = i1121[7]
  i1120.shadowmaskMode = i1121[8]
  i1120.shadowProjection = i1121[9]
  i1120.shadowResolution = i1121[10]
  i1120.softParticles = !!i1121[11]
  i1120.softVegetation = !!i1121[12]
  i1120.activeColorSpace = i1121[13]
  i1120.desiredColorSpace = i1121[14]
  i1120.masterTextureLimit = i1121[15]
  i1120.maxQueuedFrames = i1121[16]
  i1120.particleRaycastBudget = i1121[17]
  i1120.pixelLightCount = i1121[18]
  i1120.realtimeReflectionProbes = !!i1121[19]
  i1120.shadowCascade2Split = i1121[20]
  i1120.shadowCascade4Split = new pc.Vec3( i1121[21], i1121[22], i1121[23] )
  i1120.streamingMipmapsActive = !!i1121[24]
  i1120.vSyncCount = i1121[25]
  i1120.asyncUploadBufferSize = i1121[26]
  i1120.asyncUploadTimeSlice = i1121[27]
  i1120.billboardsFaceCameraPosition = !!i1121[28]
  i1120.shadowNearPlaneOffset = i1121[29]
  i1120.streamingMipmapsMemoryBudget = i1121[30]
  i1120.maximumLODLevel = i1121[31]
  i1120.streamingMipmapsAddAllCameras = !!i1121[32]
  i1120.streamingMipmapsMaxLevelReduction = i1121[33]
  i1120.streamingMipmapsRenderersPerFrame = i1121[34]
  i1120.resolutionScalingFixedDPIFactor = i1121[35]
  i1120.streamingMipmapsMaxFileIORequests = i1121[36]
  i1120.currentQualityLevel = i1121[37]
  return i1120
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i1130 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i1131 = data
  i1130.weight = i1131[0]
  i1130.vertices = i1131[1]
  i1130.normals = i1131[2]
  i1130.tangents = i1131[3]
  return i1130
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1132 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1133 = data
  request.r(i1133[0], i1133[1], 0, i1132, 'm_ObjectArgument')
  i1132.m_ObjectArgumentAssemblyTypeName = i1133[2]
  i1132.m_IntArgument = i1133[3]
  i1132.m_FloatArgument = i1133[4]
  i1132.m_StringArgument = i1133[5]
  i1132.m_BoolArgument = !!i1133[6]
  return i1132
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1136 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1137 = data
  i1136.mode = i1137[0]
  i1136.parameter = i1137[1]
  i1136.threshold = i1137[2]
  return i1136
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1138 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1139 = data
  i1138.m_XCoordinate = i1139[0]
  i1138.m_YCoordinate = i1139[1]
  return i1138
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1140 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1141 = data
  i1140.m_XPositionAdjustment = i1141[0]
  i1140.m_YPositionAdjustment = i1141[1]
  return i1140
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1142 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1143 = data
  i1142.xPlacement = i1143[0]
  i1142.yPlacement = i1143[1]
  i1142.xAdvance = i1143[2]
  i1142.yAdvance = i1143[3]
  return i1142
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2}}

Deserializers.requiredComponents = {"40":[41],"42":[41],"43":[41],"44":[41],"45":[41],"46":[41],"47":[5],"48":[8],"49":[50],"51":[50],"52":[50],"53":[50],"54":[50],"55":[50],"56":[57],"58":[57],"59":[57],"60":[57],"61":[57],"62":[57],"63":[57],"64":[57],"65":[57],"66":[57],"67":[57],"68":[57],"69":[57],"70":[8],"71":[72],"73":[74],"75":[74],"25":[23],"76":[23],"77":[28,23],"78":[72],"79":[28,23],"80":[23],"81":[23],"82":[72,23],"20":[23,28],"83":[84],"85":[84],"86":[84],"87":[23],"88":[23],"31":[25],"29":[28,23],"89":[23],"27":[25],"90":[23],"91":[23],"92":[23],"93":[23],"94":[23],"95":[23],"96":[23],"97":[23],"98":[23],"19":[28,23],"99":[23],"100":[23],"101":[23],"102":[23],"103":[28,23],"104":[23],"105":[34],"106":[34],"35":[34],"107":[34],"108":[8],"109":[8]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Transform","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","UnityEngine.SkinnedMeshRenderer","UnityEngine.Mesh","UnityEngine.Material","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.MonoBehaviour","LunaController","UnityEngine.AudioClip","UnityEngine.UI.Button","UnityEngine.GameObject","GameController","LayoutController","AudioController","SkinPreview","UnityEngine.UI.RawImage","TMPro.TextMeshProUGUI","SkinTab","SkinCard","UnityEngine.RectTransform","UnityEngine.AudioSource","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.Sprite","UnityEngine.UI.GraphicRaycaster","TMPro.TMP_FontAsset","PulseScale","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "TMHF_V02";

Deserializers.lunaInitializationTime = "12/29/2026 04:56:44";

Deserializers.lunaDaysRunning = "0.1";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_TamNTM_TMHF_V02_YenTTH";

Deserializers.lunaAppID = "44025";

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

Deserializers.buildID = "a7043a76-30d2-4bfa-942d-f42530d88c86";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()


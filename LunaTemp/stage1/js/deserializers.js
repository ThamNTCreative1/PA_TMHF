var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i570 = root || request.c( 'UnityEngine.JointSpring' )
  var i571 = data
  i570.spring = i571[0]
  i570.damper = i571[1]
  i570.targetPosition = i571[2]
  return i570
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i572 = root || request.c( 'UnityEngine.JointMotor' )
  var i573 = data
  i572.m_TargetVelocity = i573[0]
  i572.m_Force = i573[1]
  i572.m_FreeSpin = i573[2]
  return i572
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i574 = root || request.c( 'UnityEngine.JointLimits' )
  var i575 = data
  i574.m_Min = i575[0]
  i574.m_Max = i575[1]
  i574.m_Bounciness = i575[2]
  i574.m_BounceMinVelocity = i575[3]
  i574.m_ContactDistance = i575[4]
  i574.minBounce = i575[5]
  i574.maxBounce = i575[6]
  return i574
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i576 = root || request.c( 'UnityEngine.JointDrive' )
  var i577 = data
  i576.m_PositionSpring = i577[0]
  i576.m_PositionDamper = i577[1]
  i576.m_MaximumForce = i577[2]
  i576.m_UseAcceleration = i577[3]
  return i576
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i578 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i579 = data
  i578.m_Spring = i579[0]
  i578.m_Damper = i579[1]
  return i578
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i580 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i581 = data
  i580.m_Limit = i581[0]
  i580.m_Bounciness = i581[1]
  i580.m_ContactDistance = i581[2]
  return i580
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i582 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i583 = data
  i582.m_ExtremumSlip = i583[0]
  i582.m_ExtremumValue = i583[1]
  i582.m_AsymptoteSlip = i583[2]
  i582.m_AsymptoteValue = i583[3]
  i582.m_Stiffness = i583[4]
  return i582
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i584 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i585 = data
  i584.m_LowerAngle = i585[0]
  i584.m_UpperAngle = i585[1]
  return i584
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i586 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i587 = data
  i586.m_MotorSpeed = i587[0]
  i586.m_MaximumMotorTorque = i587[1]
  return i586
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i588 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i589 = data
  i588.m_DampingRatio = i589[0]
  i588.m_Frequency = i589[1]
  i588.m_Angle = i589[2]
  return i588
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i590 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i591 = data
  i590.m_LowerTranslation = i591[0]
  i590.m_UpperTranslation = i591[1]
  return i590
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i593 = data
  i592.position = new pc.Vec3( i593[0], i593[1], i593[2] )
  i592.scale = new pc.Vec3( i593[3], i593[4], i593[5] )
  i592.rotation = new pc.Quat(i593[6], i593[7], i593[8], i593[9])
  return i592
}

Deserializers["CharacterView"] = function (request, data, root) {
  var i594 = root || request.c( 'CharacterView' )
  var i595 = data
  request.r(i595[0], i595[1], 0, i594, 'animator')
  request.r(i595[2], i595[3], 0, i594, 'body')
  i594.hasPoses = !!i595[4]
  return i594
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i596 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i597 = data
  request.r(i597[0], i597[1], 0, i596, 'animatorController')
  request.r(i597[2], i597[3], 0, i596, 'avatar')
  i596.updateMode = i597[4]
  i596.hasTransformHierarchy = !!i597[5]
  i596.applyRootMotion = !!i597[6]
  var i599 = i597[7]
  var i598 = []
  for(var i = 0; i < i599.length; i += 2) {
  request.r(i599[i + 0], i599[i + 1], 2, i598, '')
  }
  i596.humanBones = i598
  i596.enabled = !!i597[8]
  return i596
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i602 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i603 = data
  i602.name = i603[0]
  i602.tagId = i603[1]
  i602.enabled = !!i603[2]
  i602.isStatic = !!i603[3]
  i602.layer = i603[4]
  return i602
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i604 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i605 = data
  request.r(i605[0], i605[1], 0, i604, 'sharedMesh')
  var i607 = i605[2]
  var i606 = []
  for(var i = 0; i < i607.length; i += 2) {
  request.r(i607[i + 0], i607[i + 1], 2, i606, '')
  }
  i604.bones = i606
  i604.updateWhenOffscreen = !!i605[3]
  i604.localBounds = i605[4]
  request.r(i605[5], i605[6], 0, i604, 'rootBone')
  var i609 = i605[7]
  var i608 = []
  for(var i = 0; i < i609.length; i += 1) {
    i608.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i609[i + 0]) );
  }
  i604.blendShapesWeights = i608
  i604.enabled = !!i605[8]
  request.r(i605[9], i605[10], 0, i604, 'sharedMaterial')
  var i611 = i605[11]
  var i610 = []
  for(var i = 0; i < i611.length; i += 2) {
  request.r(i611[i + 0], i611[i + 1], 2, i610, '')
  }
  i604.sharedMaterials = i610
  i604.receiveShadows = !!i605[12]
  i604.shadowCastingMode = i605[13]
  i604.sortingLayerID = i605[14]
  i604.sortingOrder = i605[15]
  i604.lightmapIndex = i605[16]
  i604.lightmapSceneIndex = i605[17]
  i604.lightmapScaleOffset = new pc.Vec4( i605[18], i605[19], i605[20], i605[21] )
  i604.lightProbeUsage = i605[22]
  i604.reflectionProbeUsage = i605[23]
  return i604
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i614 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i615 = data
  i614.weight = i615[0]
  return i614
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i618 = root || new pc.UnityMaterial()
  var i619 = data
  i618.name = i619[0]
  request.r(i619[1], i619[2], 0, i618, 'shader')
  i618.renderQueue = i619[3]
  i618.enableInstancing = !!i619[4]
  var i621 = i619[5]
  var i620 = []
  for(var i = 0; i < i621.length; i += 1) {
    i620.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i621[i + 0]) );
  }
  i618.floatParameters = i620
  var i623 = i619[6]
  var i622 = []
  for(var i = 0; i < i623.length; i += 1) {
    i622.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i623[i + 0]) );
  }
  i618.colorParameters = i622
  var i625 = i619[7]
  var i624 = []
  for(var i = 0; i < i625.length; i += 1) {
    i624.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i625[i + 0]) );
  }
  i618.vectorParameters = i624
  var i627 = i619[8]
  var i626 = []
  for(var i = 0; i < i627.length; i += 1) {
    i626.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i627[i + 0]) );
  }
  i618.textureParameters = i626
  var i629 = i619[9]
  var i628 = []
  for(var i = 0; i < i629.length; i += 1) {
    i628.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i629[i + 0]) );
  }
  i618.materialFlags = i628
  return i618
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i632 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i633 = data
  i632.name = i633[0]
  i632.value = i633[1]
  return i632
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i636 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i637 = data
  i636.name = i637[0]
  i636.value = new pc.Color(i637[1], i637[2], i637[3], i637[4])
  return i636
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i640 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i641 = data
  i640.name = i641[0]
  i640.value = new pc.Vec4( i641[1], i641[2], i641[3], i641[4] )
  return i640
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i644 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i645 = data
  i644.name = i645[0]
  request.r(i645[1], i645[2], 0, i644, 'value')
  return i644
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i648 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i649 = data
  i648.name = i649[0]
  i648.enabled = !!i649[1]
  return i648
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i650 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i651 = data
  i650.name = i651[0]
  i650.width = i651[1]
  i650.height = i651[2]
  i650.mipmapCount = i651[3]
  i650.anisoLevel = i651[4]
  i650.filterMode = i651[5]
  i650.hdr = !!i651[6]
  i650.format = i651[7]
  i650.wrapMode = i651[8]
  i650.alphaIsTransparency = !!i651[9]
  i650.alphaSource = i651[10]
  i650.graphicsFormat = i651[11]
  i650.sRGBTexture = !!i651[12]
  i650.desiredColorSpace = i651[13]
  i650.wrapU = i651[14]
  i650.wrapV = i651[15]
  return i650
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

Deserializers["LunaController"] = function (request, data, root) {
  var i678 = root || request.c( 'LunaController' )
  var i679 = data
  i678.GameMechanic = i679[0]
  i678.OpenStoreAt = i679[1]
  i678.LimitTimePlay = !!i679[2]
  i678.TimePlay = i679[3]
  i678.SkinPlayer = i679[4]
  i678.SkinStage1 = i679[5]
  i678.SkinStage2Top = i679[6]
  i678.SkinStage2Bottom = i679[7]
  i678.SkinBoss = i679[8]
  request.r(i679[9], i679[10], 0, i678, 'BGM')
  i678.BGMVolume = i679[11]
  request.r(i679[12], i679[13], 0, i678, 'musicSource')
  var i681 = i679[14]
  var i680 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i681.length; i += 2) {
  request.r(i681[i + 0], i681[i + 1], 1, i680, '')
  }
  i678.CTA = i680
  request.r(i679[15], i679[16], 0, i678, 'storeZone')
  return i678
}

Deserializers["GameController"] = function (request, data, root) {
  var i684 = root || request.c( 'GameController' )
  var i685 = data
  request.r(i685[0], i685[1], 0, i684, 'luna')
  request.r(i685[2], i685[3], 0, i684, 'library')
  request.r(i685[4], i685[5], 0, i684, 'cameraRig')
  request.r(i685[6], i685[7], 0, i684, 'sound')
  request.r(i685[8], i685[9], 0, i684, 'fx')
  request.r(i685[10], i685[11], 0, i684, 'player')
  request.r(i685[12], i685[13], 0, i684, 'tutorial')
  request.r(i685[14], i685[15], 0, i684, 'retryPanel')
  request.r(i685[16], i685[17], 0, i684, 'timer')
  var i687 = i685[18]
  var i686 = []
  for(var i = 0; i < i687.length; i += 2) {
  request.r(i687[i + 0], i687[i + 1], 2, i686, '')
  }
  i684.stages = i686
  request.r(i685[19], i685[20], 0, i684, 'wipe')
  request.r(i685[21], i685[22], 0, i684, 'headshotText')
  request.r(i685[23], i685[24], 0, i684, 'masterText')
  request.r(i685[25], i685[26], 0, i684, 'doubleText')
  i684.minDrag = i685[27]
  i684.longDrag = i685[28]
  i684.aimTimeScale = i685[29]
  i684.killTimeScale = i685[30]
  i684.killSlowTime = i685[31]
  i684.confettiDelay = i685[32]
  i684.winDelay = i685[33]
  i684.hintDelay = i685[34]
  i684.tapHintDelay = i685[35]
  return i684
}

Deserializers["CharacterLibrary"] = function (request, data, root) {
  var i690 = root || request.c( 'CharacterLibrary' )
  var i691 = data
  var i693 = i691[0]
  var i692 = []
  for(var i = 0; i < i693.length; i += 2) {
  request.r(i693[i + 0], i693[i + 1], 2, i692, '')
  }
  i690.prefabs = i692
  var i695 = i691[1]
  var i694 = []
  for(var i = 0; i < i695.length; i += 2) {
  request.r(i695[i + 0], i695[i + 1], 2, i694, '')
  }
  i690.icons = i694
  return i690
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i700 = root || request.c( 'LayoutController' )
  var i701 = data
  request.r(i701[0], i701[1], 0, i700, 'cam')
  i700.minWidth = i701[2]
  i700.minHeight = i701[3]
  request.r(i701[4], i701[5], 0, i700, 'leftCorner')
  request.r(i701[6], i701[7], 0, i700, 'rightCorner')
  var i703 = i701[8]
  var i702 = []
  for(var i = 0; i < i703.length; i += 2) {
  request.r(i703[i + 0], i703[i + 1], 2, i702, '')
  }
  i700.targets = i702
  var i705 = i701[9]
  var i704 = []
  for(var i = 0; i < i705.length; i += 2) {
  request.r(i705[i + 0], i705[i + 1], 2, i704, '')
  }
  i700.portraitSlots = i704
  var i707 = i701[10]
  var i706 = []
  for(var i = 0; i < i707.length; i += 2) {
  request.r(i707[i + 0], i707[i + 1], 2, i706, '')
  }
  i700.landscapeSlots = i706
  request.r(i701[11], i701[12], 0, i700, 'landscapeRoot')
  i700.landscapeRowWidth = i701[13]
  i700.canvasSize = new pc.Vec2( i701[14], i701[15] )
  i700.tallHeight = i701[16]
  var i709 = i701[17]
  var i708 = []
  for(var i = 0; i < i709.length; i += 2) {
  request.r(i709[i + 0], i709[i + 1], 2, i708, '')
  }
  i700.portraitOnly = i708
  var i711 = i701[18]
  var i710 = []
  for(var i = 0; i < i711.length; i += 2) {
  request.r(i711[i + 0], i711[i + 1], 2, i710, '')
  }
  i700.places = i710
  var i713 = i701[19]
  var i712 = []
  for(var i = 0; i < i713.length; i += 2) {
  request.r(i713[i + 0], i713[i + 1], 2, i712, '')
  }
  i700.portraitPlaces = i712
  var i715 = i701[20]
  var i714 = []
  for(var i = 0; i < i715.length; i += 2) {
  request.r(i715[i + 0], i715[i + 1], 2, i714, '')
  }
  i700.landscapePlaces = i714
  request.r(i701[21], i701[22], 0, i700, 'cameraRig')
  request.r(i701[23], i701[24], 0, i700, 'roomTop')
  request.r(i701[25], i701[26], 0, i700, 'timer')
  request.r(i701[27], i701[28], 0, i700, 'killTexts')
  i700.baseUnits = i701[29]
  return i700
}

Deserializers["AudioController"] = function (request, data, root) {
  var i720 = root || request.c( 'AudioController' )
  var i721 = data
  request.r(i721[0], i721[1], 0, i720, 'source')
  request.r(i721[2], i721[3], 0, i720, 'voiceSource')
  request.r(i721[4], i721[5], 0, i720, 'throwClip')
  request.r(i721[6], i721[7], 0, i720, 'webClip')
  request.r(i721[8], i721[9], 0, i720, 'hitWallClip')
  i720.hitWallVolume = i721[10]
  request.r(i721[11], i721[12], 0, i720, 'killClip')
  request.r(i721[13], i721[14], 0, i720, 'kickKillClip')
  request.r(i721[15], i721[16], 0, i720, 'explosionClip')
  request.r(i721[17], i721[18], 0, i720, 'failClip')
  request.r(i721[19], i721[20], 0, i720, 'headshotVoice')
  request.r(i721[21], i721[22], 0, i720, 'masterKillVoice')
  request.r(i721[23], i721[24], 0, i720, 'doubleKillVoice')
  i720.voiceDelay = i721[25]
  return i720
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i722 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i723 = data
  request.r(i723[0], i723[1], 0, i722, 'clip')
  request.r(i723[2], i723[3], 0, i722, 'outputAudioMixerGroup')
  i722.playOnAwake = !!i723[4]
  i722.loop = !!i723[5]
  i722.time = i723[6]
  i722.volume = i723[7]
  i722.pitch = i723[8]
  i722.enabled = !!i723[9]
  return i722
}

Deserializers["CameraRig"] = function (request, data, root) {
  var i724 = root || request.c( 'CameraRig' )
  var i725 = data
  request.r(i725[0], i725[1], 0, i724, 'cam')
  request.r(i725[2], i725[3], 0, i724, 'target')
  i724.lookUp = i725[4]
  i724.marginBelow = i725[5]
  i724.marginAbove = i725[6]
  i724.follow = i725[7]
  return i724
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i726 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i727 = data
  i726.aspect = i727[0]
  i726.orthographic = !!i727[1]
  i726.orthographicSize = i727[2]
  i726.backgroundColor = new pc.Color(i727[3], i727[4], i727[5], i727[6])
  i726.nearClipPlane = i727[7]
  i726.farClipPlane = i727[8]
  i726.fieldOfView = i727[9]
  i726.depth = i727[10]
  i726.clearFlags = i727[11]
  i726.cullingMask = i727[12]
  i726.rect = i727[13]
  request.r(i727[14], i727[15], 0, i726, 'targetTexture')
  i726.usePhysicalProperties = !!i727[16]
  i726.focalLength = i727[17]
  i726.sensorSize = new pc.Vec2( i727[18], i727[19] )
  i726.lensShift = new pc.Vec2( i727[20], i727[21] )
  i726.gateFit = i727[22]
  i726.commandBufferCount = i727[23]
  i726.cameraType = i727[24]
  i726.enabled = !!i727[25]
  return i726
}

Deserializers["Wipe"] = function (request, data, root) {
  var i728 = root || request.c( 'Wipe' )
  var i729 = data
  request.r(i729[0], i729[1], 0, i728, 'cam')
  request.r(i729[2], i729[3], 0, i728, 'body')
  i728.coverTime = i729[4]
  i728.holdTime = i729[5]
  return i728
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i730 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i731 = data
  i730.color = new pc.Color(i731[0], i731[1], i731[2], i731[3])
  request.r(i731[4], i731[5], 0, i730, 'sprite')
  i730.flipX = !!i731[6]
  i730.flipY = !!i731[7]
  i730.drawMode = i731[8]
  i730.size = new pc.Vec2( i731[9], i731[10] )
  i730.tileMode = i731[11]
  i730.adaptiveModeThreshold = i731[12]
  i730.maskInteraction = i731[13]
  i730.spriteSortPoint = i731[14]
  i730.enabled = !!i731[15]
  request.r(i731[16], i731[17], 0, i730, 'sharedMaterial')
  var i733 = i731[18]
  var i732 = []
  for(var i = 0; i < i733.length; i += 2) {
  request.r(i733[i + 0], i733[i + 1], 2, i732, '')
  }
  i730.sharedMaterials = i732
  i730.receiveShadows = !!i731[19]
  i730.shadowCastingMode = i731[20]
  i730.sortingLayerID = i731[21]
  i730.sortingOrder = i731[22]
  i730.lightmapIndex = i731[23]
  i730.lightmapSceneIndex = i731[24]
  i730.lightmapScaleOffset = new pc.Vec4( i731[25], i731[26], i731[27], i731[28] )
  i730.lightProbeUsage = i731[29]
  i730.reflectionProbeUsage = i731[30]
  return i730
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i734 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i735 = data
  i734.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i735[0], i734.main)
  i734.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i735[1], i734.colorBySpeed)
  i734.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i735[2], i734.colorOverLifetime)
  i734.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i735[3], i734.emission)
  i734.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i735[4], i734.rotationBySpeed)
  i734.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i735[5], i734.rotationOverLifetime)
  i734.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i735[6], i734.shape)
  i734.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i735[7], i734.sizeBySpeed)
  i734.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i735[8], i734.sizeOverLifetime)
  i734.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i735[9], i734.textureSheetAnimation)
  i734.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i735[10], i734.velocityOverLifetime)
  i734.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i735[11], i734.noise)
  i734.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i735[12], i734.inheritVelocity)
  i734.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i735[13], i734.forceOverLifetime)
  i734.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i735[14], i734.limitVelocityOverLifetime)
  i734.useAutoRandomSeed = !!i735[15]
  i734.randomSeed = i735[16]
  return i734
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i736 = root || new pc.ParticleSystemMain()
  var i737 = data
  i736.duration = i737[0]
  i736.loop = !!i737[1]
  i736.prewarm = !!i737[2]
  i736.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i737[3], i736.startDelay)
  i736.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i737[4], i736.startLifetime)
  i736.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i737[5], i736.startSpeed)
  i736.startSize3D = !!i737[6]
  i736.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i737[7], i736.startSizeX)
  i736.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i737[8], i736.startSizeY)
  i736.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i737[9], i736.startSizeZ)
  i736.startRotation3D = !!i737[10]
  i736.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i737[11], i736.startRotationX)
  i736.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i737[12], i736.startRotationY)
  i736.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i737[13], i736.startRotationZ)
  i736.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i737[14], i736.startColor)
  i736.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i737[15], i736.gravityModifier)
  i736.simulationSpace = i737[16]
  request.r(i737[17], i737[18], 0, i736, 'customSimulationSpace')
  i736.simulationSpeed = i737[19]
  i736.useUnscaledTime = !!i737[20]
  i736.scalingMode = i737[21]
  i736.playOnAwake = !!i737[22]
  i736.maxParticles = i737[23]
  i736.emitterVelocityMode = i737[24]
  i736.stopAction = i737[25]
  return i736
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i738 = root || new pc.MinMaxCurve()
  var i739 = data
  i738.mode = i739[0]
  i738.curveMin = new pc.AnimationCurve( { keys_flow: i739[1] } )
  i738.curveMax = new pc.AnimationCurve( { keys_flow: i739[2] } )
  i738.curveMultiplier = i739[3]
  i738.constantMin = i739[4]
  i738.constantMax = i739[5]
  return i738
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i740 = root || new pc.MinMaxGradient()
  var i741 = data
  i740.mode = i741[0]
  i740.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i741[1], i740.gradientMin)
  i740.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i741[2], i740.gradientMax)
  i740.colorMin = new pc.Color(i741[3], i741[4], i741[5], i741[6])
  i740.colorMax = new pc.Color(i741[7], i741[8], i741[9], i741[10])
  return i740
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i742 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i743 = data
  i742.mode = i743[0]
  var i745 = i743[1]
  var i744 = []
  for(var i = 0; i < i745.length; i += 1) {
    i744.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i745[i + 0]) );
  }
  i742.colorKeys = i744
  var i747 = i743[2]
  var i746 = []
  for(var i = 0; i < i747.length; i += 1) {
    i746.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i747[i + 0]) );
  }
  i742.alphaKeys = i746
  return i742
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i748 = root || new pc.ParticleSystemColorBySpeed()
  var i749 = data
  i748.enabled = !!i749[0]
  i748.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i749[1], i748.color)
  i748.range = new pc.Vec2( i749[2], i749[3] )
  return i748
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i752 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i753 = data
  i752.color = new pc.Color(i753[0], i753[1], i753[2], i753[3])
  i752.time = i753[4]
  return i752
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i756 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i757 = data
  i756.alpha = i757[0]
  i756.time = i757[1]
  return i756
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i758 = root || new pc.ParticleSystemColorOverLifetime()
  var i759 = data
  i758.enabled = !!i759[0]
  i758.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i759[1], i758.color)
  return i758
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i760 = root || new pc.ParticleSystemEmitter()
  var i761 = data
  i760.enabled = !!i761[0]
  i760.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i761[1], i760.rateOverTime)
  i760.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i761[2], i760.rateOverDistance)
  var i763 = i761[3]
  var i762 = []
  for(var i = 0; i < i763.length; i += 1) {
    i762.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i763[i + 0]) );
  }
  i760.bursts = i762
  return i760
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i766 = root || new pc.ParticleSystemBurst()
  var i767 = data
  i766.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i767[0], i766.count)
  i766.cycleCount = i767[1]
  i766.minCount = i767[2]
  i766.maxCount = i767[3]
  i766.repeatInterval = i767[4]
  i766.time = i767[5]
  return i766
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i768 = root || new pc.ParticleSystemRotationBySpeed()
  var i769 = data
  i768.enabled = !!i769[0]
  i768.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i769[1], i768.x)
  i768.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i769[2], i768.y)
  i768.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i769[3], i768.z)
  i768.separateAxes = !!i769[4]
  i768.range = new pc.Vec2( i769[5], i769[6] )
  return i768
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i770 = root || new pc.ParticleSystemRotationOverLifetime()
  var i771 = data
  i770.enabled = !!i771[0]
  i770.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i771[1], i770.x)
  i770.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i771[2], i770.y)
  i770.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i771[3], i770.z)
  i770.separateAxes = !!i771[4]
  return i770
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i772 = root || new pc.ParticleSystemShape()
  var i773 = data
  i772.enabled = !!i773[0]
  i772.shapeType = i773[1]
  i772.randomDirectionAmount = i773[2]
  i772.sphericalDirectionAmount = i773[3]
  i772.randomPositionAmount = i773[4]
  i772.alignToDirection = !!i773[5]
  i772.radius = i773[6]
  i772.radiusMode = i773[7]
  i772.radiusSpread = i773[8]
  i772.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i773[9], i772.radiusSpeed)
  i772.radiusThickness = i773[10]
  i772.angle = i773[11]
  i772.length = i773[12]
  i772.boxThickness = new pc.Vec3( i773[13], i773[14], i773[15] )
  i772.meshShapeType = i773[16]
  request.r(i773[17], i773[18], 0, i772, 'mesh')
  request.r(i773[19], i773[20], 0, i772, 'meshRenderer')
  request.r(i773[21], i773[22], 0, i772, 'skinnedMeshRenderer')
  i772.useMeshMaterialIndex = !!i773[23]
  i772.meshMaterialIndex = i773[24]
  i772.useMeshColors = !!i773[25]
  i772.normalOffset = i773[26]
  i772.arc = i773[27]
  i772.arcMode = i773[28]
  i772.arcSpread = i773[29]
  i772.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i773[30], i772.arcSpeed)
  i772.donutRadius = i773[31]
  i772.position = new pc.Vec3( i773[32], i773[33], i773[34] )
  i772.rotation = new pc.Vec3( i773[35], i773[36], i773[37] )
  i772.scale = new pc.Vec3( i773[38], i773[39], i773[40] )
  return i772
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i774 = root || new pc.ParticleSystemSizeBySpeed()
  var i775 = data
  i774.enabled = !!i775[0]
  i774.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i775[1], i774.x)
  i774.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i775[2], i774.y)
  i774.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i775[3], i774.z)
  i774.separateAxes = !!i775[4]
  i774.range = new pc.Vec2( i775[5], i775[6] )
  return i774
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i776 = root || new pc.ParticleSystemSizeOverLifetime()
  var i777 = data
  i776.enabled = !!i777[0]
  i776.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i777[1], i776.x)
  i776.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i777[2], i776.y)
  i776.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i777[3], i776.z)
  i776.separateAxes = !!i777[4]
  return i776
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i778 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i779 = data
  i778.enabled = !!i779[0]
  i778.mode = i779[1]
  i778.animation = i779[2]
  i778.numTilesX = i779[3]
  i778.numTilesY = i779[4]
  i778.useRandomRow = !!i779[5]
  i778.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i779[6], i778.frameOverTime)
  i778.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i779[7], i778.startFrame)
  i778.cycleCount = i779[8]
  i778.rowIndex = i779[9]
  i778.flipU = i779[10]
  i778.flipV = i779[11]
  i778.spriteCount = i779[12]
  var i781 = i779[13]
  var i780 = []
  for(var i = 0; i < i781.length; i += 2) {
  request.r(i781[i + 0], i781[i + 1], 2, i780, '')
  }
  i778.sprites = i780
  return i778
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i782 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i783 = data
  i782.enabled = !!i783[0]
  i782.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i783[1], i782.x)
  i782.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i783[2], i782.y)
  i782.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i783[3], i782.z)
  i782.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i783[4], i782.radial)
  i782.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i783[5], i782.speedModifier)
  i782.space = i783[6]
  i782.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i783[7], i782.orbitalX)
  i782.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i783[8], i782.orbitalY)
  i782.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i783[9], i782.orbitalZ)
  i782.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i783[10], i782.orbitalOffsetX)
  i782.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i783[11], i782.orbitalOffsetY)
  i782.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i783[12], i782.orbitalOffsetZ)
  return i782
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i784 = root || new pc.ParticleSystemNoise()
  var i785 = data
  i784.enabled = !!i785[0]
  i784.separateAxes = !!i785[1]
  i784.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i785[2], i784.strengthX)
  i784.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i785[3], i784.strengthY)
  i784.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i785[4], i784.strengthZ)
  i784.frequency = i785[5]
  i784.damping = !!i785[6]
  i784.octaveCount = i785[7]
  i784.octaveMultiplier = i785[8]
  i784.octaveScale = i785[9]
  i784.quality = i785[10]
  i784.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i785[11], i784.scrollSpeed)
  i784.scrollSpeedMultiplier = i785[12]
  i784.remapEnabled = !!i785[13]
  i784.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i785[14], i784.remapX)
  i784.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i785[15], i784.remapY)
  i784.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i785[16], i784.remapZ)
  i784.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i785[17], i784.positionAmount)
  i784.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i785[18], i784.rotationAmount)
  i784.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i785[19], i784.sizeAmount)
  return i784
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i786 = root || new pc.ParticleSystemInheritVelocity()
  var i787 = data
  i786.enabled = !!i787[0]
  i786.mode = i787[1]
  i786.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i787[2], i786.curve)
  return i786
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i788 = root || new pc.ParticleSystemForceOverLifetime()
  var i789 = data
  i788.enabled = !!i789[0]
  i788.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i789[1], i788.x)
  i788.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i789[2], i788.y)
  i788.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i789[3], i788.z)
  i788.space = i789[4]
  i788.randomized = !!i789[5]
  return i788
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i790 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i791 = data
  i790.enabled = !!i791[0]
  i790.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i791[1], i790.limit)
  i790.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i791[2], i790.limitX)
  i790.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i791[3], i790.limitY)
  i790.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i791[4], i790.limitZ)
  i790.dampen = i791[5]
  i790.separateAxes = !!i791[6]
  i790.space = i791[7]
  i790.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i791[8], i790.drag)
  i790.multiplyDragByParticleSize = !!i791[9]
  i790.multiplyDragByParticleVelocity = !!i791[10]
  return i790
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i792 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i793 = data
  request.r(i793[0], i793[1], 0, i792, 'mesh')
  i792.meshCount = i793[2]
  i792.activeVertexStreamsCount = i793[3]
  i792.alignment = i793[4]
  i792.renderMode = i793[5]
  i792.sortMode = i793[6]
  i792.lengthScale = i793[7]
  i792.velocityScale = i793[8]
  i792.cameraVelocityScale = i793[9]
  i792.normalDirection = i793[10]
  i792.sortingFudge = i793[11]
  i792.minParticleSize = i793[12]
  i792.maxParticleSize = i793[13]
  i792.pivot = new pc.Vec3( i793[14], i793[15], i793[16] )
  request.r(i793[17], i793[18], 0, i792, 'trailMaterial')
  i792.applyActiveColorSpace = !!i793[19]
  i792.enabled = !!i793[20]
  request.r(i793[21], i793[22], 0, i792, 'sharedMaterial')
  var i795 = i793[23]
  var i794 = []
  for(var i = 0; i < i795.length; i += 2) {
  request.r(i795[i + 0], i795[i + 1], 2, i794, '')
  }
  i792.sharedMaterials = i794
  i792.receiveShadows = !!i793[24]
  i792.shadowCastingMode = i793[25]
  i792.sortingLayerID = i793[26]
  i792.sortingOrder = i793[27]
  i792.lightmapIndex = i793[28]
  i792.lightmapSceneIndex = i793[29]
  i792.lightmapScaleOffset = new pc.Vec4( i793[30], i793[31], i793[32], i793[33] )
  i792.lightProbeUsage = i793[34]
  i792.reflectionProbeUsage = i793[35]
  return i792
}

Deserializers["Stage"] = function (request, data, root) {
  var i796 = root || request.c( 'Stage' )
  var i797 = data
  var i799 = i797[0]
  var i798 = []
  for(var i = 0; i < i799.length; i += 2) {
  request.r(i799[i + 0], i799[i + 1], 2, i798, '')
  }
  i796.blocks = i798
  var i801 = i797[1]
  var i800 = []
  for(var i = 0; i < i801.length; i += 2) {
  request.r(i801[i + 0], i801[i + 1], 2, i800, '')
  }
  i796.enemies = i800
  var i803 = i797[2]
  var i802 = []
  for(var i = 0; i < i803.length; i += 2) {
  request.r(i803[i + 0], i803[i + 1], 2, i802, '')
  }
  i796.barrels = i802
  request.r(i797[3], i797[4], 0, i796, 'playerStart')
  var i805 = i797[5]
  var i804 = []
  for(var i = 0; i < i805.length; i += 2) {
  request.r(i805[i + 0], i805[i + 1], 2, i804, '')
  }
  i796.guide = i804
  var i807 = i797[6]
  var i806 = []
  for(var i = 0; i < i807.length; i += 2) {
  request.r(i807[i + 0], i807[i + 1], 2, i806, '')
  }
  i796.guideEnemies = i806
  i796.cameraColor = new pc.Color(i797[7], i797[8], i797[9], i797[10])
  i796.height = i797[11]
  return i796
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i814 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i815 = data
  request.r(i815[0], i815[1], 0, i814, 'sharedMesh')
  return i814
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i816 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i817 = data
  request.r(i817[0], i817[1], 0, i816, 'additionalVertexStreams')
  i816.enabled = !!i817[2]
  request.r(i817[3], i817[4], 0, i816, 'sharedMaterial')
  var i819 = i817[5]
  var i818 = []
  for(var i = 0; i < i819.length; i += 2) {
  request.r(i819[i + 0], i819[i + 1], 2, i818, '')
  }
  i816.sharedMaterials = i818
  i816.receiveShadows = !!i817[6]
  i816.shadowCastingMode = i817[7]
  i816.sortingLayerID = i817[8]
  i816.sortingOrder = i817[9]
  i816.lightmapIndex = i817[10]
  i816.lightmapSceneIndex = i817[11]
  i816.lightmapScaleOffset = new pc.Vec4( i817[12], i817[13], i817[14], i817[15] )
  i816.lightProbeUsage = i817[16]
  i816.reflectionProbeUsage = i817[17]
  return i816
}

Deserializers["Block"] = function (request, data, root) {
  var i820 = root || request.c( 'Block' )
  var i821 = data
  return i820
}

Deserializers["Enemy"] = function (request, data, root) {
  var i822 = root || request.c( 'Enemy' )
  var i823 = data
  i822.slot = i823[0]
  request.r(i823[1], i823[2], 0, i822, 'pivot')
  request.r(i823[3], i823[4], 0, i822, 'feet')
  i822.half = new pc.Vec2( i823[5], i823[6] )
  i822.gravity = i823[7]
  i822.standTime = i823[8]
  i822.lieTime = i823[9]
  i822.hitTint = new pc.Color(i823[10], i823[11], i823[12], i823[13])
  i822.deadTint = new pc.Color(i823[14], i823[15], i823[16], i823[17])
  return i822
}

Deserializers["Barrel"] = function (request, data, root) {
  var i824 = root || request.c( 'Barrel' )
  var i825 = data
  i824.half = new pc.Vec2( i825[0], i825[1] )
  i824.radius = i825[2]
  i824.chainDelay = i825[3]
  return i824
}

Deserializers["PopIn"] = function (request, data, root) {
  var i826 = root || request.c( 'PopIn' )
  var i827 = data
  i826.time = i827[0]
  i826.pulse = i827[1]
  i826.pulseSpeed = i827[2]
  i826.stay = i827[3]
  return i826
}

Deserializers["Bob"] = function (request, data, root) {
  var i828 = root || request.c( 'Bob' )
  var i829 = data
  i828.offset = new pc.Vec3( i829[0], i829[1], i829[2] )
  i828.speed = i829[3]
  return i828
}

Deserializers["Player"] = function (request, data, root) {
  var i830 = root || request.c( 'Player' )
  var i831 = data
  request.r(i831[0], i831[1], 0, i830, 'viewRoot')
  request.r(i831[2], i831[3], 0, i830, 'feet')
  request.r(i831[4], i831[5], 0, i830, 'arrow')
  request.r(i831[6], i831[7], 0, i830, 'arrowSprite')
  request.r(i831[8], i831[9], 0, i830, 'heldKunai')
  request.r(i831[10], i831[11], 0, i830, 'web')
  request.r(i831[12], i831[13], 0, i830, 'kunai')
  i830.half = new pc.Vec2( i831[14], i831[15] )
  i830.kickHalf = new pc.Vec2( i831[16], i831[17] )
  i830.kickReach = i831[18]
  i830.gravity = i831[19]
  i830.kickSpeed = i831[20]
  i830.arrowDistance = i831[21]
  i830.reach = i831[22]
  i830.standOffset = i831[23]
  i830.kickOffset = i831[24]
  i830.ceilOffset = i831[25]
  return i830
}

Deserializers["Kunai"] = function (request, data, root) {
  var i832 = root || request.c( 'Kunai' )
  var i833 = data
  request.r(i833[0], i833[1], 0, i832, 'sprite')
  request.r(i833[2], i833[3], 0, i832, 'trail')
  i832.speed = i833[4]
  i832.gravity = i833[5]
  i832.bounce = i833[6]
  i832.radius = i833[7]
  i832.hitRadius = i833[8]
  i832.spin = i833[9]
  return i832
}

Deserializers["FxController"] = function (request, data, root) {
  var i834 = root || request.c( 'FxController' )
  var i835 = data
  var i837 = i835[0]
  var i836 = []
  for(var i = 0; i < i837.length; i += 2) {
  request.r(i837[i + 0], i837[i + 1], 2, i836, '')
  }
  i834.explosions = i836
  var i839 = i835[1]
  var i838 = []
  for(var i = 0; i < i839.length; i += 2) {
  request.r(i839[i + 0], i839[i + 1], 2, i838, '')
  }
  i834.hits = i838
  var i841 = i835[2]
  var i840 = []
  for(var i = 0; i < i841.length; i += 2) {
  request.r(i841[i + 0], i841[i + 1], 2, i840, '')
  }
  i834.smokes = i840
  var i843 = i835[3]
  var i842 = []
  for(var i = 0; i < i843.length; i += 2) {
  request.r(i843[i + 0], i843[i + 1], 2, i842, '')
  }
  i834.dusts = i842
  var i845 = i835[4]
  var i844 = []
  for(var i = 0; i < i845.length; i += 2) {
  request.r(i845[i + 0], i845[i + 1], 2, i844, '')
  }
  i834.souls = i844
  var i847 = i835[5]
  var i846 = []
  for(var i = 0; i < i847.length; i += 2) {
  request.r(i847[i + 0], i847[i + 1], 2, i846, '')
  }
  i834.confetti = i846
  return i834
}

Deserializers["Tutorial"] = function (request, data, root) {
  var i850 = root || request.c( 'Tutorial' )
  var i851 = data
  request.r(i851[0], i851[1], 0, i850, 'mark')
  request.r(i851[2], i851[3], 0, i850, 'hand')
  request.r(i851[4], i851[5], 0, i850, 'tapRing')
  request.r(i851[6], i851[7], 0, i850, 'ghost')
  request.r(i851[8], i851[9], 0, i850, 'ghostFeet')
  request.r(i851[10], i851[11], 0, i850, 'dragText')
  request.r(i851[12], i851[13], 0, i850, 'tapText')
  request.r(i851[14], i851[15], 0, i850, 'demoArrow')
  request.r(i851[16], i851[17], 0, i850, 'demoKunai')
  request.r(i851[18], i851[19], 0, i850, 'demoWeb')
  request.r(i851[20], i851[21], 0, i850, 'dim')
  i850.dimAlpha = i851[22]
  i850.smallMark = i851[23]
  i850.passDistance = i851[24]
  i850.dragLength = i851[25]
  i850.arrowDistance = i851[26]
  i850.ghostTint = new pc.Color(i851[27], i851[28], i851[29], i851[30])
  return i850
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i852 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i853 = data
  i852.pivot = new pc.Vec2( i853[0], i853[1] )
  i852.anchorMin = new pc.Vec2( i853[2], i853[3] )
  i852.anchorMax = new pc.Vec2( i853[4], i853[5] )
  i852.sizeDelta = new pc.Vec2( i853[6], i853[7] )
  i852.anchoredPosition3D = new pc.Vec3( i853[8], i853[9], i853[10] )
  i852.rotation = new pc.Quat(i853[11], i853[12], i853[13], i853[14])
  i852.scale = new pc.Vec3( i853[15], i853[16], i853[17] )
  return i852
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i854 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i855 = data
  i854.planeDistance = i855[0]
  i854.referencePixelsPerUnit = i855[1]
  i854.isFallbackOverlay = !!i855[2]
  i854.renderMode = i855[3]
  i854.renderOrder = i855[4]
  i854.sortingLayerName = i855[5]
  i854.sortingOrder = i855[6]
  i854.scaleFactor = i855[7]
  request.r(i855[8], i855[9], 0, i854, 'worldCamera')
  i854.overrideSorting = !!i855[10]
  i854.pixelPerfect = !!i855[11]
  i854.targetDisplay = i855[12]
  i854.overridePixelPerfect = !!i855[13]
  i854.enabled = !!i855[14]
  return i854
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i856 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i857 = data
  i856.m_UiScaleMode = i857[0]
  i856.m_ReferencePixelsPerUnit = i857[1]
  i856.m_ScaleFactor = i857[2]
  i856.m_ReferenceResolution = new pc.Vec2( i857[3], i857[4] )
  i856.m_ScreenMatchMode = i857[5]
  i856.m_MatchWidthOrHeight = i857[6]
  i856.m_PhysicalUnit = i857[7]
  i856.m_FallbackScreenDPI = i857[8]
  i856.m_DefaultSpriteDPI = i857[9]
  i856.m_DynamicPixelsPerUnit = i857[10]
  i856.m_PresetInfoIsWorld = !!i857[11]
  return i856
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i858 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i859 = data
  i858.m_IgnoreReversedGraphics = !!i859[0]
  i858.m_BlockingObjects = i859[1]
  i858.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i859[2] )
  return i858
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i860 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i861 = data
  i860.cullTransparentMesh = !!i861[0]
  return i860
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i862 = root || request.c( 'UnityEngine.UI.Image' )
  var i863 = data
  request.r(i863[0], i863[1], 0, i862, 'm_Sprite')
  i862.m_Type = i863[2]
  i862.m_PreserveAspect = !!i863[3]
  i862.m_FillCenter = !!i863[4]
  i862.m_FillMethod = i863[5]
  i862.m_FillAmount = i863[6]
  i862.m_FillClockwise = !!i863[7]
  i862.m_FillOrigin = i863[8]
  i862.m_UseSpriteMesh = !!i863[9]
  i862.m_PixelsPerUnitMultiplier = i863[10]
  request.r(i863[11], i863[12], 0, i862, 'm_Material')
  i862.m_Maskable = !!i863[13]
  i862.m_Color = new pc.Color(i863[14], i863[15], i863[16], i863[17])
  i862.m_RaycastTarget = !!i863[18]
  i862.m_RaycastPadding = new pc.Vec4( i863[19], i863[20], i863[21], i863[22] )
  return i862
}

Deserializers["InputZone"] = function (request, data, root) {
  var i864 = root || request.c( 'InputZone' )
  var i865 = data
  request.r(i865[0], i865[1], 0, i864, 'game')
  return i864
}

Deserializers["TimerView"] = function (request, data, root) {
  var i866 = root || request.c( 'TimerView' )
  var i867 = data
  request.r(i867[0], i867[1], 0, i866, 'tens')
  request.r(i867[2], i867[3], 0, i866, 'ones')
  var i869 = i867[4]
  var i868 = []
  for(var i = 0; i < i869.length; i += 2) {
  request.r(i869[i + 0], i869[i + 1], 2, i868, '')
  }
  i866.digits = i868
  request.r(i867[5], i867[6], 0, i866, 'beat')
  i866.lastSeconds = i867[7]
  i866.normalColor = new pc.Color(i867[8], i867[9], i867[10], i867[11])
  i866.lastColor = new pc.Color(i867[12], i867[13], i867[14], i867[15])
  return i866
}

Deserializers["RetryPanel"] = function (request, data, root) {
  var i870 = root || request.c( 'RetryPanel' )
  var i871 = data
  request.r(i871[0], i871[1], 0, i870, 'content')
  request.r(i871[2], i871[3], 0, i870, 'defeat')
  request.r(i871[4], i871[5], 0, i870, 'defeatIcon')
  request.r(i871[6], i871[7], 0, i870, 'cardsRoot')
  var i873 = i871[8]
  var i872 = []
  for(var i = 0; i < i873.length; i += 2) {
  request.r(i873[i + 0], i873[i + 1], 2, i872, '')
  }
  i870.cards = i872
  i870.defeatTime = i871[9]
  i870.selectDelay = i871[10]
  return i870
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i876 = root || request.c( 'UnityEngine.UI.Button' )
  var i877 = data
  i876.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i877[0], i876.m_OnClick)
  i876.m_Navigation = request.d('UnityEngine.UI.Navigation', i877[1], i876.m_Navigation)
  i876.m_Transition = i877[2]
  i876.m_Colors = request.d('UnityEngine.UI.ColorBlock', i877[3], i876.m_Colors)
  i876.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i877[4], i876.m_SpriteState)
  i876.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i877[5], i876.m_AnimationTriggers)
  i876.m_Interactable = !!i877[6]
  request.r(i877[7], i877[8], 0, i876, 'm_TargetGraphic')
  return i876
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i878 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i879 = data
  i878.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i879[0], i878.m_PersistentCalls)
  return i878
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i880 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i881 = data
  var i883 = i881[0]
  var i882 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i883.length; i += 1) {
    i882.add(request.d('UnityEngine.Events.PersistentCall', i883[i + 0]));
  }
  i880.m_Calls = i882
  return i880
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i886 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i887 = data
  request.r(i887[0], i887[1], 0, i886, 'm_Target')
  i886.m_TargetAssemblyTypeName = i887[2]
  i886.m_MethodName = i887[3]
  i886.m_Mode = i887[4]
  i886.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i887[5], i886.m_Arguments)
  i886.m_CallState = i887[6]
  return i886
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i888 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i889 = data
  i888.m_Mode = i889[0]
  i888.m_WrapAround = !!i889[1]
  request.r(i889[2], i889[3], 0, i888, 'm_SelectOnUp')
  request.r(i889[4], i889[5], 0, i888, 'm_SelectOnDown')
  request.r(i889[6], i889[7], 0, i888, 'm_SelectOnLeft')
  request.r(i889[8], i889[9], 0, i888, 'm_SelectOnRight')
  return i888
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i890 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i891 = data
  i890.m_NormalColor = new pc.Color(i891[0], i891[1], i891[2], i891[3])
  i890.m_HighlightedColor = new pc.Color(i891[4], i891[5], i891[6], i891[7])
  i890.m_PressedColor = new pc.Color(i891[8], i891[9], i891[10], i891[11])
  i890.m_SelectedColor = new pc.Color(i891[12], i891[13], i891[14], i891[15])
  i890.m_DisabledColor = new pc.Color(i891[16], i891[17], i891[18], i891[19])
  i890.m_ColorMultiplier = i891[20]
  i890.m_FadeDuration = i891[21]
  return i890
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i892 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i893 = data
  request.r(i893[0], i893[1], 0, i892, 'm_HighlightedSprite')
  request.r(i893[2], i893[3], 0, i892, 'm_PressedSprite')
  request.r(i893[4], i893[5], 0, i892, 'm_SelectedSprite')
  request.r(i893[6], i893[7], 0, i892, 'm_DisabledSprite')
  return i892
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i894 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i895 = data
  i894.m_NormalTrigger = i895[0]
  i894.m_HighlightedTrigger = i895[1]
  i894.m_PressedTrigger = i895[2]
  i894.m_SelectedTrigger = i895[3]
  i894.m_DisabledTrigger = i895[4]
  return i894
}

Deserializers["StageCard"] = function (request, data, root) {
  var i896 = root || request.c( 'StageCard' )
  var i897 = data
  var i899 = i897[0]
  var i898 = []
  for(var i = 0; i < i899.length; i += 2) {
  request.r(i899[i + 0], i899[i + 1], 2, i898, '')
  }
  i896.enemyIcons = i898
  var i901 = i897[1]
  var i900 = []
  for(var i = 0; i < i901.length; i += 1) {
    i900.push( i901[i + 0] );
  }
  i896.enemySlots = i900
  request.r(i897[2], i897[3], 0, i896, 'playerIcon')
  request.r(i897[4], i897[5], 0, i896, 'cover')
  request.r(i897[6], i897[7], 0, i896, 'selected')
  request.r(i897[8], i897[9], 0, i896, 'pop')
  return i896
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i906 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i907 = data
  request.r(i907[0], i907[1], 0, i906, 'm_FirstSelected')
  i906.m_sendNavigationEvents = !!i907[2]
  i906.m_DragThreshold = i907[3]
  return i906
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i908 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i909 = data
  i908.m_HorizontalAxis = i909[0]
  i908.m_VerticalAxis = i909[1]
  i908.m_SubmitButton = i909[2]
  i908.m_CancelButton = i909[3]
  i908.m_InputActionsPerSecond = i909[4]
  i908.m_RepeatDelay = i909[5]
  i908.m_ForceModuleActive = !!i909[6]
  i908.m_SendPointerHoverToParent = !!i909[7]
  return i908
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i910 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i911 = data
  i910.ambientIntensity = i911[0]
  i910.reflectionIntensity = i911[1]
  i910.ambientMode = i911[2]
  i910.ambientLight = new pc.Color(i911[3], i911[4], i911[5], i911[6])
  i910.ambientSkyColor = new pc.Color(i911[7], i911[8], i911[9], i911[10])
  i910.ambientGroundColor = new pc.Color(i911[11], i911[12], i911[13], i911[14])
  i910.ambientEquatorColor = new pc.Color(i911[15], i911[16], i911[17], i911[18])
  i910.fogColor = new pc.Color(i911[19], i911[20], i911[21], i911[22])
  i910.fogEndDistance = i911[23]
  i910.fogStartDistance = i911[24]
  i910.fogDensity = i911[25]
  i910.fog = !!i911[26]
  request.r(i911[27], i911[28], 0, i910, 'skybox')
  i910.fogMode = i911[29]
  var i913 = i911[30]
  var i912 = []
  for(var i = 0; i < i913.length; i += 1) {
    i912.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i913[i + 0]) );
  }
  i910.lightmaps = i912
  i910.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i911[31], i910.lightProbes)
  i910.lightmapsMode = i911[32]
  i910.mixedBakeMode = i911[33]
  i910.environmentLightingMode = i911[34]
  i910.ambientProbe = new pc.SphericalHarmonicsL2(i911[35])
  request.r(i911[36], i911[37], 0, i910, 'customReflection')
  request.r(i911[38], i911[39], 0, i910, 'defaultReflection')
  i910.defaultReflectionMode = i911[40]
  i910.defaultReflectionResolution = i911[41]
  i910.sunLightObjectId = i911[42]
  i910.pixelLightCount = i911[43]
  i910.defaultReflectionHDR = !!i911[44]
  i910.hasLightDataAsset = !!i911[45]
  i910.hasManualGenerate = !!i911[46]
  return i910
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i916 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i917 = data
  request.r(i917[0], i917[1], 0, i916, 'lightmapColor')
  request.r(i917[2], i917[3], 0, i916, 'lightmapDirection')
  request.r(i917[4], i917[5], 0, i916, 'shadowMask')
  return i916
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i918 = root || new UnityEngine.LightProbes()
  var i919 = data
  return i918
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i926 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i927 = data
  var i929 = i927[0]
  var i928 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i929.length; i += 1) {
    i928.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i929[i + 0]));
  }
  i926.ShaderCompilationErrors = i928
  i926.name = i927[1]
  i926.guid = i927[2]
  var i931 = i927[3]
  var i930 = []
  for(var i = 0; i < i931.length; i += 1) {
    i930.push( i931[i + 0] );
  }
  i926.shaderDefinedKeywords = i930
  var i933 = i927[4]
  var i932 = []
  for(var i = 0; i < i933.length; i += 1) {
    i932.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i933[i + 0]) );
  }
  i926.passes = i932
  var i935 = i927[5]
  var i934 = []
  for(var i = 0; i < i935.length; i += 1) {
    i934.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i935[i + 0]) );
  }
  i926.usePasses = i934
  var i937 = i927[6]
  var i936 = []
  for(var i = 0; i < i937.length; i += 1) {
    i936.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i937[i + 0]) );
  }
  i926.defaultParameterValues = i936
  request.r(i927[7], i927[8], 0, i926, 'unityFallbackShader')
  i926.readDepth = !!i927[9]
  i926.hasDepthOnlyPass = !!i927[10]
  i926.isCreatedByShaderGraph = !!i927[11]
  i926.disableBatching = !!i927[12]
  i926.compiled = !!i927[13]
  return i926
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i940 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i941 = data
  i940.shaderName = i941[0]
  i940.errorMessage = i941[1]
  return i940
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i946 = root || new pc.UnityShaderPass()
  var i947 = data
  i946.id = i947[0]
  i946.subShaderIndex = i947[1]
  i946.name = i947[2]
  i946.passType = i947[3]
  i946.grabPassTextureName = i947[4]
  i946.usePass = !!i947[5]
  i946.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i947[6], i946.zTest)
  i946.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i947[7], i946.zWrite)
  i946.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i947[8], i946.culling)
  i946.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i947[9], i946.blending)
  i946.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i947[10], i946.alphaBlending)
  i946.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i947[11], i946.colorWriteMask)
  i946.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i947[12], i946.offsetUnits)
  i946.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i947[13], i946.offsetFactor)
  i946.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i947[14], i946.stencilRef)
  i946.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i947[15], i946.stencilReadMask)
  i946.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i947[16], i946.stencilWriteMask)
  i946.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i947[17], i946.stencilOp)
  i946.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i947[18], i946.stencilOpFront)
  i946.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i947[19], i946.stencilOpBack)
  var i949 = i947[20]
  var i948 = []
  for(var i = 0; i < i949.length; i += 1) {
    i948.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i949[i + 0]) );
  }
  i946.tags = i948
  var i951 = i947[21]
  var i950 = []
  for(var i = 0; i < i951.length; i += 1) {
    i950.push( i951[i + 0] );
  }
  i946.passDefinedKeywords = i950
  var i953 = i947[22]
  var i952 = []
  for(var i = 0; i < i953.length; i += 1) {
    i952.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i953[i + 0]) );
  }
  i946.passDefinedKeywordGroups = i952
  var i955 = i947[23]
  var i954 = []
  for(var i = 0; i < i955.length; i += 1) {
    i954.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i955[i + 0]) );
  }
  i946.variants = i954
  var i957 = i947[24]
  var i956 = []
  for(var i = 0; i < i957.length; i += 1) {
    i956.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i957[i + 0]) );
  }
  i946.excludedVariants = i956
  i946.hasDepthReader = !!i947[25]
  return i946
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i958 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i959 = data
  i958.val = i959[0]
  i958.name = i959[1]
  return i958
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i960 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i961 = data
  i960.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i961[0], i960.src)
  i960.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i961[1], i960.dst)
  i960.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i961[2], i960.op)
  return i960
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i962 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i963 = data
  i962.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i963[0], i962.pass)
  i962.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i963[1], i962.fail)
  i962.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i963[2], i962.zFail)
  i962.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i963[3], i962.comp)
  return i962
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i966 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i967 = data
  i966.name = i967[0]
  i966.value = i967[1]
  return i966
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i970 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i971 = data
  var i973 = i971[0]
  var i972 = []
  for(var i = 0; i < i973.length; i += 1) {
    i972.push( i973[i + 0] );
  }
  i970.keywords = i972
  i970.hasDiscard = !!i971[1]
  return i970
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i976 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i977 = data
  i976.passId = i977[0]
  i976.subShaderIndex = i977[1]
  var i979 = i977[2]
  var i978 = []
  for(var i = 0; i < i979.length; i += 1) {
    i978.push( i979[i + 0] );
  }
  i976.keywords = i978
  i976.vertexProgram = i977[3]
  i976.fragmentProgram = i977[4]
  i976.exportedForWebGl2 = !!i977[5]
  i976.readDepth = !!i977[6]
  return i976
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i982 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i983 = data
  request.r(i983[0], i983[1], 0, i982, 'shader')
  i982.pass = i983[2]
  return i982
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i986 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i987 = data
  i986.name = i987[0]
  i986.type = i987[1]
  i986.value = new pc.Vec4( i987[2], i987[3], i987[4], i987[5] )
  i986.textureValue = i987[6]
  i986.shaderPropertyFlag = i987[7]
  return i986
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i988 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i989 = data
  i988.name = i989[0]
  request.r(i989[1], i989[2], 0, i988, 'texture')
  i988.aabb = i989[3]
  i988.vertices = i989[4]
  i988.triangles = i989[5]
  i988.textureRect = UnityEngine.Rect.MinMaxRect(i989[6], i989[7], i989[8], i989[9])
  i988.packedRect = UnityEngine.Rect.MinMaxRect(i989[10], i989[11], i989[12], i989[13])
  i988.border = new pc.Vec4( i989[14], i989[15], i989[16], i989[17] )
  i988.transparency = i989[18]
  i988.bounds = i989[19]
  i988.pixelsPerUnit = i989[20]
  i988.textureWidth = i989[21]
  i988.textureHeight = i989[22]
  i988.nativeSize = new pc.Vec2( i989[23], i989[24] )
  i988.pivot = new pc.Vec2( i989[25], i989[26] )
  i988.textureRectOffset = new pc.Vec2( i989[27], i989[28] )
  return i988
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i990 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i991 = data
  i990.name = i991[0]
  return i990
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i992 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i993 = data
  i992.name = i993[0]
  i992.wrapMode = i993[1]
  i992.isLooping = !!i993[2]
  i992.length = i993[3]
  var i995 = i993[4]
  var i994 = []
  for(var i = 0; i < i995.length; i += 1) {
    i994.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i995[i + 0]) );
  }
  i992.curves = i994
  var i997 = i993[5]
  var i996 = []
  for(var i = 0; i < i997.length; i += 1) {
    i996.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i997[i + 0]) );
  }
  i992.events = i996
  i992.halfPrecision = !!i993[6]
  i992._frameRate = i993[7]
  i992.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i993[8], i992.localBounds)
  i992.hasMuscleCurves = !!i993[9]
  var i999 = i993[10]
  var i998 = []
  for(var i = 0; i < i999.length; i += 1) {
    i998.push( i999[i + 0] );
  }
  i992.clipMuscleConstant = i998
  i992.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i993[11], i992.clipBindingConstant)
  return i992
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i1002 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i1003 = data
  i1002.path = i1003[0]
  i1002.hash = i1003[1]
  i1002.componentType = i1003[2]
  i1002.property = i1003[3]
  i1002.keys = i1003[4]
  var i1005 = i1003[5]
  var i1004 = []
  for(var i = 0; i < i1005.length; i += 1) {
    i1004.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i1005[i + 0]) );
  }
  i1002.objectReferenceKeys = i1004
  return i1002
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i1008 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i1009 = data
  i1008.time = i1009[0]
  request.r(i1009[1], i1009[2], 0, i1008, 'value')
  return i1008
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i1012 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i1013 = data
  i1012.functionName = i1013[0]
  i1012.floatParameter = i1013[1]
  i1012.intParameter = i1013[2]
  i1012.stringParameter = i1013[3]
  request.r(i1013[4], i1013[5], 0, i1012, 'objectReferenceParameter')
  i1012.time = i1013[6]
  return i1012
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i1014 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i1015 = data
  i1014.center = new pc.Vec3( i1015[0], i1015[1], i1015[2] )
  i1014.extends = new pc.Vec3( i1015[3], i1015[4], i1015[5] )
  return i1014
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i1018 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i1019 = data
  var i1021 = i1019[0]
  var i1020 = []
  for(var i = 0; i < i1021.length; i += 1) {
    i1020.push( i1021[i + 0] );
  }
  i1018.genericBindings = i1020
  var i1023 = i1019[1]
  var i1022 = []
  for(var i = 0; i < i1023.length; i += 1) {
    i1022.push( i1023[i + 0] );
  }
  i1018.pptrCurveMapping = i1022
  return i1018
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i1024 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i1025 = data
  i1024.name = i1025[0]
  var i1027 = i1025[1]
  var i1026 = []
  for(var i = 0; i < i1027.length; i += 1) {
    i1026.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1027[i + 0]) );
  }
  i1024.layers = i1026
  var i1029 = i1025[2]
  var i1028 = []
  for(var i = 0; i < i1029.length; i += 1) {
    i1028.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1029[i + 0]) );
  }
  i1024.parameters = i1028
  i1024.animationClips = i1025[3]
  i1024.avatarUnsupported = i1025[4]
  return i1024
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1032 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1033 = data
  i1032.name = i1033[0]
  i1032.defaultWeight = i1033[1]
  i1032.blendingMode = i1033[2]
  i1032.avatarMask = i1033[3]
  i1032.syncedLayerIndex = i1033[4]
  i1032.syncedLayerAffectsTiming = !!i1033[5]
  i1032.syncedLayers = i1033[6]
  i1032.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1033[7], i1032.stateMachine)
  return i1032
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1034 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1035 = data
  i1034.id = i1035[0]
  i1034.name = i1035[1]
  i1034.path = i1035[2]
  var i1037 = i1035[3]
  var i1036 = []
  for(var i = 0; i < i1037.length; i += 1) {
    i1036.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1037[i + 0]) );
  }
  i1034.states = i1036
  var i1039 = i1035[4]
  var i1038 = []
  for(var i = 0; i < i1039.length; i += 1) {
    i1038.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1039[i + 0]) );
  }
  i1034.machines = i1038
  var i1041 = i1035[5]
  var i1040 = []
  for(var i = 0; i < i1041.length; i += 1) {
    i1040.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1041[i + 0]) );
  }
  i1034.entryStateTransitions = i1040
  var i1043 = i1035[6]
  var i1042 = []
  for(var i = 0; i < i1043.length; i += 1) {
    i1042.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1043[i + 0]) );
  }
  i1034.exitStateTransitions = i1042
  var i1045 = i1035[7]
  var i1044 = []
  for(var i = 0; i < i1045.length; i += 1) {
    i1044.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1045[i + 0]) );
  }
  i1034.anyStateTransitions = i1044
  i1034.defaultStateId = i1035[8]
  return i1034
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1048 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1049 = data
  i1048.id = i1049[0]
  i1048.name = i1049[1]
  i1048.cycleOffset = i1049[2]
  i1048.cycleOffsetParameter = i1049[3]
  i1048.cycleOffsetParameterActive = !!i1049[4]
  i1048.mirror = !!i1049[5]
  i1048.mirrorParameter = i1049[6]
  i1048.mirrorParameterActive = !!i1049[7]
  i1048.motionId = i1049[8]
  i1048.nameHash = i1049[9]
  i1048.fullPathHash = i1049[10]
  i1048.speed = i1049[11]
  i1048.speedParameter = i1049[12]
  i1048.speedParameterActive = !!i1049[13]
  i1048.tag = i1049[14]
  i1048.tagHash = i1049[15]
  i1048.writeDefaultValues = !!i1049[16]
  var i1051 = i1049[17]
  var i1050 = []
  for(var i = 0; i < i1051.length; i += 2) {
  request.r(i1051[i + 0], i1051[i + 1], 2, i1050, '')
  }
  i1048.behaviours = i1050
  var i1053 = i1049[18]
  var i1052 = []
  for(var i = 0; i < i1053.length; i += 1) {
    i1052.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1053[i + 0]) );
  }
  i1048.transitions = i1052
  return i1048
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1058 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1059 = data
  i1058.fullPath = i1059[0]
  i1058.canTransitionToSelf = !!i1059[1]
  i1058.duration = i1059[2]
  i1058.exitTime = i1059[3]
  i1058.hasExitTime = !!i1059[4]
  i1058.hasFixedDuration = !!i1059[5]
  i1058.interruptionSource = i1059[6]
  i1058.offset = i1059[7]
  i1058.orderedInterruption = !!i1059[8]
  i1058.destinationStateId = i1059[9]
  i1058.isExit = !!i1059[10]
  i1058.mute = !!i1059[11]
  i1058.solo = !!i1059[12]
  var i1061 = i1059[13]
  var i1060 = []
  for(var i = 0; i < i1061.length; i += 1) {
    i1060.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1061[i + 0]) );
  }
  i1058.conditions = i1060
  return i1058
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1066 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1067 = data
  i1066.destinationStateId = i1067[0]
  i1066.isExit = !!i1067[1]
  i1066.mute = !!i1067[2]
  i1066.solo = !!i1067[3]
  var i1069 = i1067[4]
  var i1068 = []
  for(var i = 0; i < i1069.length; i += 1) {
    i1068.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1069[i + 0]) );
  }
  i1066.conditions = i1068
  return i1066
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1072 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1073 = data
  i1072.mode = i1073[0]
  i1072.parameter = i1073[1]
  i1072.threshold = i1073[2]
  return i1072
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1076 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1077 = data
  i1076.defaultBool = !!i1077[0]
  i1076.defaultFloat = i1077[1]
  i1076.defaultInt = i1077[2]
  i1076.name = i1077[3]
  i1076.nameHash = i1077[4]
  i1076.type = i1077[5]
  return i1076
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1078 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1079 = data
  var i1081 = i1079[0]
  var i1080 = []
  for(var i = 0; i < i1081.length; i += 1) {
    i1080.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1081[i + 0]) );
  }
  i1078.files = i1080
  i1078.componentToPrefabIds = i1079[1]
  return i1078
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1084 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1085 = data
  i1084.path = i1085[0]
  request.r(i1085[1], i1085[2], 0, i1084, 'unityObject')
  return i1084
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1086 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1087 = data
  var i1089 = i1087[0]
  var i1088 = []
  for(var i = 0; i < i1089.length; i += 1) {
    i1088.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1089[i + 0]) );
  }
  i1086.scriptsExecutionOrder = i1088
  var i1091 = i1087[1]
  var i1090 = []
  for(var i = 0; i < i1091.length; i += 1) {
    i1090.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1091[i + 0]) );
  }
  i1086.sortingLayers = i1090
  var i1093 = i1087[2]
  var i1092 = []
  for(var i = 0; i < i1093.length; i += 1) {
    i1092.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1093[i + 0]) );
  }
  i1086.cullingLayers = i1092
  i1086.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1087[3], i1086.timeSettings)
  i1086.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1087[4], i1086.physicsSettings)
  i1086.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1087[5], i1086.physics2DSettings)
  i1086.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1087[6], i1086.qualitySettings)
  i1086.enableRealtimeShadows = !!i1087[7]
  i1086.enableAutoInstancing = !!i1087[8]
  i1086.enableStaticBatching = !!i1087[9]
  i1086.enableDynamicBatching = !!i1087[10]
  i1086.usePreservativeDynamicBatching = !!i1087[11]
  i1086.lightmapEncodingQuality = i1087[12]
  i1086.desiredColorSpace = i1087[13]
  var i1095 = i1087[14]
  var i1094 = []
  for(var i = 0; i < i1095.length; i += 1) {
    i1094.push( i1095[i + 0] );
  }
  i1086.allTags = i1094
  return i1086
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1098 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1099 = data
  i1098.name = i1099[0]
  i1098.value = i1099[1]
  return i1098
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1102 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1103 = data
  i1102.id = i1103[0]
  i1102.name = i1103[1]
  i1102.value = i1103[2]
  return i1102
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1106 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1107 = data
  i1106.id = i1107[0]
  i1106.name = i1107[1]
  return i1106
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1108 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1109 = data
  i1108.fixedDeltaTime = i1109[0]
  i1108.maximumDeltaTime = i1109[1]
  i1108.timeScale = i1109[2]
  i1108.maximumParticleTimestep = i1109[3]
  return i1108
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1110 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1111 = data
  i1110.gravity = new pc.Vec3( i1111[0], i1111[1], i1111[2] )
  i1110.defaultSolverIterations = i1111[3]
  i1110.bounceThreshold = i1111[4]
  i1110.autoSyncTransforms = !!i1111[5]
  i1110.autoSimulation = !!i1111[6]
  var i1113 = i1111[7]
  var i1112 = []
  for(var i = 0; i < i1113.length; i += 1) {
    i1112.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1113[i + 0]) );
  }
  i1110.collisionMatrix = i1112
  return i1110
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1116 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1117 = data
  i1116.enabled = !!i1117[0]
  i1116.layerId = i1117[1]
  i1116.otherLayerId = i1117[2]
  return i1116
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1118 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1119 = data
  request.r(i1119[0], i1119[1], 0, i1118, 'material')
  i1118.gravity = new pc.Vec2( i1119[2], i1119[3] )
  i1118.positionIterations = i1119[4]
  i1118.velocityIterations = i1119[5]
  i1118.velocityThreshold = i1119[6]
  i1118.maxLinearCorrection = i1119[7]
  i1118.maxAngularCorrection = i1119[8]
  i1118.maxTranslationSpeed = i1119[9]
  i1118.maxRotationSpeed = i1119[10]
  i1118.baumgarteScale = i1119[11]
  i1118.baumgarteTOIScale = i1119[12]
  i1118.timeToSleep = i1119[13]
  i1118.linearSleepTolerance = i1119[14]
  i1118.angularSleepTolerance = i1119[15]
  i1118.defaultContactOffset = i1119[16]
  i1118.autoSimulation = !!i1119[17]
  i1118.queriesHitTriggers = !!i1119[18]
  i1118.queriesStartInColliders = !!i1119[19]
  i1118.callbacksOnDisable = !!i1119[20]
  i1118.reuseCollisionCallbacks = !!i1119[21]
  i1118.autoSyncTransforms = !!i1119[22]
  var i1121 = i1119[23]
  var i1120 = []
  for(var i = 0; i < i1121.length; i += 1) {
    i1120.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1121[i + 0]) );
  }
  i1118.collisionMatrix = i1120
  return i1118
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1124 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1125 = data
  i1124.enabled = !!i1125[0]
  i1124.layerId = i1125[1]
  i1124.otherLayerId = i1125[2]
  return i1124
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1126 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1127 = data
  var i1129 = i1127[0]
  var i1128 = []
  for(var i = 0; i < i1129.length; i += 1) {
    i1128.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1129[i + 0]) );
  }
  i1126.qualityLevels = i1128
  var i1131 = i1127[1]
  var i1130 = []
  for(var i = 0; i < i1131.length; i += 1) {
    i1130.push( i1131[i + 0] );
  }
  i1126.names = i1130
  i1126.shadows = i1127[2]
  i1126.anisotropicFiltering = i1127[3]
  i1126.antiAliasing = i1127[4]
  i1126.lodBias = i1127[5]
  i1126.shadowCascades = i1127[6]
  i1126.shadowDistance = i1127[7]
  i1126.shadowmaskMode = i1127[8]
  i1126.shadowProjection = i1127[9]
  i1126.shadowResolution = i1127[10]
  i1126.softParticles = !!i1127[11]
  i1126.softVegetation = !!i1127[12]
  i1126.activeColorSpace = i1127[13]
  i1126.desiredColorSpace = i1127[14]
  i1126.masterTextureLimit = i1127[15]
  i1126.maxQueuedFrames = i1127[16]
  i1126.particleRaycastBudget = i1127[17]
  i1126.pixelLightCount = i1127[18]
  i1126.realtimeReflectionProbes = !!i1127[19]
  i1126.shadowCascade2Split = i1127[20]
  i1126.shadowCascade4Split = new pc.Vec3( i1127[21], i1127[22], i1127[23] )
  i1126.streamingMipmapsActive = !!i1127[24]
  i1126.vSyncCount = i1127[25]
  i1126.asyncUploadBufferSize = i1127[26]
  i1126.asyncUploadTimeSlice = i1127[27]
  i1126.billboardsFaceCameraPosition = !!i1127[28]
  i1126.shadowNearPlaneOffset = i1127[29]
  i1126.streamingMipmapsMemoryBudget = i1127[30]
  i1126.maximumLODLevel = i1127[31]
  i1126.streamingMipmapsAddAllCameras = !!i1127[32]
  i1126.streamingMipmapsMaxLevelReduction = i1127[33]
  i1126.streamingMipmapsRenderersPerFrame = i1127[34]
  i1126.resolutionScalingFixedDPIFactor = i1127[35]
  i1126.streamingMipmapsMaxFileIORequests = i1127[36]
  i1126.currentQualityLevel = i1127[37]
  return i1126
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i1136 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i1137 = data
  i1136.weight = i1137[0]
  i1136.vertices = i1137[1]
  i1136.normals = i1137[2]
  i1136.tangents = i1137[3]
  return i1136
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1138 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1139 = data
  request.r(i1139[0], i1139[1], 0, i1138, 'm_ObjectArgument')
  i1138.m_ObjectArgumentAssemblyTypeName = i1139[2]
  i1138.m_IntArgument = i1139[3]
  i1138.m_FloatArgument = i1139[4]
  i1138.m_StringArgument = i1139[5]
  i1138.m_BoolArgument = !!i1139[6]
  return i1138
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"52":[53],"54":[53],"55":[53],"56":[53],"57":[53],"58":[53],"59":[4],"60":[29],"61":[62],"63":[62],"64":[62],"65":[62],"66":[62],"67":[62],"68":[69],"70":[69],"71":[69],"72":[69],"73":[69],"74":[69],"75":[69],"76":[69],"77":[69],"78":[69],"79":[69],"80":[69],"81":[69],"82":[29],"83":[38],"84":[85],"86":[85],"42":[30],"87":[30],"88":[46,30],"89":[38],"90":[46,30],"91":[30],"92":[30],"93":[38,30],"94":[30,46],"95":[96],"97":[96],"98":[96],"99":[30],"100":[30],"45":[42],"47":[46,30],"101":[30],"44":[42],"102":[30],"103":[30],"104":[30],"105":[30],"106":[30],"107":[30],"108":[30],"109":[30],"110":[30],"111":[46,30],"112":[30],"113":[30],"114":[30],"115":[30],"116":[46,30],"117":[30],"118":[50],"119":[50],"51":[50],"120":[50],"121":[29],"122":[29]}

Deserializers.types = ["UnityEngine.Transform","UnityEngine.MonoBehaviour","CharacterView","UnityEngine.Animator","UnityEngine.SkinnedMeshRenderer","UnityEditor.Animations.AnimatorController","UnityEngine.Mesh","UnityEngine.Material","UnityEngine.Shader","UnityEngine.Texture2D","LunaController","UnityEngine.AudioClip","UnityEngine.AudioSource","UnityEngine.UI.Button","UnityEngine.GameObject","GameController","CharacterLibrary","CameraRig","AudioController","FxController","Player","Tutorial","RetryPanel","TimerView","Stage","Wipe","PopIn","UnityEngine.Sprite","LayoutController","UnityEngine.Camera","UnityEngine.RectTransform","UnityEngine.AudioListener","UnityEngine.SpriteRenderer","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","Block","Enemy","UnityEngine.MeshFilter","UnityEngine.MeshRenderer","Barrel","Bob","Kunai","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","InputZone","StageCard","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "TMHF_V03";

Deserializers.lunaInitializationTime = "12/29/2026 06:58:57";

Deserializers.lunaDaysRunning = "0.1";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_TamNTM_TMHF_V03_YenTTH";

Deserializers.lunaAppID = "44025";

Deserializers.projectId = "ec3f82096943c894b8bd21ded4664549";

Deserializers.packagesInfo = "com.unity.timeline: 1.8.12\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "True";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "True";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1737";

Deserializers.runtimeAnalysisExcludedMethodsCount = "3631";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, physics2d, reflection";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "Android";

Deserializers.applicationIdentifier = "com.DefaultCompany.TMHF_V03";

Deserializers.disableAntiAliasing = false;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "9a009eca-ce63-4cf6-bf6f-2bb3c2934577";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()


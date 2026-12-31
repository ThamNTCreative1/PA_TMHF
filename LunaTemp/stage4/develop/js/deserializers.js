var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1710 = root || request.c( 'UnityEngine.JointSpring' )
  var i1711 = data
  i1710.spring = i1711[0]
  i1710.damper = i1711[1]
  i1710.targetPosition = i1711[2]
  return i1710
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1712 = root || request.c( 'UnityEngine.JointMotor' )
  var i1713 = data
  i1712.m_TargetVelocity = i1713[0]
  i1712.m_Force = i1713[1]
  i1712.m_FreeSpin = i1713[2]
  return i1712
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1714 = root || request.c( 'UnityEngine.JointLimits' )
  var i1715 = data
  i1714.m_Min = i1715[0]
  i1714.m_Max = i1715[1]
  i1714.m_Bounciness = i1715[2]
  i1714.m_BounceMinVelocity = i1715[3]
  i1714.m_ContactDistance = i1715[4]
  i1714.minBounce = i1715[5]
  i1714.maxBounce = i1715[6]
  return i1714
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1716 = root || request.c( 'UnityEngine.JointDrive' )
  var i1717 = data
  i1716.m_PositionSpring = i1717[0]
  i1716.m_PositionDamper = i1717[1]
  i1716.m_MaximumForce = i1717[2]
  i1716.m_UseAcceleration = i1717[3]
  return i1716
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1718 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1719 = data
  i1718.m_Spring = i1719[0]
  i1718.m_Damper = i1719[1]
  return i1718
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1720 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1721 = data
  i1720.m_Limit = i1721[0]
  i1720.m_Bounciness = i1721[1]
  i1720.m_ContactDistance = i1721[2]
  return i1720
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1722 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1723 = data
  i1722.m_ExtremumSlip = i1723[0]
  i1722.m_ExtremumValue = i1723[1]
  i1722.m_AsymptoteSlip = i1723[2]
  i1722.m_AsymptoteValue = i1723[3]
  i1722.m_Stiffness = i1723[4]
  return i1722
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1724 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1725 = data
  i1724.m_LowerAngle = i1725[0]
  i1724.m_UpperAngle = i1725[1]
  return i1724
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1726 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1727 = data
  i1726.m_MotorSpeed = i1727[0]
  i1726.m_MaximumMotorTorque = i1727[1]
  return i1726
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1728 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1729 = data
  i1728.m_DampingRatio = i1729[0]
  i1728.m_Frequency = i1729[1]
  i1728.m_Angle = i1729[2]
  return i1728
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1730 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1731 = data
  i1730.m_LowerTranslation = i1731[0]
  i1730.m_UpperTranslation = i1731[1]
  return i1730
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i1732 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i1733 = data
  i1732.position = new pc.Vec3( i1733[0], i1733[1], i1733[2] )
  i1732.scale = new pc.Vec3( i1733[3], i1733[4], i1733[5] )
  i1732.rotation = new pc.Quat(i1733[6], i1733[7], i1733[8], i1733[9])
  return i1732
}

Deserializers["CharacterView"] = function (request, data, root) {
  var i1734 = root || request.c( 'CharacterView' )
  var i1735 = data
  request.r(i1735[0], i1735[1], 0, i1734, 'animator')
  request.r(i1735[2], i1735[3], 0, i1734, 'body')
  i1734.hasPoses = !!i1735[4]
  return i1734
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i1736 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i1737 = data
  request.r(i1737[0], i1737[1], 0, i1736, 'animatorController')
  request.r(i1737[2], i1737[3], 0, i1736, 'avatar')
  i1736.updateMode = i1737[4]
  i1736.hasTransformHierarchy = !!i1737[5]
  i1736.applyRootMotion = !!i1737[6]
  var i1739 = i1737[7]
  var i1738 = []
  for(var i = 0; i < i1739.length; i += 2) {
  request.r(i1739[i + 0], i1739[i + 1], 2, i1738, '')
  }
  i1736.humanBones = i1738
  i1736.enabled = !!i1737[8]
  return i1736
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1742 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1743 = data
  i1742.name = i1743[0]
  i1742.tagId = i1743[1]
  i1742.enabled = !!i1743[2]
  i1742.isStatic = !!i1743[3]
  i1742.layer = i1743[4]
  return i1742
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i1744 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i1745 = data
  request.r(i1745[0], i1745[1], 0, i1744, 'sharedMesh')
  var i1747 = i1745[2]
  var i1746 = []
  for(var i = 0; i < i1747.length; i += 2) {
  request.r(i1747[i + 0], i1747[i + 1], 2, i1746, '')
  }
  i1744.bones = i1746
  i1744.updateWhenOffscreen = !!i1745[3]
  i1744.localBounds = i1745[4]
  request.r(i1745[5], i1745[6], 0, i1744, 'rootBone')
  var i1749 = i1745[7]
  var i1748 = []
  for(var i = 0; i < i1749.length; i += 1) {
    i1748.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i1749[i + 0]) );
  }
  i1744.blendShapesWeights = i1748
  i1744.enabled = !!i1745[8]
  request.r(i1745[9], i1745[10], 0, i1744, 'sharedMaterial')
  var i1751 = i1745[11]
  var i1750 = []
  for(var i = 0; i < i1751.length; i += 2) {
  request.r(i1751[i + 0], i1751[i + 1], 2, i1750, '')
  }
  i1744.sharedMaterials = i1750
  i1744.receiveShadows = !!i1745[12]
  i1744.shadowCastingMode = i1745[13]
  i1744.sortingLayerID = i1745[14]
  i1744.sortingOrder = i1745[15]
  i1744.lightmapIndex = i1745[16]
  i1744.lightmapSceneIndex = i1745[17]
  i1744.lightmapScaleOffset = new pc.Vec4( i1745[18], i1745[19], i1745[20], i1745[21] )
  i1744.lightProbeUsage = i1745[22]
  i1744.reflectionProbeUsage = i1745[23]
  return i1744
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i1754 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i1755 = data
  i1754.weight = i1755[0]
  return i1754
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1758 = root || new pc.UnityMaterial()
  var i1759 = data
  i1758.name = i1759[0]
  request.r(i1759[1], i1759[2], 0, i1758, 'shader')
  i1758.renderQueue = i1759[3]
  i1758.enableInstancing = !!i1759[4]
  var i1761 = i1759[5]
  var i1760 = []
  for(var i = 0; i < i1761.length; i += 1) {
    i1760.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1761[i + 0]) );
  }
  i1758.floatParameters = i1760
  var i1763 = i1759[6]
  var i1762 = []
  for(var i = 0; i < i1763.length; i += 1) {
    i1762.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1763[i + 0]) );
  }
  i1758.colorParameters = i1762
  var i1765 = i1759[7]
  var i1764 = []
  for(var i = 0; i < i1765.length; i += 1) {
    i1764.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1765[i + 0]) );
  }
  i1758.vectorParameters = i1764
  var i1767 = i1759[8]
  var i1766 = []
  for(var i = 0; i < i1767.length; i += 1) {
    i1766.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1767[i + 0]) );
  }
  i1758.textureParameters = i1766
  var i1769 = i1759[9]
  var i1768 = []
  for(var i = 0; i < i1769.length; i += 1) {
    i1768.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1769[i + 0]) );
  }
  i1758.materialFlags = i1768
  return i1758
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1772 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1773 = data
  i1772.name = i1773[0]
  i1772.value = i1773[1]
  return i1772
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1776 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1777 = data
  i1776.name = i1777[0]
  i1776.value = new pc.Color(i1777[1], i1777[2], i1777[3], i1777[4])
  return i1776
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1780 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1781 = data
  i1780.name = i1781[0]
  i1780.value = new pc.Vec4( i1781[1], i1781[2], i1781[3], i1781[4] )
  return i1780
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1784 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1785 = data
  i1784.name = i1785[0]
  request.r(i1785[1], i1785[2], 0, i1784, 'value')
  return i1784
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1788 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1789 = data
  i1788.name = i1789[0]
  i1788.enabled = !!i1789[1]
  return i1788
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1790 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1791 = data
  i1790.name = i1791[0]
  i1790.width = i1791[1]
  i1790.height = i1791[2]
  i1790.mipmapCount = i1791[3]
  i1790.anisoLevel = i1791[4]
  i1790.filterMode = i1791[5]
  i1790.hdr = !!i1791[6]
  i1790.format = i1791[7]
  i1790.wrapMode = i1791[8]
  i1790.alphaIsTransparency = !!i1791[9]
  i1790.alphaSource = i1791[10]
  i1790.graphicsFormat = i1791[11]
  i1790.sRGBTexture = !!i1791[12]
  i1790.desiredColorSpace = i1791[13]
  i1790.wrapU = i1791[14]
  i1790.wrapV = i1791[15]
  return i1790
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i1792 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i1793 = data
  i1792.name = i1793[0]
  i1792.halfPrecision = !!i1793[1]
  i1792.useSimplification = !!i1793[2]
  i1792.useUInt32IndexFormat = !!i1793[3]
  i1792.vertexCount = i1793[4]
  i1792.aabb = i1793[5]
  var i1795 = i1793[6]
  var i1794 = []
  for(var i = 0; i < i1795.length; i += 1) {
    i1794.push( !!i1795[i + 0] );
  }
  i1792.streams = i1794
  i1792.vertices = i1793[7]
  var i1797 = i1793[8]
  var i1796 = []
  for(var i = 0; i < i1797.length; i += 1) {
    i1796.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i1797[i + 0]) );
  }
  i1792.subMeshes = i1796
  var i1799 = i1793[9]
  var i1798 = []
  for(var i = 0; i < i1799.length; i += 16) {
    i1798.push( new pc.Mat4().setData(i1799[i + 0], i1799[i + 1], i1799[i + 2], i1799[i + 3],  i1799[i + 4], i1799[i + 5], i1799[i + 6], i1799[i + 7],  i1799[i + 8], i1799[i + 9], i1799[i + 10], i1799[i + 11],  i1799[i + 12], i1799[i + 13], i1799[i + 14], i1799[i + 15]) );
  }
  i1792.bindposes = i1798
  var i1801 = i1793[10]
  var i1800 = []
  for(var i = 0; i < i1801.length; i += 1) {
    i1800.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i1801[i + 0]) );
  }
  i1792.blendShapes = i1800
  return i1792
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i1806 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i1807 = data
  i1806.triangles = i1807[0]
  return i1806
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i1812 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i1813 = data
  i1812.name = i1813[0]
  var i1815 = i1813[1]
  var i1814 = []
  for(var i = 0; i < i1815.length; i += 1) {
    i1814.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i1815[i + 0]) );
  }
  i1812.frames = i1814
  return i1812
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1816 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1817 = data
  i1816.name = i1817[0]
  i1816.index = i1817[1]
  i1816.startup = !!i1817[2]
  return i1816
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1818 = root || request.c( 'LunaController' )
  var i1819 = data
  i1818.GameMechanic = i1819[0]
  i1818.OpenStoreAt = i1819[1]
  i1818.LimitTimePlay = !!i1819[2]
  i1818.TimePlay = i1819[3]
  i1818.SkinPlayer = i1819[4]
  i1818.SkinStage1 = i1819[5]
  i1818.SkinStage2Top = i1819[6]
  i1818.SkinStage2Bottom = i1819[7]
  i1818.SkinBoss = i1819[8]
  request.r(i1819[9], i1819[10], 0, i1818, 'BGM')
  i1818.BGMVolume = i1819[11]
  request.r(i1819[12], i1819[13], 0, i1818, 'musicSource')
  var i1821 = i1819[14]
  var i1820 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i1821.length; i += 2) {
  request.r(i1821[i + 0], i1821[i + 1], 1, i1820, '')
  }
  i1818.CTA = i1820
  request.r(i1819[15], i1819[16], 0, i1818, 'storeZone')
  return i1818
}

Deserializers["GameController"] = function (request, data, root) {
  var i1824 = root || request.c( 'GameController' )
  var i1825 = data
  request.r(i1825[0], i1825[1], 0, i1824, 'luna')
  request.r(i1825[2], i1825[3], 0, i1824, 'library')
  request.r(i1825[4], i1825[5], 0, i1824, 'cameraRig')
  request.r(i1825[6], i1825[7], 0, i1824, 'sound')
  request.r(i1825[8], i1825[9], 0, i1824, 'fx')
  request.r(i1825[10], i1825[11], 0, i1824, 'player')
  request.r(i1825[12], i1825[13], 0, i1824, 'tutorial')
  request.r(i1825[14], i1825[15], 0, i1824, 'retryPanel')
  request.r(i1825[16], i1825[17], 0, i1824, 'timer')
  var i1827 = i1825[18]
  var i1826 = []
  for(var i = 0; i < i1827.length; i += 2) {
  request.r(i1827[i + 0], i1827[i + 1], 2, i1826, '')
  }
  i1824.stages = i1826
  request.r(i1825[19], i1825[20], 0, i1824, 'wipe')
  request.r(i1825[21], i1825[22], 0, i1824, 'headshotText')
  request.r(i1825[23], i1825[24], 0, i1824, 'masterText')
  request.r(i1825[25], i1825[26], 0, i1824, 'doubleText')
  i1824.minDrag = i1825[27]
  i1824.longDrag = i1825[28]
  i1824.aimTimeScale = i1825[29]
  i1824.killTimeScale = i1825[30]
  i1824.killSlowTime = i1825[31]
  i1824.confettiDelay = i1825[32]
  i1824.winDelay = i1825[33]
  i1824.hintDelay = i1825[34]
  i1824.tapHintDelay = i1825[35]
  return i1824
}

Deserializers["CharacterLibrary"] = function (request, data, root) {
  var i1830 = root || request.c( 'CharacterLibrary' )
  var i1831 = data
  var i1833 = i1831[0]
  var i1832 = []
  for(var i = 0; i < i1833.length; i += 2) {
  request.r(i1833[i + 0], i1833[i + 1], 2, i1832, '')
  }
  i1830.prefabs = i1832
  var i1835 = i1831[1]
  var i1834 = []
  for(var i = 0; i < i1835.length; i += 2) {
  request.r(i1835[i + 0], i1835[i + 1], 2, i1834, '')
  }
  i1830.icons = i1834
  return i1830
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i1840 = root || request.c( 'LayoutController' )
  var i1841 = data
  request.r(i1841[0], i1841[1], 0, i1840, 'cam')
  i1840.minWidth = i1841[2]
  i1840.minHeight = i1841[3]
  request.r(i1841[4], i1841[5], 0, i1840, 'leftCorner')
  request.r(i1841[6], i1841[7], 0, i1840, 'rightCorner')
  var i1843 = i1841[8]
  var i1842 = []
  for(var i = 0; i < i1843.length; i += 2) {
  request.r(i1843[i + 0], i1843[i + 1], 2, i1842, '')
  }
  i1840.targets = i1842
  var i1845 = i1841[9]
  var i1844 = []
  for(var i = 0; i < i1845.length; i += 2) {
  request.r(i1845[i + 0], i1845[i + 1], 2, i1844, '')
  }
  i1840.portraitSlots = i1844
  var i1847 = i1841[10]
  var i1846 = []
  for(var i = 0; i < i1847.length; i += 2) {
  request.r(i1847[i + 0], i1847[i + 1], 2, i1846, '')
  }
  i1840.landscapeSlots = i1846
  request.r(i1841[11], i1841[12], 0, i1840, 'landscapeRoot')
  i1840.landscapeRowWidth = i1841[13]
  i1840.canvasSize = new pc.Vec2( i1841[14], i1841[15] )
  i1840.tallHeight = i1841[16]
  var i1849 = i1841[17]
  var i1848 = []
  for(var i = 0; i < i1849.length; i += 2) {
  request.r(i1849[i + 0], i1849[i + 1], 2, i1848, '')
  }
  i1840.portraitOnly = i1848
  var i1851 = i1841[18]
  var i1850 = []
  for(var i = 0; i < i1851.length; i += 2) {
  request.r(i1851[i + 0], i1851[i + 1], 2, i1850, '')
  }
  i1840.places = i1850
  var i1853 = i1841[19]
  var i1852 = []
  for(var i = 0; i < i1853.length; i += 2) {
  request.r(i1853[i + 0], i1853[i + 1], 2, i1852, '')
  }
  i1840.portraitPlaces = i1852
  var i1855 = i1841[20]
  var i1854 = []
  for(var i = 0; i < i1855.length; i += 2) {
  request.r(i1855[i + 0], i1855[i + 1], 2, i1854, '')
  }
  i1840.landscapePlaces = i1854
  request.r(i1841[21], i1841[22], 0, i1840, 'cameraRig')
  request.r(i1841[23], i1841[24], 0, i1840, 'roomTop')
  request.r(i1841[25], i1841[26], 0, i1840, 'timer')
  request.r(i1841[27], i1841[28], 0, i1840, 'killTexts')
  i1840.baseUnits = i1841[29]
  return i1840
}

Deserializers["AudioController"] = function (request, data, root) {
  var i1860 = root || request.c( 'AudioController' )
  var i1861 = data
  request.r(i1861[0], i1861[1], 0, i1860, 'source')
  request.r(i1861[2], i1861[3], 0, i1860, 'voiceSource')
  request.r(i1861[4], i1861[5], 0, i1860, 'throwClip')
  request.r(i1861[6], i1861[7], 0, i1860, 'webClip')
  request.r(i1861[8], i1861[9], 0, i1860, 'hitWallClip')
  i1860.hitWallVolume = i1861[10]
  request.r(i1861[11], i1861[12], 0, i1860, 'killClip')
  request.r(i1861[13], i1861[14], 0, i1860, 'kickKillClip')
  request.r(i1861[15], i1861[16], 0, i1860, 'explosionClip')
  request.r(i1861[17], i1861[18], 0, i1860, 'failClip')
  request.r(i1861[19], i1861[20], 0, i1860, 'headshotVoice')
  request.r(i1861[21], i1861[22], 0, i1860, 'masterKillVoice')
  request.r(i1861[23], i1861[24], 0, i1860, 'doubleKillVoice')
  i1860.voiceDelay = i1861[25]
  return i1860
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1862 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1863 = data
  request.r(i1863[0], i1863[1], 0, i1862, 'clip')
  request.r(i1863[2], i1863[3], 0, i1862, 'outputAudioMixerGroup')
  i1862.playOnAwake = !!i1863[4]
  i1862.loop = !!i1863[5]
  i1862.time = i1863[6]
  i1862.volume = i1863[7]
  i1862.pitch = i1863[8]
  i1862.enabled = !!i1863[9]
  return i1862
}

Deserializers["CameraRig"] = function (request, data, root) {
  var i1864 = root || request.c( 'CameraRig' )
  var i1865 = data
  request.r(i1865[0], i1865[1], 0, i1864, 'cam')
  request.r(i1865[2], i1865[3], 0, i1864, 'target')
  i1864.lookUp = i1865[4]
  i1864.marginBelow = i1865[5]
  i1864.marginAbove = i1865[6]
  i1864.follow = i1865[7]
  return i1864
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1866 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1867 = data
  i1866.aspect = i1867[0]
  i1866.orthographic = !!i1867[1]
  i1866.orthographicSize = i1867[2]
  i1866.backgroundColor = new pc.Color(i1867[3], i1867[4], i1867[5], i1867[6])
  i1866.nearClipPlane = i1867[7]
  i1866.farClipPlane = i1867[8]
  i1866.fieldOfView = i1867[9]
  i1866.depth = i1867[10]
  i1866.clearFlags = i1867[11]
  i1866.cullingMask = i1867[12]
  i1866.rect = i1867[13]
  request.r(i1867[14], i1867[15], 0, i1866, 'targetTexture')
  i1866.usePhysicalProperties = !!i1867[16]
  i1866.focalLength = i1867[17]
  i1866.sensorSize = new pc.Vec2( i1867[18], i1867[19] )
  i1866.lensShift = new pc.Vec2( i1867[20], i1867[21] )
  i1866.gateFit = i1867[22]
  i1866.commandBufferCount = i1867[23]
  i1866.cameraType = i1867[24]
  i1866.enabled = !!i1867[25]
  return i1866
}

Deserializers["Wipe"] = function (request, data, root) {
  var i1868 = root || request.c( 'Wipe' )
  var i1869 = data
  request.r(i1869[0], i1869[1], 0, i1868, 'cam')
  request.r(i1869[2], i1869[3], 0, i1868, 'body')
  i1868.coverTime = i1869[4]
  i1868.holdTime = i1869[5]
  return i1868
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i1870 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i1871 = data
  i1870.color = new pc.Color(i1871[0], i1871[1], i1871[2], i1871[3])
  request.r(i1871[4], i1871[5], 0, i1870, 'sprite')
  i1870.flipX = !!i1871[6]
  i1870.flipY = !!i1871[7]
  i1870.drawMode = i1871[8]
  i1870.size = new pc.Vec2( i1871[9], i1871[10] )
  i1870.tileMode = i1871[11]
  i1870.adaptiveModeThreshold = i1871[12]
  i1870.maskInteraction = i1871[13]
  i1870.spriteSortPoint = i1871[14]
  i1870.enabled = !!i1871[15]
  request.r(i1871[16], i1871[17], 0, i1870, 'sharedMaterial')
  var i1873 = i1871[18]
  var i1872 = []
  for(var i = 0; i < i1873.length; i += 2) {
  request.r(i1873[i + 0], i1873[i + 1], 2, i1872, '')
  }
  i1870.sharedMaterials = i1872
  i1870.receiveShadows = !!i1871[19]
  i1870.shadowCastingMode = i1871[20]
  i1870.sortingLayerID = i1871[21]
  i1870.sortingOrder = i1871[22]
  i1870.lightmapIndex = i1871[23]
  i1870.lightmapSceneIndex = i1871[24]
  i1870.lightmapScaleOffset = new pc.Vec4( i1871[25], i1871[26], i1871[27], i1871[28] )
  i1870.lightProbeUsage = i1871[29]
  i1870.reflectionProbeUsage = i1871[30]
  return i1870
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i1874 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i1875 = data
  i1874.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i1875[0], i1874.main)
  i1874.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i1875[1], i1874.colorBySpeed)
  i1874.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i1875[2], i1874.colorOverLifetime)
  i1874.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i1875[3], i1874.emission)
  i1874.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i1875[4], i1874.rotationBySpeed)
  i1874.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i1875[5], i1874.rotationOverLifetime)
  i1874.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i1875[6], i1874.shape)
  i1874.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i1875[7], i1874.sizeBySpeed)
  i1874.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i1875[8], i1874.sizeOverLifetime)
  i1874.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i1875[9], i1874.textureSheetAnimation)
  i1874.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i1875[10], i1874.velocityOverLifetime)
  i1874.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i1875[11], i1874.noise)
  i1874.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i1875[12], i1874.inheritVelocity)
  i1874.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i1875[13], i1874.forceOverLifetime)
  i1874.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i1875[14], i1874.limitVelocityOverLifetime)
  i1874.useAutoRandomSeed = !!i1875[15]
  i1874.randomSeed = i1875[16]
  return i1874
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i1876 = root || new pc.ParticleSystemMain()
  var i1877 = data
  i1876.duration = i1877[0]
  i1876.loop = !!i1877[1]
  i1876.prewarm = !!i1877[2]
  i1876.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1877[3], i1876.startDelay)
  i1876.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1877[4], i1876.startLifetime)
  i1876.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1877[5], i1876.startSpeed)
  i1876.startSize3D = !!i1877[6]
  i1876.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1877[7], i1876.startSizeX)
  i1876.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1877[8], i1876.startSizeY)
  i1876.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1877[9], i1876.startSizeZ)
  i1876.startRotation3D = !!i1877[10]
  i1876.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1877[11], i1876.startRotationX)
  i1876.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1877[12], i1876.startRotationY)
  i1876.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1877[13], i1876.startRotationZ)
  i1876.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1877[14], i1876.startColor)
  i1876.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1877[15], i1876.gravityModifier)
  i1876.simulationSpace = i1877[16]
  request.r(i1877[17], i1877[18], 0, i1876, 'customSimulationSpace')
  i1876.simulationSpeed = i1877[19]
  i1876.useUnscaledTime = !!i1877[20]
  i1876.scalingMode = i1877[21]
  i1876.playOnAwake = !!i1877[22]
  i1876.maxParticles = i1877[23]
  i1876.emitterVelocityMode = i1877[24]
  i1876.stopAction = i1877[25]
  return i1876
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i1878 = root || new pc.MinMaxCurve()
  var i1879 = data
  i1878.mode = i1879[0]
  i1878.curveMin = new pc.AnimationCurve( { keys_flow: i1879[1] } )
  i1878.curveMax = new pc.AnimationCurve( { keys_flow: i1879[2] } )
  i1878.curveMultiplier = i1879[3]
  i1878.constantMin = i1879[4]
  i1878.constantMax = i1879[5]
  return i1878
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i1880 = root || new pc.MinMaxGradient()
  var i1881 = data
  i1880.mode = i1881[0]
  i1880.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i1881[1], i1880.gradientMin)
  i1880.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i1881[2], i1880.gradientMax)
  i1880.colorMin = new pc.Color(i1881[3], i1881[4], i1881[5], i1881[6])
  i1880.colorMax = new pc.Color(i1881[7], i1881[8], i1881[9], i1881[10])
  return i1880
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i1882 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i1883 = data
  i1882.mode = i1883[0]
  var i1885 = i1883[1]
  var i1884 = []
  for(var i = 0; i < i1885.length; i += 1) {
    i1884.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i1885[i + 0]) );
  }
  i1882.colorKeys = i1884
  var i1887 = i1883[2]
  var i1886 = []
  for(var i = 0; i < i1887.length; i += 1) {
    i1886.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i1887[i + 0]) );
  }
  i1882.alphaKeys = i1886
  return i1882
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i1888 = root || new pc.ParticleSystemColorBySpeed()
  var i1889 = data
  i1888.enabled = !!i1889[0]
  i1888.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1889[1], i1888.color)
  i1888.range = new pc.Vec2( i1889[2], i1889[3] )
  return i1888
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i1892 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i1893 = data
  i1892.color = new pc.Color(i1893[0], i1893[1], i1893[2], i1893[3])
  i1892.time = i1893[4]
  return i1892
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i1896 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i1897 = data
  i1896.alpha = i1897[0]
  i1896.time = i1897[1]
  return i1896
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i1898 = root || new pc.ParticleSystemColorOverLifetime()
  var i1899 = data
  i1898.enabled = !!i1899[0]
  i1898.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1899[1], i1898.color)
  return i1898
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i1900 = root || new pc.ParticleSystemEmitter()
  var i1901 = data
  i1900.enabled = !!i1901[0]
  i1900.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1901[1], i1900.rateOverTime)
  i1900.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1901[2], i1900.rateOverDistance)
  var i1903 = i1901[3]
  var i1902 = []
  for(var i = 0; i < i1903.length; i += 1) {
    i1902.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i1903[i + 0]) );
  }
  i1900.bursts = i1902
  return i1900
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i1906 = root || new pc.ParticleSystemBurst()
  var i1907 = data
  i1906.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1907[0], i1906.count)
  i1906.cycleCount = i1907[1]
  i1906.minCount = i1907[2]
  i1906.maxCount = i1907[3]
  i1906.repeatInterval = i1907[4]
  i1906.time = i1907[5]
  return i1906
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i1908 = root || new pc.ParticleSystemRotationBySpeed()
  var i1909 = data
  i1908.enabled = !!i1909[0]
  i1908.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1909[1], i1908.x)
  i1908.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1909[2], i1908.y)
  i1908.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1909[3], i1908.z)
  i1908.separateAxes = !!i1909[4]
  i1908.range = new pc.Vec2( i1909[5], i1909[6] )
  return i1908
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i1910 = root || new pc.ParticleSystemRotationOverLifetime()
  var i1911 = data
  i1910.enabled = !!i1911[0]
  i1910.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1911[1], i1910.x)
  i1910.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1911[2], i1910.y)
  i1910.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1911[3], i1910.z)
  i1910.separateAxes = !!i1911[4]
  return i1910
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i1912 = root || new pc.ParticleSystemShape()
  var i1913 = data
  i1912.enabled = !!i1913[0]
  i1912.shapeType = i1913[1]
  i1912.randomDirectionAmount = i1913[2]
  i1912.sphericalDirectionAmount = i1913[3]
  i1912.randomPositionAmount = i1913[4]
  i1912.alignToDirection = !!i1913[5]
  i1912.radius = i1913[6]
  i1912.radiusMode = i1913[7]
  i1912.radiusSpread = i1913[8]
  i1912.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1913[9], i1912.radiusSpeed)
  i1912.radiusThickness = i1913[10]
  i1912.angle = i1913[11]
  i1912.length = i1913[12]
  i1912.boxThickness = new pc.Vec3( i1913[13], i1913[14], i1913[15] )
  i1912.meshShapeType = i1913[16]
  request.r(i1913[17], i1913[18], 0, i1912, 'mesh')
  request.r(i1913[19], i1913[20], 0, i1912, 'meshRenderer')
  request.r(i1913[21], i1913[22], 0, i1912, 'skinnedMeshRenderer')
  i1912.useMeshMaterialIndex = !!i1913[23]
  i1912.meshMaterialIndex = i1913[24]
  i1912.useMeshColors = !!i1913[25]
  i1912.normalOffset = i1913[26]
  i1912.arc = i1913[27]
  i1912.arcMode = i1913[28]
  i1912.arcSpread = i1913[29]
  i1912.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1913[30], i1912.arcSpeed)
  i1912.donutRadius = i1913[31]
  i1912.position = new pc.Vec3( i1913[32], i1913[33], i1913[34] )
  i1912.rotation = new pc.Vec3( i1913[35], i1913[36], i1913[37] )
  i1912.scale = new pc.Vec3( i1913[38], i1913[39], i1913[40] )
  return i1912
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i1914 = root || new pc.ParticleSystemSizeBySpeed()
  var i1915 = data
  i1914.enabled = !!i1915[0]
  i1914.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1915[1], i1914.x)
  i1914.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1915[2], i1914.y)
  i1914.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1915[3], i1914.z)
  i1914.separateAxes = !!i1915[4]
  i1914.range = new pc.Vec2( i1915[5], i1915[6] )
  return i1914
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i1916 = root || new pc.ParticleSystemSizeOverLifetime()
  var i1917 = data
  i1916.enabled = !!i1917[0]
  i1916.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1917[1], i1916.x)
  i1916.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1917[2], i1916.y)
  i1916.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1917[3], i1916.z)
  i1916.separateAxes = !!i1917[4]
  return i1916
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i1918 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i1919 = data
  i1918.enabled = !!i1919[0]
  i1918.mode = i1919[1]
  i1918.animation = i1919[2]
  i1918.numTilesX = i1919[3]
  i1918.numTilesY = i1919[4]
  i1918.useRandomRow = !!i1919[5]
  i1918.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1919[6], i1918.frameOverTime)
  i1918.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1919[7], i1918.startFrame)
  i1918.cycleCount = i1919[8]
  i1918.rowIndex = i1919[9]
  i1918.flipU = i1919[10]
  i1918.flipV = i1919[11]
  i1918.spriteCount = i1919[12]
  var i1921 = i1919[13]
  var i1920 = []
  for(var i = 0; i < i1921.length; i += 2) {
  request.r(i1921[i + 0], i1921[i + 1], 2, i1920, '')
  }
  i1918.sprites = i1920
  return i1918
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i1922 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i1923 = data
  i1922.enabled = !!i1923[0]
  i1922.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1923[1], i1922.x)
  i1922.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1923[2], i1922.y)
  i1922.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1923[3], i1922.z)
  i1922.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1923[4], i1922.radial)
  i1922.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1923[5], i1922.speedModifier)
  i1922.space = i1923[6]
  i1922.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1923[7], i1922.orbitalX)
  i1922.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1923[8], i1922.orbitalY)
  i1922.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1923[9], i1922.orbitalZ)
  i1922.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1923[10], i1922.orbitalOffsetX)
  i1922.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1923[11], i1922.orbitalOffsetY)
  i1922.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1923[12], i1922.orbitalOffsetZ)
  return i1922
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i1924 = root || new pc.ParticleSystemNoise()
  var i1925 = data
  i1924.enabled = !!i1925[0]
  i1924.separateAxes = !!i1925[1]
  i1924.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1925[2], i1924.strengthX)
  i1924.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1925[3], i1924.strengthY)
  i1924.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1925[4], i1924.strengthZ)
  i1924.frequency = i1925[5]
  i1924.damping = !!i1925[6]
  i1924.octaveCount = i1925[7]
  i1924.octaveMultiplier = i1925[8]
  i1924.octaveScale = i1925[9]
  i1924.quality = i1925[10]
  i1924.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1925[11], i1924.scrollSpeed)
  i1924.scrollSpeedMultiplier = i1925[12]
  i1924.remapEnabled = !!i1925[13]
  i1924.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1925[14], i1924.remapX)
  i1924.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1925[15], i1924.remapY)
  i1924.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1925[16], i1924.remapZ)
  i1924.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1925[17], i1924.positionAmount)
  i1924.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1925[18], i1924.rotationAmount)
  i1924.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1925[19], i1924.sizeAmount)
  return i1924
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i1926 = root || new pc.ParticleSystemInheritVelocity()
  var i1927 = data
  i1926.enabled = !!i1927[0]
  i1926.mode = i1927[1]
  i1926.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1927[2], i1926.curve)
  return i1926
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i1928 = root || new pc.ParticleSystemForceOverLifetime()
  var i1929 = data
  i1928.enabled = !!i1929[0]
  i1928.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1929[1], i1928.x)
  i1928.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1929[2], i1928.y)
  i1928.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1929[3], i1928.z)
  i1928.space = i1929[4]
  i1928.randomized = !!i1929[5]
  return i1928
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i1930 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i1931 = data
  i1930.enabled = !!i1931[0]
  i1930.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1931[1], i1930.limit)
  i1930.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1931[2], i1930.limitX)
  i1930.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1931[3], i1930.limitY)
  i1930.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1931[4], i1930.limitZ)
  i1930.dampen = i1931[5]
  i1930.separateAxes = !!i1931[6]
  i1930.space = i1931[7]
  i1930.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1931[8], i1930.drag)
  i1930.multiplyDragByParticleSize = !!i1931[9]
  i1930.multiplyDragByParticleVelocity = !!i1931[10]
  return i1930
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i1932 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i1933 = data
  request.r(i1933[0], i1933[1], 0, i1932, 'mesh')
  i1932.meshCount = i1933[2]
  i1932.activeVertexStreamsCount = i1933[3]
  i1932.alignment = i1933[4]
  i1932.renderMode = i1933[5]
  i1932.sortMode = i1933[6]
  i1932.lengthScale = i1933[7]
  i1932.velocityScale = i1933[8]
  i1932.cameraVelocityScale = i1933[9]
  i1932.normalDirection = i1933[10]
  i1932.sortingFudge = i1933[11]
  i1932.minParticleSize = i1933[12]
  i1932.maxParticleSize = i1933[13]
  i1932.pivot = new pc.Vec3( i1933[14], i1933[15], i1933[16] )
  request.r(i1933[17], i1933[18], 0, i1932, 'trailMaterial')
  i1932.applyActiveColorSpace = !!i1933[19]
  i1932.enabled = !!i1933[20]
  request.r(i1933[21], i1933[22], 0, i1932, 'sharedMaterial')
  var i1935 = i1933[23]
  var i1934 = []
  for(var i = 0; i < i1935.length; i += 2) {
  request.r(i1935[i + 0], i1935[i + 1], 2, i1934, '')
  }
  i1932.sharedMaterials = i1934
  i1932.receiveShadows = !!i1933[24]
  i1932.shadowCastingMode = i1933[25]
  i1932.sortingLayerID = i1933[26]
  i1932.sortingOrder = i1933[27]
  i1932.lightmapIndex = i1933[28]
  i1932.lightmapSceneIndex = i1933[29]
  i1932.lightmapScaleOffset = new pc.Vec4( i1933[30], i1933[31], i1933[32], i1933[33] )
  i1932.lightProbeUsage = i1933[34]
  i1932.reflectionProbeUsage = i1933[35]
  return i1932
}

Deserializers["Stage"] = function (request, data, root) {
  var i1936 = root || request.c( 'Stage' )
  var i1937 = data
  var i1939 = i1937[0]
  var i1938 = []
  for(var i = 0; i < i1939.length; i += 2) {
  request.r(i1939[i + 0], i1939[i + 1], 2, i1938, '')
  }
  i1936.blocks = i1938
  var i1941 = i1937[1]
  var i1940 = []
  for(var i = 0; i < i1941.length; i += 2) {
  request.r(i1941[i + 0], i1941[i + 1], 2, i1940, '')
  }
  i1936.enemies = i1940
  var i1943 = i1937[2]
  var i1942 = []
  for(var i = 0; i < i1943.length; i += 2) {
  request.r(i1943[i + 0], i1943[i + 1], 2, i1942, '')
  }
  i1936.barrels = i1942
  request.r(i1937[3], i1937[4], 0, i1936, 'playerStart')
  var i1945 = i1937[5]
  var i1944 = []
  for(var i = 0; i < i1945.length; i += 2) {
  request.r(i1945[i + 0], i1945[i + 1], 2, i1944, '')
  }
  i1936.guide = i1944
  var i1947 = i1937[6]
  var i1946 = []
  for(var i = 0; i < i1947.length; i += 2) {
  request.r(i1947[i + 0], i1947[i + 1], 2, i1946, '')
  }
  i1936.guideEnemies = i1946
  i1936.cameraColor = new pc.Color(i1937[7], i1937[8], i1937[9], i1937[10])
  i1936.height = i1937[11]
  return i1936
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i1954 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i1955 = data
  request.r(i1955[0], i1955[1], 0, i1954, 'sharedMesh')
  return i1954
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i1956 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i1957 = data
  request.r(i1957[0], i1957[1], 0, i1956, 'additionalVertexStreams')
  i1956.enabled = !!i1957[2]
  request.r(i1957[3], i1957[4], 0, i1956, 'sharedMaterial')
  var i1959 = i1957[5]
  var i1958 = []
  for(var i = 0; i < i1959.length; i += 2) {
  request.r(i1959[i + 0], i1959[i + 1], 2, i1958, '')
  }
  i1956.sharedMaterials = i1958
  i1956.receiveShadows = !!i1957[6]
  i1956.shadowCastingMode = i1957[7]
  i1956.sortingLayerID = i1957[8]
  i1956.sortingOrder = i1957[9]
  i1956.lightmapIndex = i1957[10]
  i1956.lightmapSceneIndex = i1957[11]
  i1956.lightmapScaleOffset = new pc.Vec4( i1957[12], i1957[13], i1957[14], i1957[15] )
  i1956.lightProbeUsage = i1957[16]
  i1956.reflectionProbeUsage = i1957[17]
  return i1956
}

Deserializers["Block"] = function (request, data, root) {
  var i1960 = root || request.c( 'Block' )
  var i1961 = data
  return i1960
}

Deserializers["Enemy"] = function (request, data, root) {
  var i1962 = root || request.c( 'Enemy' )
  var i1963 = data
  i1962.slot = i1963[0]
  request.r(i1963[1], i1963[2], 0, i1962, 'pivot')
  request.r(i1963[3], i1963[4], 0, i1962, 'feet')
  i1962.half = new pc.Vec2( i1963[5], i1963[6] )
  i1962.gravity = i1963[7]
  i1962.standTime = i1963[8]
  i1962.lieTime = i1963[9]
  i1962.hitTint = new pc.Color(i1963[10], i1963[11], i1963[12], i1963[13])
  i1962.deadTint = new pc.Color(i1963[14], i1963[15], i1963[16], i1963[17])
  return i1962
}

Deserializers["Barrel"] = function (request, data, root) {
  var i1964 = root || request.c( 'Barrel' )
  var i1965 = data
  i1964.half = new pc.Vec2( i1965[0], i1965[1] )
  i1964.radius = i1965[2]
  i1964.chainDelay = i1965[3]
  return i1964
}

Deserializers["PopIn"] = function (request, data, root) {
  var i1966 = root || request.c( 'PopIn' )
  var i1967 = data
  i1966.time = i1967[0]
  i1966.pulse = i1967[1]
  i1966.pulseSpeed = i1967[2]
  i1966.stay = i1967[3]
  return i1966
}

Deserializers["Bob"] = function (request, data, root) {
  var i1968 = root || request.c( 'Bob' )
  var i1969 = data
  i1968.offset = new pc.Vec3( i1969[0], i1969[1], i1969[2] )
  i1968.speed = i1969[3]
  return i1968
}

Deserializers["Player"] = function (request, data, root) {
  var i1970 = root || request.c( 'Player' )
  var i1971 = data
  request.r(i1971[0], i1971[1], 0, i1970, 'viewRoot')
  request.r(i1971[2], i1971[3], 0, i1970, 'feet')
  request.r(i1971[4], i1971[5], 0, i1970, 'arrow')
  request.r(i1971[6], i1971[7], 0, i1970, 'arrowSprite')
  request.r(i1971[8], i1971[9], 0, i1970, 'heldKunai')
  request.r(i1971[10], i1971[11], 0, i1970, 'web')
  request.r(i1971[12], i1971[13], 0, i1970, 'kunai')
  i1970.half = new pc.Vec2( i1971[14], i1971[15] )
  i1970.kickHalf = new pc.Vec2( i1971[16], i1971[17] )
  i1970.kickReach = i1971[18]
  i1970.gravity = i1971[19]
  i1970.kickSpeed = i1971[20]
  i1970.arrowDistance = i1971[21]
  i1970.reach = i1971[22]
  i1970.standOffset = i1971[23]
  i1970.kickOffset = i1971[24]
  i1970.ceilOffset = i1971[25]
  return i1970
}

Deserializers["Kunai"] = function (request, data, root) {
  var i1972 = root || request.c( 'Kunai' )
  var i1973 = data
  request.r(i1973[0], i1973[1], 0, i1972, 'sprite')
  request.r(i1973[2], i1973[3], 0, i1972, 'trail')
  i1972.speed = i1973[4]
  i1972.gravity = i1973[5]
  i1972.bounce = i1973[6]
  i1972.radius = i1973[7]
  i1972.hitRadius = i1973[8]
  i1972.spin = i1973[9]
  return i1972
}

Deserializers["FxController"] = function (request, data, root) {
  var i1974 = root || request.c( 'FxController' )
  var i1975 = data
  var i1977 = i1975[0]
  var i1976 = []
  for(var i = 0; i < i1977.length; i += 2) {
  request.r(i1977[i + 0], i1977[i + 1], 2, i1976, '')
  }
  i1974.explosions = i1976
  var i1979 = i1975[1]
  var i1978 = []
  for(var i = 0; i < i1979.length; i += 2) {
  request.r(i1979[i + 0], i1979[i + 1], 2, i1978, '')
  }
  i1974.hits = i1978
  var i1981 = i1975[2]
  var i1980 = []
  for(var i = 0; i < i1981.length; i += 2) {
  request.r(i1981[i + 0], i1981[i + 1], 2, i1980, '')
  }
  i1974.smokes = i1980
  var i1983 = i1975[3]
  var i1982 = []
  for(var i = 0; i < i1983.length; i += 2) {
  request.r(i1983[i + 0], i1983[i + 1], 2, i1982, '')
  }
  i1974.dusts = i1982
  var i1985 = i1975[4]
  var i1984 = []
  for(var i = 0; i < i1985.length; i += 2) {
  request.r(i1985[i + 0], i1985[i + 1], 2, i1984, '')
  }
  i1974.souls = i1984
  var i1987 = i1975[5]
  var i1986 = []
  for(var i = 0; i < i1987.length; i += 2) {
  request.r(i1987[i + 0], i1987[i + 1], 2, i1986, '')
  }
  i1974.confetti = i1986
  return i1974
}

Deserializers["Tutorial"] = function (request, data, root) {
  var i1990 = root || request.c( 'Tutorial' )
  var i1991 = data
  request.r(i1991[0], i1991[1], 0, i1990, 'mark')
  request.r(i1991[2], i1991[3], 0, i1990, 'hand')
  request.r(i1991[4], i1991[5], 0, i1990, 'tapRing')
  request.r(i1991[6], i1991[7], 0, i1990, 'ghost')
  request.r(i1991[8], i1991[9], 0, i1990, 'ghostFeet')
  request.r(i1991[10], i1991[11], 0, i1990, 'dragText')
  request.r(i1991[12], i1991[13], 0, i1990, 'tapText')
  request.r(i1991[14], i1991[15], 0, i1990, 'demoArrow')
  request.r(i1991[16], i1991[17], 0, i1990, 'demoKunai')
  request.r(i1991[18], i1991[19], 0, i1990, 'demoWeb')
  request.r(i1991[20], i1991[21], 0, i1990, 'dim')
  i1990.dimAlpha = i1991[22]
  i1990.smallMark = i1991[23]
  i1990.passDistance = i1991[24]
  i1990.dragLength = i1991[25]
  i1990.arrowDistance = i1991[26]
  i1990.ghostTint = new pc.Color(i1991[27], i1991[28], i1991[29], i1991[30])
  return i1990
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1992 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1993 = data
  i1992.pivot = new pc.Vec2( i1993[0], i1993[1] )
  i1992.anchorMin = new pc.Vec2( i1993[2], i1993[3] )
  i1992.anchorMax = new pc.Vec2( i1993[4], i1993[5] )
  i1992.sizeDelta = new pc.Vec2( i1993[6], i1993[7] )
  i1992.anchoredPosition3D = new pc.Vec3( i1993[8], i1993[9], i1993[10] )
  i1992.rotation = new pc.Quat(i1993[11], i1993[12], i1993[13], i1993[14])
  i1992.scale = new pc.Vec3( i1993[15], i1993[16], i1993[17] )
  return i1992
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1994 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1995 = data
  i1994.planeDistance = i1995[0]
  i1994.referencePixelsPerUnit = i1995[1]
  i1994.isFallbackOverlay = !!i1995[2]
  i1994.renderMode = i1995[3]
  i1994.renderOrder = i1995[4]
  i1994.sortingLayerName = i1995[5]
  i1994.sortingOrder = i1995[6]
  i1994.scaleFactor = i1995[7]
  request.r(i1995[8], i1995[9], 0, i1994, 'worldCamera')
  i1994.overrideSorting = !!i1995[10]
  i1994.pixelPerfect = !!i1995[11]
  i1994.targetDisplay = i1995[12]
  i1994.overridePixelPerfect = !!i1995[13]
  i1994.enabled = !!i1995[14]
  return i1994
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1996 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1997 = data
  i1996.m_UiScaleMode = i1997[0]
  i1996.m_ReferencePixelsPerUnit = i1997[1]
  i1996.m_ScaleFactor = i1997[2]
  i1996.m_ReferenceResolution = new pc.Vec2( i1997[3], i1997[4] )
  i1996.m_ScreenMatchMode = i1997[5]
  i1996.m_MatchWidthOrHeight = i1997[6]
  i1996.m_PhysicalUnit = i1997[7]
  i1996.m_FallbackScreenDPI = i1997[8]
  i1996.m_DefaultSpriteDPI = i1997[9]
  i1996.m_DynamicPixelsPerUnit = i1997[10]
  i1996.m_PresetInfoIsWorld = !!i1997[11]
  return i1996
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1998 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1999 = data
  i1998.m_IgnoreReversedGraphics = !!i1999[0]
  i1998.m_BlockingObjects = i1999[1]
  i1998.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1999[2] )
  return i1998
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i2000 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i2001 = data
  i2000.cullTransparentMesh = !!i2001[0]
  return i2000
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i2002 = root || request.c( 'UnityEngine.UI.Image' )
  var i2003 = data
  request.r(i2003[0], i2003[1], 0, i2002, 'm_Sprite')
  i2002.m_Type = i2003[2]
  i2002.m_PreserveAspect = !!i2003[3]
  i2002.m_FillCenter = !!i2003[4]
  i2002.m_FillMethod = i2003[5]
  i2002.m_FillAmount = i2003[6]
  i2002.m_FillClockwise = !!i2003[7]
  i2002.m_FillOrigin = i2003[8]
  i2002.m_UseSpriteMesh = !!i2003[9]
  i2002.m_PixelsPerUnitMultiplier = i2003[10]
  request.r(i2003[11], i2003[12], 0, i2002, 'm_Material')
  i2002.m_Maskable = !!i2003[13]
  i2002.m_Color = new pc.Color(i2003[14], i2003[15], i2003[16], i2003[17])
  i2002.m_RaycastTarget = !!i2003[18]
  i2002.m_RaycastPadding = new pc.Vec4( i2003[19], i2003[20], i2003[21], i2003[22] )
  return i2002
}

Deserializers["InputZone"] = function (request, data, root) {
  var i2004 = root || request.c( 'InputZone' )
  var i2005 = data
  request.r(i2005[0], i2005[1], 0, i2004, 'game')
  return i2004
}

Deserializers["TimerView"] = function (request, data, root) {
  var i2006 = root || request.c( 'TimerView' )
  var i2007 = data
  request.r(i2007[0], i2007[1], 0, i2006, 'tens')
  request.r(i2007[2], i2007[3], 0, i2006, 'ones')
  var i2009 = i2007[4]
  var i2008 = []
  for(var i = 0; i < i2009.length; i += 2) {
  request.r(i2009[i + 0], i2009[i + 1], 2, i2008, '')
  }
  i2006.digits = i2008
  request.r(i2007[5], i2007[6], 0, i2006, 'beat')
  i2006.lastSeconds = i2007[7]
  i2006.normalColor = new pc.Color(i2007[8], i2007[9], i2007[10], i2007[11])
  i2006.lastColor = new pc.Color(i2007[12], i2007[13], i2007[14], i2007[15])
  return i2006
}

Deserializers["RetryPanel"] = function (request, data, root) {
  var i2010 = root || request.c( 'RetryPanel' )
  var i2011 = data
  request.r(i2011[0], i2011[1], 0, i2010, 'content')
  request.r(i2011[2], i2011[3], 0, i2010, 'defeat')
  request.r(i2011[4], i2011[5], 0, i2010, 'defeatIcon')
  request.r(i2011[6], i2011[7], 0, i2010, 'cardsRoot')
  var i2013 = i2011[8]
  var i2012 = []
  for(var i = 0; i < i2013.length; i += 2) {
  request.r(i2013[i + 0], i2013[i + 1], 2, i2012, '')
  }
  i2010.cards = i2012
  i2010.defeatTime = i2011[9]
  i2010.selectDelay = i2011[10]
  return i2010
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i2016 = root || request.c( 'UnityEngine.UI.Button' )
  var i2017 = data
  i2016.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2017[0], i2016.m_OnClick)
  i2016.m_Navigation = request.d('UnityEngine.UI.Navigation', i2017[1], i2016.m_Navigation)
  i2016.m_Transition = i2017[2]
  i2016.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2017[3], i2016.m_Colors)
  i2016.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2017[4], i2016.m_SpriteState)
  i2016.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2017[5], i2016.m_AnimationTriggers)
  i2016.m_Interactable = !!i2017[6]
  request.r(i2017[7], i2017[8], 0, i2016, 'm_TargetGraphic')
  return i2016
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i2018 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i2019 = data
  i2018.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2019[0], i2018.m_PersistentCalls)
  return i2018
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i2020 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i2021 = data
  var i2023 = i2021[0]
  var i2022 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i2023.length; i += 1) {
    i2022.add(request.d('UnityEngine.Events.PersistentCall', i2023[i + 0]));
  }
  i2020.m_Calls = i2022
  return i2020
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i2026 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i2027 = data
  request.r(i2027[0], i2027[1], 0, i2026, 'm_Target')
  i2026.m_TargetAssemblyTypeName = i2027[2]
  i2026.m_MethodName = i2027[3]
  i2026.m_Mode = i2027[4]
  i2026.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i2027[5], i2026.m_Arguments)
  i2026.m_CallState = i2027[6]
  return i2026
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i2028 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i2029 = data
  i2028.m_Mode = i2029[0]
  i2028.m_WrapAround = !!i2029[1]
  request.r(i2029[2], i2029[3], 0, i2028, 'm_SelectOnUp')
  request.r(i2029[4], i2029[5], 0, i2028, 'm_SelectOnDown')
  request.r(i2029[6], i2029[7], 0, i2028, 'm_SelectOnLeft')
  request.r(i2029[8], i2029[9], 0, i2028, 'm_SelectOnRight')
  return i2028
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i2030 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i2031 = data
  i2030.m_NormalColor = new pc.Color(i2031[0], i2031[1], i2031[2], i2031[3])
  i2030.m_HighlightedColor = new pc.Color(i2031[4], i2031[5], i2031[6], i2031[7])
  i2030.m_PressedColor = new pc.Color(i2031[8], i2031[9], i2031[10], i2031[11])
  i2030.m_SelectedColor = new pc.Color(i2031[12], i2031[13], i2031[14], i2031[15])
  i2030.m_DisabledColor = new pc.Color(i2031[16], i2031[17], i2031[18], i2031[19])
  i2030.m_ColorMultiplier = i2031[20]
  i2030.m_FadeDuration = i2031[21]
  return i2030
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i2032 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i2033 = data
  request.r(i2033[0], i2033[1], 0, i2032, 'm_HighlightedSprite')
  request.r(i2033[2], i2033[3], 0, i2032, 'm_PressedSprite')
  request.r(i2033[4], i2033[5], 0, i2032, 'm_SelectedSprite')
  request.r(i2033[6], i2033[7], 0, i2032, 'm_DisabledSprite')
  return i2032
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i2034 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i2035 = data
  i2034.m_NormalTrigger = i2035[0]
  i2034.m_HighlightedTrigger = i2035[1]
  i2034.m_PressedTrigger = i2035[2]
  i2034.m_SelectedTrigger = i2035[3]
  i2034.m_DisabledTrigger = i2035[4]
  return i2034
}

Deserializers["StageCard"] = function (request, data, root) {
  var i2036 = root || request.c( 'StageCard' )
  var i2037 = data
  var i2039 = i2037[0]
  var i2038 = []
  for(var i = 0; i < i2039.length; i += 2) {
  request.r(i2039[i + 0], i2039[i + 1], 2, i2038, '')
  }
  i2036.enemyIcons = i2038
  var i2041 = i2037[1]
  var i2040 = []
  for(var i = 0; i < i2041.length; i += 1) {
    i2040.push( i2041[i + 0] );
  }
  i2036.enemySlots = i2040
  request.r(i2037[2], i2037[3], 0, i2036, 'playerIcon')
  request.r(i2037[4], i2037[5], 0, i2036, 'cover')
  request.r(i2037[6], i2037[7], 0, i2036, 'selected')
  request.r(i2037[8], i2037[9], 0, i2036, 'pop')
  return i2036
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i2046 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i2047 = data
  request.r(i2047[0], i2047[1], 0, i2046, 'm_FirstSelected')
  i2046.m_sendNavigationEvents = !!i2047[2]
  i2046.m_DragThreshold = i2047[3]
  return i2046
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i2048 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i2049 = data
  i2048.m_HorizontalAxis = i2049[0]
  i2048.m_VerticalAxis = i2049[1]
  i2048.m_SubmitButton = i2049[2]
  i2048.m_CancelButton = i2049[3]
  i2048.m_InputActionsPerSecond = i2049[4]
  i2048.m_RepeatDelay = i2049[5]
  i2048.m_ForceModuleActive = !!i2049[6]
  i2048.m_SendPointerHoverToParent = !!i2049[7]
  return i2048
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i2050 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i2051 = data
  i2050.ambientIntensity = i2051[0]
  i2050.reflectionIntensity = i2051[1]
  i2050.ambientMode = i2051[2]
  i2050.ambientLight = new pc.Color(i2051[3], i2051[4], i2051[5], i2051[6])
  i2050.ambientSkyColor = new pc.Color(i2051[7], i2051[8], i2051[9], i2051[10])
  i2050.ambientGroundColor = new pc.Color(i2051[11], i2051[12], i2051[13], i2051[14])
  i2050.ambientEquatorColor = new pc.Color(i2051[15], i2051[16], i2051[17], i2051[18])
  i2050.fogColor = new pc.Color(i2051[19], i2051[20], i2051[21], i2051[22])
  i2050.fogEndDistance = i2051[23]
  i2050.fogStartDistance = i2051[24]
  i2050.fogDensity = i2051[25]
  i2050.fog = !!i2051[26]
  request.r(i2051[27], i2051[28], 0, i2050, 'skybox')
  i2050.fogMode = i2051[29]
  var i2053 = i2051[30]
  var i2052 = []
  for(var i = 0; i < i2053.length; i += 1) {
    i2052.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i2053[i + 0]) );
  }
  i2050.lightmaps = i2052
  i2050.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i2051[31], i2050.lightProbes)
  i2050.lightmapsMode = i2051[32]
  i2050.mixedBakeMode = i2051[33]
  i2050.environmentLightingMode = i2051[34]
  i2050.ambientProbe = new pc.SphericalHarmonicsL2(i2051[35])
  request.r(i2051[36], i2051[37], 0, i2050, 'customReflection')
  request.r(i2051[38], i2051[39], 0, i2050, 'defaultReflection')
  i2050.defaultReflectionMode = i2051[40]
  i2050.defaultReflectionResolution = i2051[41]
  i2050.sunLightObjectId = i2051[42]
  i2050.pixelLightCount = i2051[43]
  i2050.defaultReflectionHDR = !!i2051[44]
  i2050.hasLightDataAsset = !!i2051[45]
  i2050.hasManualGenerate = !!i2051[46]
  return i2050
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i2056 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i2057 = data
  request.r(i2057[0], i2057[1], 0, i2056, 'lightmapColor')
  request.r(i2057[2], i2057[3], 0, i2056, 'lightmapDirection')
  request.r(i2057[4], i2057[5], 0, i2056, 'shadowMask')
  return i2056
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i2058 = root || new UnityEngine.LightProbes()
  var i2059 = data
  return i2058
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i2066 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i2067 = data
  var i2069 = i2067[0]
  var i2068 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i2069.length; i += 1) {
    i2068.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i2069[i + 0]));
  }
  i2066.ShaderCompilationErrors = i2068
  i2066.name = i2067[1]
  i2066.guid = i2067[2]
  var i2071 = i2067[3]
  var i2070 = []
  for(var i = 0; i < i2071.length; i += 1) {
    i2070.push( i2071[i + 0] );
  }
  i2066.shaderDefinedKeywords = i2070
  var i2073 = i2067[4]
  var i2072 = []
  for(var i = 0; i < i2073.length; i += 1) {
    i2072.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i2073[i + 0]) );
  }
  i2066.passes = i2072
  var i2075 = i2067[5]
  var i2074 = []
  for(var i = 0; i < i2075.length; i += 1) {
    i2074.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i2075[i + 0]) );
  }
  i2066.usePasses = i2074
  var i2077 = i2067[6]
  var i2076 = []
  for(var i = 0; i < i2077.length; i += 1) {
    i2076.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i2077[i + 0]) );
  }
  i2066.defaultParameterValues = i2076
  request.r(i2067[7], i2067[8], 0, i2066, 'unityFallbackShader')
  i2066.readDepth = !!i2067[9]
  i2066.hasDepthOnlyPass = !!i2067[10]
  i2066.isCreatedByShaderGraph = !!i2067[11]
  i2066.disableBatching = !!i2067[12]
  i2066.compiled = !!i2067[13]
  return i2066
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i2080 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i2081 = data
  i2080.shaderName = i2081[0]
  i2080.errorMessage = i2081[1]
  return i2080
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i2086 = root || new pc.UnityShaderPass()
  var i2087 = data
  i2086.id = i2087[0]
  i2086.subShaderIndex = i2087[1]
  i2086.name = i2087[2]
  i2086.passType = i2087[3]
  i2086.grabPassTextureName = i2087[4]
  i2086.usePass = !!i2087[5]
  i2086.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2087[6], i2086.zTest)
  i2086.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2087[7], i2086.zWrite)
  i2086.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2087[8], i2086.culling)
  i2086.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2087[9], i2086.blending)
  i2086.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2087[10], i2086.alphaBlending)
  i2086.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2087[11], i2086.colorWriteMask)
  i2086.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2087[12], i2086.offsetUnits)
  i2086.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2087[13], i2086.offsetFactor)
  i2086.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2087[14], i2086.stencilRef)
  i2086.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2087[15], i2086.stencilReadMask)
  i2086.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2087[16], i2086.stencilWriteMask)
  i2086.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2087[17], i2086.stencilOp)
  i2086.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2087[18], i2086.stencilOpFront)
  i2086.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2087[19], i2086.stencilOpBack)
  var i2089 = i2087[20]
  var i2088 = []
  for(var i = 0; i < i2089.length; i += 1) {
    i2088.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i2089[i + 0]) );
  }
  i2086.tags = i2088
  var i2091 = i2087[21]
  var i2090 = []
  for(var i = 0; i < i2091.length; i += 1) {
    i2090.push( i2091[i + 0] );
  }
  i2086.passDefinedKeywords = i2090
  var i2093 = i2087[22]
  var i2092 = []
  for(var i = 0; i < i2093.length; i += 1) {
    i2092.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i2093[i + 0]) );
  }
  i2086.passDefinedKeywordGroups = i2092
  var i2095 = i2087[23]
  var i2094 = []
  for(var i = 0; i < i2095.length; i += 1) {
    i2094.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2095[i + 0]) );
  }
  i2086.variants = i2094
  var i2097 = i2087[24]
  var i2096 = []
  for(var i = 0; i < i2097.length; i += 1) {
    i2096.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2097[i + 0]) );
  }
  i2086.excludedVariants = i2096
  i2086.hasDepthReader = !!i2087[25]
  return i2086
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i2098 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i2099 = data
  i2098.val = i2099[0]
  i2098.name = i2099[1]
  return i2098
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i2100 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i2101 = data
  i2100.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2101[0], i2100.src)
  i2100.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2101[1], i2100.dst)
  i2100.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2101[2], i2100.op)
  return i2100
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i2102 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i2103 = data
  i2102.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2103[0], i2102.pass)
  i2102.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2103[1], i2102.fail)
  i2102.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2103[2], i2102.zFail)
  i2102.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2103[3], i2102.comp)
  return i2102
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i2106 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i2107 = data
  i2106.name = i2107[0]
  i2106.value = i2107[1]
  return i2106
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i2110 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i2111 = data
  var i2113 = i2111[0]
  var i2112 = []
  for(var i = 0; i < i2113.length; i += 1) {
    i2112.push( i2113[i + 0] );
  }
  i2110.keywords = i2112
  i2110.hasDiscard = !!i2111[1]
  return i2110
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i2116 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i2117 = data
  i2116.passId = i2117[0]
  i2116.subShaderIndex = i2117[1]
  var i2119 = i2117[2]
  var i2118 = []
  for(var i = 0; i < i2119.length; i += 1) {
    i2118.push( i2119[i + 0] );
  }
  i2116.keywords = i2118
  i2116.vertexProgram = i2117[3]
  i2116.fragmentProgram = i2117[4]
  i2116.exportedForWebGl2 = !!i2117[5]
  i2116.readDepth = !!i2117[6]
  return i2116
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i2122 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i2123 = data
  request.r(i2123[0], i2123[1], 0, i2122, 'shader')
  i2122.pass = i2123[2]
  return i2122
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i2126 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i2127 = data
  i2126.name = i2127[0]
  i2126.type = i2127[1]
  i2126.value = new pc.Vec4( i2127[2], i2127[3], i2127[4], i2127[5] )
  i2126.textureValue = i2127[6]
  i2126.shaderPropertyFlag = i2127[7]
  return i2126
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i2128 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i2129 = data
  i2128.name = i2129[0]
  request.r(i2129[1], i2129[2], 0, i2128, 'texture')
  i2128.aabb = i2129[3]
  i2128.vertices = i2129[4]
  i2128.triangles = i2129[5]
  i2128.textureRect = UnityEngine.Rect.MinMaxRect(i2129[6], i2129[7], i2129[8], i2129[9])
  i2128.packedRect = UnityEngine.Rect.MinMaxRect(i2129[10], i2129[11], i2129[12], i2129[13])
  i2128.border = new pc.Vec4( i2129[14], i2129[15], i2129[16], i2129[17] )
  i2128.transparency = i2129[18]
  i2128.bounds = i2129[19]
  i2128.pixelsPerUnit = i2129[20]
  i2128.textureWidth = i2129[21]
  i2128.textureHeight = i2129[22]
  i2128.nativeSize = new pc.Vec2( i2129[23], i2129[24] )
  i2128.pivot = new pc.Vec2( i2129[25], i2129[26] )
  i2128.textureRectOffset = new pc.Vec2( i2129[27], i2129[28] )
  return i2128
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i2130 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i2131 = data
  i2130.name = i2131[0]
  return i2130
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i2132 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i2133 = data
  i2132.name = i2133[0]
  i2132.wrapMode = i2133[1]
  i2132.isLooping = !!i2133[2]
  i2132.length = i2133[3]
  var i2135 = i2133[4]
  var i2134 = []
  for(var i = 0; i < i2135.length; i += 1) {
    i2134.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i2135[i + 0]) );
  }
  i2132.curves = i2134
  var i2137 = i2133[5]
  var i2136 = []
  for(var i = 0; i < i2137.length; i += 1) {
    i2136.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i2137[i + 0]) );
  }
  i2132.events = i2136
  i2132.halfPrecision = !!i2133[6]
  i2132._frameRate = i2133[7]
  i2132.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i2133[8], i2132.localBounds)
  i2132.hasMuscleCurves = !!i2133[9]
  var i2139 = i2133[10]
  var i2138 = []
  for(var i = 0; i < i2139.length; i += 1) {
    i2138.push( i2139[i + 0] );
  }
  i2132.clipMuscleConstant = i2138
  i2132.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i2133[11], i2132.clipBindingConstant)
  return i2132
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i2142 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i2143 = data
  i2142.path = i2143[0]
  i2142.hash = i2143[1]
  i2142.componentType = i2143[2]
  i2142.property = i2143[3]
  i2142.keys = i2143[4]
  var i2145 = i2143[5]
  var i2144 = []
  for(var i = 0; i < i2145.length; i += 1) {
    i2144.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i2145[i + 0]) );
  }
  i2142.objectReferenceKeys = i2144
  return i2142
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i2148 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i2149 = data
  i2148.time = i2149[0]
  request.r(i2149[1], i2149[2], 0, i2148, 'value')
  return i2148
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i2152 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i2153 = data
  i2152.functionName = i2153[0]
  i2152.floatParameter = i2153[1]
  i2152.intParameter = i2153[2]
  i2152.stringParameter = i2153[3]
  request.r(i2153[4], i2153[5], 0, i2152, 'objectReferenceParameter')
  i2152.time = i2153[6]
  return i2152
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i2154 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i2155 = data
  i2154.center = new pc.Vec3( i2155[0], i2155[1], i2155[2] )
  i2154.extends = new pc.Vec3( i2155[3], i2155[4], i2155[5] )
  return i2154
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i2158 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i2159 = data
  var i2161 = i2159[0]
  var i2160 = []
  for(var i = 0; i < i2161.length; i += 1) {
    i2160.push( i2161[i + 0] );
  }
  i2158.genericBindings = i2160
  var i2163 = i2159[1]
  var i2162 = []
  for(var i = 0; i < i2163.length; i += 1) {
    i2162.push( i2163[i + 0] );
  }
  i2158.pptrCurveMapping = i2162
  return i2158
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i2164 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i2165 = data
  i2164.name = i2165[0]
  var i2167 = i2165[1]
  var i2166 = []
  for(var i = 0; i < i2167.length; i += 1) {
    i2166.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i2167[i + 0]) );
  }
  i2164.layers = i2166
  var i2169 = i2165[2]
  var i2168 = []
  for(var i = 0; i < i2169.length; i += 1) {
    i2168.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i2169[i + 0]) );
  }
  i2164.parameters = i2168
  i2164.animationClips = i2165[3]
  i2164.avatarUnsupported = i2165[4]
  return i2164
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i2172 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i2173 = data
  i2172.name = i2173[0]
  i2172.defaultWeight = i2173[1]
  i2172.blendingMode = i2173[2]
  i2172.avatarMask = i2173[3]
  i2172.syncedLayerIndex = i2173[4]
  i2172.syncedLayerAffectsTiming = !!i2173[5]
  i2172.syncedLayers = i2173[6]
  i2172.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2173[7], i2172.stateMachine)
  return i2172
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i2174 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i2175 = data
  i2174.id = i2175[0]
  i2174.name = i2175[1]
  i2174.path = i2175[2]
  var i2177 = i2175[3]
  var i2176 = []
  for(var i = 0; i < i2177.length; i += 1) {
    i2176.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i2177[i + 0]) );
  }
  i2174.states = i2176
  var i2179 = i2175[4]
  var i2178 = []
  for(var i = 0; i < i2179.length; i += 1) {
    i2178.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2179[i + 0]) );
  }
  i2174.machines = i2178
  var i2181 = i2175[5]
  var i2180 = []
  for(var i = 0; i < i2181.length; i += 1) {
    i2180.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2181[i + 0]) );
  }
  i2174.entryStateTransitions = i2180
  var i2183 = i2175[6]
  var i2182 = []
  for(var i = 0; i < i2183.length; i += 1) {
    i2182.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2183[i + 0]) );
  }
  i2174.exitStateTransitions = i2182
  var i2185 = i2175[7]
  var i2184 = []
  for(var i = 0; i < i2185.length; i += 1) {
    i2184.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2185[i + 0]) );
  }
  i2174.anyStateTransitions = i2184
  i2174.defaultStateId = i2175[8]
  return i2174
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i2188 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i2189 = data
  i2188.id = i2189[0]
  i2188.name = i2189[1]
  i2188.cycleOffset = i2189[2]
  i2188.cycleOffsetParameter = i2189[3]
  i2188.cycleOffsetParameterActive = !!i2189[4]
  i2188.mirror = !!i2189[5]
  i2188.mirrorParameter = i2189[6]
  i2188.mirrorParameterActive = !!i2189[7]
  i2188.motionId = i2189[8]
  i2188.nameHash = i2189[9]
  i2188.fullPathHash = i2189[10]
  i2188.speed = i2189[11]
  i2188.speedParameter = i2189[12]
  i2188.speedParameterActive = !!i2189[13]
  i2188.tag = i2189[14]
  i2188.tagHash = i2189[15]
  i2188.writeDefaultValues = !!i2189[16]
  var i2191 = i2189[17]
  var i2190 = []
  for(var i = 0; i < i2191.length; i += 2) {
  request.r(i2191[i + 0], i2191[i + 1], 2, i2190, '')
  }
  i2188.behaviours = i2190
  var i2193 = i2189[18]
  var i2192 = []
  for(var i = 0; i < i2193.length; i += 1) {
    i2192.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2193[i + 0]) );
  }
  i2188.transitions = i2192
  return i2188
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i2198 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i2199 = data
  i2198.fullPath = i2199[0]
  i2198.canTransitionToSelf = !!i2199[1]
  i2198.duration = i2199[2]
  i2198.exitTime = i2199[3]
  i2198.hasExitTime = !!i2199[4]
  i2198.hasFixedDuration = !!i2199[5]
  i2198.interruptionSource = i2199[6]
  i2198.offset = i2199[7]
  i2198.orderedInterruption = !!i2199[8]
  i2198.destinationStateId = i2199[9]
  i2198.isExit = !!i2199[10]
  i2198.mute = !!i2199[11]
  i2198.solo = !!i2199[12]
  var i2201 = i2199[13]
  var i2200 = []
  for(var i = 0; i < i2201.length; i += 1) {
    i2200.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2201[i + 0]) );
  }
  i2198.conditions = i2200
  return i2198
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i2206 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i2207 = data
  i2206.destinationStateId = i2207[0]
  i2206.isExit = !!i2207[1]
  i2206.mute = !!i2207[2]
  i2206.solo = !!i2207[3]
  var i2209 = i2207[4]
  var i2208 = []
  for(var i = 0; i < i2209.length; i += 1) {
    i2208.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2209[i + 0]) );
  }
  i2206.conditions = i2208
  return i2206
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i2212 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i2213 = data
  i2212.mode = i2213[0]
  i2212.parameter = i2213[1]
  i2212.threshold = i2213[2]
  return i2212
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i2216 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i2217 = data
  i2216.defaultBool = !!i2217[0]
  i2216.defaultFloat = i2217[1]
  i2216.defaultInt = i2217[2]
  i2216.name = i2217[3]
  i2216.nameHash = i2217[4]
  i2216.type = i2217[5]
  return i2216
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i2218 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i2219 = data
  var i2221 = i2219[0]
  var i2220 = []
  for(var i = 0; i < i2221.length; i += 1) {
    i2220.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i2221[i + 0]) );
  }
  i2218.files = i2220
  i2218.componentToPrefabIds = i2219[1]
  return i2218
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i2224 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i2225 = data
  i2224.path = i2225[0]
  request.r(i2225[1], i2225[2], 0, i2224, 'unityObject')
  return i2224
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i2226 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i2227 = data
  var i2229 = i2227[0]
  var i2228 = []
  for(var i = 0; i < i2229.length; i += 1) {
    i2228.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i2229[i + 0]) );
  }
  i2226.scriptsExecutionOrder = i2228
  var i2231 = i2227[1]
  var i2230 = []
  for(var i = 0; i < i2231.length; i += 1) {
    i2230.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i2231[i + 0]) );
  }
  i2226.sortingLayers = i2230
  var i2233 = i2227[2]
  var i2232 = []
  for(var i = 0; i < i2233.length; i += 1) {
    i2232.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i2233[i + 0]) );
  }
  i2226.cullingLayers = i2232
  i2226.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i2227[3], i2226.timeSettings)
  i2226.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i2227[4], i2226.physicsSettings)
  i2226.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i2227[5], i2226.physics2DSettings)
  i2226.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2227[6], i2226.qualitySettings)
  i2226.enableRealtimeShadows = !!i2227[7]
  i2226.enableAutoInstancing = !!i2227[8]
  i2226.enableStaticBatching = !!i2227[9]
  i2226.enableDynamicBatching = !!i2227[10]
  i2226.usePreservativeDynamicBatching = !!i2227[11]
  i2226.lightmapEncodingQuality = i2227[12]
  i2226.desiredColorSpace = i2227[13]
  var i2235 = i2227[14]
  var i2234 = []
  for(var i = 0; i < i2235.length; i += 1) {
    i2234.push( i2235[i + 0] );
  }
  i2226.allTags = i2234
  return i2226
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i2238 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i2239 = data
  i2238.name = i2239[0]
  i2238.value = i2239[1]
  return i2238
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i2242 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i2243 = data
  i2242.id = i2243[0]
  i2242.name = i2243[1]
  i2242.value = i2243[2]
  return i2242
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i2246 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i2247 = data
  i2246.id = i2247[0]
  i2246.name = i2247[1]
  return i2246
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i2248 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i2249 = data
  i2248.fixedDeltaTime = i2249[0]
  i2248.maximumDeltaTime = i2249[1]
  i2248.timeScale = i2249[2]
  i2248.maximumParticleTimestep = i2249[3]
  return i2248
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i2250 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i2251 = data
  i2250.gravity = new pc.Vec3( i2251[0], i2251[1], i2251[2] )
  i2250.defaultSolverIterations = i2251[3]
  i2250.bounceThreshold = i2251[4]
  i2250.autoSyncTransforms = !!i2251[5]
  i2250.autoSimulation = !!i2251[6]
  var i2253 = i2251[7]
  var i2252 = []
  for(var i = 0; i < i2253.length; i += 1) {
    i2252.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i2253[i + 0]) );
  }
  i2250.collisionMatrix = i2252
  return i2250
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i2256 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i2257 = data
  i2256.enabled = !!i2257[0]
  i2256.layerId = i2257[1]
  i2256.otherLayerId = i2257[2]
  return i2256
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i2258 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i2259 = data
  request.r(i2259[0], i2259[1], 0, i2258, 'material')
  i2258.gravity = new pc.Vec2( i2259[2], i2259[3] )
  i2258.positionIterations = i2259[4]
  i2258.velocityIterations = i2259[5]
  i2258.velocityThreshold = i2259[6]
  i2258.maxLinearCorrection = i2259[7]
  i2258.maxAngularCorrection = i2259[8]
  i2258.maxTranslationSpeed = i2259[9]
  i2258.maxRotationSpeed = i2259[10]
  i2258.baumgarteScale = i2259[11]
  i2258.baumgarteTOIScale = i2259[12]
  i2258.timeToSleep = i2259[13]
  i2258.linearSleepTolerance = i2259[14]
  i2258.angularSleepTolerance = i2259[15]
  i2258.defaultContactOffset = i2259[16]
  i2258.autoSimulation = !!i2259[17]
  i2258.queriesHitTriggers = !!i2259[18]
  i2258.queriesStartInColliders = !!i2259[19]
  i2258.callbacksOnDisable = !!i2259[20]
  i2258.reuseCollisionCallbacks = !!i2259[21]
  i2258.autoSyncTransforms = !!i2259[22]
  var i2261 = i2259[23]
  var i2260 = []
  for(var i = 0; i < i2261.length; i += 1) {
    i2260.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i2261[i + 0]) );
  }
  i2258.collisionMatrix = i2260
  return i2258
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i2264 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i2265 = data
  i2264.enabled = !!i2265[0]
  i2264.layerId = i2265[1]
  i2264.otherLayerId = i2265[2]
  return i2264
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i2266 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i2267 = data
  var i2269 = i2267[0]
  var i2268 = []
  for(var i = 0; i < i2269.length; i += 1) {
    i2268.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2269[i + 0]) );
  }
  i2266.qualityLevels = i2268
  var i2271 = i2267[1]
  var i2270 = []
  for(var i = 0; i < i2271.length; i += 1) {
    i2270.push( i2271[i + 0] );
  }
  i2266.names = i2270
  i2266.shadows = i2267[2]
  i2266.anisotropicFiltering = i2267[3]
  i2266.antiAliasing = i2267[4]
  i2266.lodBias = i2267[5]
  i2266.shadowCascades = i2267[6]
  i2266.shadowDistance = i2267[7]
  i2266.shadowmaskMode = i2267[8]
  i2266.shadowProjection = i2267[9]
  i2266.shadowResolution = i2267[10]
  i2266.softParticles = !!i2267[11]
  i2266.softVegetation = !!i2267[12]
  i2266.activeColorSpace = i2267[13]
  i2266.desiredColorSpace = i2267[14]
  i2266.masterTextureLimit = i2267[15]
  i2266.maxQueuedFrames = i2267[16]
  i2266.particleRaycastBudget = i2267[17]
  i2266.pixelLightCount = i2267[18]
  i2266.realtimeReflectionProbes = !!i2267[19]
  i2266.shadowCascade2Split = i2267[20]
  i2266.shadowCascade4Split = new pc.Vec3( i2267[21], i2267[22], i2267[23] )
  i2266.streamingMipmapsActive = !!i2267[24]
  i2266.vSyncCount = i2267[25]
  i2266.asyncUploadBufferSize = i2267[26]
  i2266.asyncUploadTimeSlice = i2267[27]
  i2266.billboardsFaceCameraPosition = !!i2267[28]
  i2266.shadowNearPlaneOffset = i2267[29]
  i2266.streamingMipmapsMemoryBudget = i2267[30]
  i2266.maximumLODLevel = i2267[31]
  i2266.streamingMipmapsAddAllCameras = !!i2267[32]
  i2266.streamingMipmapsMaxLevelReduction = i2267[33]
  i2266.streamingMipmapsRenderersPerFrame = i2267[34]
  i2266.resolutionScalingFixedDPIFactor = i2267[35]
  i2266.streamingMipmapsMaxFileIORequests = i2267[36]
  i2266.currentQualityLevel = i2267[37]
  return i2266
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i2276 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i2277 = data
  i2276.weight = i2277[0]
  i2276.vertices = i2277[1]
  i2276.normals = i2277[2]
  i2276.tangents = i2277[3]
  return i2276
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i2278 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i2279 = data
  request.r(i2279[0], i2279[1], 0, i2278, 'm_ObjectArgument')
  i2278.m_ObjectArgumentAssemblyTypeName = i2279[2]
  i2278.m_IntArgument = i2279[3]
  i2278.m_FloatArgument = i2279[4]
  i2278.m_StringArgument = i2279[5]
  i2278.m_BoolArgument = !!i2279[6]
  return i2278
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

Deserializers.creativeName = "";

Deserializers.lunaAppID = "0";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1746";

Deserializers.runtimeAnalysisExcludedMethodsCount = "3668";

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

Deserializers.buildID = "5a2eb184-bc7a-4dce-b01e-c010c3c02f1f";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()


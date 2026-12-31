Shader "Playable/Skin"
{
    Properties
    {
        _MainTex ("Texture", 2D) = "white" {}
        _Color ("Color", Color) = (1,1,1,1)
        _Tint ("Tint (alpha = amount)", Color) = (0.5,0.5,0.5,0)
        _LightDir ("Light Direction (view)", Vector) = (0.35,0.6,0.7,0)
        _Shade ("Shade", Range(0,1)) = 0.62
        _Light ("Light", Range(0,2)) = 1.08
        _OutlineColor ("Outline Color", Color) = (0.03,0.03,0.05,1)
        _OutlineWidth ("Outline Width", Range(0,0.02)) = 0.0035
    }
    SubShader
    {
        Tags { "RenderType"="Opaque" "Queue"="Geometry" }
        Pass
        {
            Cull Front
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #include "UnityCG.cginc"
            fixed4 _OutlineColor;
            float _OutlineWidth;
            struct appdata { float4 vertex : POSITION; float3 normal : NORMAL; };
            struct v2f { float4 pos : SV_POSITION; };
            v2f vert (appdata v)
            {
                v2f o;
                float3 world = mul(unity_ObjectToWorld, v.vertex).xyz;
                float3 n = normalize(mul((float3x3)unity_ObjectToWorld, v.normal));
                float size = length(mul((float3x3)unity_ObjectToWorld, float3(0,1,0)));
                o.pos = mul(UNITY_MATRIX_VP, float4(world + n * _OutlineWidth * size, 1));
                return o;
            }
            fixed4 frag (v2f i) : SV_Target { return _OutlineColor; }
            ENDCG
        }
        Pass
        {
            Cull Back
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #include "UnityCG.cginc"
            sampler2D _MainTex;
            fixed4 _Color;
            fixed4 _Tint;
            float4 _LightDir;
            float _Shade;
            float _Light;
            struct appdata { float4 vertex : POSITION; float3 normal : NORMAL; float2 uv : TEXCOORD0; };
            struct v2f { float4 pos : SV_POSITION; float2 uv : TEXCOORD0; float light : TEXCOORD1; };
            v2f vert (appdata v)
            {
                v2f o;
                o.pos = UnityObjectToClipPos(v.vertex);
                o.uv = v.uv;
                float3 n = normalize(mul((float3x3)unity_ObjectToWorld, v.normal));
                float3 vn = mul((float3x3)UNITY_MATRIX_V, n);
                float d = dot(vn, normalize(_LightDir.xyz)) * 0.5 + 0.5;
                o.light = lerp(_Shade, _Light, d);
                return o;
            }
            fixed4 frag (v2f i) : SV_Target
            {
                fixed4 c = tex2D(_MainTex, i.uv) * _Color;
                clip(c.a - 0.5);
                c.rgb = lerp(c.rgb, _Tint.rgb, _Tint.a);
                return fixed4(c.rgb * i.light, 1);
            }
            ENDCG
        }
    }
}

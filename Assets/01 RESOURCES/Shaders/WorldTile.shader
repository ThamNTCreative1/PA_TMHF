// Block quad: texture tiled by world position, border of constant width. Scale the object freely.
Shader "Playable/World Tile"
{
    Properties
    {
        _MainTex ("Texture", 2D) = "white" {}
        _Color ("Color", Color) = (1,1,1,1)
        _Tile ("Tiles per unit", Float) = 1
        _Border ("Border width", Float) = 0
        _BorderColor ("Border Color", Color) = (0,0,0,1)
        _Radius ("Round end radius", Float) = 0
        _Side ("Round end: -1 left, 1 right", Float) = 1
    }
    SubShader
    {
        Tags { "RenderType"="Opaque" "Queue"="Geometry" }
        Pass
        {
            Cull Off
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #include "UnityCG.cginc"
            sampler2D _MainTex;
            fixed4 _Color;
            fixed4 _BorderColor;
            float _Tile;
            float _Border;
            float _Radius;
            float _Side;
            struct appdata { float4 vertex : POSITION; float2 uv : TEXCOORD0; };
            struct v2f { float4 pos : SV_POSITION; float2 uv : TEXCOORD0; float2 local : TEXCOORD1; float2 size : TEXCOORD2; };
            v2f vert (appdata v)
            {
                v2f o;
                o.pos = UnityObjectToClipPos(v.vertex);
                float3 world = mul(unity_ObjectToWorld, v.vertex).xyz;
                o.uv = world.xy * _Tile;
                o.size = float2(length(mul((float3x3)unity_ObjectToWorld, float3(1,0,0))), length(mul((float3x3)unity_ObjectToWorld, float3(0,1,0))));
                o.local = v.uv * o.size;
                return o;
            }
            fixed4 frag (v2f i) : SV_Target
            {
                float2 q = abs(i.local - i.size * 0.5) - i.size * 0.5;
                float r = _Radius * step(0, (i.local.x - i.size.x * 0.5) * _Side);
                float d = length(max(q + r, 0)) + min(max(q.x + r, q.y + r), 0) - r;
                clip(0.0005 - d * step(0.0005, r));
                float edge = step(-d, _Border) * step(0.0005, _Border);
                fixed3 c = tex2D(_MainTex, i.uv).rgb * _Color.rgb;
                return fixed4(lerp(c, _BorderColor.rgb, edge), 1);
            }
            ENDCG
        }
    }
}

precision mediump float;

uniform sampler2D u_texture;
uniform float u_strength;
uniform float u_softness;
uniform float u_roundness;

varying vec2 v_texCoord;

void main() {
  vec4 texColor = texture2D(u_texture, v_texCoord);
  vec2 uv = v_texCoord * 2.0 - 1.0;
  uv.x *= mix(1.0, 0.7, clamp(u_roundness, 0.0, 1.0));
  float dist = length(uv);
  float vignette = smoothstep(u_strength, max(u_strength - u_softness, 0.001), dist);
  gl_FragColor = vec4(texColor.rgb * vignette, texColor.a);
}

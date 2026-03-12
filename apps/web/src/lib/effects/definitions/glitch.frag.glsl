precision mediump float;

uniform sampler2D u_texture;
uniform vec2 u_resolution;
uniform float u_split;
uniform float u_scanline;
uniform float u_noise;
uniform float u_jitter;

varying vec2 v_texCoord;

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

void main() {
  vec2 uv = v_texCoord;
  float noise = random(vec2(floor(uv.y * 240.0), u_noise));
  uv.x += (noise - 0.5) * u_jitter / u_resolution.x;

  vec2 splitOffset = vec2(u_split / u_resolution.x, 0.0);

  float r = texture2D(u_texture, clamp(uv + splitOffset, 0.0, 1.0)).r;
  float g = texture2D(u_texture, clamp(uv, 0.0, 1.0)).g;
  float b = texture2D(u_texture, clamp(uv - splitOffset, 0.0, 1.0)).b;
  float a = texture2D(u_texture, clamp(uv, 0.0, 1.0)).a;

  vec3 color = vec3(r, g, b);
  float scan = 1.0 - sin(uv.y * u_resolution.y * 1.4) * u_scanline;
  color *= scan;

  gl_FragColor = vec4(color, a);
}

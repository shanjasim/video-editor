precision mediump float;

uniform sampler2D u_texture;
uniform float u_mode;
uniform float u_strength;
uniform float u_frequency;
uniform float u_zoom;
uniform vec2 u_resolution;

varying vec2 v_texCoord;

void main() {
  vec2 uv = v_texCoord;
  vec2 centered = uv - 0.5;

  if (u_mode < 0.5) {
    float waveX = sin((uv.y + 0.15) * u_frequency) * (u_strength / u_resolution.x);
    float waveY = cos((uv.x + 0.15) * u_frequency) * (u_strength / u_resolution.y);
    uv += vec2(waveX, waveY);
  } else if (u_mode < 1.5) {
    float radius = length(centered);
    float bend = 1.0 + radius * radius * u_strength;
    uv = 0.5 + centered * bend;
  } else {
    float pulse = 1.0 + u_zoom * 0.35;
    uv = 0.5 + centered / pulse;
  }

  gl_FragColor = texture2D(u_texture, clamp(uv, 0.0, 1.0));
}

precision mediump float;

uniform sampler2D u_texture;
uniform vec2 u_resolution;
uniform vec2 u_directionBias;
uniform float u_amplitude;
uniform float u_frequency;
uniform float u_seed;
uniform float u_rgbSplit;

varying vec2 v_texCoord;

float hash(float value) {
  return fract(sin(value) * 43758.5453123);
}

void main() {
  float phaseA = hash(u_seed + 1.0) * 6.28318;
  float phaseB = hash(u_seed + 7.0) * 6.28318;
  float waveA = sin(v_texCoord.y * u_frequency + phaseA);
  float waveB = cos(v_texCoord.x * (u_frequency * 0.73) + phaseB);
  vec2 offset = vec2(waveA, waveB);
  offset *= vec2(
    max(u_directionBias.x, 0.05),
    max(u_directionBias.y, 0.05)
  );
  offset = (offset * u_amplitude) / u_resolution;

  vec2 uv = clamp(v_texCoord + offset, 0.0, 1.0);
  vec2 splitOffset = vec2(u_rgbSplit / u_resolution.x, u_rgbSplit / u_resolution.y) * 0.5;

  float r = texture2D(u_texture, clamp(uv + splitOffset, 0.0, 1.0)).r;
  float g = texture2D(u_texture, uv).g;
  float b = texture2D(u_texture, clamp(uv - splitOffset, 0.0, 1.0)).b;
  float a = texture2D(u_texture, uv).a;

  gl_FragColor = vec4(r, g, b, a);
}

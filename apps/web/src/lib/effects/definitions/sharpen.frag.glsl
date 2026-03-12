precision mediump float;

uniform sampler2D u_texture;
uniform vec2 u_resolution;
uniform float u_strength;

varying vec2 v_texCoord;

void main() {
  vec2 texel = 1.0 / u_resolution;
  vec4 center = texture2D(u_texture, v_texCoord);
  vec4 left = texture2D(u_texture, v_texCoord - vec2(texel.x, 0.0));
  vec4 right = texture2D(u_texture, v_texCoord + vec2(texel.x, 0.0));
  vec4 up = texture2D(u_texture, v_texCoord - vec2(0.0, texel.y));
  vec4 down = texture2D(u_texture, v_texCoord + vec2(0.0, texel.y));

  vec4 sharpened = center * (1.0 + 4.0 * u_strength) - (left + right + up + down) * u_strength;
  gl_FragColor = vec4(clamp(sharpened.rgb, 0.0, 1.0), center.a);
}

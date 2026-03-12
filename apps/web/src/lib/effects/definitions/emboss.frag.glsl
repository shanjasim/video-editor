precision mediump float;

uniform sampler2D u_texture;
uniform vec2 u_resolution;
uniform float u_strength;

varying vec2 v_texCoord;

void main() {
  vec2 texel = 1.0 / u_resolution;
  vec3 c1 = texture2D(u_texture, v_texCoord + texel * vec2(-1.0, -1.0)).rgb;
  vec3 c2 = texture2D(u_texture, v_texCoord + texel * vec2(1.0, 1.0)).rgb;
  vec4 base = texture2D(u_texture, v_texCoord);
  vec3 embossed = (c2 - c1) * u_strength + 0.5;
  gl_FragColor = vec4(clamp(mix(base.rgb, embossed, 0.9), 0.0, 1.0), base.a);
}

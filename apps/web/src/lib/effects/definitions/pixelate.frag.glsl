precision mediump float;

uniform sampler2D u_texture;
uniform vec2 u_resolution;
uniform float u_pixelSize;

varying vec2 v_texCoord;

void main() {
  vec2 pixel = vec2(u_pixelSize) / u_resolution;
  vec2 uv = floor(v_texCoord / pixel) * pixel + pixel * 0.5;
  gl_FragColor = texture2D(u_texture, uv);
}

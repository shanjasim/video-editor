precision mediump float;

uniform sampler2D u_texture;
uniform float u_brightness;
uniform float u_contrast;
uniform float u_saturation;
uniform float u_invert;
uniform float u_grayscale;
uniform float u_sepia;
uniform float u_posterize;

varying vec2 v_texCoord;

vec3 applySaturation(vec3 color, float amount) {
  float luminance = dot(color, vec3(0.299, 0.587, 0.114));
  return mix(vec3(luminance), color, amount);
}

void main() {
  vec4 texColor = texture2D(u_texture, v_texCoord);
  vec3 color = texColor.rgb;

  color += vec3(u_brightness);
  color = (color - 0.5) * u_contrast + 0.5;
  color = applySaturation(color, u_saturation);

  float gray = dot(color, vec3(0.299, 0.587, 0.114));
  color = mix(color, vec3(gray), u_grayscale);

  vec3 sepiaColor = vec3(
    dot(color, vec3(0.393, 0.769, 0.189)),
    dot(color, vec3(0.349, 0.686, 0.168)),
    dot(color, vec3(0.272, 0.534, 0.131))
  );
  color = mix(color, sepiaColor, u_sepia);

  if (u_posterize > 1.0) {
    color = floor(color * u_posterize) / max(u_posterize - 1.0, 1.0);
  }

  color = mix(color, 1.0 - color, u_invert);
  gl_FragColor = vec4(clamp(color, 0.0, 1.0), texColor.a);
}

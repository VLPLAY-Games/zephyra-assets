// Material hooks: shared by color, depth and all shadow-map layers.
void zMaterialVertex(inout vec3 position, inout vec3 normal, vec2 uv) {
    position.y += sin(uZMTime) * 0.1;
}
void zMaterialSurface(ZMInput i, inout ZMSurface m) {
    float rim = pow(1.0 - clamp(dot(i.normal, i.view), 0.0, 1.0), 3.0);
    m.color.rgb *= uZMParameters[0].rgb;
    m.emission += vec3(0.1, 0.3, 1.0) * rim * (0.5 + 0.5 * sin(uZMTime));
    m.roughness = 0.3;
}

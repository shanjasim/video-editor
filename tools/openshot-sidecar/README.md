# OpenShot Sidecar

This is a lightweight local sidecar used by the editor's OpenShot integration.

It currently provides stub endpoints:

- `GET /health`
- `GET /capabilities`
- `POST /render`

Run it with:

```bash
node tools/openshot-sidecar/server.mjs
```

This is not a real `libopenshot` bridge yet. It exists so the editor can connect
to a local backend contract while the native integration is being built.

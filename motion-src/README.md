# Animaciones del sitio

Fuente de los dos videos animados de marca:

- `galardon.html` → `assets/galardon-supra-silencioso.mp4` (720×1280, 16 s) y `assets/galardon-portada.jpg`
- `reap.html` → `assets/reap-propuesta-silencioso.mp4` (1280×720, 18.5 s) y `assets/reap-portada.jpg`

Cada animación es HTML/CSS con una función `render(t)` que dibuja el cuadro del segundo `t`.
Para cambiar un texto o color, editá el HTML y volvé a generar el video:

```
node render.js galardon.html 720 1280 galardon-supra-silencioso.mp4 30
node render.js reap.html 1280 720 reap-propuesta-silencioso.mp4 30
```

Necesita Node con Playwright y ffmpeg. El video de operación (`operacion-circular.mp4`) usa tomas reales y no se genera acá.

# BrainArts web sitesi

www.brainarts.com.tr, Next.js ve three.js.

```bash
npm install
npm run dev
```

Demo formu için ortam değişkeni: `RESEND_API_KEY` (isteğe bağlı: `DEMO_TO`, `DEMO_FROM`).
Dönen logo yükleyicisi: `public/brainarts-loader.svg`.

## Üçüncü taraf içerikler

- 3B beyin modeli: "[Human Brain](https://sketchfab.com/3d-models/human-brain-49bcdf19c1904c76a456b31838b0d7ac)", [Versal](https://sketchfab.com/versal), [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/). Değiştirildi: köşeler birleştirildi, ölçeklendi, parçalara ayrıldı (kaynak `brainglb/human_brain.glb`, betik `scripts/build-brain.mjs`).
- Stüdyo ışığı: "[Studio Small 03](https://polyhaven.com/a/studio_small_03)", Poly Haven, CC0.

# UNLOCKED — Interactive Digital Magazine Companion

> *"Unlock the English inside you."* — Abre la puerta a tu inglés.

Acompañante digital interactivo (QR) de nuestra revista de inglés **UNLOCKED** (Top Notch Fundamentals, Units 5–9).  
**Equipo editorial:** Edson, Renan y Juan.

---

## Arquitectura (Atomic Design · 100% Frontend Estático)

```text
├── index.html
├── .nojekyll
├── .gitignore
├── assets/img/                      # Portada y páginas originales de la revista
└── src/
    ├── main.js                      # Punto de entrada
    ├── config/units.config.js       # Metadatos, acentos, quizzes y páginas
    ├── data/                        # Datos separados por unidad y equipo
    ├── utils/                       # dom.js, speech.js (en-US), store.js (localStorage)
    ├── styles/                      # tokens, base, atoms, molecules, organisms, animations
    └── components/
        ├── atoms/                   # Button, Badge, Chip, ProgressBar
        ├── molecules/               # Card, ChipGroup, SpeechBox, GrammarTip, QuizCard, PageViewer, AudioBar
        ├── organisms/               # Header, BottomNav, Footer, CoverModal + 5 Units interactivas
        ├── templates/               # MagazineShell, UnitTemplate
        └── pages/                   # MagazinePage
```

## Probar en tu PC

Abre una terminal dentro de esta carpeta y ejecuta:

```powershell
python -m http.server 8000
```

Luego abre `http://localhost:8000` en tu navegador (los módulos ES requieren servidor local, no abrir con doble clic).

## Publicar gratis en GitHub Pages (para tu código QR)

1. Crea un repositorio público en GitHub llamado `unlocked`.
2. En esta carpeta (`ingles/`), ejecuta:
   ```powershell
   git init
   git add .
   git commit -m "UNLOCKED interactive magazine v1"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/unlocked.git
   git push -u origin main
   ```
3. En GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**.
4. Tu enlace permanente para el QR será:
   `https://TU_USUARIO.github.io/unlocked/`

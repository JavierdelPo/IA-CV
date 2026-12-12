# Portfolio Profesional & CV Interactivo — Javier del Pozo Zapirain

Portfolio web moderno, modular y responsive desarrollado con **React, TypeScript, Vite, Tailwind CSS, Framer Motion y Lucide Icons**, diseñado para presentar la trayectoria académica, experiencia profesional y competencias en **Marketing & Data Science** de Javier del Pozo Zapirain.

---

## Estructura del proyecto

```text
├── public/
│   └── assets/
│       ├── perfil.webp          # Fotografía profesional principal
│       ├── curriculum.pdf       # Currículum descargable en PDF
│       └── presentacion.mp4     # Vídeo de presentación personal ("Conóceme en 60 segundos")
├── src/
│   ├── components/
│   │   ├── BackToTop.tsx        # Botón flotante para volver al inicio
│   │   ├── DataBackground.tsx   # Fondo arquitectónico sutil con cuadrícula y trazos de datos
│   │   ├── Navbar.tsx           # Navegación fija, indicador de sección activa, tema y menú móvil
│   │   ├── ScrollProgress.tsx   # Barra superior de progreso de lectura
│   │   ├── SectionHeader.tsx    # Cabecera reutilizable de secciones
│   │   └── VideoPlayer.tsx      # Reproductor personalizado con fallback elegante si falta el vídeo
│   ├── data/
│   │   └── portfolio.ts         # Fuente centralizada de datos (perfil, experiencia, formación, competencias, proyectos)
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── ContactSection.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

---

## Cómo ejecutar el proyecto en local

### Requisitos previos
- **Node.js** (v18 o superior recomendado)
- **npm**

### Instalación y desarrollo

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

La aplicación quedará disponible normalmente en `http://localhost:5173`.

### Compilación de producción

```bash
npm run build
npm run preview
```

El resultado optimizado se genera en la carpeta `dist/`.

---

## Cómo actualizar el contenido y los recursos

### 1. Editar información personal, experiencia, formación o proyectos
Todo el contenido textual y estructurado está centralizado en [`src/data/portfolio.ts`](src/data/portfolio.ts):
- **`PERSONAL_INFO`**: nombre, titular, frases destacadas, correo, teléfono, LinkedIn y rutas a archivos.
- **`ABOUT_DATA`**: biografía en primera persona, aficiones y tarjetas de cualidades.
- **`EXPERIENCE_DATA`**: experiencias profesionales y complementarias en la línea temporal desplegable.
- **`EDUCATION_DATA`**: estudios en curso y finalizados.
- **`SKILL_CATEGORIES`**: competencias divididas por área y contexto de aplicación.
- **`PROJECTS_DATA`**: array preparado para añadir tus proyectos reales (ver ejemplo comentado en el propio archivo).

### 2. Añadir el vídeo de presentación (`presentacion.mp4`)
Coloca tu vídeo grabado en:
```text
public/assets/presentacion.mp4
```
El reproductor de la pantalla principal lo detectará automáticamente y habilitará los controles completos (reproducción/pausa, volumen, barra de progreso y pantalla completa). Mientras no exista el archivo, mostrará la portada profesional sin errores ni enlaces rotos.

### 3. Sustituir el currículum en PDF o la fotografía
- Sustituye `public/assets/curriculum.pdf` por tu archivo PDF definitivo manteniendo ese mismo nombre.
- Sustituye `public/assets/perfil.webp` si deseas actualizar tu fotografía profesional.

---

## Cómo publicar en GitHub Pages o Vercel

El proyecto ya está configurado en `vite.config.ts` con `base: './'`, por lo que funciona tanto en dominios raíz como en subrutas de GitHub Pages.

### Opción A: Publicar en Vercel (recomendado por simplicidad)
1. Sube este proyecto a un repositorio de GitHub.
2. Entra en [vercel.com](https://vercel.com), pulsa **Add New Project** e importa el repositorio.
3. Vercel detectará automáticamente **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. Pulsa **Deploy**.

### Opción B: Publicar en GitHub Pages con GitHub Actions
1. Sube el proyecto a un repositorio en GitHub (por ejemplo, `portfolio`).
2. En tu repositorio, ve a **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**.
3. Crea el archivo `.github/workflows/deploy.yml` con el siguiente contenido:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: ['main']

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

4. Al hacer `git push` a `main`, GitHub compilará y publicará automáticamente tu portfolio.

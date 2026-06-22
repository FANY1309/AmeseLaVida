# Ámese la Vida

Sitio web de la asociación Ámese la Vida / ICSVial, centrado en su labor de educación, prevención y concienciación vial.

## Tecnologías

- React 18
- Vite 6
- React Router
- Tailwind CSS
- Lucide React
- GitHub Pages

## Requisitos

- Node.js 18 o superior
- npm
- Git

## Instalación

```bash
git clone https://github.com/TU-USUARIO/AmeseLaVida.git
cd AmeseLaVida
npm install
```

## Desarrollo local

```bash
npm run dev
```

Vite mostrará en la terminal la URL local. Como el proyecto está preparado para GitHub Pages, la aplicación se sirve bajo `/AmeseLaVida/`.

## Build de producción

```bash
npm run build
```

Los archivos optimizados se generan en `dist/`.

Para revisar el build localmente:

```bash
npm run preview
```

## Despliegue en GitHub Pages

Antes del primer despliegue:

1. Sustituye `TU-USUARIO` en `package.json` y en este README por el usuario o la organización de GitHub.
2. Comprueba que el repositorio se llama `AmeseLaVida`. Si utiliza otro nombre, actualiza `base` en `vite.config.js`.
3. Configura el remoto:

```bash
git remote add origin https://github.com/TU-USUARIO/AmeseLaVida.git
git push -u origin main
```

Publica el sitio:

```bash
npm run deploy
```

El comando genera el build y publica `dist/` en la rama `gh-pages`.

En GitHub, abre **Settings → Pages** y configura:

- Source: `Deploy from a branch`
- Branch: `gh-pages`
- Folder: `/ (root)`

## URL pública

https://TU-USUARIO.github.io/AmeseLaVida/

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el entorno de desarrollo |
| `npm run build` | Genera el build de producción |
| `npm run preview` | Sirve el build localmente |
| `npm run deploy` | Publica `dist/` en GitHub Pages |

## Estructura principal

```text
public/                 Imágenes y archivos públicos
src/components/         Componentes reutilizables
src/data/               Contenido estructurado del sitio
src/utils/              Utilidades, incluidas rutas de assets
src/App.jsx             Página principal
vite.config.js          Configuración de Vite y GitHub Pages
```

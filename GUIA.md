# Guía: VS Code, Git y Cloudflare Pages

## 1. Abrir en Visual Studio Code
1. Descomprime el zip.
2. En VS Code: Archivo > Abrir carpeta > elige `fotografa-web`.
3. Instala la extensión Live Server y abre `public/index.html` con ella para ver el sitio.
4. Edita `public/script.js` (bloque SITE) con los datos reales.

## 2. Subir a Git (GitHub)
1. Crea una cuenta en github.com y un repositorio nuevo vacío llamado `fotografa-web`
   (sin README ni .gitignore, ya vienen incluidos).
2. En la terminal de VS Code (Ctrl + `):
```
git init
git add .
git commit -m "Primera versión del sitio"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/fotografa-web.git
git push -u origin main
```
Reemplaza TU-USUARIO por tu usuario de GitHub. Si pide contraseña, usa un token personal
(GitHub > Settings > Developer settings > Personal access tokens) o inicia sesión desde VS Code.

## 3. Publicar en Cloudflare Pages
1. Entra a dash.cloudflare.com con tu cuenta (es gratis).
2. Workers & Pages > Create > Pages > Connect to Git.
3. Autoriza GitHub y elige el repositorio `fotografa-web`.
4. Configuración de compilación:
   - Framework preset: None
   - Build command: (déjalo vacío)
   - Build output directory: `public`
5. Save and Deploy. En un minuto tendrás una dirección `tu-proyecto.pages.dev`.
6. Dominio propio: en el proyecto, pestaña Custom domains > Set up a custom domain.

A partir de ahora, cada vez que hagas `git push`, Cloudflare publica los cambios solo:
```
git add .
git commit -m "Actualiza fotos y textos"
git push
```

## Alternativa sin Git (subida directa)
Con Node.js instalado: `npx wrangler login` y luego `npm run deploy`.

## Antes de publicar
- Reemplaza las fotos de muestra por las reales (comprimidas, idealmente menos de 300 KB cada una).
- Completa WhatsApp, Instagram, teléfono, correo y ubicación en `script.js`.
- Cambia el título y la descripción en `public/index.html`.
- Para la imagen al compartir en redes, agrega en `<head>`:
  `<meta property="og:image" content="https://TU-DOMINIO/fotos/portada.jpg">`

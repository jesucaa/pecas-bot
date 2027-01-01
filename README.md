# Pecas Bot: Bot privado de mi comunidad de Discord.
Pecas se mantiene en línea mientras mi computadora está encendida.
> Arranque automático en Fedora (opcional). Con el servicio de usuario y los comandos enable --now, restart y status.
## Función del bot (por ahora)
- Se conecta a Discord con el estado "Viendo TikToks".
- Es la base para agregarle comandos y avisos después.
## Requisitos 
Node.js 20 en adelante y una aplicación de bot creada en el portal de desarrolladores de Discord.
## Instalación
Desde la terminal, en la carpeta donde quieras guardarlo:
```bash
git clone https://github.com/jesucaa/pecas-bot.git
cd pecas-bot
npm install
```
## Configuración
Crear un archivo `.env` con `DISCORD_TOKEN = tu_token_aqui`
> El token nunca se sube al repo y `.env` ya está en `.gitignore`
## Cómo iniciar el programa
```bash
node --env-file=.env index.js
```
## Desarrollo
Revisar el código con ESLint antes de comitear:
```bash
npx eslint .
```
## Estructura
1. `index.js` - El programa.
2. `.env` - El token (no se sube).
3. `.gitignore` - Lo que Git ignora.
4. `eslint.config.js` - Reglas de estilo y revisión del código.
## Estado
Proyecto personal en desarrollo; por ahora solo presencia en línea.
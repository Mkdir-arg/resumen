# Riassunti · stile Verónica

Convierte material de estudio (PDF, Word, PowerPoint o texto) en un resumen en Word con el formato de Verónica: escalera, conectores, abreviaturas, recuadros y marcas (horquillas, llaves, flechas).

## Variables de entorno
| Variable | Obligatoria | Para qué |
|---|---|---|
| `ANTHROPIC_API_KEY` | sí | Clave de la API de Claude |
| `APP_PASSWORD` | sí | Contraseña para entrar a la app |
| `MODEL` | no | Modelo (por defecto `claude-opus-5-5`) |

## Correr
```
npm start        # Node 18 o superior, sin dependencias
```
Railway detecta `package.json` y usa `npm start`; el puerto sale de `PORT`.

## Archivos
- `server.js`: servidor (contraseña, llamada a Claude en streaming, archivos estáticos).
- `prompt.txt`: instrucciones de estilo que recibe Claude.
- `public/engine.js`: motor que arma la hoja y el .docx.
- `public/index.html`: la página.

# Riassunti · stile Verónica

Convierte material de estudio (PDF, Word, PowerPoint o texto) en un resumen en Word con el formato de Verónica: escalera, conectores, abreviaturas, recuadros y marcas (horquillas, llaves, flechas).

## Variables de entorno
| Variable | Obligatoria | Para qué |
|---|---|---|
| `ANTHROPIC_API_KEY` | sí | Clave de la API de Claude |
| `APP_PASSWORD` | sí | Contraseña para entrar a la app |
| `MODEL` | no | Modelo (por defecto `claude-opus-5-5`) |
| `DATA_DIR` | no | Carpeta donde se guardan los resúmenes. Por defecto `/data` si existe (volumen de Railway) |

## Correr
```
npm start        # Node 18 o superior, sin dependencias
```
Railway detecta `package.json` y usa `npm start`; el puerto sale de `PORT`.

## Guardado
Los resúmenes, sus versiones, sus imágenes y las reglas de Verónica se guardan como archivos en `DATA_DIR`. En Railway hay que montar un volumen en `/data`; sin volumen se pierden en cada despliegue. Las reglas tienen además copia (`reglas.bak.json`) e historial de los últimos 100 cambios (`reglas-historial.json`).

## Cómo procesa
1. **Lectura con estructura**: del PDF, Word o PowerPoint se conservan títulos (`## `), listas y tablas.
2. **Mapa**: Claude lee todo el material y lista secciones y conceptos.
3. **Resumen por secciones**: cada parte recibe el mapa completo y ejemplos reales de la materia elegida.
4. **Revisión**: segunda pasada que agrega lo importante que falte.
5. **Control de las reglas**: el programa pone los títulos donde dice la regla y Claude controla las demás una por una; avisa las que no se cumplieron o no se pueden cumplir.
6. **Aprendizaje**: compara lo que generó la app con lo que Verónica dejó; lo que se repite en 2 o más resúmenes se propone en la pantalla de inicio como regla, y ella decide (`aprendizaje.json`).
7. **Subir corregido**: compara el Word que se descargó con el que Verónica corrigió afuera (`public/comparar.js`), le muestra cada diferencia y las que confirma quedan como reglas.
8. **Panel de estilo**: compara el resultado con los números medidos en los resúmenes de Verónica.

## Archivos
- `server.js`: servidor (contraseña, llamadas a Claude en streaming, archivos estáticos).
- `prompt.txt`: reglas de estilo que recibe Claude.
- `examples.json`: pasajes reales de sus resúmenes, por materia, convertidos al formato de la app.
- `public/engine.js`: motor que arma la hoja y el .docx (escalera, conectores, marcas).
- `public/index.html`: la página.

## Pruebas

`npm test` (lectura y comparación de Word, y servidor).

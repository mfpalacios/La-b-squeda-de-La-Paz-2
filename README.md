# La Búsqueda de La Paz

Juego de aventura y acción en 3D para el navegador (iPad, móvil y PC), hecho con **Three.js r128**.

Un héroe recorre una isla mágica en busca de la Poción de La Paz, enfrentándose al ejército del hechicero **Malvor**.

## Cómo jugar

- **En línea:** sube este repositorio a GitHub y activa **GitHub Pages** (Settings → Pages → Branch: `main`, carpeta `/root`). El juego quedará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.
- **En tu equipo:** abre `index.html` en Safari, Chrome o Edge (necesita internet para cargar Three.js desde el CDN).

## Héroes

| Héroe | Clase |
|---|---|
| Aldric | Espadachín |
| Lyra | Arquera |
| Elandor | Mago |
| Grumok | Troll |
| Chelo | Guerrero del Hacha (se desbloquea al vencer a Malvor y a los 7 jefes del Pozo del Infierno) |

## Controles

- **Táctil:** joystick y botones en pantalla.
- **Teclado y ratón:** WASD para moverte, clic para atacar, clic derecho para el especial, Espacio para esquivar, F/G/V/B/N para las habilidades y U para la definitiva.
- **Mando:** Xbox, PlayStation o Switch.

Todos los controles se pueden personalizar por héroe en **Menú → Controles**.

## Estructura

```
index.html      ← el juego completo, listo para jugar (un solo archivo)
src/            ← código fuente por módulos
  00_head.html  ← HTML y estilos
  0*.js         ← módulos del juego (mundo, héroes, enemigos, combate, interfaz…)
  build.py      ← une los módulos en un solo HTML
```

Para volver a generar el juego: entra en `src/` y ejecuta `python3 build.py` (sobrescribe `index.html`).

## Créditos

Creado por **Emilio Paredes ("El Mago")** con la ayuda de Claude.

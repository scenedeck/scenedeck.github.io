# Scenario — presentación en vivo

Página estática (GitHub Pages) para presentar un HTML a varias personas al mismo tiempo.

## Cómo se usa
1. **Presentador:** abre la página, pon tu nombre, elige el color del puntero y carga tu `.html`.
2. Da clic en **Copiar link** y compártelo (`…/?room=xxxx`).
3. **Asistentes:** abren el link, escriben su nombre y entran.
4. Arriba se ve quién presenta y quién está conectado; abajo, la presentación.
5. Lo que haga el presentador se replica en todos: cambio de slide (teclado, botones, puntos),
   clics, scroll y el puntero como un círculo con glow del color elegido.

## Cómo funciona
- Sin servidor propio: conexión directa navegador a navegador (WebRTC) con [PeerJS](https://peerjs.com).
  El presentador es el "anfitrión" y envía el HTML completo a cada asistente al entrar.
- El link es el mismo cada vez en el mismo navegador; "Generar link nuevo" crea otro.
- Si el presentador recarga, los asistentes se reconectan solos.

## Requisitos del HTML
- Un solo archivo (CSS/JS dentro, o fuentes y librerías desde CDN). Las rutas relativas a
  imágenes u otros archivos no se cargan: incrústalas en base64.
- El cambio de slide se detecta solo en decks con `.slide.active`, `section.present` (reveal.js)
  o similares; en otros se reenvían las teclas del presentador.

## Limitaciones
- El presentador debe tener la página abierta todo el tiempo (si la cierra, se acaba la sesión).
- Algunas redes corporativas bloquean WebRTC sin servidor TURN; en ese caso un asistente se
  queda en "Esperando al presentador…".
- El HTML corre dentro de la página: carga solo presentaciones de confianza.

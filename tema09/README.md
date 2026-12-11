# Tarea 9 · Laboratorio de eventos

**Autor:** Samuel Palacios Olmo · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Esta carpeta contiene la práctica del laboratorio de eventos con `index.html`, `js/app.js`, la carpeta `capturas/` y este `README.md`. Para probarla bien, conviene abrirla con Live Server (**Go Live**) y tener abierta la consola del navegador (`F12`).

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Al cargar la página se muestra mi nombre en la barra superior, las seis cards maquetadas con Bootstrap y el ejercicio 6 sin preferencias guardadas inicialmente.

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

En el ejercicio 1, asignar `.onclick` dos veces sobrescribe el primer manejador y solo deja una línea, mientras que `addEventListener` acumula ambos manejadores y muestra dos; además, `{ once: true }` hace que el botón actúe solo en el primer clic y cambie su texto usando `e.currentTarget`. En el ejercicio 2, `e.key` indica el carácter o tecla lógica y `e.code` la tecla física del teclado, mientras que `e.preventDefault()` impide escribir caracteres que no sean cifras en `#soloCifras` sin bloquear teclas de control.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

Al pulsar en `interior` con captura activa y parada en `medio`, primero se recorren las fases de captura de fuera hacia dentro y luego el burbujeo hasta detenerse en `medio`; `e.target` es el elemento donde se originó el clic y `e.currentTarget` es la caja que escucha en cada paso. En el ejercicio 4, las ideas nuevas responden igual que las iniciales porque el evento `click` burbujea hasta `#ideas`, donde un único manejador detecta el `<li>` con `closest("li")` y comprueba si se pulsó `.btn-close`.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

Los campos que no cumplen el patrón se marcan como inválidos por no ajustarse al formato exigido (por ejemplo, letras o longitudes incorrectas). Los anclajes `^` y `$` obligan a que toda la cadena cumpla la expresión y no solo una parte, y en `match()` / `replace()` el modificador `g` permite encontrar y ocultar todos los teléfonos del texto en lugar de detenerse en el primero.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

Tras guardar el nombre y el tema oscuro y recargar la página en Live Server, `document.cookie` conserva los pares codificados con `encodeURIComponent()` y se decodifican al leerlos con `decodeURIComponent()`. Se guardan con `max-age` (en segundos), `path=/` y `SameSite=Lax`, y se borran reescribiéndolas con `max-age=0` y el mismo `path=/`.

## Reflexión

El burbujeo permite que un evento ocurrido en un elemento hijo suba por sus ancestros, lo que hace posible la delegación de eventos: poner un solo `addEventListener` en un contenedor padre ahorra memoria, simplifica el código y funciona automáticamente con elementos creados después con `createElement`. Aun así, validar en el cliente con expresiones regulares solo mejora la experiencia de usuario; nunca basta por sí solo porque el usuario puede modificar el código o enviar peticiones directas al servidor, por lo que siempre hay que validar también en backend. En una cookie conviene guardar preferencias no sensibles (como idioma o tema visual) o identificadores de sesión seguros, y nunca contraseñas en texto plano ni datos sensibles sin protección adecuada.

## Fuentes

- [MDN Web Docs - EventTarget.addEventListener()](https://developer.mozilla.org/es/docs/Web/API/EventTarget/addEventListener)
- [MDN Web Docs - Document.cookie](https://developer.mozilla.org/es/docs/Web/API/Document/cookie)
- [MDN Web Docs - Expresiones regulares](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Regular_expressions)

## Uso de IA

He utilizado un asistente de IA como apoyo para revisar el planteamiento de los ejercicios, resolver dudas de funcionamiento y redactar borradores de explicación. Después probé todo el código en el navegador con Live Server, comprobé la consola y ajusté las explicaciones para asegurarme de entender y poder defender cada parte en clase.
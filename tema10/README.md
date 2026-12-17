# Tarea 10 · Cafetería con patrones

**Autor:** Samuel Palacios Olmo · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Esta carpeta contiene la aplicación de la cafetería organizada con patrón MVC y módulos ES (`bebidas.js`, `pedido.js`, `vista.js` y `app.js`), aplicando Factoría, Decorador, Singleton y Observador. Para probarla hay que abrir `index.html` con Live Server en el navegador y tener abierta la consola del desarrollador (`F12`).

## Capturas

### a) Ejercicio 1: los módulos

<img src="capturas/a-modulos.png" alt="La cafetería con mi nombre y la consola con el error de crearBebida" width="600">

En la captura se ve la página con mi nombre y la consola tras ejecutar `crearBebida("cafe")`, mostrando el error `ReferenceError: crearBebida is not defined`. Esto ocurre porque `app.js` se carga como módulo ES (`type="module"`), lo que hace que tenga su propio ámbito de módulo y no exponga sus importaciones ni variables de forma global en `window`, por lo que no es accesible directamente desde la consola.

### b) Ejercicio 2: mi bebida y mi extra

<img src="capturas/b-especial.png" alt="La carta con mi bebida especial y mi extra, y un pedido con ellas" width="600">

En la captura aparecen en la carta la bebida **Especial Samuel** y el extra **Caramelo**, junto con un pedido que incluye la bebida especial y otra con caramelo. **Especial Samuel** cuesta **1,60 €** (1,00 € base más 0,60 € por las 6 letras de mi primer nombre, a 0,10 € por letra), y con el extra de caramelo (+0,30 €) pasa a costar **1,90 €**.

### c) Ejercicio 3: el pedido avisa

<img src="capturas/c-firma.png" alt="El pedido después de quitar una bebida, con mi firma y el registro" width="600">

En la captura se ve el estado del pedido tras pulsar el botón `×` para quitar una bebida: al cambiar el modelo, el pedido ha notificado a sus observadores (`pintarPedido`, `pintarContador`, `anotar` y `firmar`), actualizando la lista de bebidas y el total, el contador de bebidas, una nueva entrada en el registro de avisos y la firma con el número actualizado de bebidas.

## Uso de IA

Se ha utilizado Gemini como apoyo para revisar los enunciados, resolver los `TODO` de los archivos de la plantilla y redactar las explicaciones de este `README.md`. Después he revisado el código y las respuestas, comprobando el funcionamiento en el navegador con Live Server y realizando yo mismo las capturas y subí el trabajo entero al repositorio.

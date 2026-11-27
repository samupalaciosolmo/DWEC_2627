# Tarea 8 · Formulario de inscripción (DWEC)

**Alumno:** Samuel Palacios Olmo · **Módulo:** Desarrollo Web en Entorno Cliente (2.º DAW, Davante) · **Profesor:** Diego Rodero Pulido.

En esta práctica he maquetado con Bootstrap 5 y validado con JavaScript el formulario de inscripción a las **Jornadas de Desarrollo Web 2026**, junto con la página `recibido.html` para inspeccionar los datos enviados por `GET`.

## Validación HTML5 y prueba quitando `required` (Ejercicio 2.3)

Al eliminar el atributo `required` de un campo obligatorio desde las herramientas del navegador (F12) y dejarlo vacío, el navegador no impide el envío solo por esa regla porque ya no existe en el DOM. Esto demuestra por qué **la validación en el servidor es imprescindible**: el cliente puede modificarse desde el navegador o enviarse peticiones directas saltándose el frontend, por lo que el servidor debe validar siempre todos los datos.

## Envío por `GET` y URL (Ejercicio 3.3)

Al enviar por `GET`, los campos con `name` viajan en la cadena de consulta (`?nombre=...&email=...`) dentro de la URL. El campo **Repite el correo** (`#email2`) no llega en la URL porque no tiene atributo `name` (su validación se resuelve en el cliente). Nunca debe enviarse una contraseña por `GET` porque queda expuesta en la barra de direcciones, el historial, los logs del servidor y cabeceras como `Referer`.

## Capturas

![Página recién cargada con nombre visible](capturas/a-pagina.png)
Formulario inicial con Bootstrap, mi nombre visible y los valores iniciales del contador y el rango.

![Mensaje nativo del navegador antes de novalidate](capturas/b-ej2-navegador.png)
Aviso nativo del navegador al intentar enviar con un campo inválido antes de usar `novalidate`.

![Página recibido.html con barra de direcciones](capturas/c-ej3-recibido.png)
Página `recibido.html` mostrando la query string y la tabla generada con `URLSearchParams`.

![Cuatro errores distintos junto a sus campos](capturas/d-ej4-errores.png)
Mensajes de error mostrados bajo varios campos tras validar con JavaScript sin `alert()`.

![Contador, nivel, correos distintos y resumen FormData](capturas/e-ej5-ej6.png)
Contador de caracteres, valor del nivel, error de correos distintos y tabla de `FormData`.

## Reflexión

Validar con JavaScript en vez de depender únicamente del navegador permite mostrar errores claros junto a cada campo con Bootstrap, enfocar el primer campo inválido, comprobar reglas como que ambos correos coincidan y actualizar el contador, el nivel y el resumen con `FormData` sin recargar la página. Aun así, la validación en el cliente nunca sustituye a la del servidor. Si el manejador de `submit` es una función flecha (`=>`), no tiene `this` propio y toma el del entorno exterior (`window`), por lo que el formulario se obtiene con `e.target`.

## Fuentes y uso de IA

- Documentación de MDN (`Constraint validation`, `URLSearchParams`, `FormData`, funciones flecha) y Bootstrap 5.
- **Uso de IA:** Utilicé Gemini para orientarme en la estructura del código, repasar requisitos de la guía y redactar este `README.md`, probando y revisando cada parte en el navegador para prepararlo para la defensa en clase.
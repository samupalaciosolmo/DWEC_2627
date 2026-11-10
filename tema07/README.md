# Tarea 7 · Funciones, flechas y clases

**Autor:** Samuel Palacios Olmo · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Carpeta `tema07` con el desarrollo de la práctica de JavaScript centrada en funciones reutilizables, formas modernas (funciones flecha, closures y clases) y objetos del lenguaje (String, Math y Date). Para visualizar el proyecto, se abre la carpeta en VS Code, se ejecuta mediante **Go Live** con la consola del navegador abierta (F12) para comprobar los rastros de ejecución (`console.log`).

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Vista general de la página web al cargarla por primera vez, mostrando el nombre del autor en la barra de navegación y en el pie de página, junto a los dos alumnos de partida inicializados con sus notas y medias correspondientes.

### b) Ejercicios 1 y 2: el precio y las películas

<img src="capturas/b-ej1-ej2.png" alt="El desglose del precio y una lista de películas" width="600">

Resultado del cálculo del precio final tras aplicar la base, el IVA y un porcentaje de descuento mediante `calcularPrecio()`, junto al filtrado de películas de más de 2 horas ejecutado mediante un callback de flecha.

### c) Ejercicios 3 y 4: tu callback y los contadores

![El resultado de transformar y los dos contadores](capturas/c-ej3-ej4.png)

Demostración de la función `transformar()` recorriendo el array original mediante un bucle `for...of` sin alterar el original, y visualización del incremento independiente de los dos contadores gestionados mediante closures.

### d) Ejercicio 5: los alumnos

![Las tarjetas de los alumnos](capturas/d-ej5-clases.png)

Listado con cuatro alumnos añadidos dinámicamente desde el formulario, discriminando automáticamente entre objetos de la clase `Alumno` y de la clase hija `AlumnoFCT` según se indique la empresa de prácticas.

### e) Ejercicio 6: fechas y textos

![Los días que faltan para una fecha y unas iniciales](capturas/e-ej6-fechas-textos.png)

Cálculo de los días restantes hasta la fecha de Navidad (25/12/2026) redondeados con `Math.round()` tras normalizar la medianoche, y generación de las iniciales en mayúsculas a partir de un nombre completo con espacios dobles junto al identificador de usuario aleatorio.

## Reflexión

Al pasar un callback de `function` a función flecha, la sintaxis se simplifica notablemente al omitir la palabra clave `function`. El uso de `return` y las llaves solo es obligatorio si el cuerpo de la función requiere varias líneas de código; si consta de una sola expresión, se pueden omitir de forma implícita. Por otro lado, un método dentro de una clase no debe escribirse nunca como función flecha corta (utilizando la forma estándar `metodo() {}`), ya que las flechas heredan el valor de `this` del contexto léxico exterior en lugar de apuntar a la propia instancia de la clase, lo que rompería el acceso a las propiedades internas del objeto como `this.nombre` o `this.notas`.

## Fuentes

- [Documentación de JavaScript en MDN Web Docs](https://developer.mozilla.org/es/docs/Web/JavaScript)
- [Guía de Bootstrap 5.3](https://getbootstrap.com/docs/5.3/getting-started/introduction/)

## Uso de IA

Se ha empleado asistencia de Inteligencia Artificial para la estructuración lógica de los algoritmos de transformación de arrays mediante bucles `for...of`, la validación de closures y la redacción final de las explicaciones del README. Tras obtener las respuestas, se ha revisado, adaptado y probado todo el código en el entorno de desarrollo local para asegurar el cumplimiento estricto de los requisitos de la práctica.
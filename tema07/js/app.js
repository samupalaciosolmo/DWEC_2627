/*
  Tarea 7 · DWEC · Samuel Palacios Olmo
  Funciones, flechas y clases.

  Cómo usar esta plantilla:
  · Hay una función por botón. Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · La regla de este tema:
      - declaración, function nombre() { ... }, para las funciones con nombre, como las de los botones;
      - FLECHA para todos los callbacks: forEach, map, filter, sort, reduce, find, some...;
      - nunca una flecha como método: en las clases, la forma corta media() { ... }.
  · Los resultados se pintan en la página como en los temas 5 y 6: createElement, textContent, classList y append.
  · Cada función deja también su rastro en la consola con console.log().
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
*/

console.log("app.js cargado");


// ============================================================
// Ayuda: pinta una lista de textos en un <ul class="list-group">
// (ya está hecha, y su forEach ya lleva una flecha: es el modelo)
// ============================================================

function pintarLista(selector, textos) {
  const lista = document.querySelector(selector);
  lista.textContent = "";

  textos.forEach((texto) => {
    const li = document.createElement("li");
    li.classList.add("list-group-item");
    li.textContent = texto;
    lista.append(li);
  });
}


// ============================================================
// Ejercicio 1 · Precio final
// ============================================================

function calcularPrecio(base, iva = 21, descuento = 0) {
  let precioConDescuento = base - (base * (descuento / 100));
  return precioConDescuento + (precioConDescuento * (iva / 100));
}

// Ya está hecha: 74.8 → "74.80 €"
function formatearEuros(cantidad) {
  return cantidad.toFixed(2) + " €";
}

function mostrarPrecio() {
  const baseInput = document.querySelector("#base");
  const ivaSelect = document.querySelector("#iva");
  const descuentoInput = document.querySelector("#descuento");
  const error1 = document.querySelector("#error1");
  const salida1 = document.querySelector("#salida1");

  error1.textContent = "";
  error1.classList.add("d-none");
  salida1.textContent = "";

  let base = Number(baseInput.value);
  let iva = Number(ivaSelect.value);
  let descuentoTexto = descuentoInput.value.trim();

  if (isNaN(base) || base <= 0) {
    error1.textContent = "Error: La base debe ser un número mayor que 0.";
    error1.classList.remove("d-none");
    console.log("Ejercicio 1: Error en la base");
    return;
  }

  let precioFinal;
  let desglose = [`Precio sin IVA: ${formatearEuros(base)}`];

  if (descuentoTexto === "") {
    precioFinal = calcularPrecio(base, iva);
  } else {
    let descuento = Number(descuentoTexto);
    if (isNaN(descuento) || descuento < 0 || descuento > 100) {
      error1.textContent = "Error: El descuento debe estar entre 0 y 100.";
      error1.classList.remove("d-none");
      console.log("Ejercicio 1: Error en el descuento");
      return;
    }
    precioFinal = calcularPrecio(base, iva, descuento);
    desglose.push(`Descuento: ${descuento} %`);
  }

  desglose.push(`IVA: ${iva} %`);
  desglose.push(`Precio final: ${formatearEuros(precioFinal)}`);

  pintarLista("#salida1", desglose);
  console.log("Ejercicio 1: precio final →", precioFinal);
}


// ============================================================
// Ejercicio 2 · Películas: de function a flecha
// ============================================================

const peliculas = [
  { titulo: "El laberinto del fauno", anio: 2006, duracion: 118 },
  { titulo: "Coco", anio: 2017, duracion: 105 },
  { titulo: "Interstellar", anio: 2014, duracion: 169 },
  { titulo: "Regreso al futuro", anio: 1985, duracion: 116 },
  { titulo: "Parásitos", anio: 2019, duracion: 132 },
  { titulo: "Toy Story", anio: 1995, duracion: 81 }
];

// Ya está hecha: una película como texto, «Coco (2017) · 105 min»
function comoTexto(pelicula) {
  return `${pelicula.titulo} (${pelicula.anio}) · ${pelicula.duracion} min`;
}

function verTitulos() {
  const titulos = peliculas.map((pelicula) => pelicula.titulo);
  pintarLista("#salida2", titulos);
  document.querySelector("#mensaje2").textContent = `${titulos.length} títulos.`;
  console.log("Ejercicio 2: map →", titulos);
}

function verLargas() {
  const largas = peliculas.filter((pelicula) => pelicula.duracion > 120);
  pintarLista("#salida2", largas.map(comoTexto));   
  document.querySelector("#mensaje2").textContent = `${largas.length} películas duran más de 2 horas.`;
  console.log("Ejercicio 2: filter →", largas);
}

function ordenarPorAnio() {
  const ordenadas = [...peliculas].sort((a, b) => a.anio - b.anio);
  pintarLista("#salida2", ordenadas.map(comoTexto));
  document.querySelector("#mensaje2").textContent = "De la más antigua a la más reciente.";
  console.log("Ejercicio 2: sort →", ordenadas);
}

function verDuracionTotal() {
  const minutos = peliculas.reduce((total, pelicula) => total + pelicula.duracion, 0);
  pintarLista("#salida2", [`${minutos} minutos de películas`]);
  document.querySelector("#mensaje2").textContent = "La suma de las seis duraciones.";
  console.log("Ejercicio 2: reduce →", minutos);
}

function buscarAntigua() {
  const salida = document.querySelector("#salida2");
  salida.textContent = "";
  const mensaje = document.querySelector("#mensaje2");

  const antigua = peliculas.find((pelicula) => pelicula.anio < 1990);

  if (antigua === undefined) {
    mensaje.textContent = "No hay ninguna película anterior a 1990.";
  } else {
    mensaje.textContent = `Primera película anterior a 1990 encontrada.`;
    pintarLista("#salida2", [comoTexto(antigua)]);
  }
  console.log("Ejercicio 2: find →", antigua);
}


// ============================================================
// Ejercicio 3 · Tu propio callback
// ============================================================

const numeros = [3, -1, 4, -1, 5, 9];
document.querySelector("#numeros3").textContent = `const numeros = [${numeros.join(", ")}];`;

function transformar(lista, operacion) {
  const nuevoArray = [];
  for (const elemento of lista) {
    nuevoArray.push(operacion(elemento));
  }
  return nuevoArray;
}

// Ya está hecha: escribe en #salida3 tu resultado, el de map y numeros
function mostrar3(nombre, resultado, conMap) {
  const salida = document.querySelector("#salida3");
  salida.textContent = "";
  const lineas = [
    `${nombre} → [${resultado.join(", ")}]`,
    `con map → [${conMap.join(", ")}]`,
    `numeros → [${numeros.join(", ")}] (no cambia)`
  ];
  lineas.forEach((linea) => {
    const p = document.createElement("p");
    p.classList.add("mb-1");
    p.textContent = linea;
    salida.append(p);
  });
}

function verDobles() {
  const resultado = transformar(numeros, (n) => n * 2);
  mostrar3("dobles", resultado, numeros.map((n) => n * 2));
  console.log("Ejercicio 3: dobles →", resultado);
}

function verCuadrados() {
  const resultado = transformar(numeros, (n) => n ** 2);
  mostrar3("cuadrados", resultado, numeros.map((n) => n ** 2));
  console.log("Ejercicio 3: cuadrados →", resultado);
}

function verAbsolutos() {
  const resultado = transformar(numeros, Math.abs);
  mostrar3("absolutos", resultado, numeros.map(Math.abs));
  console.log("Ejercicio 3: absolutos →", resultado);
}


// ============================================================
// Ejercicio 4 · Dos contadores con closure
// ============================================================

function crearContador(paso = 1) {
  let cuenta = 0;
  return () => {
    cuenta += paso;
    return cuenta;
  };
}

const contarDeUno = crearContador();
const contarDeCinco = crearContador(5);

function sumarUno() {
  const valor = contarDeUno();
  document.querySelector("#cuenta1").textContent = valor;
  console.log("Ejercicio 4: de 1 en 1 →", valor);
}

function sumarCinco() {
  const valor = contarDeCinco();
  document.querySelector("#cuenta5").textContent = valor;
  console.log("Ejercicio 4: de 5 en 5 →", valor);
}


// ============================================================
// Ejercicio 5 · Clases
// ============================================================

class Alumno {
  constructor(nombre, curso) {
    this.nombre = nombre;
    this.curso = curso;
    this.notas = [];
  }

  anadirNota(nota) {
    if (Number.isNaN(nota) || nota < 0 || nota > 10) {
      return false;
    }
    this.notas.push(nota);
    return true;
  }

  media() {
    if (this.notas.length === 0) return 0;
    const suma = this.notas.reduce((total, nota) => total + nota, 0);
    return suma / this.notas.length;
  }

  presentarse() {
    return `${this.nombre}, de ${this.curso}`;
  }
}

class AlumnoFCT extends Alumno {
  constructor(nombre, curso, empresa) {
    super(nombre, curso);
    this.empresa = empresa;
  }

  presentarse() {
    return `${super.presentarse()}, en prácticas en ${this.empresa}`;
  }
}

const alumnos = [];

// Alumnos de partida requeridos
const alumnoEjemplo1 = new Alumno("Lucía Martín", "2.º DAW");
alumnoEjemplo1.anadirNota(8);
alumnoEjemplo1.anadirNota(9.5);
alumnos.push(alumnoEjemplo1);

const alumnoEjemplo2 = new AlumnoFCT("Marcos Ruiz", "2.º DAW", "TecnoSur");
alumnoEjemplo2.anadirNota(7);
alumnoEjemplo2.anadirNota(8);
alumnos.push(alumnoEjemplo2);

// Ya está hecha: pinta una tarjeta por alumno en #listaAlumnos y actualiza #totalAlumnos
function pintarAlumnos() {
  const contenedor = document.querySelector("#listaAlumnos");
  contenedor.textContent = "";

  alumnos.forEach((alumno) => {
    const columna = document.createElement("div");
    columna.classList.add("col-12", "col-md-6", "col-xl-4");

    const tarjeta = document.createElement("div");
    tarjeta.classList.add("border", "rounded", "p-2", "h-100");

    const frase = document.createElement("p");
    frase.classList.add("mb-1");
    frase.textContent = alumno.presentarse();

    const media = document.createElement("span");
    media.classList.add("badge", "me-1");
    if (alumno.notas.length === 0) {
      media.classList.add("text-bg-secondary");
      media.textContent = "Sin notas";
    } else {
      media.classList.add(alumno.media() >= 5 ? "text-bg-success" : "text-bg-danger");
      media.textContent = `Media ${alumno.media().toFixed(2)}`;
    }

    tarjeta.append(frase, media);

    if (alumno instanceof AlumnoFCT) {
      const fct = document.createElement("span");
      fct.classList.add("badge", "text-bg-info");
      fct.textContent = "FCT";
      tarjeta.append(fct);
    }

    columna.append(tarjeta);
    contenedor.append(columna);
  });

  document.querySelector("#totalAlumnos").textContent = alumnos.length;
}

function crearAlumno() {
  const nombreInput = document.querySelector("#nombre5");
  const cursoSelect = document.querySelector("#curso5");
  const empresaInput = document.querySelector("#empresa5");
  const notasInput = document.querySelector("#notas5");
  const error5 = document.querySelector("#error5");

  error5.textContent = "";
  error5.classList.add("d-none");

  const nombre = nombreInput.value.trim();
  const curso = cursoSelect.value;
  const empresa = empresaInput.value.trim();
  const notasTexto = notasInput.value.trim();

  if (nombre === "") {
    error5.textContent = "Error: El nombre no puede estar vacío.";
    error5.classList.remove("d-none");
    return;
  }

  let nuevoAlumno;
  if (empresa === "") {
    nuevoAlumno = new Alumno(nombre, curso);
  } else {
    nuevoAlumno = new AlumnoFCT(nombre, curso, empresa);
  }

  if (notasTexto !== "") {
    const notasArray = notasTexto.split(",").map((texto) => Number(texto.trim()));
    const hayInvalida = notasArray.some((nota) => Number.isNaN(nota) || nota < 0 || nota > 10);

    if (hayInvalida) {
      error5.textContent = "Error: Alguna nota no es válida (debe ser de 0 a 10).";
      error5.classList.remove("d-none");
      return;
    }

    notasArray.forEach((nota) => nuevoAlumno.anadirNota(nota));
  }

  alumnos.push(nuevoAlumno);
  
  nombreInput.value = "";
  empresaInput.value = "";
  notasInput.value = "";

  pintarAlumnos();
  console.log("Ejercicio 5: Alumno creado con éxito", nuevoAlumno);
}

pintarAlumnos();


// ============================================================
// Ejercicio 6 · Fechas y textos
// ============================================================

function diasHasta(fecha) {
  let hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  let destino = new Date(fecha);
  destino.setHours(0, 0, 0, 0);

  let diferenciaMilisegundos = destino - hoy;
  let diasMilisegundos = 1000 * 60 * 60 * 24;
  return Math.round(diferenciaMilisegundos / diasMilisegundos);
}

function mostrarDias() {
  const valor = document.querySelector("#fecha6").value;        
  const salida = document.querySelector("#salida6a");

  if (valor === "") {
    salida.textContent = "Elige una fecha.";
    return;
  }

  const [anio, mes, dia] = valor.split("-").map(Number);
  const fecha = new Date(anio, mes - 1, dia);
  const dias = diasHasta(fecha);

  const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const fechaFormateada = fecha.toLocaleDateString("es-ES", opciones);

  let texto = "";
  if (dias > 0) {
    texto = `Faltan ${dias} días: será ${fechaFormateada}.`;
  } else if (dias === 0) {
    texto = "Es hoy...";
  } else {
    texto = `Fue hace ${Math.abs(dias)} días (${fechaFormateada}).`;
  }

  salida.textContent = texto;
  console.log("Ejercicio 6 (fechas) →", texto);
}

function iniciales(nombreCompleto) {
  return nombreCompleto
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((palabra) => palabra[0].toUpperCase())
    .join("");
}

function crearUsuario(nombreCompleto) {
  const inics = iniciales(nombreCompleto).toLowerCase();
  const aleatorio = Math.floor(Math.random() * 1000).toString().padStart(3, "0");
  return inics + aleatorio;
}

function mostrarIniciales() {
  const inputNombre = document.querySelector("#nombre6");
  const salida = document.querySelector("#salida6b");
  salida.textContent = "";

  const nombreCompleto = inputNombre.value.trim();

  if (nombreCompleto === "") {
    salida.textContent = "Introduce un nombre completo.";
    return;
  }

  const resIniciales = iniciales(nombreCompleto);
  const resUsuario = crearUsuario(nombreCompleto);

  salida.textContent = `Iniciales: ${resIniciales} · usuario: ${resUsuario}`;
  console.log("Ejercicio 6 (textos) →", salida.textContent);
}
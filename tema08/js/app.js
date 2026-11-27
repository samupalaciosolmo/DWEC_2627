/*
  Tarea 8 · DWEC · Samuel Palacios Olmo
  Formulario de inscripción.

  Cómo usar esta plantilla:
  · Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los ejercicios 1 a 3 son HTML: el formulario se valida y se envía solo, sin JavaScript.
  · Desde el ejercicio 4, la validación la haces tú: añade novalidate al <form>.
  · Los errores se escriben debajo de cada campo con mostrarError(); nada de alert().
  · Como en el tema 7: flechas en los callbacks. Dentro de ellos, this NO es el formulario:
    usa e.target o la constante form.
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
*/

console.log("app.js cargado");

const form = document.querySelector("#inscripcion");


// ============================================================
// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">
// ============================================================

// Ya está hecha: es el modelo
function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");                         // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");                            // visible también en los radio
}

function quitarError(campo) {
  if (campo.type === "radio") {
    const grupoRadios = form.querySelectorAll(`[name="${campo.name}"]`);
    grupoRadios.forEach((radio) => {
      radio.classList.remove("is-invalid");
    });
  } else {
    campo.classList.remove("is-invalid");
  }

  const contenedor = campo.closest(".mb-3");
  const aviso = contenedor ? contenedor.querySelector(".invalid-feedback") : null;
  if (aviso) {
    aviso.textContent = "";
    aviso.classList.remove("d-block");
  }
}


// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

// El texto de cada campo obligatorio cuando está vacío. La clave es el name (o el id, si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo electrónico.",
  email2: "Repite tu correo electrónico.",
  nacimiento: "Indica tu fecha de nacimiento.",
  modalidad: "Selecciona una modalidad.",
  taller: "Elige un taller de la tarde.",
  condiciones: "Debes aceptar las condiciones para inscribirte."
};

function mensajeDe(campo) {
  const validez = campo.validity;

  if (validez.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id] || "Este campo es obligatorio.";
  }
  if (validez.typeMismatch) {
    return campo.type === "email"
      ? "Escribe una dirección de correo válida."
      : (campo.title || "El formato no es válido.");
  }
  if (validez.tooShort) {
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }
  if (validez.patternMismatch || validez.rangeUnderflow || validez.rangeOverflow) {
    return campo.title || "El valor no cumple las condiciones indicadas.";
  }
  if (validez.customError) {
    return campo.validationMessage;
  }

  return campo.validationMessage || "Revisa este campo.";
}


// ============================================================
// Ejercicio 4 · La validación al enviar
// ============================================================

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Validando formulario...");

  comprobarCorreos();

  const campos = e.target.querySelectorAll("input, select, textarea");
  let primerError = null;

  campos.forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));
      if (primerError === null) {
        primerError = campo;
      }
    }
  });

  if (primerError !== null) {
    primerError.focus();
    console.log("Hay errores. Foco en:", primerError.id || primerError.name);
    return;
  }

  console.log("Todo correcto. Enviando formulario...");
  e.target.submit();
});


// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

const campoEmail = form.querySelector("#email");
const campoEmail2 = form.querySelector("#email2");
const campoComentarios = form.querySelector("#comentarios");
const contadorComentarios = form.querySelector("#contador");
const campoNivel = form.querySelector("#nivel");
const salidaNivel = form.querySelector("#valorNivel");

// Contador de caracteres del textarea
campoComentarios.addEventListener("input", (e) => {
  contadorComentarios.textContent = `${e.target.value.length} de ${e.target.maxLength || 200} caracteres`;
  console.log("Longitud comentarios:", e.target.value.length);
});

// Valor actual del rango en su <output>
campoNivel.addEventListener("input", (e) => {
  salidaNivel.textContent = e.target.value;
  console.log("Nivel de JS:", e.target.value);
});

// Comprobar que los dos correos coinciden
const comprobarCorreos = () => {
  if (campoEmail2.value !== "" && campoEmail.value !== campoEmail2.value) {
    campoEmail2.setCustomValidity("Los dos correos no coinciden.");
  } else {
    campoEmail2.setCustomValidity("");
  }
  console.log("Comprobación correos válida:", campoEmail2.validity.valid);
};

campoEmail.addEventListener("input", () => {
  comprobarCorreos();
});

campoEmail2.addEventListener("input", () => {
  comprobarCorreos();
});

// Quitar error en cuanto se corrige cada campo
const todosLosCampos = form.querySelectorAll("input, select, textarea");
todosLosCampos.forEach((campo) => {
  campo.addEventListener("input", (e) => {
    if (e.target.checkValidity()) {
      quitarError(e.target);
    }
  });
});

// Resetear errores, contador y nivel al borrar el formulario
form.addEventListener("reset", () => {
  setTimeout(() => {
    todosLosCampos.forEach((campo) => {
      campo.setCustomValidity("");
      quitarError(campo);
    });
    contadorComentarios.textContent = "0 de 200 caracteres";
    salidaNivel.textContent = "5";
    console.log("Formulario reseteado.");
  }, 0);
});


// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================

const btnResumen = document.querySelector("#verResumen");
const avisoResumen = document.querySelector("#avisoResumen");
const listaResumen = document.querySelector("#resumen");

btnResumen.addEventListener("click", () => {
  const datos = new FormData(form);
  listaResumen.textContent = "";
  let cantidad = 0;

  for (const [campo, valor] of datos) {
    cantidad += 1;
    const item = document.createElement("li");
    item.className = "list-group-item";
    const textoValor = valor === "" ? "(vacío)" : valor;
    item.textContent = `${campo}: ${textoValor}`;
    listaResumen.appendChild(item);
  }

  avisoResumen.textContent = `Hay ${cantidad} datos. "Repite el correo" no aparece porque no tiene atributo name.`;
  console.log("Resumen generado con", cantidad, "campos.");
});
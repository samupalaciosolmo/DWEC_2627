/*
  Tarea 8 · DWEC · Samuel Palacios Olmo
  recibido.html: lee lo que ha llegado por GET y lo pinta en la tabla.
  En una web real esto lo haría el servidor; aquí lo hacemos en el navegador para verlo.
*/

console.log("recibido.js cargado");

// location.search es la parte de la URL desde el ?, por ejemplo "?nombre=Luc%C3%ADa&taller=html"
console.log("Ha llegado:", location.search);

// URLSearchParams la separa en pares nombre → valor y decodifica las tildes y los espacios.
// El modelo: un dato suelto, por su name
const parametros = new URLSearchParams(location.search);
console.log("nombre =", parametros.get("nombre"));

const consultaEl = document.querySelector("#consulta");
const datosBody = document.querySelector("#datos");
const avisoVacio = document.querySelector("#avisoVacio");

// Escribe location.search en #consulta (o «(nada)» si está vacío)
const cadenaConsulta = location.search;
consultaEl.textContent = cadenaConsulta !== "" ? cadenaConsulta : "(nada)";

// Recorre los parámetros con for (const [campo, valor] of parametros) y añade una fila a #datos
let totalCampos = 0;

for (const [campo, valor] of parametros) {
  totalCampos += 1;

  const fila = document.createElement("tr");
  const cabecera = document.createElement("th");
  const celdaValor = document.createElement("td");

  cabecera.scope = "row";
  cabecera.textContent = campo;
  celdaValor.textContent = valor;

  fila.appendChild(cabecera);
  fila.appendChild(celdaValor);
  datosBody.appendChild(fila);
}

// Si no ha llegado ningún dato, muestra un aviso en la página
if (totalCampos === 0) {
  avisoVacio.textContent = "No ha llegado ningún dato por GET en la URL.";
  avisoVacio.classList.remove("d-none");
  console.log("No se recibieron datos en location.search.");
} else {
  console.log("Total de parámetros recibidos:", totalCampos);
}
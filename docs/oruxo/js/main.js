/* ==============================================================
   OruXo — pequeño script de la web
   Hace solo dos cosas:
   1) Al pulsar «Reservar» en un bolso, deja ese modelo ya elegido
      en el formulario de la lista de espera.
   2) Al enviar el formulario, NO manda ni guarda ningún dato:
      solo muestra un aviso de que es un proyecto académico.
   ============================================================== */


/* ---------- 1. Botones «Reservar» ---------- */
// Buscamos los enlaces «Reservar»: son los enlaces (<a>) con el dato
// «data-modelo». Ojo: solo enlaces, porque las galerías también llevan
// «data-modelo» y, si no, al tocar una foto se borraba el modelo elegido.
document.querySelectorAll("a[data-modelo]").forEach(function (boton) {
  boton.addEventListener("click", function () {
    // Elegimos el modelo en el desplegable del formulario
    document.getElementById("modelo").value = boton.dataset.modelo;
    // (El salto hasta el formulario lo hace el propio enlace #formulario)
  });
});


/* ---------- 2. Formulario de demostración ---------- */
var formulario = document.getElementById("formulario");
var estado = document.getElementById("formulario-estado");

formulario.addEventListener("submit", function (evento) {
  // Evitamos que el navegador envíe el formulario o cambie de página
  evento.preventDefault();
  // Vaciamos los campos y mostramos el aviso
  formulario.reset();
  estado.textContent = "OruXo es un proyecto académico: esta lista no recoge datos.";
});

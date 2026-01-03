document.getElementById("citaForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let nombre = document.getElementById("nombre").value;
  let servicio = document.getElementById("servicio").value;
  let fecha = document.getElementById("fecha").value;
  let hora = document.getElementById("hora").value;

  let telefono = "18294635095";

  let mensaje =
    "Hola, quiero apartar una cita 💈%0A" +
    "Nombre: " + nombre + "%0A" +
    "Servicio: " + servicio + "%0A" +
    "Fecha: " + fecha + "%0A" +
    "Hora: " + hora;

  let url = "https://wa.me/" + telefono + "?text=" + mensaje;
  window.open(url, "_blank");
});
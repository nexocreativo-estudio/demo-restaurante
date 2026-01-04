function irMenu() {
  window.location.href = "menu.html";
}

function pedir(producto) {
  const numero = "573000000000"; // WhatsApp demo
  const mensaje = `Hola, quiero pedir: ${producto}`;
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}

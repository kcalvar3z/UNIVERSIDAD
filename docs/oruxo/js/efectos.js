/* ==============================================================
   OruXo — efectos de movimiento (va junto a css/efectos.css)
   Hace cuatro cosas:
   1) Mete cada foto en un «marco» para que se despliegue al
      aparecer en pantalla.
   2) Marca los textos que deben aparecer suavemente al bajar.
   3) Esconde la cabecera al bajar y la enseña al subir.
   4) Mueve un poco la foto grande del Ulla al hacer scroll
      (paralaje).
   Si algo falla, la web sigue viéndose entera: los estilos de
   animación solo se activan cuando este archivo funciona.
   ============================================================== */

(function () {
  // Si el navegador es muy antiguo, no animamos nada
  if (!("IntersectionObserver" in window)) return;

  // ¿La persona ha pedido «reducir movimiento»?
  var sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Activamos los estilos de efectos.css
  document.documentElement.classList.add("ox-js");


  /* ---------- 1. Fotos: las metemos en un marco ---------- */
  var fotos = document.querySelectorAll(
    ".portada__imagen img, .producto__imagen, .banda > img, .material__imagen"
  );
  fotos.forEach(function (foto) {
    var marco = document.createElement("div");
    marco.className = "ox-marco";
    foto.parentNode.insertBefore(marco, foto);
    marco.appendChild(foto);
  });


  /* ---------- 2. Textos que aparecen al bajar ---------- */
  // Bloques sueltos
  var bloques = document.querySelectorAll(
    ".portada__intro, .portada .botones, .portada .etiqueta," +
    ".seccion__cabecera > *, .producto__cuerpo, .cuidados, .banda__texto," +
    ".material__texto > p, .material__texto > h3, .preventa__texto > p," +
    ".preventa__texto > h2, .preventa__subtitulo, .formulario," +
    ".contacto > .etiqueta, .contacto > h2, .contacto > .seccion__intro," +
    ".contacto > .nota, .pie p, .pie__logo"
  );
  bloques.forEach(function (el) { el.classList.add("ox-aparece"); });

  // Listas: cada elemento sale un poco después que el anterior
  document.querySelectorAll(".recorrido, .fechas, .ventajas, .redes").forEach(function (lista) {
    Array.prototype.forEach.call(lista.children, function (el, i) {
      el.classList.add("ox-aparece");
      el.style.setProperty("--ox-retraso", (i * 0.12) + "s");
    });
  });

  // Las dos fichas de producto también salen una tras otra
  document.querySelectorAll(".producto").forEach(function (producto, i) {
    producto.querySelectorAll(".ox-marco, .producto__cuerpo").forEach(function (el) {
      el.style.setProperty("--ox-retraso", (i * 0.15) + "s");
    });
  });

  // El vigilante: cuando un elemento entra en pantalla, lo mostramos
  var vigilante = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("ox-visible");
        vigilante.unobserve(entrada.target);   // solo una vez
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

  document.querySelectorAll(".ox-marco, .ox-aparece").forEach(function (el) {
    vigilante.observe(el);
  });


  /* ---------- 3 y 4. Cabecera y paralaje al hacer scroll ---------- */
  var cabecera = document.querySelector(".cabecera");
  var fotoBanda = document.querySelector(".banda .ox-marco img");
  var ultimaPosicion = window.scrollY;
  var pendiente = false;

  function alHacerScroll() {
    var y = window.scrollY;

    // Cabecera: se esconde al bajar (pasados 140 px) y vuelve al subir
    if (cabecera) {
      if (y > 140 && y > ultimaPosicion + 4) cabecera.classList.add("ox-oculta");
      else if (y < ultimaPosicion - 4 || y <= 140) cabecera.classList.remove("ox-oculta");
      cabecera.classList.toggle("ox-con-sombra", y > 10);
    }

    // Paralaje: la foto de la banda se mueve más despacio que la página
    if (fotoBanda && !sinMovimiento) {
      var caja = fotoBanda.parentNode.getBoundingClientRect();
      var centro = caja.top + caja.height / 2 - window.innerHeight / 2;
      var desplazamiento = Math.max(-40, Math.min(40, centro * -0.08));
      fotoBanda.style.setProperty("--ox-paralaje", desplazamiento.toFixed(1) + "px");
    }

    ultimaPosicion = y;
    pendiente = false;
  }

  window.addEventListener("scroll", function () {
    // Agrupamos los cálculos para que el scroll vaya fluido
    if (!pendiente) {
      pendiente = true;
      window.requestAnimationFrame(alHacerScroll);
    }
  }, { passive: true });

  alHacerScroll();
})();

/* ==============================================================
   OruXo — galería de las fichas (va junto a css/galeria.css)
   Hace tres cosas:
   1) Comprueba qué fotos existen y enseña solo sus miniaturas.
      Al tocar una miniatura, cambia la foto grande.
   2) Los botones de color enseñan la primera foto de ese color.
   3) El visor a pantalla completa: pasar fotos (dedo, flechas o
      teclado), zoom de 2,4 veces y Esc para cerrar.
   Para añadir una foto no hace falta tocar este archivo: basta
   con guardarla en img/ con el nombre que pone en index.html.
   ============================================================== */

(function () {
  var ZOOM = 2.4;                 // cuánto se acerca la foto al tocarla
  var DESLIZAR = 50;              // píxeles que hay que deslizar para pasar de foto
  var reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


  /* ---------- Utilidad: ¿existe esta foto? ----------
     Pregunta al servidor solo por la cabecera del archivo (sin
     descargarlo). Si no se puede preguntar así, prueba a cargarla. */
  function existe(ruta) {
    return fetch(ruta, { method: "HEAD" })
      .then(function (respuesta) { return respuesta.ok; })
      .catch(function () {
        return new Promise(function (responder) {
          var prueba = new Image();
          prueba.onload = function () { responder(true); };
          prueba.onerror = function () { responder(false); };
          prueba.src = ruta;
        });
      });
  }

  // Cambia una imagen por otra con un fundido suave
  function cambiarFoto(img, ruta, alt, claseCambiando) {
    if (img.getAttribute("src") === ruta) { img.alt = alt; return; }
    img.classList.add(claseCambiando);
    var nueva = new Image();
    nueva.onload = nueva.onerror = function () {
      img.src = ruta;
      img.alt = alt;
      img.classList.remove(claseCambiando);
    };
    nueva.src = ruta;
  }


  /* ==========================================================
     1 y 2. GALERÍA DE CADA FICHA
     ========================================================== */
  document.querySelectorAll(".galeria").forEach(function (galeria) {
    var modelo = galeria.dataset.modelo;
    var foto = galeria.querySelector(".galeria__foto");
    var ampliar = galeria.querySelector(".galeria__ampliar");
    var fila = galeria.querySelector(".galeria__miniaturas");
    var miniaturas = Array.prototype.slice.call(galeria.querySelectorAll(".galeria__mini"));
    var ficha = galeria.closest(".producto");
    var botonesColor = ficha.querySelectorAll(".color");
    var aviso = ficha.querySelector(".colores__aviso");
    var disponibles = [];          // solo las fotos que existen, en orden
    var actual = miniaturas[0];    // la miniatura de la foto que se ve

    // Si la miniatura pequeña no existe, usamos la foto grande
    miniaturas.forEach(function (mini) {
      var img = mini.querySelector("img");
      img.addEventListener("error", function () {
        if (img.getAttribute("src") !== mini.dataset.foto) img.src = mini.dataset.foto;
      });
    });

    // Marca el color elegido (subrayado) y borra el aviso
    function marcarColor(color) {
      botonesColor.forEach(function (b) {
        b.setAttribute("aria-pressed", b.dataset.color === color ? "true" : "false");
      });
      aviso.textContent = "";
    }

    // Enseña en grande la foto de una miniatura
    function mostrar(mini) {
      actual = mini;
      miniaturas.forEach(function (m) { m.removeAttribute("aria-current"); });
      mini.setAttribute("aria-current", "true");
      cambiarFoto(foto, mini.dataset.foto, mini.querySelector("img").alt, "galeria__foto--cambiando");
      marcarColor(mini.dataset.color);
      // Desliza la fila para que se vea la miniatura activa (sin mover la página)
      var li = mini.parentNode;
      fila.scrollTo({
        left: li.offsetLeft - fila.clientWidth / 2 + li.clientWidth / 2,
        behavior: reducirMovimiento ? "auto" : "smooth"
      });
    }

    // Comprobamos todas las fotos a la vez y enseñamos las que existen
    Promise.all(miniaturas.map(function (mini) { return existe(mini.dataset.foto); }))
      .then(function (resultados) {
        miniaturas.forEach(function (mini, i) {
          if (resultados[i]) {
            mini.parentNode.hidden = false;
            disponibles.push(mini);
          }
        });
        // Con una sola foto no hace falta fila de miniaturas
        fila.hidden = disponibles.length < 2;
        if (disponibles.length) ampliar.hidden = false;
      });

    // Tocar una miniatura
    miniaturas.forEach(function (mini) {
      mini.addEventListener("click", function () { mostrar(mini); });
    });

    // Tocar un color: primera foto de ese color, o aviso si aún no hay
    botonesColor.forEach(function (boton) {
      boton.addEventListener("click", function () {
        var color = boton.dataset.color;
        var primera = disponibles.filter(function (m) { return m.dataset.color === color; })[0];
        if (primera) {
          mostrar(primera);
        } else {
          marcarColor(color);
          aviso.textContent = "Pronto, fotos en " + color.toLowerCase() + ".";
        }
      });
    });

    // Abrir el visor: tocando la foto grande o el botón «Ampliar»
    function abrir() {
      if (!disponibles.length) return;
      var posicion = Math.max(0, disponibles.indexOf(actual));
      visor.abrir(disponibles, posicion, modelo);
    }
    foto.addEventListener("click", abrir);
    ampliar.addEventListener("click", abrir);
  });


  /* ==========================================================
     3. VISOR A PANTALLA COMPLETA
     ========================================================== */
  var visor = (function () {
    var caja = document.getElementById("visor");
    var escenario = caja.querySelector(".visor__escenario");
    var imagen = caja.querySelector(".visor__imagen");
    var contador = caja.querySelector(".visor__contador");
    var pie = caja.querySelector(".visor__pie");
    var cerrar = caja.querySelector(".visor__cerrar");
    var anterior = caja.querySelector(".visor__flecha--anterior");
    var siguiente = caja.querySelector(".visor__flecha--siguiente");

    var fotos = [];          // miniaturas de las fotos que se pueden ver
    var posicion = 0;        // cuál se está viendo
    var modelo = "";
    var conZoom = false;
    var origen = { x: 50, y: 50 };   // punto de la foto que se acerca (en %)
    var focoAnterior = null;          // para devolver el foco al cerrar
    var scrollGuardado = 0;

    /* --- Fijar la página de fondo para que no se mueva --- */
    function bloquearPagina() {
      scrollGuardado = window.scrollY;
      document.body.style.top = -scrollGuardado + "px";
      document.documentElement.classList.add("visor-abierto");
    }
    function desbloquearPagina() {
      document.documentElement.classList.remove("visor-abierto");
      document.body.style.top = "";
      // Volvemos al mismo sitio, de golpe (sin desplazamiento suave)
      var html = document.documentElement;
      var antes = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, scrollGuardado);
      html.style.scrollBehavior = antes;
    }

    /* --- Zoom --- */
    function ponerOrigen() {
      imagen.style.transformOrigin = origen.x + "% " + origen.y + "%";
    }
    function acercar(x, y) {
      origen.x = x; origen.y = y;
      ponerOrigen();
      conZoom = true;
      imagen.classList.add("visor__imagen--zoom");
    }
    function alejar() {
      conZoom = false;
      imagen.classList.remove("visor__imagen--zoom");
    }
    // Convierte un punto de la pantalla en un % de la foto (0 a 100)
    function puntoEnFoto(evento) {
      var r = imagen.getBoundingClientRect();
      return {
        x: Math.min(100, Math.max(0, (evento.clientX - r.left) / r.width * 100)),
        y: Math.min(100, Math.max(0, (evento.clientY - r.top) / r.height * 100))
      };
    }

    /* --- Enseñar una foto --- */
    function ir(nueva) {
      var total = fotos.length;
      posicion = (nueva + total) % total;   // de la última se pasa a la primera
      var mini = fotos[posicion];
      alejar();
      cambiarFoto(imagen, mini.dataset.foto, mini.querySelector("img").alt, "visor__imagen--cambiando");
      contador.textContent = (posicion + 1) + " / " + total;
      pie.textContent = modelo + " · " + mini.dataset.pie;
      anterior.hidden = siguiente.hidden = total < 2;
    }

    /* --- Teclado: flechas, Esc y Tab dentro del visor --- */
    function teclado(e) {
      if (e.key === "Escape") { e.preventDefault(); cerrarVisor(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); ir(posicion + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); ir(posicion - 1); }
      else if (e.key === "Tab") {
        // El foco no se escapa a la página de fondo
        var botones = [cerrar, anterior, siguiente].filter(function (b) {
          return !b.hidden && b.offsetParent !== null;
        });
        var i = botones.indexOf(document.activeElement);
        e.preventDefault();
        var siguienteFoco = e.shiftKey ? i - 1 : i + 1;
        botones[(siguienteFoco + botones.length) % botones.length].focus();
      }
    }

    function abrir(lista, inicio, nombreModelo) {
      fotos = lista;
      modelo = nombreModelo;
      focoAnterior = document.activeElement;
      bloquearPagina();
      caja.hidden = false;
      ir(inicio);
      cerrar.focus();
      document.addEventListener("keydown", teclado);
    }

    function cerrarVisor() {
      alejar();
      caja.hidden = true;
      desbloquearPagina();
      document.removeEventListener("keydown", teclado);
      if (focoAnterior) focoAnterior.focus({ preventScroll: true });
    }

    /* --- Dedo y ratón sobre la foto ---
       - Toque corto: acerca en ese punto (o aleja si ya hay zoom).
       - Deslizar sin zoom: foto anterior o siguiente.
       - Arrastrar con zoom: recorre la foto.
       - Ratón con zoom: la foto sigue al ratón. */
    var gesto = null;

    escenario.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      gesto = {
        x: e.clientX, y: e.clientY, ultimoX: e.clientX, ultimoY: e.clientY,
        movido: false,
        sobreFoto: e.target === imagen   // ¿empezó el toque encima de la foto?
      };
      escenario.setPointerCapture(e.pointerId);
    });

    escenario.addEventListener("pointermove", function (e) {
      // Ratón sin pulsar, con zoom: recorre la foto según la posición
      if (!gesto) {
        if (conZoom && e.pointerType === "mouse") {
          var r = escenario.getBoundingClientRect();
          origen.x = Math.min(100, Math.max(0, (e.clientX - r.left) / r.width * 100));
          origen.y = Math.min(100, Math.max(0, (e.clientY - r.top) / r.height * 100));
          ponerOrigen();
        }
        return;
      }
      if (Math.abs(e.clientX - gesto.x) > 8 || Math.abs(e.clientY - gesto.y) > 8) gesto.movido = true;
      // Arrastrar con zoom (dedo o ratón pulsado): la foto sigue al dedo
      if (conZoom && gesto.movido) {
        imagen.classList.add("visor__imagen--arrastrando");
        var ancho = imagen.offsetWidth, alto = imagen.offsetHeight;
        origen.x = Math.min(100, Math.max(0, origen.x - (e.clientX - gesto.ultimoX) / (ZOOM - 1) / ancho * 100));
        origen.y = Math.min(100, Math.max(0, origen.y - (e.clientY - gesto.ultimoY) / (ZOOM - 1) / alto * 100));
        ponerOrigen();
      }
      gesto.ultimoX = e.clientX;
      gesto.ultimoY = e.clientY;
    });

    function terminarGesto(e) {
      if (!gesto) return;
      var dx = e.clientX - gesto.x, dy = e.clientY - gesto.y;
      imagen.classList.remove("visor__imagen--arrastrando");
      if (!gesto.movido) {
        // Toque corto
        if (conZoom) alejar();
        else if (gesto.sobreFoto) { var p = puntoEnFoto(e); acercar(p.x, p.y); }
      } else if (!conZoom && Math.abs(dx) > DESLIZAR && Math.abs(dx) > Math.abs(dy)) {
        // Deslizar: hacia la izquierda, siguiente; hacia la derecha, anterior
        ir(dx < 0 ? posicion + 1 : posicion - 1);
      }
      gesto = null;
    }
    escenario.addEventListener("pointerup", terminarGesto);
    escenario.addEventListener("pointercancel", function () {
      gesto = null;
      imagen.classList.remove("visor__imagen--arrastrando");
    });

    cerrar.addEventListener("click", cerrarVisor);
    anterior.addEventListener("click", function () { ir(posicion - 1); });
    siguiente.addEventListener("click", function () { ir(posicion + 1); });

    return { abrir: abrir };
  })();
})();

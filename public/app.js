const btnMensajes = document.getElementById("btnMensajes")
const btnCalendario = document.getElementById("btnCalendario")
const btnResumen = document.getElementById("btnResumen")
const btnLogin = document.getElementById("btnLogin")

const contenedorMensajes = document.getElementById("contenedorMensajes")
const contenedorCalendario = document.getElementById("contenedorCalendario")
const contenedorResumen = document.getElementById("contenedorResumen")
const mensajeLogin = document.getElementById("mensajeLogin")

const usuario = document.getElementById("usuario")
const clave = document.getElementById("clave")

const btnRevisionEditorial = document.getElementById("btnRevisionEditorial")
const contenedorRevisionEditorial = document.getElementById("contenedorRevisionEditorial")

// Agregar listeners
btnRevisionEditorial.addEventListener("click", () => {
  cargarRevisionEditorial()
})

btnMensajes.addEventListener("click", () => {
  cargarMensajes()
})

btnCalendario.addEventListener("click", () => {
  cargarCalendario()
})

btnResumen.addEventListener("click", () => {
  cargarResumen()
})

btnLogin.addEventListener("click", () => {
  hacerLogin()
})

// Función auxiliar para mostrar estado de carga
function mostrarCargando(contenedor) {
  contenedor.innerHTML = `
    <div style="text-align: center; padding: 40px; color: #667eea;">
      <div style="font-size: 2em; margin-bottom: 15px;">⏳</div>
      <p style="font-size: 1.1em; font-weight: 600;">Cargando datos...</p>
    </div>
  `
}

async function hacerLogin() {
  try {
    const datosLogin = {
      usuario: usuario.value,
      clave: clave.value
    }

    const respuesta = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(datosLogin)
    })

    const datos = await respuesta.json()

    mensajeLogin.textContent = datos.mensaje

    if (respuesta.ok) {
      localStorage.setItem("tokenDemo", datos.token)
      localStorage.setItem("rolDemo", datos.rol)
      // Agregar un efecto visual de éxito
      mensajeLogin.style.background = "linear-gradient(135deg, #90EE90 0%, #32CD32 100%)"
      mensajeLogin.style.color = "#fff"
    } else {
      mensajeLogin.style.background = "linear-gradient(135deg, #FFB6C6 0%, #FF6B6B 100%)"
      mensajeLogin.style.color = "#fff"
    }
  } catch (error) {
    mensajeLogin.textContent = "No fue posible realizar el login pedagógico. Revisa el servidor."
    mensajeLogin.style.background = "linear-gradient(135deg, #FFB6C6 0%, #FF6B6B 100%)"
    mensajeLogin.style.color = "#fff"
  }
}

async function cargarMensajes() {
  try {
    mostrarCargando(contenedorMensajes)
    
    const respuesta = await fetch("/api/mensajes")
    const mensajes = await respuesta.json()

    contenedorMensajes.innerHTML = ""

    mensajes.forEach((mensaje, index) => {
      setTimeout(() => {
        const tarjeta = document.createElement("article")
        tarjeta.classList.add("tarjeta-mensaje")

        tarjeta.innerHTML = `
          <h3>💬 ${mensaje.titulo}</h3>
          <p>${mensaje.mensaje}</p>

          <p>
            <span class="etiqueta">📂 ${mensaje.categoria}</span>
            <span class="etiqueta">👥 ${mensaje.audiencia}</span>
            <span class="etiqueta">🎭 ${mensaje.tono}</span>
          </p>

          <p><strong>🎯 Llamado a la acción:</strong> ${mensaje.llamadoAccion}</p>
          <p class="texto-secundario"><strong>📖 Fuente:</strong> ${mensaje.fuente}</p>
          <p class="texto-secundario"><strong>✏️ Revisión editorial:</strong> ${mensaje.revisionEditorial}</p>
        `

        contenedorMensajes.appendChild(tarjeta)
      }, index * 100)
    })
  } catch (error) {
    contenedorMensajes.innerHTML = `
      <div style="text-align: center; color: #FF6B6B; padding: 20px;">
        <p style="font-size: 1.1em;">❌ No fue posible cargar los mensajes. Revisa que el servidor esté funcionando.</p>
      </div>
    `
  }
}

async function cargarCalendario() {
  try {
    mostrarCargando(contenedorCalendario)
    
    const respuesta = await fetch("/api/calendario")
    const calendario = await respuesta.json()

    contenedorCalendario.innerHTML = ""

    calendario.forEach((pieza, index) => {
      setTimeout(() => {
        const tarjeta = document.createElement("article")
        tarjeta.classList.add("tarjeta-mensaje")

        tarjeta.innerHTML = `
          <h3>📅 Semana ${pieza.semana} - ${pieza.dia}</h3>
          <p><strong>🎯 Tema:</strong> ${pieza.tema}</p>
          <p><strong>📰 Pieza:</strong> ${pieza.pieza}</p>
          <p><strong>📢 Canal:</strong> ${pieza.canal}</p>
          <p><strong>👥 Público objetivo:</strong> ${pieza.publicoObjetivo}</p>
          <p><strong>💡 Propósito:</strong> ${pieza.proposito}</p>
          <p><strong>🎯 Llamado a la acción:</strong> ${pieza.llamadoAccion}</p>
          <p class="texto-secundario"><strong>📖 Fuente:</strong> ${pieza.fuente}</p>
        `

        contenedorCalendario.appendChild(tarjeta)
      }, index * 100)
    })
  } catch (error) {
    contenedorCalendario.innerHTML = `
      <div style="text-align: center; color: #FF6B6B; padding: 20px;">
        <p style="font-size: 1.1em;">❌ No fue posible cargar el calendario editorial. Revisa que el servidor esté funcionando.</p>
      </div>
    `
  }
}

async function cargarResumen() {
  try {
    mostrarCargando(contenedorResumen)
    
    const respuesta = await fetch("/api/resumen")
    const resumen = await respuesta.json()

    contenedorResumen.innerHTML = ""

    const tarjeta = document.createElement("article")
    tarjeta.classList.add("tarjeta-mensaje")

    tarjeta.innerHTML = `
      <h3>📊 Resumen del Proyecto</h3>
      <p>💬 <strong>Total de mensajes:</strong> <span style="color: #667eea; font-weight: 700; font-size: 1.2em;">${resumen.totalMensajes}</span></p>
      <p>📅 <strong>Total de piezas del calendario:</strong> <span style="color: #764ba2; font-weight: 700; font-size: 1.2em;">${resumen.totalPiezasCalendario}</span></p>
      <p>🏷️ <strong>Categorías encontradas:</strong> ${resumen.categoriasMensajes.join(", ")}</p>
      <p>💭 ${resumen.mensaje}</p>
    `

    contenedorResumen.appendChild(tarjeta)
  } catch (error) {
    contenedorResumen.innerHTML = `
      <div style="text-align: center; color: #FF6B6B; padding: 20px;">
        <p style="font-size: 1.1em;">❌ No fue posible cargar el resumen. Revisa que el servidor esté funcionando.</p>
      </div>
    `
  }
}

async function cargarRevisionEditorial() {
  try {
    mostrarCargando(contenedorRevisionEditorial)
    
    const token = localStorage.getItem("tokenDemo")

    const respuesta = await fetch("/api/revision-editorial", {
      headers: {
        "Authorization": token
      }
    })

    const datos = await respuesta.json()

    contenedorRevisionEditorial.innerHTML = ""

    const tarjeta = document.createElement("article")
    tarjeta.classList.add("tarjeta-mensaje")

    tarjeta.innerHTML = `
      <h3>🛡️ Revisión Editorial Protegida</h3>
      <p>${datos.mensaje}</p>
      <p>${datos.recomendacion || ""}</p>
    `

    if (datos.criterios) {
      tarjeta.innerHTML += `
        <p><strong>✅ Criterios:</strong> ${datos.criterios.join(", ")}</p>
      `
    }

    contenedorRevisionEditorial.appendChild(tarjeta)
  } catch (error) {
    contenedorRevisionEditorial.innerHTML = `
      <div style="text-align: center; color: #FF6B6B; padding: 20px;">
        <p style="font-size: 1.1em;">❌ No fue posible consultar la ruta protegida.</p>
      </div>
    `
  }
}

  
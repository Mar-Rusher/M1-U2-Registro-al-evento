
const form = document.querySelector('#registro-form'); // Buscar formulario por su #id y guardarlo en un variable
const statusEl = document.querySelector('#form-status'); // Buscar parafo donde se muestra el ok o error y guardarlo

// Cuando el usuario hace click on el button enviar(evento), se ejecuta la function handleSubmitNewClient
form.addEventListener('submit', handleSubmitNewClient);

function handleSubmitNewClient(event) {
  event.preventDefault(); // Evita que la pagina se recarga despues de hacer el enviar

  const nombre = document.querySelector('#name').value.trim();//Obtiene lo que el usuario escribe y elimina espacios al principio y final
  const edad = Number(document.querySelector('#age').value);// Obtiene el edad de usuario y lo convierte en un numero

  
  statusEl.classList.remove('mensaje-ok', 'mensaje-error');// Se borran los mensajes anteriores

  // Controle que edad no es un numero y menos de 18 y muestra un mensaje en rojo
  if (isNaN(edad) || edad < 18) {
    statusEl.textContent = `Lo sentimos, ${nombre || 'invitado'}, debes ser mayor de edad.`;
    statusEl.classList.add('mensaje-error');
    // Si pasa la validacion muestra un mensaje en verde y limpia los campos(reset)
    } else {
        statusEl.textContent = `Bienvenido, ${nombre}, tienes acceso al evento.`;
        statusEl.classList.add('mensaje-ok');
        form.reset(); 
    }
}


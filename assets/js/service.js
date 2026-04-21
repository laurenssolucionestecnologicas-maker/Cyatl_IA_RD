document.addEventListener('DOMContentLoaded', function() {
    // Detalles de los planes
    const planDetails = {
      plan1: { name: "Consultoría Express", price: 100 },
      plan2: { name: "Estrategia Personalizada", price: 100 },
      plan3: { name: "Desarrollo de Soluciones", price: 100 }
    };
  
    // Mapeo de cada plan a su endpoint y URL de redirección
    const planEndpoints = {
      plan1: "https://laurens-api.onrender.com/api/crystalIA/reservacion1",
      plan2: "https://laurens-api.onrender.com/api/crystalIA/reservacion2",
      plan3: "https://laurens-api.onrender.com/api/crystalIA/reservacion3"
    };
  
    const planRedirections = {
      plan1: "https://crystalai.setmore.com/book?step=time-slot&products=add190c7-76d8-484a-be55-5fc06f37d380&type=service&staff=06f26b60-5259-4219-b514-14d56fbc59d5&staffSelected=true",
      plan2: "https://crystalai.setmore.com/book?step=time-slot&products=5b60a545-b3b2-4a57-b6d3-4325e93f58d6&type=service&staff=06f26b60-5259-4219-b514-14d56fbc59d5&staffSelected=true",
      plan3: "https://crystalai.setmore.com/book?step=time-slot&products=47bb804b-fbcc-4ca7-b171-ea6a1aad6d44&type=service&staff=06f26b60-5259-4219-b514-14d56fbc59d5&staffSelected=true"
    };
  
    // Inicializar eventos en formularios
    initFormEvents();
    // Inicializar eventos para modales
    initModalEvents();
    // Inicializar eventos para contactos
    initContactEvents();
  
    function initFormEvents() {
      document.querySelectorAll('form[id^="formPlan"]').forEach(form => {
        form.addEventListener('submit', e => {
          e.preventDefault();
          const planId = form.querySelector('input[name="planId"]').value;
          const { name, price } = planDetails[planId];
  
          const formData = new FormData(form);
          let dataToSend = buildDataObject(formData);
  
          // Transformar la info de contacto en un array de objetos
          if (planId === "plan1") {
            dataToSend.contactos = transformContacts(
              dataToSend["nombrePlan1[]"],
              dataToSend["apellidoPlan1[]"],
              dataToSend["correoPlan1[]"],
              dataToSend["telefonoPlan1[]"]
            );
            removeContactFields(dataToSend, "Plan1");
          } else if (planId === "plan2") {
            dataToSend.contactos = transformContacts(
              dataToSend["nombrePlan2[]"],
              dataToSend["apellidoPlan2[]"],
              dataToSend["correoPlan2[]"],
              dataToSend["telefonoPlan2[]"]
            );
            removeContactFields(dataToSend, "Plan2");
          }
          // Puedes agregar validaciones similares para el plan3 si fuera necesario.
  
          // Incluir planId en el objeto de datos (si no lo estuviera ya)
          dataToSend.planId = planId;
  
          console.log("Datos a enviar:", dataToSend);
  
          // Obtiene el endpoint y la URL de redirección según el plan
          const endpoint = planEndpoints[planId];
          const redirectionUrl = planRedirections[planId];
  
          sendFormData(dataToSend, endpoint, redirectionUrl);
        });
      });
    }
  
    function initModalEvents() {
      document.querySelectorAll('.btn-modal').forEach(button => {
        button.addEventListener('click', function () {
          const modalId = this.getAttribute('data-modal');
          openModal(modalId);
        });
      });
  
      document.querySelectorAll('.modal__close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function () {
          const modalId = this.getAttribute('data-modal');
          closeModal(modalId);
        });
      });
  
      window.addEventListener('click', function (event) {
        document.querySelectorAll('.modal').forEach(modal => {
          if (event.target === modal) {
            closeModal(modal.id);
          }
        });
      });
    }
  
    function initContactEvents() {
      // Función para agregar contacto
      const addContact = (btnId, containerId) => {
        const btn = document.getElementById(btnId);
        if (btn) {
          btn.addEventListener('click', function() {
            const contenedor = document.getElementById(containerId);
            const primerGrupo = contenedor.querySelector('.contacto-group');
            const nuevoGrupo = primerGrupo.cloneNode(true);
            nuevoGrupo.querySelectorAll('input').forEach(input => input.value = '');
            contenedor.appendChild(nuevoGrupo);
          });
        }
      };
      addContact('agregarContactoPlan1', 'contactosPlan1');
      addContact('agregarContactoPlan2', 'contactosPlan2');
  
      // Eliminar contacto mediante event delegation
      const delegateRemove = (containerId) => {
        const contenedor = document.getElementById(containerId);
        if (contenedor) {
          contenedor.addEventListener('click', function(e) {
            if (e.target.classList.contains('remove-contact')) {
              const grupos = contenedor.querySelectorAll('.contacto-group');
              if (grupos.length > 1) {
                e.target.parentElement.remove();
              } else {
                alert("Debe existir al menos un contacto.");
              }
            }
          });
        }
      };
      delegateRemove('contactosPlan1');
      delegateRemove('contactosPlan2');
    }
  
    // Función para construir objeto de datos a partir de FormData
    function buildDataObject(formData) {
      let data = {};
      for (let [key, value] of formData.entries()) {
        if (data.hasOwnProperty(key)) {
          if (!Array.isArray(data[key])) {
            data[key] = [data[key]];
          }
          data[key].push(value);
        } else {
          data[key] = value;
        }
      }
      return data;
    }
  
    // Función para transformar datos de contactos en array de objetos
    function transformContacts(nombres, apellidos, correos, telefonos) {
      nombres = Array.isArray(nombres) ? nombres : [nombres];
      apellidos = Array.isArray(apellidos) ? apellidos : [apellidos];
      correos = Array.isArray(correos) ? correos : [correos];
      telefonos = Array.isArray(telefonos) ? telefonos : [telefonos];
  
      const contacts = [];
      for (let i = 0; i < nombres.length; i++) {
        contacts.push({
          nombre: nombres[i],
          apellido: apellidos[i],
          correo: correos[i],
          telefono: telefonos[i]
        });
      }
      return contacts;
    }
  
    // Elimina los campos individuales de contacto del objeto data
    function removeContactFields(data, planSuffix) {
      delete data[`nombrePlan${planSuffix}[]`];
      delete data[`apellidoPlan${planSuffix}[]`];
      delete data[`correoPlan${planSuffix}[]`];
      delete data[`telefonoPlan${planSuffix}[]`];
    }
  
    // Función para enviar datos mediante fetch
    function sendFormData(data, endpoint, redirectionUrl) {
      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      })
        .then(response => ({ success: true }))
        .then(json => {
          // Procesar respuesta, por ejemplo mostrar un mensaje
          console.log("Respuesta recibida:", json);
          // Redirigir según el plan
          window.location.href = redirectionUrl;
        })
        .catch(err => console.error("Error en la petición:", err))
    }
  
    // Funciones para abrir y cerrar modales
    function openModal(id) {
      document.getElementById(id).style.display = 'block';
    }
  
    function closeModal(id) {
      document.getElementById(id).style.display = 'none';
    }
  });
  
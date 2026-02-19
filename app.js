'use strict';

// ===============================
// REFERENCIAS AL DOM
// ===============================
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const resultado = document.getElementById("resultado");

// Tooltip
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');

tooltipTriggerList.forEach(el => {
  new bootstrap.Tooltip(el, {
    trigger: 'hover',
    boundary: 'window'
  });
});


// ===============================
// EJERCICIO 1 - PERSONA
// ===============================
class Persona {
  constructor(nombre, edad, email) {
    this.nombre = nombre;
    this.edad = edad;
    this.email = email;
  }
}

btn1.addEventListener("click", () => {
  resultado.innerHTML = "Cargando persona... ⏳";

  const promesaPersona = new Promise((resolve, reject) => {
    setTimeout(() => {
      const persona = new Persona("Ana", 25, "ana@email.com");
      resolve(persona);
    }, 2000);
  });

  promesaPersona.then(persona => {
    resultado.innerHTML = `
      <h3>Persona obtenida ✅</h3>
      <p><strong>Nombre:</strong> ${persona.nombre}</p>
      <p><strong>Edad:</strong> ${persona.edad}</p>
      <p><strong>Email:</strong> ${persona.email}</p>
    `;
  });
});

// ===============================
// EJERCICIO 2 - HORA
// ===============================
btn2.addEventListener("click", () => {

  // Aviso visual inmediato
  resultado.innerHTML = "Verificando hora... 🕛";

  setTimeout(() => {

    const promesaHora = new Promise((resolve, reject) => {
      const ahora = new Date();
      const segundos = ahora.getSeconds();
      const esPar = segundos % 2 === 0;

      if (segundos > 30) {
        esPar
          ? resolve(ahora.toLocaleTimeString())
          : reject("❌ Error: segundos impares y mayores a 30");
      } else {
        !esPar
          ? resolve(ahora.toLocaleTimeString())
          : reject("❌ Error: segundos pares y menores o iguales a 30");
      }
    });

    promesaHora
      .then(hora => {
        resultado.innerHTML = `
          <h3>Hora actual ✅</h3>
          <p>${hora}</p>
        `;
      })
      .catch(error => {
        resultado.innerHTML = `
          <h3>Error 🚨</h3>
          <p>${error}</p>
        `;
      });

  }, 1000);
});


// ===============================
// EJERCICIO 3 - CÓDIGO PESADO
// ===============================
btn3.addEventListener("click", () => {

  resultado.innerHTML = "Cargando... ⏳";

  setTimeout(() => {

    console.log("Creando promesa...");

    const promesaPesada = new Promise((resolve, reject) => {

      console.log("Esperando respuesta...");

      let suma = 0;
      for (let i = 0; i < 1e9; i++) {
        suma += i;
      }

      resolve("Respuesta: Listo");
    });

    console.log("Registrando promesa...");

    promesaPesada.then(mensaje => {
      console.log(mensaje);
      resultado.innerHTML = `
        <h3>Proceso finalizado ✅</h3>
        <p>Revisa la consola para observar el delay.</p>
      `;
    });

  }, 0);

});


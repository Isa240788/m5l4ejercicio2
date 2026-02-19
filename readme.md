# 📘 Trabajo: Promesas en JavaScript

## 👩‍💻 Descripción general

Este proyecto tiene como objetivo comprender y aplicar el uso de **Promesas en JavaScript**, simulando distintos escenarios asincrónicos y analizando el comportamiento del navegador frente a operaciones bloqueantes.

El trabajo se desarrolla utilizando **HTML, CSS y JavaScript**, y se ejecuta directamente desde el navegador, interactuando mediante botones y observando resultados tanto en pantalla como en la consola.

---

## 🧱 Estructura del proyecto

```text
/Proyecto
│── index.html
│── style.css
│── app.js
│── README.md
```

---

## 🎯 Objetivos del trabajo

* Comprender qué es una promesa y cómo se utiliza.
* Utilizar `resolve` y `reject` correctamente.
* Simular operaciones asincrónicas.
* Analizar el concepto de **delay** y el bloqueo del hilo principal.
* Diferenciar entre ejecución síncrona y asincrónica.

---

## ▶️ Funcionamiento general

La aplicación cuenta con **tres botones**, cada uno asociado a un ejercicio distinto:

* **Promesa 1:** Simulación de petición a base de datos.
* **Promesa 2:** Validación de la hora del sistema según reglas dadas.
* **Promesa 3:** Ejecución de código pesado para evidenciar el delay.

Los resultados se muestran en pantalla y/o consola según lo solicitado en cada ejercicio.

---

## 🧪 Ejercicio 1: Promesa Persona

### 📌 Descripción Ejercicio 1

Se programa una promesa que simula una petición a una base de datos utilizando `setTimeout`. Al resolverse, retorna un objeto de la clase `Persona` con sus datos.

### ✔️ Resultado esperado Ejercicio 1

* Después de unos segundos, se obtiene un objeto `Persona`.
* Los datos se muestran en pantalla.

---

## 🕛 Ejercicio 2: Promesa Hora del Sistema

### 📌 Descripción Ejercicio 2

Se programa una promesa que obtiene los segundos actuales del sistema y, según su valor (mayor o menor a 30 y par o impar), resuelve con la hora actual o rechaza con un error.

### ✔️ Resultado esperado Ejercicio 2

* Se muestra un mensaje de verificación.
* Se obtiene la hora actual o un mensaje de error.

---

## 🚨 Ejercicio 3: Código Pesado y Delay

### 📌 Descripción Ejercicio 3

Se ejecuta una promesa que contiene un bloque de código computacionalmente pesado, con el objetivo de enlentecer el navegador y observar el **delay** en la consola.

Durante la ejecución se registran cuatro mensajes:

1. Creando promesa.
2. Registrando promesa.
3. Esperando respuesta.
4. Respuesta: Listo.

### ⏱️ ¿Qué es el delay?

El **delay** es el retraso que ocurre cuando el navegador no puede responder o renderizar inmediatamente debido a que el hilo principal está ocupado ejecutando una tarea pesada.

En este ejercicio, el ciclo `for` bloquea el hilo principal, provocando que los mensajes en consola aparezcan con retraso.

---

## 🧠 Conclusión

Este trabajo permite comprender de manera práctica:

* El uso correcto de promesas en JavaScript.
* El comportamiento del navegador frente a tareas asincrónicas y síncronas.
* La importancia de no bloquear el hilo principal.
* El concepto de delay y su impacto en la experiencia del usuario.

---

## 🛠️ Tecnologías utilizadas

* HTML5
* CSS3
* JavaScript (ES6)

---

✨ *Trabajo realizado con fines educativos.*

// API
const API_ENDPOINT = 'https://yesno.wtf/api';

/**
 * STEPS:
 *
 * 1. Create a fetchAnswer function and call the API
 * 2. Output the API's response
 * 3. Attach fetchAnswer to an event listener
 * 4. Clear output after 3 seconds
 * 5. Optional: add loading/error states
 *
 */

// 1.- Función que hace la petición al API
async function fetchAnswer() {
  try {
    const response = await fetch("https://yesno.wtf/api");
    const data = await response.json();

    // 2.- Mostrar respuesta en el div con id "answer"
    const answerDiv = document.getElementById("answer");
    const questionInput = document.getElementById("question");

    answerDiv.innerHTML = `
      <p><strong>Pregunta:</strong> ${questionInput.value}</p>
      <p><strong>Respuesta:</strong> ${data.answer.toUpperCase()}</p>
      <img src="${data.image}" alt="respuesta" width="150">
    `;

    // 4.- Limpiar después de 3 segundos
    setTimeout(() => {
      questionInput.value = "";
      answerDiv.innerHTML = "";
    }, 3000);

  } catch (error) {
    console.error("Error al obtener la respuesta:", error);
  }
}

// 3.- Agregar el eventListener al botón
document.getElementById("askBtn").addEventListener("click", fetchAnswer);
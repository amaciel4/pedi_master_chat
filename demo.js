body: JSON.stringify({
  model: "gpt-4o-mini",
  max_output_tokens: 400,   // ~respuesta concisa y barata
  input: [ /* ... */ ]
})
// demo.js
require("dotenv").config();

async function runCase() {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      input: [
        {
          role: "system",
          content:
            "Eres un tutor de pediatría. Haz 4-5 preguntas encadenadas sobre bronquiolitis (AAP) y cierra con un PediaTip práctico."
        },
        {
          role: "user",
          content:
            "Paciente de 5 meses con dificultad respiratoria, sat 91% al aire ambiente y 2 días de catarro. ¿Qué terapias considerarías?"
        }
      ]
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`HTTP ${response.status}: ${errText}`);
  }

  const data = await response.json();

  // 🧠 Diferentes rutas posibles según la versión/formato:
  const text =
    data?.output_text ??
    data?.output?.[0]?.content?.[0]?.text ??
    data?.choices?.[0]?.message?.content ??
    data?.message?.content ??
    null;

  console.log("\n=== Respuesta de PediaIA ===\n");

  if (text) {
    console.log(text);
  } else {
    // Si fallan las rutas anteriores, imprime el JSON completo para inspección
    console.log("No pude encontrar el texto en la respuesta. Respuesta completa:\n");
    console.log(JSON.stringify(data, null, 2));
  }
}

runCase().catch(err => {
  console.error("\n❌ Error en runCase:", err.message);
});



const express = require("express");
const OpenAI = require("openai");
require("dotenv").config();

const app = express();

app.use(express.json({ limit: "20kb" }));
app.use(express.static("public"));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/api/ia", async (req, res) => {
  try {
    const question = req.body.question;

    if (!question || typeof question !== "string") {
      return res.status(400).json({
        reponse: "Écris une question valide."
      });
    }

    if (question.length > 4000) {
      return res.status(400).json({
        reponse: "Ta question est trop longue."
      });
    }

    const resultat = await client.responses.create({
      model: "gpt-5.5",
      instructions:
        "Tu es Prof IA, l'assistant pédagogique de INSE FR ANG. " +
        "Tu réponds clairement aux questions des utilisateurs. " +
        "Tu aides en français et en anglais. " +
        "Tes réponses sont simples, utiles et pédagogiques.",
      input: question
    });

    res.json({
      reponse: resultat.output_text
    });

  } catch (erreur) {
    console.error("Erreur IA :", erreur.message);

    res.status(500).json({
      reponse: "Impossible de répondre pour le moment. Réessaie."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("INSE FR ANG fonctionne sur le port " + PORT);
});

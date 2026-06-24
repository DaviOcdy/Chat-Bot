const express = require("express");
const router = express.Router();

const db = require("../config/db");
const auth = require("../middleware/auth");

router.post("/", auth, (req, res) => {

    const { usuario_id, mensagem } = req.body;

    let resposta = "";

    const texto = mensagem.toLowerCase();

    if (texto.includes("oi")) {
        resposta = "Olá! Como posso ajudar?";
    }

    else if (texto.includes("preço")) {
        resposta = "Consulte nossa página de produtos.";
    }

    else if (texto.includes("obrigado")) {
        resposta = "Disponha!";
    }

    else {
        resposta = "Não entendi sua pergunta.";
    }

    db.query(
        "INSERT INTO mensagens(usuario_id,mensagem,resposta) VALUES(?,?,?)",
        [usuario_id, mensagem, resposta]
    );

    res.json({
        resposta
    });

});

module.exports = router;
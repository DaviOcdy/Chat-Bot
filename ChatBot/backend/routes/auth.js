const express = require("express");
const router = express.Router();

const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

router.post("/cadastro", async (req, res) => {

    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
        return res.json({
            erro: "Preencha todos os campos."
        });
    }

    const hash = await bcrypt.hash(senha, 10);

    db.query(
        "INSERT INTO usuarios(nome,email,senha) VALUES(?,?,?)",
        [nome, email, hash],
        (err) => {

            if (err)
                return res.json({
                    erro: "Usuário já cadastrado."
                });

            res.json({
                mensagem: "Cadastro realizado."
            });

        }
    );

});

router.post("/login", (req, res) => {

    const { email, senha } = req.body;

    db.query(
        "SELECT * FROM usuarios WHERE email=?",
        [email],
        async (err, resultado) => {

            if (resultado.length == 0)
                return res.json({
                    erro: "Usuário não encontrado."
                });

            const valido = await bcrypt.compare(
                senha,
                resultado[0].senha
            );

            if (!valido)
                return res.json({
                    erro: "Senha incorreta."
                });

            const token = jwt.sign(
                { id: resultado[0].id },
                "segredo"
            );

            res.json({
                token
            });

        }
    );

});

module.exports = router;
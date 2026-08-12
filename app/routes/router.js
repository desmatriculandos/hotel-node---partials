const e = require("express");
const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");

router.get("/", (req, res) => {
    res.render("pages/index", { perfil: null });
})

router.get("/login", (req, res) => {
    res.render("pages/login", { perfil: null });
})

router.post("/login", (req, res) => {
    //recuperar os dados do form
    // objeto req
    //propriedade body
    //elemento de formulário - atributo name 

    let nomeUser = req.body.nome;
    let senhaUser = req.body.senha;

    if (nomeUser == "joca" && senhaUser == "1234") {
        res.render("pages/perfil", { perfil: true });
    } else {
        res.send("Nome de usuário e/ou senha inválidos!");
    }
})

// rota post /cadastro -> exibir os dados enviados em uma página
router.post("/cadastro", [

    body("nome")
    .notEmpty().withMessage("O campo nome é obrigatório")
    .isLength({ min: 3 }).withMessage("O campo nome deve ter no mínimo 3 caracteres")
    .trim(),

    body("email")
    .notEmpty().withMessage("O campo e-mail é obrigatório")
    .isEmail().withMessage("O campo e-mail deve ser um endereço de e-mail válido")
    .normalizeEmail()
    .trim(),

    body("senha")
    .notEmpty().withMessage("O campo senha é obrigatório")
    .isLength({ min: 6 }).withMessage("O campo senha deve ter no mínimo 6 caracteres")
    .has(Uppercase()).withMessage("O campo senha deve conter pelo menos uma letra maiúscula")
    .has(Number()).withMessage("O campo senha deve conter pelo menos um número"),

    body("cSenha")
    .notEmpty().withMessage("O campo confirmação de senha é obrigatório")
    .equals("senha").withMessage("As senhas não coincidem"),
],
    (req, res) => {

        //recuperar dados do formuário (req.body.NOME_DO_ELEMENTO)
        let nome = req.body.nome
        let email = req.body.email
        let senha = req.body.senha
        let cSenha = req.body.cSenha
        //enviar para o cliente

        res.send(`Nome: ${nome}, e-mail: ${email} senha: ${senha} confirmação de senha ${cSenha}`)
    })

router.get("/cadastro", (req, res) => {
    res.render("pages/cadastro", {
        perfil: null,
        errors: [],
        oldData: {}
    });
})

router.get("/perfil", (req, res) => {
    res.render("pages/perfil", { perfil: true });
})

module.exports = router;
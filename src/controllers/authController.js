 
const bcrypt = require('bcryptjs');
const db = require('../config/database');
const generateToken = require('../utils/generateToken');
 
// CADASTRAR

exports.cadastrar = async (req, res) => {
    try {
        console.log("1 - Rota de cadastro acessada");
        
        const { nome, email, senha } = req.body;

        console.log("2 - Dados recebidos:", nome, email);

        if (!nome || !email || !senha) {
            return res.status(400).json({
                msg: "Preencha todos os campos"
            });
        }

        const [existe] = await db.query(
            'SELECT id FROM usuario WHERE email = ?',
            [email]
        );

        console.log("3 - Consulta realizada");

        if (existe.length > 0) {
            return res.status(409).json({
                msg: "Email já cadastrado"
            });
        }

        const senhaHash = await bcrypt.hash(senha, 10);

        console.log("4 - Senha criptografada");

        await db.query(
            'INSERT INTO usuario (nome, email, senha) VALUES (?, ?, ?)',
            [nome, email, senhaHash]
        );

        console.log("5 - Usuário inserido!");

        return res.status(201).json({
            msg: "Usuário cadastrado com sucesso"
        });

    } catch (erro) {
        console.error("ERRO NO CADASTRO:", erro);

        return res.status(500).json({
            msg: "Erro interno do servidor"
        });
    }
};

// LOGIN
exports.login = async (req, res) => {
    try {
        const { email, senha } = req.body;
 
        if (!email || !senha) {
            return res.status(400).json({
                msg: "Por favor insira o email ou senha."
            });
        }
 
        const [rows] = await db.query(
            'SELECT * FROM usuario WHERE email = ?',
            [email]
        );
 
        const usuario = rows[0];
 
        if (!usuario) {
            return res.status(401).json({
                msg: "Email ou senha incorreta"
            });
        }
 
        const senhaOK = await bcrypt.compare(
            senha,
            usuario.senha
        );
 
        if (!senhaOK) {
            return res.status(401).json({
                msg: "Email ou senha incorreta"
            });
        }
 
        const token = generateToken(usuario.id);
 
        return res.status(200).json({
            msg: "Login realizado com sucesso",
            token,
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email
            }
        });
 
    } catch (erro) {
        console.error("Erro no login:", erro);
 
        return res.status(500).json({
            msg: "Erro interno do servidor"
        });
    }
};
 
 
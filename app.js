const express = require('express');
const { console } = require('inspector');
const app = express();
const fs = require('fs').promises
const PORT = 8081;
app.use(express.json());

async function validaCadastro(usuario) {
    try {
        const { nome, email, senha } = usuario;
        if (!nome || !email || !senha) {
            return { valido: false, message: "Todos os campos devem ser preenchidos!" }
        }
        if (nome.length < 3) {
            return { valido: false, message: "O nome deve conter mais de 3 caracteres!" }
        }
        if (!email.includes("@")) {
            return { valido: false, message: `O email deve conter o caractere especial "@" !` }
        }

        if (senha.length < 4) {
            return { valido: false, message: "A senha deve conter no mínimo 4 caracteres" }
        }
        return { valido: true, message: "OS dados estão em um formato correto" }
    } catch (error) {
        throw new Error(error)
    }
}
app.post('/usuarios', async (req, res) => {
    try {
        const usuarioNovo = req.body;
        const validacao = await validaCadastro(usuarioNovo)
        if (!validacao.valido) {
            return res.status(400).json({erro: validacao.message})
        }
        let usuarios = [];
        //Tenta acessar o arquivo se ele existir se não ele cria um novo
        try {
            const data = await fs.readFile('usuarios.json')
            usuarios = JSON.parse(data)
        } catch (error) {
            usuarios = [];
        }
        usuarios.push(usuarioNovo);
        await fs.writeFile('usuarios.json', JSON.stringify(usuarios));
        res.status(201).json({message: "usuario cadastrado"})
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Ocorreu um erro ao processar a requisição.', errorMessage: error.message })
    }
})

app.use((req, res) => {
    res.status(404).send('Página não encontrada');
})

app.listen(PORT, () => {
    console.log(`Servidor respondendo em: http://localhost:${PORT}`);
})





const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());
async function validaAlunos(nome, notas) {
        if (isNaN(nome) || !isNaN(notas)) {
            throw new Error(error)
        }
}


app.post('/alunos', async (req, res) => {
    try {
        //await validaAlunos(nome, notas);
        const { nome, notas } = req.body;
        let soma = 0;
        for (let index = 0; index < notas.length; index++) {
            soma += notas[index];
        }
        const media = soma / notas.length;
        let situacao = "";
        if (media >= 6) {
            situacao = "Aprovado";
        } else {
            situacao = "Reprovado";
        }
        res.status(201).json({ message: nome, media, situacao })
    } catch (error) {
        res.status(500).json({ message: 'Ocorreu um erro ao processar a requisição.', errorMessage: error.message })
    }
})

app.use((req, res) => {
    res.status(404).send('Página não encontrada');
})

app.listen(PORT, () => {
    console.log(`Servidor respondendo em: http://localhost:${PORT}`);
})





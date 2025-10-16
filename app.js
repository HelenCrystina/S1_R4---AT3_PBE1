const express = require('express');
const app = express();
const PORT = 8081;
app.use(express.json());

async function validaNumeros(array) {
    try {
        if (!Array.isArray(array)) {
            throw new Error("A array deve ser de números!");
        }
        const numerosValidos = array.every(num => typeof num === "number")
        if (!numerosValidos) {
            throw new Error("Todos os valores devem ser números");
        }
    } catch (error) {
        throw new Error(error)
    }
}


app.post('/soma', async (req, res) => {
    try {
        const { numeros } = req.body;
        const numerosValidados = await validaNumeros(numeros)
        if (validaNumeros.valido) {
            res.status(400).json({ errorMessage: error.message })
        }
        const soma = numeros.reduce((total, valorAtual) => total + valorAtual, 0);
        res.json({ resultado: soma })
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





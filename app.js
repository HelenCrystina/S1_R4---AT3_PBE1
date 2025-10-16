const express = require('express');
const app = express();
const PORT = 8081;
app.use(express.json());

async function validaNumeros(array) {
    try {
        if (!Array.isArray(array)) {
            return { valido: false, message: "A array deve ser de números!" }
        }
        return array.filter(num => typeof num === "number")
    } catch (error) {
        throw new Error(error)
    }
}
app.post('/soma', async (req, res) => {
    try {
        const { numeros } = req.body;
        const numerosFiltrados = await validaNumeros(numeros)
        const soma = numerosFiltrados.reduce((total, valorAtual) => total + valorAtual, 0);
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





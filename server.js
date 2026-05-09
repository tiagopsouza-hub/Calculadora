import express from 'express';

const app = express();
const PORT = 3000

app.use(express.json());

// rotas
// localhost:3000/soma?num1=10&num2=20
app.get('/soma', (req, res) => {
    const num1 = Number(req.query.num1)
    const num2 = Number(req.query.num2)
    const soma = num1 + num2
    res.json({soma:  soma});
    
});

app.delete('/divisao', (req, res) => {
    const num1 = Number(req.query.num1)
    const num2 = Number(req.query.num2)
    
    if(num1 == 0 || num2 == 0 || num1 && num2 == 0){
        res.send('Não é possível dividir por zero')
    }
    
    const divisao = num1 / num2
    res.send(divisao);
//localhost:3000/divisao?num1=20&num2=2
});

app.put('/multiplicacao/:num1/:num2', (req, res) => {
    const num1 = Number(req.params.num1)
    const num2 = Number(req.params.num2)
    const multiplicacao = num1 * num2
    res.send(multiplicacao);
//localhost:3000/multiplicacao/10/20
});

app.post('/subtracao', (req, res) => {
    const num1 = Number(req.body.num1) 
    const num2 = Number(req.body.num2)
    const subtracao = num1 - num2
    res.send(subtracao)
//localhost:3000/subtracao/
//no json: {
	//"num1": 20,
	//"num2": 2
//}
});


app.listen(PORT, () => {
    console.log('Executando na porta ' + PORT)
});

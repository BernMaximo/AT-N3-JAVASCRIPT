const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = 3000;

// Configuração do banco de dados MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '1234',
  database: 'Topicos'
});

// Conecta ao banco de dados MySQL
db.connect((err) => {
  if (err) {
    console.error('Erro ao conectar ao banco de dados:', err);
    return;
  }
  console.log('Conectado ao banco de dados MySQL');
});

// Middleware para processar dados do formulário
app.use(bodyParser.urlencoded({ extended: true }));

// Middleware para servir arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Rota de login
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Consulta SQL para verificar as credenciais
  const query = 'SELECT * FROM usuarios WHERE Nome = ? AND senha = ?';
  db.query(query, [username, password], (err, results) => {
    if (err) {
      console.error('Erro na consulta SQL:', err);
      return res.status(500).send('Erro no servidor');
    }

    if (results.length > 0) {
      res.redirect('/vendas.html');
    } else {
      res.status(401).send('Credenciais inválidas');
    }
  });
});

app.get('/vendas', (req, res) => {
  const sql = 'SELECT NomeProduto FROM topicos.produtos;';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.get('/usuarios', (req, res) => {
  const sql1 = 'SELECT Nome FROM topicos.usuarios;';
  db.query(sql1, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.get('/pagamento', (req, res) => {
  const sql1 = 'SELECT tipo_pagamento FROM topicos.pagamento;';
  db.query(sql1, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.get('/estoque/:nome', (req, res) => {
  const nome = req.params.nome;
  const sql = 'SELECT NomeProduto, Quantidade FROM produtos WHERE NomeProduto = ?';
  db.query(sql, [nome], (err, results) => {
    if (err) return res.status(500).send(err);
    if (results.length === 0) return res.status(404).send('Produto não encontrado');
    res.json(results[0]);
  });
});
// Inicia o servidor
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
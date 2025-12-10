const express = require('express');
const cors = require('cors');
const connectDB = require('./database/connect');

const instrutorRoutes = require('./routes/instrutorRoutes');
const alunoRoutes = require('./routes/alunoRoutes');
const cursoRoutes = require('./routes/cursoRoutes');
const inscricaoRoutes = require('./routes/inscricaoRoutes');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'API de Gerenciamento de Cursos',
    version: '1.0.0',
    endpoints: {
      instrutores: '/api/instrutores',
      alunos: '/api/alunos',
      cursos: '/api/cursos',
      inscricoes: '/api/inscricoes'
    }
  });
});

app.use('/api/instrutores', instrutorRoutes);
app.use('/api/alunos', alunoRoutes);
app.use('/api/cursos', cursoRoutes);
app.use('/api/inscricoes', inscricaoRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

module.exports = app;

# Backend - Sistema de Gerenciamento de Cursos

API REST desenvolvida com Node.js, Express e MongoDB para gerenciar instrutores, alunos, cursos e inscrições.

## Tecnologias

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **MongoDB** - Banco de dados NoSQL
- **Mongoose** - ODM para MongoDB
- **CORS** - Middleware para requisições cross-origin

## Estrutura do Projeto

```
backend_pessoas/
├── src/
│   ├── dao/              # Data Access Objects
│   │   ├── InstrutorDAO.js
│   │   ├── AlunoDAO.js
│   │   ├── CursoDAO.js
│   │   └── InscricaoDAO.js
│   ├── models/           # Schemas Mongoose
│   │   ├── Endereco.js
│   │   ├── Telefone.js
│   │   ├── Instrutor.js
│   │   ├── Aluno.js
│   │   ├── Curso.js
│   │   └── Inscricao.js
│   ├── routes/           # Rotas da API
│   │   ├── instrutorRoutes.js
│   │   ├── alunoRoutes.js
│   │   ├── cursoRoutes.js
│   │   └── inscricaoRoutes.js
│   ├── database/         # Configuração do banco
│   │   └── connect.js
│   └── server.js         # Servidor Express
├── index.js              # Entry point
├── package.json
├── vercel.json
└── README.md
```

## Instalação

### 1. Instalar dependências
```bash
cd backend_pessoas
npm install
```

### 2. Configurar variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto:
```
MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/cursos_db
PORT=3000
```

### 3. Executar o servidor

**Modo desenvolvimento:**
```bash
npm run dev
```

**Modo produção:**
```bash
npm start
```

O servidor estará rodando em `http://localhost:3000`

## Endpoints da API

### Instrutores

- `GET /api/instrutores` - Lista todos os instrutores
- `GET /api/instrutores?nome=João` - Filtra instrutores por nome
- `GET /api/instrutores/:id` - Busca instrutor por ID
- `POST /api/instrutores` - Cria novo instrutor
- `PUT /api/instrutores/:id` - Atualiza instrutor
- `DELETE /api/instrutores/:id` - Exclui instrutor

### Alunos

- `GET /api/alunos` - Lista todos os alunos
- `GET /api/alunos?nome=Maria` - Filtra alunos por nome
- `GET /api/alunos/:id` - Busca aluno por ID
- `POST /api/alunos` - Cria novo aluno
- `PUT /api/alunos/:id` - Atualiza aluno
- `DELETE /api/alunos/:id` - Exclui aluno

### Cursos

- `GET /api/cursos` - Lista todos os cursos
- `GET /api/cursos?titulo=React` - Filtra cursos por título
- `GET /api/cursos?instrutor_id=ID` - Filtra cursos por instrutor
- `GET /api/cursos/:id` - Busca curso por ID
- `POST /api/cursos` - Cria novo curso
- `PUT /api/cursos/:id` - Atualiza curso
- `DELETE /api/cursos/:id` - Exclui curso

### Inscrições

- `GET /api/inscricoes` - Lista todas as inscrições
- `GET /api/inscricoes?aluno_id=ID` - Filtra inscrições por aluno
- `GET /api/inscricoes?curso_id=ID` - Filtra inscrições por curso
- `GET /api/inscricoes/relatorio` - Gera relatório de inscrições
- `GET /api/inscricoes/:id` - Busca inscrição por ID
- `POST /api/inscricoes` - Cria nova inscrição
- `DELETE /api/inscricoes/:id` - Exclui inscrição

## Exemplos de Requisições

### Criar Instrutor
```json
POST /api/instrutores
{
  "nome": "João Silva",
  "email": "joao@email.com",
  "cpf": "12345678900",
  "data_nascimento": "1990-01-15",
  "especialidades": ["Programação", "Design"],
  "endereco": {
    "cep": "12345678",
    "logradouro": "Rua Principal",
    "bairro": "Centro",
    "cidade": "São Paulo",
    "uf": "SP",
    "regiao": "Sudeste"
  },
  "telefones": [
    { "ddd": "11", "numero": "987654321" }
  ]
}
```

### Criar Curso
```json
POST /api/cursos
{
  "titulo": "Desenvolvimento Web com React",
  "descricao": "Curso completo de React",
  "carga_horaria": 40,
  "instrutor_id": "ID_DO_INSTRUTOR"
}
```

### Criar Inscrição
```json
POST /api/inscricoes
{
  "aluno_id": "ID_DO_ALUNO",
  "curso_id": "ID_DO_CURSO"
}
```

## Deploy na Vercel

### 1. Instalar Vercel CLI
```bash
npm i -g vercel
```

### 2. Fazer deploy
```bash
vercel
```

### 3. Configurar variáveis de ambiente
No dashboard da Vercel, adicione a variável:
- `MONGODB_URI`: String de conexão do MongoDB Atlas

## MongoDB Atlas

Para usar o MongoDB Atlas:

1. Crie uma conta em https://www.mongodb.com/cloud/atlas
2. Crie um cluster gratuito
3. Configure o acesso de rede (IP Whitelist)
4. Crie um usuário do banco de dados
5. Copie a string de conexão e adicione no `.env`

## Relacionamentos

- **Instrutor → Endereco**: 1:1 (cascade delete)
- **Instrutor → Telefones**: 1:N (cascade delete)
- **Aluno → Endereco**: 1:1 (cascade delete)
- **Aluno → Telefones**: 1:N (cascade delete)
- **Curso → Instrutor**: N:1 (referência)
- **Inscricao → Aluno**: N:1 (referência)
- **Inscricao → Curso**: N:1 (referência)

## Licença

MIT

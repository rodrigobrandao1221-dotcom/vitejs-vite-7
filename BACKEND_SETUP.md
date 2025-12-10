# Configuração do Backend MongoDB

## O que foi criado

### Estrutura Completa do Backend

Pasta `backend_pessoas/` com:

#### 1. Models (Mongoose Schemas)
- `Endereco.js` - Schema de endereços
- `Telefone.js` - Schema de telefones
- `Instrutor.js` - Schema de instrutores
- `Aluno.js` - Schema de alunos (com matrícula automática)
- `Curso.js` - Schema de cursos
- `Inscricao.js` - Schema de inscrições

#### 2. DAOs (Data Access Objects)
- `InstrutorDAO.js` - Operações CRUD + filtros
- `AlunoDAO.js` - Operações CRUD + filtros
- `CursoDAO.js` - Operações CRUD + filtros
- `InscricaoDAO.js` - Operações CRUD + relatórios

#### 3. Routes (Endpoints REST)
- `instrutorRoutes.js` - GET, POST, PUT, DELETE
- `alunoRoutes.js` - GET, POST, PUT, DELETE
- `cursoRoutes.js` - GET, POST, PUT, DELETE
- `inscricaoRoutes.js` - GET, POST, DELETE + relatório

#### 4. Configurações
- `database/connect.js` - Conexão MongoDB
- `server.js` - Servidor Express principal
- `index.js` - Entry point para Vercel
- `package.json` - Dependências
- `vercel.json` - Configuração de deploy
- `.env.example` - Template de variáveis

### Services no Frontend

Pasta `src/services/`:
- `api.js` - Cliente HTTP base
- `InstrutorService.js` - Comunicação com API de instrutores
- `AlunoService.js` - Comunicação com API de alunos
- `CursoService.js` - Comunicação com API de cursos
- `InscricaoService.js` - Comunicação com API de inscrições

## Passos para Colocar em Produção

### 1. Configurar MongoDB Atlas

```bash
# Acesse: https://www.mongodb.com/cloud/atlas
# 1. Crie uma conta gratuita
# 2. Crie um novo cluster (opção gratuita M0)
# 3. Configure acesso:
#    - Database Access: Crie um usuário e senha
#    - Network Access: Adicione seu IP (ou 0.0.0.0/0 para qualquer)
# 4. Clique em "Connect" > "Connect your application"
# 5. Copie a string de conexão
```

Exemplo de string de conexão:
```
mongodb+srv://usuario:senha@cluster0.xxxxx.mongodb.net/cursos_db?retryWrites=true&w=majority
```

### 2. Deploy do Backend na Vercel

```bash
# 1. Instale a Vercel CLI globalmente
npm install -g vercel

# 2. Entre na pasta do backend
cd backend_pessoas

# 3. Instale as dependências
npm install

# 4. Faça o deploy
vercel

# 5. Siga as instruções:
#    - Set up and deploy? Yes
#    - Which scope? Selecione sua conta
#    - Link to existing project? No
#    - Project name? backend-cursos (ou outro nome)
#    - Directory? ./ (deixe em branco)
#    - Override settings? No

# 6. Após o deploy, configure a variável de ambiente
vercel env add MONGODB_URI

# Cole a string de conexão do MongoDB Atlas
# Selecione: Production, Preview, Development (todas)

# 7. Faça um novo deploy para aplicar as variáveis
vercel --prod
```

Anote a URL gerada, exemplo: `https://backend-cursos.vercel.app`

### 3. Configurar Frontend para Usar o Backend

No arquivo `.env.local` do frontend, atualize:

```bash
# Para desenvolvimento local (backend local)
VITE_API_URL=http://localhost:3000/api

# Para produção (backend na Vercel)
VITE_API_URL=https://seu-backend.vercel.app/api
```

### 4. Deploy do Frontend na Vercel

```bash
# 1. Na raiz do projeto (não dentro de backend_pessoas)
vercel

# 2. Configure as variáveis de ambiente no dashboard:
#    - Settings > Environment Variables
#    - Adicione: VITE_API_URL com o valor da URL do backend

# 3. Faça o deploy final
vercel --prod
```

## Testando Localmente

### 1. Iniciar o Backend

```bash
cd backend_pessoas
npm install
npm run dev
```

Backend rodando em: `http://localhost:3000`

### 2. Testar os Endpoints

Abra o navegador ou use ferramentas como Postman/Insomnia:

```
GET  http://localhost:3000/api/instrutores
GET  http://localhost:3000/api/alunos
GET  http://localhost:3000/api/cursos
GET  http://localhost:3000/api/inscricoes
```

### 3. Iniciar o Frontend

Em outro terminal, na raiz do projeto:

```bash
npm install
npm run dev
```

Frontend rodando em: `http://localhost:5173`

## Migrando Componentes

O componente `ListaInstrutores.jsx` já foi atualizado como exemplo.

Para atualizar os demais componentes, siga o padrão:

### ANTES (LocalStorage):
```javascript
import InstrutorDAO from "../../objetos/dao/InstrutorDAO.mjs";

const instrutorDAO = new InstrutorDAO();
const lista = await instrutorDAO.listar();
```

### DEPOIS (API):
```javascript
import InstrutorService from "../../services/InstrutorService";

const lista = await InstrutorService.listar();
```

### Mudanças de IDs:
- Trocar `id` por `_id`
- Trocar `rowKey="id"` por `rowKey="_id"`
- Trocar `record.id` por `record._id`

## Estrutura da API

### Endpoints Disponíveis

#### Instrutores
```
GET    /api/instrutores          - Lista todos
GET    /api/instrutores?nome=X   - Filtra por nome
GET    /api/instrutores/:id      - Busca por ID
POST   /api/instrutores          - Cria novo
PUT    /api/instrutores/:id      - Atualiza
DELETE /api/instrutores/:id      - Exclui
```

#### Alunos
```
GET    /api/alunos              - Lista todos
GET    /api/alunos?nome=X       - Filtra por nome
GET    /api/alunos/:id          - Busca por ID
POST   /api/alunos              - Cria novo
PUT    /api/alunos/:id          - Atualiza
DELETE /api/alunos/:id          - Exclui
```

#### Cursos
```
GET    /api/cursos                     - Lista todos
GET    /api/cursos?titulo=X            - Filtra por título
GET    /api/cursos?instrutor_id=X      - Filtra por instrutor
GET    /api/cursos/:id                 - Busca por ID
POST   /api/cursos                     - Cria novo
PUT    /api/cursos/:id                 - Atualiza
DELETE /api/cursos/:id                 - Exclui
```

#### Inscrições
```
GET    /api/inscricoes                - Lista todas
GET    /api/inscricoes?aluno_id=X     - Filtra por aluno
GET    /api/inscricoes?curso_id=X     - Filtra por curso
GET    /api/inscricoes/relatorio      - Gera relatório
GET    /api/inscricoes/:id            - Busca por ID
POST   /api/inscricoes                - Cria nova
DELETE /api/inscricoes/:id            - Exclui
```

## Relacionamentos no MongoDB

### Instrutor
```javascript
{
  _id: ObjectId,
  nome: String,
  email: String,
  cpf: String,
  data_nascimento: Date,
  especialidades: [String],
  endereco: ObjectId -> Endereco,
  telefones: [ObjectId] -> Telefone
}
```

### Aluno
```javascript
{
  _id: ObjectId,
  nome: String,
  email: String,
  cpf: String,
  data_nascimento: Date,
  matricula: String (gerada automaticamente),
  data_cadastro: Date,
  endereco: ObjectId -> Endereco,
  telefones: [ObjectId] -> Telefone
}
```

### Curso
```javascript
{
  _id: ObjectId,
  titulo: String,
  descricao: String,
  carga_horaria: Number,
  instrutor: ObjectId -> Instrutor (populado na consulta)
}
```

### Inscrição
```javascript
{
  _id: ObjectId,
  aluno: ObjectId -> Aluno (populado na consulta),
  curso: ObjectId -> Curso (populado na consulta),
  data_inscricao: Date
}
```

## Logs e Troubleshooting

### Ver logs do backend na Vercel
```bash
vercel logs https://seu-backend.vercel.app
```

### Testar conexão com MongoDB
No arquivo `backend_pessoas/src/database/connect.js`, a mensagem "MongoDB conectado com sucesso!" aparecerá nos logs se a conexão for estabelecida.

### Erro CORS
Se houver erro de CORS, verifique se o backend tem:
```javascript
const cors = require('cors');
app.use(cors());
```

### Erro 404
Verifique:
1. URL da API no `.env.local` está correta
2. Backend está rodando
3. Rotas estão registradas no `server.js`

## Documentação Adicional

- README principal: `README.md`
- Guia de integração: `INTEGRACAO_API.md`
- README do backend: `backend_pessoas/README.md`

## Resumo

✅ Backend completo criado com Node.js + Express + MongoDB
✅ Models Mongoose com relacionamentos
✅ DAOs com operações CRUD completas
✅ Rotas REST configuradas
✅ Services criados no frontend
✅ Documentação completa
✅ Configuração para deploy na Vercel
✅ Exemplo de migração (ListaInstrutores)

Próximos passos:
1. Configurar MongoDB Atlas
2. Deploy do backend na Vercel
3. Atualizar URL da API no frontend
4. Migrar demais componentes para usar Services
5. Testar todas as funcionalidades

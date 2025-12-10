# Sistema de Gerenciamento de Cursos - Versão 2.0

Sistema completo para gerenciamento de instrutores, cursos, alunos e inscrições, com backend MongoDB e frontend React totalmente responsivo.

## Novidades da Versão 2.0

### Sistema de Matrícula Renovado

- Cada inscrição agora gera uma matrícula única por curso
- Um aluno pode ter diferentes matrículas em cursos diferentes
- Matrícula gerada automaticamente no formato: `ANOXXXXXXXXX`

### Backend MongoDB Integrado

- API REST completa com Node.js + Express + MongoDB
- Todos os dados persistentes no MongoDB Atlas
- Services encapsulam todas as operações de API
- Suporte completo a relacionamentos entre entidades

### Relatório com Filtros Avançados

- Filtro por curso específico
- Filtro por nome do aluno
- Estatísticas em tempo real
- Visualização expandida com lista de alunos

### Responsividade Total

- Layout adaptável para desktop, tablet e mobile
- Menu lateral drawer em dispositivos móveis
- Tabelas com scroll horizontal
- Tipografia fluida e cards responsivos

## Tecnologias

### Frontend
- React 18
- Vite
- Ant Design
- React Router DOM
- Day.js

### Backend
- Node.js
- Express
- MongoDB + Mongoose
- CORS

## Instalação Rápida

### 1. Clonar e Instalar Dependências

```bash
# Frontend
npm install

# Backend
cd backend_pessoas
npm install
cd ..
```

### 2. Configurar MongoDB

1. Crie uma conta no [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crie um cluster gratuito
3. Configure acesso de rede e usuário
4. Copie a string de conexão

### 3. Configurar Variáveis de Ambiente

**Backend** (`backend_pessoas/.env`):
```
MONGODB_URI=sua_string_de_conexao
PORT=3000
```

**Frontend** (`.env.local`):
```
VITE_API_URL=http://localhost:3000/api
```

### 4. Iniciar os Servidores

**Terminal 1 - Backend:**
```bash
cd backend_pessoas
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

Acesse: `http://localhost:5173`

## Build para Produção

```bash
# Frontend
npm run build
npm run preview

# Backend
cd backend_pessoas
npm start
```

## Deploy

### Backend (Vercel)

```bash
cd backend_pessoas
vercel
```

Configure a variável `MONGODB_URI` no dashboard da Vercel.

### Frontend (Vercel)

```bash
vercel
```

Configure a variável `VITE_API_URL` com a URL do backend.

## Estrutura do Projeto

```
├── src/
│   ├── componentes/           # Componentes React
│   │   ├── cadastrainstrutor/
│   │   ├── cadastracurso/
│   │   ├── cadastraaluno/
│   │   ├── cadastrainscricao/
│   │   ├── listainstrutor/    ✅ Atualizado
│   │   ├── listacurso/        ✅ Atualizado
│   │   ├── listaaluno/        ✅ Atualizado
│   │   ├── listainscricao/
│   │   ├── visualizainstrutor/
│   │   ├── visualizacurso/
│   │   ├── visualizaaluno/
│   │   └── relatorio/         ✅ Atualizado com filtros
│   ├── services/              # Services de API
│   │   ├── api.js
│   │   ├── InstrutorService.js
│   │   ├── AlunoService.js
│   │   ├── CursoService.js
│   │   └── InscricaoService.js
│   ├── layout/
│   │   └── MainLayout.jsx     # Layout responsivo
│   └── routes/
│       └── AppRoutes.jsx
├── backend_pessoas/
│   ├── src/
│   │   ├── models/            # Schemas Mongoose
│   │   ├── dao/               # Data Access Objects
│   │   ├── routes/            # Rotas da API
│   │   ├── database/          # Conexão MongoDB
│   │   └── server.js
│   └── index.js
├── .env.local                 # Variáveis frontend
└── backend_pessoas/.env       # Variáveis backend
```

## Funcionalidades Principais

### Instrutores
- Cadastro com especialidades múltiplas
- Endereço com busca automática por CEP
- Múltiplos telefones
- Listagem com filtro por nome

### Cursos
- Vinculação com instrutor
- Carga horária
- Listagem com filtro por título

### Alunos
- Cadastro completo
- Endereço com busca automática por CEP
- Múltiplos telefones

### Inscrições
- Matrícula única por curso
- Validação de duplicatas
- Listagem com todos os dados

### Relatórios
- Filtro por curso
- Filtro por aluno
- Estatísticas em tempo real
- Lista expandida de alunos por curso

## API Endpoints

### Instrutores
```
GET    /api/instrutores
GET    /api/instrutores/:id
GET    /api/instrutores?nome=X
POST   /api/instrutores
PUT    /api/instrutores/:id
DELETE /api/instrutores/:id
```

### Alunos
```
GET    /api/alunos
GET    /api/alunos/:id
GET    /api/alunos?nome=X
POST   /api/alunos
PUT    /api/alunos/:id
DELETE /api/alunos/:id
```

### Cursos
```
GET    /api/cursos
GET    /api/cursos/:id
GET    /api/cursos?titulo=X
GET    /api/cursos?instrutor_id=X
POST   /api/cursos
PUT    /api/cursos/:id
DELETE /api/cursos/:id
```

### Inscrições
```
GET    /api/inscricoes
GET    /api/inscricoes/:id
GET    /api/inscricoes?aluno_id=X
GET    /api/inscricoes?curso_id=X
GET    /api/inscricoes/relatorio
POST   /api/inscricoes
DELETE /api/inscricoes/:id
```

## Responsividade

### Desktop (> 1024px)
- Layout completo em tela cheia
- Menu horizontal no topo
- Tabelas com todas as colunas visíveis

### Tablet (768px - 1024px)
- Layout adaptado
- Menu horizontal ou drawer
- Tabelas com scroll horizontal

### Mobile (< 768px)
- Menu drawer lateral
- Botões empilhados verticalmente
- Cards responsivos
- Tabelas com scroll horizontal
- Inputs com largura máxima

## Componentes Atualizados

Componentes já migrados para usar Services da API:

- ✅ ListaInstrutores.jsx
- ✅ ListaAlunos.jsx
- ✅ ListaCursos.jsx
- ✅ RelatorioInscricoes.jsx (com filtros)

## Migração Pendente

Alguns componentes ainda precisam ser atualizados para usar Services.
Consulte `MIGRATION_GUIDE.md` para instruções detalhadas.

## Problemas Comuns

### Backend não conecta ao MongoDB

- Verifique a string de conexão no `.env`
- Verifique se o IP está liberado no MongoDB Atlas
- Verifique se o usuário e senha estão corretos

### Frontend não carrega dados

- Verifique se o backend está rodando
- Verifique a URL da API no `.env.local`
- Abra o console do navegador para ver erros

### Erro CORS

- Verifique se o CORS está habilitado no backend
- Verifique se a origem está permitida

## Scripts Disponíveis

### Frontend
```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Build para produção
npm run preview  # Preview da build
npm run lint     # Verificar código
```

### Backend
```bash
npm run dev      # Inicia com nodemon
npm start        # Inicia em produção
```

## Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## Suporte

Para problemas ou dúvidas:

1. Consulte `MIGRATION_GUIDE.md`
2. Consulte `CHANGELOG.md`
3. Verifique o console do navegador
4. Verifique os logs do backend

## Licença

MIT

## Desenvolvido

Sistema de Cursos - Bolsa Futuro Digital 2025

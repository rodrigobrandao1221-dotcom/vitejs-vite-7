# Guia de Integração com a API Backend

Este guia explica como integrar o frontend com o backend MongoDB.

## Mudanças Necessárias

### 1. Configuração da URL da API

O arquivo `.env.local` já foi criado com:
```
VITE_API_URL=http://localhost:3000/api
```

Para produção, atualize para a URL do backend hospedado na Vercel.

### 2. Mudanças nos Componentes

Todos os componentes precisam ser atualizados para:

1. **Importar Services ao invés de DAOs:**
```javascript
// ANTES:
import InstrutorDAO from "../../objetos/dao/InstrutorDAO.mjs";
const instrutorDAO = new InstrutorDAO();

// DEPOIS:
import InstrutorService from "../../services/InstrutorService";
```

2. **Usar Services ao invés de DAOs:**
```javascript
// ANTES:
await instrutorDAO.listar();

// DEPOIS:
await InstrutorService.listar();
```

3. **Trocar `id` por `_id` (MongoDB usa _id):**
```javascript
// ANTES:
rowKey="id"
record.id

// DEPOIS:
rowKey="_id"
record._id
```

### 3. Componentes a Atualizar

#### Instrutores
- ✅ `ListaInstrutores.jsx` - ATUALIZADO
- ⏳ `InstrutorForm.jsx`
- ⏳ `VisualizarInstrutor.jsx`

#### Alunos
- ⏳ `ListaAlunos.jsx`
- ⏳ `AlunoForm.jsx`
- ⏳ `VisualizarAluno.jsx`

#### Cursos
- ⏳ `ListaCursos.jsx`
- ⏳ `CursoForm.jsx`
- ⏳ `VisualizarCurso.jsx`

#### Inscrições
- ⏳ `ListaInscricoes.jsx`
- ⏳ `InscricaoForm.jsx`
- ⏳ `RelatorioInscricoes.jsx`

### 4. Campos que Mudaram

MongoDB retorna alguns campos diferentes:

| LocalStorage | MongoDB |
|--------------|---------|
| `id` | `_id` |
| `created_at` | `createdAt` |
| `updated_at` | `updatedAt` |
| `instrutor_id` | `instrutor._id` (populado) |
| `aluno_id` | `aluno._id` (populado) |
| `curso_id` | `curso._id` (populado) |

### 5. Mapeamento de Campos em Cursos

```javascript
// ANTES (LocalStorage):
{
  id: "123",
  instrutor_id: "456",
  instrutor: { id: "456", nome: "João" }
}

// DEPOIS (MongoDB):
{
  _id: "507f1f77bcf86cd799439011",
  instrutor: {
    _id: "507f1f77bcf86cd799439012",
    nome: "João",
    email: "joao@email.com"
  }
}
```

### 6. Deploy do Backend

1. **Criar conta no MongoDB Atlas:**
   - Acesse https://www.mongodb.com/cloud/atlas
   - Crie um cluster gratuito
   - Configure acesso de rede (IP Whitelist)
   - Crie usuário do banco
   - Copie a string de conexão

2. **Deploy na Vercel:**
```bash
cd backend_pessoas
npm install
vercel
```

3. **Configurar variável de ambiente:**
   - No dashboard da Vercel
   - Settings > Environment Variables
   - Adicione: `MONGODB_URI` com a string de conexão

### 7. Atualizar Frontend para Produção

No arquivo `.env.local`, mude para a URL do backend em produção:
```
VITE_API_URL=https://seu-backend.vercel.app/api
```

### 8. Testando Localmente

1. **Iniciar o backend:**
```bash
cd backend_pessoas
npm install
npm run dev
```

2. **Iniciar o frontend:**
```bash
npm run dev
```

3. **Testar os endpoints:**
- http://localhost:3000/api/instrutores
- http://localhost:3000/api/alunos
- http://localhost:3000/api/cursos
- http://localhost:3000/api/inscricoes

## Exemplo Completo de Atualização

### ListaInstrutores.jsx - ANTES
```javascript
import InstrutorDAO from "../../objetos/dao/InstrutorDAO.mjs";

export default function ListaInstrutores() {
  const instrutorDAO = new InstrutorDAO();

  async function carregarLista() {
    const lista = await instrutorDAO.listar();
    setDados(lista);
  }

  return (
    <Table
      dataSource={dados}
      rowKey="id"
      columns={[
        {
          render: (_, record) => (
            <Button onClick={() => navigate(`/instrutores/editar/${record.id}`)}>
              Editar
            </Button>
          )
        }
      ]}
    />
  );
}
```

### ListaInstrutores.jsx - DEPOIS
```javascript
import InstrutorService from "../../services/InstrutorService";

export default function ListaInstrutores() {
  async function carregarLista() {
    const lista = await InstrutorService.listar();
    setDados(lista);
  }

  return (
    <Table
      dataSource={dados}
      rowKey="_id"
      columns={[
        {
          render: (_, record) => (
            <Button onClick={() => navigate(`/instrutores/editar/${record._id}`)}>
              Editar
            </Button>
          )
        }
      ]}
    />
  );
}
```

## Troubleshooting

### Erro CORS
Se houver erro de CORS, verifique se o backend está configurado com:
```javascript
app.use(cors());
```

### Erro 404
Verifique se a URL da API está correta no `.env.local`

### Dados não aparecem
1. Verifique se o backend está rodando
2. Verifique o console do navegador para erros
3. Teste os endpoints diretamente no navegador
4. Verifique se o MongoDB está conectado (logs do backend)

### Erro ao salvar
Verifique se os campos obrigatórios estão sendo enviados corretamente no formato esperado pela API.

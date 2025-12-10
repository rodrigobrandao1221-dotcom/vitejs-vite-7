# Guia de Migração - DAO para Services

Este guia ajuda a atualizar os componentes restantes que ainda usam DAO para usar Services.

## Componentes a Atualizar

Os seguintes componentes ainda precisam ser atualizados:

1. `src/componentes/cadastraaluno/AlunoForm.jsx`
2. `src/componentes/cadastracurso/CursoForm.jsx`
3. `src/componentes/cadastrainstrutor/InstrutorForm.jsx`
4. `src/componentes/cadastrainscricao/InscricaoForm.jsx`
5. `src/componentes/visualizaaluno/VisualizarAluno.jsx`
6. `src/componentes/visualizacurso/VisualizarCurso.jsx`
7. `src/componentes/visualizainstrutor/VisualizarInstrutor.jsx`
8. `src/componentes/listainscricao/ListaInscricoes.jsx`

## Passo a Passo para Migração

### 1. Alterar Imports

#### ANTES:
```javascript
import AlunoDAO from "../../objetos/dao/AlunoDAO.mjs";
const alunoDAO = new AlunoDAO();
```

#### DEPOIS:
```javascript
import AlunoService from "../../services/AlunoService";
```

### 2. Alterar Chamadas de Métodos

#### ANTES:
```javascript
const lista = await alunoDAO.listar();
await alunoDAO.salvar(dados);
await alunoDAO.atualizar(id, dados);
await alunoDAO.excluir(id);
```

#### DEPOIS:
```javascript
const lista = await AlunoService.listar();
await AlunoService.salvar(dados);
await AlunoService.atualizar(id, dados);
await AlunoService.excluir(id);
```

### 3. Trocar `id` por `_id`

#### ANTES:
```javascript
record.id
rowKey="id"
navigate(`/alunos/editar/${record.id}`)
```

#### DEPOIS:
```javascript
record._id
rowKey="_id"
navigate(`/alunos/editar/${record._id}`)
```

### 4. Alterar Mapeamento de Campos

Para componentes que usam múltiplos DAOs:

#### ANTES:
```javascript
const instrutorDAO = new InstrutorDAO();
const lista = await instrutorDAO.listar();
const instrutor = lista.find(i => i.id === instrutorId);
```

#### DEPOIS:
```javascript
import InstrutorService from "../../services/InstrutorService";
const lista = await InstrutorService.listar();
const instrutor = lista.find(i => i._id === instrutorId);
```

## Exemplo Completo de Migração

### ListaAlunos.jsx - ANTES

```javascript
import AlunoDAO from "../../objetos/dao/AlunoDAO.mjs";

export default function ListaAlunos() {
  const alunoDAO = new AlunoDAO();

  async function carregarLista() {
    const lista = await alunoDAO.listar();
    setDados(lista);
  }

  async function excluirAluno(id) {
    await alunoDAO.excluir(id);
  }

  const colunas = [
    {
      render: (_, record) => (
        <Button onClick={() => navigate(`/alunos/editar/${record.id}`)}>
          Editar
        </Button>
      )
    }
  ];

  return (
    <Table
      dataSource={dados}
      rowKey="id"
    />
  );
}
```

### ListaAlunos.jsx - DEPOIS

```javascript
import AlunoService from "../../services/AlunoService";

export default function ListaAlunos() {
  async function carregarLista() {
    const lista = await AlunoService.listar();
    setDados(lista);
  }

  async function excluirAluno(id) {
    await AlunoService.excluir(id);
  }

  const colunas = [
    {
      render: (_, record) => (
        <Button onClick={() => navigate(`/alunos/editar/${record._id}`)}>
          Editar
        </Button>
      )
    }
  ];

  return (
    <Table
      dataSource={dados}
      rowKey="_id"
    />
  );
}
```

## Componentes Específicos

### InscricaoForm.jsx

Este componente tem uma mudança importante: agora exibe uma mensagem informando que cada inscrição gera uma matrícula única.

```javascript
import InscricaoService from "../../services/InscricaoService";
import AlunoService from "../../services/AlunoService";
import CursoService from "../../services/CursoService";

// Adicionar Alert informativo:
<Alert
  message="Nova Matrícula por Curso"
  description="Cada inscrição gerará uma matrícula única para o curso."
  type="info"
  showIcon
/>
```

### ListaInscricoes.jsx

Atualizar para exibir a matrícula da inscrição:

```javascript
{
  title: "Matrícula do Curso",
  dataIndex: "matricula",
  key: "matricula",
}
```

## Responsividade Adicional

Ao atualizar os componentes, adicione estas melhorias:

### 1. Flex Wrap nos Cabeçalhos

```javascript
<div style={{
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",  // Adicionar
  gap: 12,           // Adicionar
}}>
```

### 2. Scroll Horizontal nas Tabelas

```javascript
<Table
  scroll={{ x: 800 }}  // Adicionar
/>
```

### 3. Largura Máxima nos Inputs

```javascript
<Input
  style={{ width: 300, maxWidth: "100%" }}  // Adicionar maxWidth
/>
```

## Checklist de Migração

Para cada componente, verifique:

- [ ] Importar Service ao invés de DAO
- [ ] Remover instanciação `new DAO()`
- [ ] Trocar chamadas de método para Service
- [ ] Trocar `id` por `_id`
- [ ] Trocar `rowKey="id"` por `rowKey="_id"`
- [ ] Adicionar `flexWrap: "wrap"` nos containers
- [ ] Adicionar `scroll={{ x: number }}` nas tabelas
- [ ] Adicionar `maxWidth: "100%"` nos inputs
- [ ] Testar em mobile e desktop
- [ ] Verificar se o build passa: `npm run build`

## Testando

Após atualizar um componente:

1. Teste a listagem
2. Teste o cadastro
3. Teste a edição
4. Teste a exclusão
5. Teste em tela pequena (mobile)
6. Rode o build: `npm run build`

## Problemas Comuns

### Erro: "Cannot read property '_id' of undefined"

Causa: Tentando acessar `_id` antes de verificar se o objeto existe.

Solução:
```javascript
// ANTES:
record.aluno._id

// DEPOIS:
record.aluno?._id || "Sem aluno"
```

### Erro: "DAO is not defined"

Causa: Esqueceu de remover a importação ou instanciação do DAO.

Solução: Remova completamente as referências ao DAO e use apenas Service.

## Suporte

Se encontrar problemas durante a migração:

1. Verifique o console do navegador para erros
2. Verifique se o backend está rodando
3. Verifique se o `.env.local` tem a URL correta
4. Compare com componentes já migrados (ListaInstrutores, ListaAlunos, ListaCursos)

## Componentes Já Migrados (Referência)

Use estes como referência:

- `src/componentes/listainstrutor/ListaInstrutores.jsx` ✅
- `src/componentes/listaaluno/ListaAlunos.jsx` ✅
- `src/componentes/listacurso/ListaCursos.jsx` ✅
- `src/componentes/relatorio/RelatorioInscricoes.jsx` ✅

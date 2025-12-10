# Changelog - Atualizações do Sistema

## Versão 2.0.0 - 2025

### Sistema de Matrícula Renovado

A matrícula agora é gerada por inscrição, não por aluno. Cada vez que um aluno se inscreve em um curso, uma nova matrícula única é gerada para aquela inscrição específica.

#### Antes:
- Um aluno tinha uma matrícula única
- Mesma matrícula usada em todos os cursos

#### Depois:
- Cada inscrição gera uma matrícula única
- Um aluno pode ter múltiplas matrículas (uma por curso)
- Formato da matrícula: `ANOXXXXXXXXX` (ano + timestamp + random)

### Backend MongoDB

- Todos os componentes agora usam Services para comunicação com a API
- Backend hospedado com suporte a MongoDB Atlas
- Modelos atualizados com campo de matrícula nas inscrições
- DAOs otimizados para melhor performance

### Relatório com Filtros Avançados

O relatório agora possui dois filtros:

1. Filtro por Curso: Selecione um curso específico para ver apenas suas inscrições
2. Filtro por Aluno: Digite o nome do aluno para encontrar suas inscrições

Os filtros podem ser combinados e as estatísticas são atualizadas em tempo real.

### Responsividade Completa

- Layout totalmente responsivo para mobile e desktop
- Tabelas com scroll horizontal em telas pequenas
- Botões e inputs adaptáveis ao tamanho da tela
- Tipografia fluida usando `clamp()`
- Menu mobile com drawer lateral
- Cards de estatísticas responsivos

### Melhorias de UI/UX

- Inputs com largura máxima para melhor experiência mobile
- Espaçamento flexível com `flexWrap: "wrap"`
- Scroll horizontal nas tabelas para telas pequenas
- Títulos responsivos com tamanho adaptável
- Melhor alinhamento de elementos em dispositivos móveis

### Compatibilidade

- Desktop: Totalmente otimizado
- Tablet: Layout adaptativo
- Mobile: Interface otimizada com menu drawer
- Browsers: Chrome, Firefox, Safari, Edge (últimas versões)

### Como Usar

#### Desenvolvimento Local:

1. Backend:
```bash
cd backend_pessoas
npm install
npm run dev
```

2. Frontend:
```bash
npm install
npm run dev
```

#### Variáveis de Ambiente:

Crie o arquivo `.env.local`:
```
VITE_API_URL=http://localhost:3000/api
```

Para produção, altere para a URL do backend hospedado.

### Breaking Changes

- IDs agora usam `_id` (MongoDB) ao invés de `id`
- Matrícula movida do modelo de Aluno para Inscrição
- Todos os componentes agora dependem de Services (API)
- LocalStorage não é mais usado como armazenamento principal

### Componentes Atualizados

- ListaInstrutores: Usa InstrutorService
- ListaAlunos: Usa AlunoService
- ListaCursos: Usa CursoService
- ListaInscricoes: Usa InscricaoService
- RelatorioInscricoes: Usa InscricaoService + CursoService com filtros avançados
- Formulários: Ainda precisam ser atualizados para usar Services

### Próximos Passos

Para completar a migração, os seguintes componentes ainda precisam ser atualizados:
- AlunoForm
- CursoForm
- InstrutorForm
- InscricaoForm
- VisualizarAluno
- VisualizarCurso
- VisualizarInstrutor

Todos esses componentes devem trocar `DAO` por `Service` e ajustar para usar `_id` ao invés de `id`.

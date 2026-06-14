# CRM App — estilo Pipedrive

CRM construído com Next.js 14, TypeScript e Tailwind CSS.

## Requisitos

- Node.js 18+
- npm ou yarn

## Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em desenvolvimento
npm run dev
```

Acesse: http://localhost:3000

## Estrutura

```
src/
├── app/
│   ├── layout.tsx       # Layout raiz
│   ├── page.tsx         # Página principal
│   └── globals.css      # Estilos globais
├── components/
│   ├── Sidebar.tsx      # Navegação lateral
│   ├── Topbar.tsx       # Barra superior
│   ├── MetricsBar.tsx   # Métricas do pipeline
│   ├── PipelineView.tsx # Kanban de negócios
│   ├── DealCard.tsx     # Card de negócio
│   ├── ContactsView.tsx # Tabela de contatos
│   └── ActivitiesView.tsx # Feed de atividades
├── lib/
│   ├── data.ts          # Dados mockados
│   └── utils.ts         # Utilitários (cores, moeda)
└── types/
    └── index.ts         # Tipos TypeScript
```

## Próximos passos

- Conectar ao Supabase para persistência de dados
- Adicionar formulários de criação (negócio, contato)
- Implementar drag-and-drop no kanban
- Autenticação com Supabase Auth

<h1 align="center">Backoffice React</h1>

<div align="center">

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)

</div>

O **Backoffice React** é uma aplicação web de gerenciamento administrativo que centraliza o controle de usuários, pedidos e comissões em uma única interface.

A aplicação permite visualizar e gerenciar informações por meio de tabelas interativas, filtros, ações de edição e indicadores de status. Também conta com um dashboard para acompanhamento das informações e uma interface adaptável com suporte a temas claro e escuro.

Os dados são inicialmente disponibilizados em arquivos JSON locais e carregados por serviços específicos. As alterações realizadas são gerenciadas por meio da Context API do React e persistidas no `localStorage` do navegador, dispensando a necessidade de um backend ou banco de dados remoto.

## ✅ Funcionalidades

- Dashboard com indicadores e informações gerais;
- Listagem e gerenciamento de usuários;
- Busca e filtragem de registros;
- Edição de informações dos usuários;
- Alteração do status de usuários (ativo/inativo);
- Listagem e acompanhamento de pedidos;
- Visualização detalhada de pedidos e seus respectivos itens;
- Gerenciamento de comissões dos vendedores;
- Marcação de comissões como pagas;
- Cálculo e totalização de valores;
- Persistência das alterações utilizando `localStorage`;
- Alternância entre temas claro e escuro.

## 🚀 Demonstração de uso

<div align="center">

<!-- Inserir GIF ou vídeo de demonstração -->

</div>

## 🧩 Ferramentas de desenvolvimento

| Tecnologias utilizadas | Descrição |
|---|---|
| ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) | Biblioteca JavaScript para construção de interfaces baseadas em componentes. |
| ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) | Superset do JavaScript que adiciona tipagem estática ao projeto. |
| ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white) | Framework CSS utilitário para estilização das interfaces. |
| ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white) | Ferramenta de desenvolvimento e build da aplicação. |
| ![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white) | Sistema de controle de versão. |
| ![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white) | Plataforma de hospedagem e colaboração de código. |

##

| Bibliotecas utilizadas | Descrição |
|---|---|
| ![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white) | Gerenciamento de rotas e navegação entre páginas. |
| ![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white) | Componentes de interface reutilizáveis e personalizáveis. |
| ![Lucide React](https://img.shields.io/badge/Lucide_React-F56565?style=for-the-badge&logo=lucide&logoColor=white) | Biblioteca de ícones SVG para aplicações React. |
| ![TanStack Table](https://img.shields.io/badge/TanStack_Table-FF4154?style=for-the-badge&logo=reacttable&logoColor=white) | Biblioteca para construção e gerenciamento de tabelas com recursos de ordenação, filtros e paginação. |
| ![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white) | Biblioteca para gerenciamento de formulários, controle de campos e validação de dados em aplicações React. |

## 📂 Estrutura do projeto

```text
backoffice-react/
├── public/
│   └── data/
│       ├── commissions.json
│       ├── orderItems.json
│       ├── orders.json
│       └── users.json
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppLayout.tsx
│   │   │   ├── Header.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── shared/
│   │   │   ├── table/
│   │   │   │   ├── DataTableFeatures.ts
│   │   │   │   └── DataTablePagination.tsx
│   │   │   └── ThemeToggle.tsx
│   │   └── ui/
│   │       ├── accordion.tsx
│   │       ├── avatar.tsx
│   │       ├── ...
│   ├── contexts/
│   │   ├── DataContext.tsx
│   │   ├── DataProvider.tsx
│   │   └── ThemeProvider.tsx
│   ├── hooks/
│   │   ├── useData.ts
│   │   └── useMobile.ts
│   ├── pages/
│   │   ├── Commissions/
│   │   │   ├── table/
│   │   │   │   ├── CommissionsColumns.tsx
│   │   │   │   └── CommissionsDataTable.tsx
│   │   │   └── Commissions.tsx
│   │   ├── Dashboard/
│   │   │   ├── components/
│   │   │   │   ├── CardCommissions.tsx
│   │   │   │   ├── CardOrders.tsx
│   │   │   │   └── CardUsers.tsx
│   │   │   └── Dashboard.tsx
│   │   ├── Orders/
│   │   │   ├── components/
│   │   │   │   ├── OrderDetails.tsx
│   │   │   │   └── OrdersActionsCell.tsx
│   │   │   ├── table/
│   │   │   │   ├── OrderDataTable.tsx
│   │   │   │   └── OrdersColumns.tsx
│   │   │   └── OrdersList.tsx
│   │   └── Users/
│   │       ├── components/
│   │       │   ├── UserActionsCell.tsx
│   │       │   ├── UserDetails.tsx
│   │       │   └── UserStatusAction.tsx
│   │       ├── table/
│   │       │   ├── UserDataTable.tsx
│   │       │   └── UsersColumns.tsx
│   │       └── UsersList.tsx
│   ├── services/
│   │   ├── commissionService.ts
│   │   ├── orderService.ts
│   │   └── userService.ts
│   ├── types/
│   │   ├── commission.ts
│   │   ├── index.ts
│   │   ├── order.ts
│   │   └── user.ts
│   ├── utils/
│   │   ├── formatCurrency.ts
│   │   ├── formatDate.ts
│   │   └── getInicials.ts
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── router.tsx
├── .gitignore
├── .oxlintrc.json
├── components.json
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## 🦴 Estrutura dos dados
<img width="1472" height="636" alt="dados" src="https://github.com/user-attachments/assets/5f1680f3-a541-4c73-aba9-c56a202d6183" />



## 🔨 Construção e instalação de dependências

1. Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

2. Navegue até o diretório do projeto:

```bash
cd backoffice-react
```

3. Instale as dependências:

```bash
npm install
```

4. Abra o projeto no Visual Studio Code:

```bash
code .
```

## ▶️ Execução

1. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

2. Para gerar a versão de produção:

```bash
npm run build
```

3. Para visualizar a versão de produção localmente:

```bash
npm run preview
```

## 💾 Gerenciamento e persistência de dados

A aplicação utiliza uma arquitetura baseada em serviços e Context API para organizar o acesso e o gerenciamento dos dados.

- **JSON:** arquivos locais utilizados como fonte inicial de dados.
- **Services:** responsáveis pela leitura e disponibilização dos dados.
- **Context API:** centraliza os estados e as funções de atualização compartilhados entre os componentes.
- **LocalStorage:** armazena as alterações realizadas, mantendo os dados após a atualização da página.

Essa abordagem permite simular operações de gerenciamento de dados sem a necessidade de implementar uma API ou banco de dados externo.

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

| Tecnologias utilizadas                                                                                                 | Descrição                                                                    |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)                    | Biblioteca JavaScript para construção de interfaces baseadas em componentes. |
| ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)      | Superset do JavaScript que adiciona tipagem estática ao projeto.             |
| ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white) | Framework CSS utilitário para estilização das interfaces.                    |
| ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)                        | Ferramenta de desenvolvimento e build da aplicação.                          |
| ![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)                           | Sistema de controle de versão.                                               |
| ![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)                  | Plataforma de hospedagem e colaboração de código.                            |

##

| Bibliotecas utilizadas                                                                                                         | Descrição                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| ![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)        | Gerenciamento de rotas e navegação entre páginas.                                                          |
| ![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)                | Componentes de interface reutilizáveis e personalizáveis.                                                  |
| ![Lucide React](https://img.shields.io/badge/Lucide_React-F56565?style=for-the-badge&logo=lucide&logoColor=white)              | Biblioteca de ícones SVG para aplicações React.                                                            |
| ![TanStack Table](https://img.shields.io/badge/TanStack_Table-FF4154?style=for-the-badge&logo=reacttable&logoColor=white)      | Biblioteca para construção e gerenciamento de tabelas com recursos de ordenação, filtros e paginação.      |
| ![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white) | Biblioteca para gerenciamento de formulários, controle de campos e validação de dados em aplicações React. |

## 📂 Estrutura do projeto

```text
backoffice-react/
├── public/
│   └── data/                          # Arquivos JSON utilizados como fonte inicial de dados
│       ├── commissions.json
│       ├── orderItems.json
│       ├── orders.json
│       └── users.json
├── src/
│   ├── components/
│   │   ├── layout/                    # Componentes estruturais e de navegação
│   │   │   ├── AppLayout.tsx          # Layout principal que organiza a estrutura das páginas
│   │   │   ├── Header.tsx             # Cabeçalho da aplicação
│   │   │   └── Sidebar.tsx            # Menu lateral de navegação
│   │   ├── shared/                    # Componentes reutilizáveis entre diferentes páginas
│   │   │   ├── table/                 # Componentes compartilhados pelas tabelas
│   │   │   │   ├── DataTableFeatures.ts # Recursos de busca e filtragem das tabelas
│   │   │   │   └── DataTablePagination.tsx # Controles de paginação das tabelas
│   │   │   └── ThemeToggle.tsx        # Controle de alternância entre temas claro e escuro
│   │   └── ui/                        # Componentes de interface da biblioteca shadcn/ui
│   │       ├── accordion.tsx
│   │       ├── avatar.tsx
│   │       ├── ...
│   ├── contexts/
│   │   ├── DataContext.tsx            # Definição e tipagem do contexto global de dados
│   │   ├── DataProvider.tsx           # Gerenciamento dos estados, atualizações e persistência dos dados
│   │   └── ThemeProvider.tsx          # Gerenciamento do tema visual da aplicação
│   ├── hooks/
│   │   ├── useData.ts                 # Hook personalizado para acessar o contexto de dados
│   │   └── useMobile.ts               # Hook para identificar condições de visualização mobile
│   ├── pages/
│   │   ├── Commissions/
│   │   │   ├── table/
│   │   │   │   ├── CommissionsColumns.tsx # Definição das colunas e renderização dos dados da tabela
│   │   │   │   └── CommissionsDataTable.tsx # Tabela de comissões e seus recursos de interação
│   │   │   └── Commissions.tsx        # Página principal de comissões
│   │   ├── Dashboard/
│   │   │   ├── components/
│   │   │   │   ├── CardCommissions.tsx # Indicadores e totalizadores de comissões
│   │   │   │   ├── CardOrders.tsx      # Indicadores relacionados aos pedidos
│   │   │   │   └── CardUsers.tsx       # Indicadores relacionados aos usuários
│   │   │   └── Dashboard.tsx          # Página principal do dashboard com indicadores administrativos
│   │   ├── Orders/
│   │   │   ├── components/
│   │   │   │   ├── OrderDetails.tsx    # Exibição detalhada das informações de um pedido
│   │   │   │   └── OrdersActionsCell.tsx # Ações disponíveis para cada pedido na tabela
│   │   │   ├── table/
│   │   │   │   ├── OrderDataTable.tsx # Tabela de pedidos e seus recursos de interação
│   │   │   │   └── OrdersColumns.tsx  # Definição das colunas e renderização dos dados da tabela
│   │   │   └── OrdersList.tsx         # Página principal de listagem de pedidos
│   │   └── Users/
│   │       ├── components/
│   │       │   ├── UserActionsCell.tsx # Ações disponíveis para cada usuário na tabela
│   │       │   ├── UserDetails.tsx     # Exibição detalhada das informações de um usuário
│   │       │   └── UserStatusAction.tsx # Ação para alternar o status do usuário
│   │       ├── table/
│   │       │   ├── UserDataTable.tsx  # Tabela de usuários e seus recursos de interação
│   │       │   └── UsersColumns.tsx   # Definição das colunas e renderização dos dados da tabela
│   │       └── UsersList.tsx          # Página principal de listagem de usuários
│   ├── services/                      # Camada responsável pelo carregamento dos dados
│   │   ├── commissionService.ts
│   │   ├── orderService.ts
│   │   └── userService.ts
│   ├── types/                         # Definições e contratos de tipagem da aplicação
│   │   ├── commission.ts
│   │   ├── index.ts                   # Exportação centralizada dos tipos
│   │   ├── order.ts
│   │   └── user.ts
│   ├── utils/                         # Funções utilitárias compartilhadas
│   │   ├── formatCurrency.ts          # Formatação de valores monetários
│   │   ├── formatDate.ts              # Formatação de datas
│   │   └── getInicials.ts              # Extração das iniciais de nomes
│   ├── App.tsx                        # Componente raiz da aplicação
│   ├── index.css                      # Estilos globais e configurações do Tailwind CSS
│   ├── main.tsx                       # Ponto de entrada da aplicação React
│   └── router.tsx                     # Definição das rotas e navegação da aplicação
├── ...                                # Arquivos de configuração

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

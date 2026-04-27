# Sistema de Reservas - Hotel Pet (Frontend)

Frontend web da plataforma de gerenciamento de reservas para um hotel especializado em hospedagem de animais de estimação.

---

## 📋 Objetivo do Projeto

Desenvolver uma interface web intuitiva e responsiva que permita:
- **Usuários (guests)**: Realizar reservas de hospedagem, consultar disponibilidade e gerenciar suas reservas
- **Administradores**: Gerenciar reservas, validar dados e manter o controle das hospedagens
- **Autenticação**: Sistema seguro de login e registro de usuários
- **Experiência amigável**: Interface clara e fácil de usar para todas as funcionalidades

---

## 🏗️ Arquitetura e Stack Tecnológico

### Frontend Stack
- **Vue.js 3**: Framework progressivo para construção da UI
- **Vite**: Build tool moderno e rápido
- **Vue Router**: Roteamento de páginas e SPA navigation
- **Pinia**: Gerenciamento centralizado de estado
- **Axios**: Cliente HTTP para consumo de APIs REST

### Estrutura de Componentes
```
src/
├── components/
│   ├── reservations/         # Componentes de reservas
│   │   ├── ReservationForm   # Formulário de nova reserva
│   │   └── ReservationItem   # Exibição de reserva individual
├── pages/
│   ├── DashboardPage         # Página principal com listagem
│   ├── LoginPage             # Autenticação de usuário
│   └── RegisterPage          # Registro de novo usuário
├── stores/
│   ├── auth.js               # Estado de autenticação (Pinia)
│   └── reservations.js       # Estado de reservas (Pinia)
├── services/
│   └── api.js                # Cliente HTTP com Axios
└── router/
    └── index.js              # Configuração de rotas
```

### Tecnologias Adicionais
- Node.js: ^20.19.0 || >=22.12.0
- npm: Gerenciador de dependências

---

## 🚀 Acesso e Execução do Código

### Pré-requisitos
- Node.js (versão 20.19.0 ou superior, ou 22.12.0 ou superior)
- npm (incluído com Node.js)
- Git

### Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd sistema-reserva-hotel-pet-frontend
```

2. Instale as dependências:
```bash
npm install
```

### Executar em Desenvolvimento

Inicie o servidor de desenvolvimento com hot-reload:
```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:5173` (ou na URL indicada no terminal)

### Compilar para Produção

Gere os arquivos otimizados para produção:
```bash
npm run build
```

Os arquivos compilados estarão na pasta `dist/`

### Preview da Build de Produção

Para visualizar a build de produção localmente:
```bash
npm run preview
```


---

## 📦 Funcionalidades Principais

- 🔐 Sistema de autenticação (Login/Registro)
- 📋 Dashboard com listagem de reservas
- ➕ Formulário para criar novas reservas
- 👤 Perfil e gerenciamento de usuário
- 📱 Interface responsiva para mobile e desktop

---


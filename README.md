# 🔐 NoteVault — API REST com JWT

Aplicação full-stack com autenticação JWT, construída com **Node.js + Express** no backend e **HTML/CSS puro** no frontend. Projeto de portfólio demonstrando boas práticas de autenticação e API REST.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Auth-FB015B?logo=jsonwebtokens&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5%2FCSS3-Frontend-E34F26?logo=html5&logoColor=white)

---

## 🚀 Funcionalidades

- ✅ Cadastro e login de usuários com senha criptografada (bcrypt)
- ✅ Autenticação via JWT com expiração de 2 horas
- ✅ Rotas protegidas — só acessíveis com token válido
- ✅ CRUD completo de notas por usuário autenticado
- ✅ Frontend integrado servido pelo próprio Express
- ✅ Interface responsiva sem frameworks

---

## 📁 Estrutura do Projeto

```
api-jwt/
├── backend/
│   ├── server.js        # Servidor Express + todas as rotas
│   └── package.json
└── frontend/
    └── index.html       # Interface completa (HTML/CSS/JS)
```

---

## ⚙️ Como rodar

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/api-jwt.git
cd api-jwt/backend
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Inicie o servidor
```bash
npm run dev      # desenvolvimento (nodemon)
# ou
npm start        # produção
```

### 4. Acesse no navegador
```
http://localhost:3000
```

---

## 📡 Endpoints da API

| Método | Rota              | Auth? | Descrição                  |
|--------|-------------------|-------|----------------------------|
| POST   | /api/register     | ❌    | Cria novo usuário           |
| POST   | /api/login        | ❌    | Autentica e retorna token   |
| GET    | /api/me           | ✅    | Dados do usuário logado     |
| GET    | /api/notes        | ✅    | Lista notas do usuário      |
| POST   | /api/notes        | ✅    | Cria nova nota              |
| PUT    | /api/notes/:id    | ✅    | Atualiza uma nota           |
| DELETE | /api/notes/:id    | ✅    | Remove uma nota             |

### Como usar o token nas requisições

```http
Authorization: Bearer <seu_token_jwt>
```

---

## 🛡️ Como o JWT funciona neste projeto

```
1. Usuário faz login  →  servidor gera JWT assinado
2. Frontend salva token no localStorage
3. Cada requisição envia o token no header Authorization
4. Middleware verifica e decodifica o token
5. Se válido → acessa o recurso | Se inválido → 401/403
```

---

## 🔧 Tecnologias

| Camada    | Tecnologia              |
|-----------|-------------------------|
| Runtime   | Node.js                 |
| Framework | Express.js              |
| Auth      | jsonwebtoken + bcryptjs |
| Frontend  | HTML5, CSS3, JS vanilla |

---

## 📌 Próximos passos (sugestões)

- [ ] Conectar a um banco de dados real (PostgreSQL / MongoDB)
- [ ] Adicionar refresh token
- [ ] Deploy na Railway ou Render
- [ ] Adicionar testes com Jest + Supertest

---

## 📄 Licença

MIT — sinta-se livre para usar e modificar.

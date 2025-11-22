# TMDB-API 🎬

API REST construída em **Node.js + Express** para integração com a base de filmes do TMDB, com suporte a autenticação JWT, favoritos, logs de visualização e login.

---

## 🚀 Instalação

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Compilar TypeScript:  
   ```bash
   npm run build
   ```
3. Configure o banco de dados MySQL no arquivo `knexfile.cjs`:
   ```js
   module.exports = {
     development: {
       client: "mysql2",
       connection: {
         host: "127.0.0.1",
         user: "root",
         password: "sua_senha",
         database: "tmdb_api"
       },
       migrations: {
         directory: "./migrations"
       }
     }
   };
   ```

4. Execute as migrations:
   ```bash
   npx knex migrate:latest
   ```

5. Crie um arquivo `.env` com as variáveis:
   ```
   PORT=3000
   JWT_SECRET=uma_chave_secreta
   TMDB_API_KEY=sua_chave_tmdb
   ```

---

## ▶️ Execução

- Ambiente de desenvolvimento:
  ```bash
  npm run dev
  ```
- Ambiente de produção:
  ```bash
  npm start
  ```

A API estará disponível em:  
`http://localhost:3000`

---

## 🔑 Autenticação

- **JWT (JSON Web Token)** é usado para proteger rotas.  
- Após o login, o cliente deve enviar o token no header:
  ```
  Authorization: Bearer <token>
  ```

---

## 📌 Endpoints principais

### Auth
- `POST /auth/register` → cria novo usuário  
- `POST /auth/login` → autentica e retorna token  

### Movies
- `GET /movies` → lista filmes populares  
- `GET /movies/search?q=nome` → busca por nome  
- `GET /movies/:id` → detalhe de um filme  

### Favorites
- `GET /favorites` → lista favoritos do usuário  
- `POST /favorites/:id` → adiciona favorito  
- `DELETE /favorites/:id` → remove favorito  

### Logs
- `GET /view-logs` → lista visualizações de filmes  
- `GET /login-logs` → lista logins do usuário  

---

## 🛠️ Ferramentas utilizadas

- **Node.js + Express** → servidor e rotas  
- **Knex.js** → query builder e migrations  
- **MySQL** → banco de dados relacional  
- **Zod** → validação de inputs  
- **JWT** → autenticação  
- **TMDB API** → dados de filmes  

---

## 🗄️ Banco de dados

Tabelas criadas:
- `users` → dados de usuários  
- `favorites` → filmes favoritos  
- `view_logs` → histórico de visualizações  
- `login_logs` → histórico de logins  

---

## 📖 Documentação Postman

A coleção completa de endpoints está disponível no Postman:  
👉 [Documentação TMDB-API](https://documenter.getpostman.com/view/44513432/2sB3WyJw95)

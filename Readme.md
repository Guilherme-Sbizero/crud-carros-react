# CRUD de Carros (React + Node + SQLite)

> Exemplo simples de CRUD para cadastro de carros com frontend em **React** e backend em **Node.js** usando **SQLite**.

---

## 🔎 Visão geral

- **Frontend**: `frontend/` (React)
- **Backend**: `backend/` (Node.js + Express + SQLite)
- **Banco**: `backend/carros.db` (SQLite)
- Objetivo: projeto didático para demonstrar um fluxo completo (listar, criar, editar, remover).

---

## ✅ Funcionalidades

- Listar carros
- Cadastrar novo carro (nome, ano, preço, tipo de câmbio, imagem opcional)
- Editar carro
- Deletar carro
- Scripts para criar/popular o banco (setup)
- Scripts de desenvolvimento para frontend e backend

---

## 📁 Estrutura principal do repositório

```
.
├─ backend/
│  ├─ server.js           # servidor Express e rotas /api/carros
│  ├─ package.json
│  ├─ carros.db           # banco SQLite (gerado por setup)
│  └─ scripts/            # scripts úteis (ex: setup-db)
├─ frontend/
│  ├─ src/
│  │  └─ App.js           # componente principal
│  ├─ package.json
│  └─ public/
│     └─ index.html
├─ .env                   # variáveis de ambiente
└─ README.md
```

---

## 📦 Pré-requisitos

- Node.js (recomendo **v16+**)
- npm (ou yarn)
- (opcional) `concurrently` para rodar front + back juntos (já como devDependency no `frontend/package.json`)

---

## ⚙️ Variáveis de ambiente

Crie um arquivo `.env` (na raiz do `backend/` ou na raiz do projeto conforme sua configuração) com as variáveis:

```env
# backend/.env
PORT=5000
DATABASE_FILE=./carros.db
```

> Se preferir, os valores padrão do projeto já são `PORT=5000` e `DATABASE_FILE=./carros.db`.

---

## 🚀 Como rodar (passo a passo)

### 1) Instalar dependências

#### Backend
```bash
cd backend
npm install
cd ..
```

#### Frontend
```bash
cd frontend
npm install
cd ..
```

### 2) Criar e popular o banco (SQLite)
```bash
cd backend
npm run setup-db
cd ..
```
> O script `setup-db` deve criar `carros.db` e popular com alguns registros de exemplo. Caso não exista, crie o arquivo ou execute o script SQL apropriado.

### 3) Rodar backend em modo dev
```bash
cd backend
npm run dev
cd ..
```
> `npm run dev` normalmente inicia o `nodemon` no `PORT` configurado (padrão 5000).

### 4) Rodar frontend
```bash
cd frontend
npm start
cd ..
```
> A aplicação React abre em `http://localhost:3000`.

### 5) Rodar ambos em desenvolvimento (opcional)
Se o `frontend` tem um script `dev` que usa `concurrently` para rodar frontend e backend juntos:
```bash
cd frontend
npm run dev
```

---

## 🌐 URLs importantes

- Frontend: `http://localhost:3000`
- API (listar): `http://localhost:5000/api/carros`

---

## 🧾 Rotas da API

**Base**: `/api/carros`

- `GET /api/carros` — listar todos os carros  
  Exemplo curl:
  ```bash
  curl http://localhost:5000/api/carros
  ```

- `GET /api/carros/:id` — buscar carro por id
  ```bash
  curl http://localhost:5000/api/carros/1
  ```

- `POST /api/carros` — criar carro  
  Corpo JSON esperado (exemplo):
  ```json
  {
    "nome": "Fiat Uno",
    "ano": 2015,
    "preco": 25000,
    "cambio": "manual",
    "imagem": "url-ou-base64-opcional"
  }
  ```
  curl exemplo:
  ```bash
  curl -X POST http://localhost:5000/api/carros     -H "Content-Type: application/json"     -d '{"nome":"Fiat Uno","ano":2015,"preco":25000,"cambio":"manual"}'
  ```

- `PUT /api/carros/:id` — atualizar carro  
  Mesmo formato do `POST`, substituindo valores desejados.

- `DELETE /api/carros/:id` — deletar carro
  ```bash
  curl -X DELETE http://localhost:5000/api/carros/1
  ```

> A API foi implementada em `backend/server.js` usando Express. CORS já vem habilitado por padrão para permitir chamadas do React em `localhost:3000`.

---

## 🗄️ Esquema do banco (exemplo)

Tabela `carros` (SQLite):

```sql
CREATE TABLE carros (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  ano INTEGER,
  preco REAL,
  cambio TEXT,
  imagem TEXT,        -- URL ou base64 (opcional)
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🔧 Scripts úteis (exemplos de package.json)

**Backend (exemplo)**:
```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js",
  "setup-db": "node scripts/setup-db.js"
}
```

**Frontend (exemplo)**:
```json
"scripts": {
  "start": "react-scripts start",
  "build": "react-scripts build",
  "test": "react-scripts test",
  "dev": "concurrently \"npm:start\" \"cd ../backend && npm:dev\"" 
}
```

> Ajuste conforme seus scripts reais. Garanta que `concurrently` esteja nas `devDependencies` do frontend se for usar `npm run dev`.

---


## 🤝 Contribuição

Contribuições são bem-vindas!  
- Abra uma *issue* descrevendo a melhoria ou bug.  
- Faça um fork, crie uma branch `feature/nome-da-feature`, implemente e envie um PR.  
Mantenha alterações específicas: `frontend/` para UI, `backend/` para API e DB.

---

## 📜 Licença

Licença MIT — veja o arquivo `LICENSE`.

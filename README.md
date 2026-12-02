 # AV2 - FRONT E BACK RONALDO

## Sistema Acadêmico

### Informações acadêmicas

- **Instituição:** Centro Universitário 7 de Setembro - UNI7
- **Curso:** Sistemas de Informação
- **Aluna:** Julia Carvalho Duran
- **Matrícula:** 56054513
- **E-mail acadêmico:** 56054513@sempreuni7.com.br
- **Professor:** Ronaldo
- **Disciplinas:** Front-end e Frameworks / Back-end e Frameworks
- **Semestre:** 2026.2
- **Avaliação:** AV2
---

## 1. Sobre o projeto

O Sistema Acadêmico foi desenvolvido como projeto integrado das disciplinas de Front-end e Back-end, com o objetivo de aplicar os conhecimentos adquiridos durante o semestre.

A aplicação permite consultar alunos, cursos e professores por meio de uma interface integrada a uma API REST.

## 2. Tecnologias utilizadas

### Front-end

- React
- Next.js
- JavaScript
- CSS
- Lucide React

### Back-end

- Node.js
- Express
- CORS

### Ferramentas de desenvolvimento

- Visual Studio Code
- Thunder Client
- Git
- GitHub

## 3. Funcionalidades

- Listagem de alunos, cursos e professores.
- CRUD completo das três entidades na API.
- Integração entre Front-end e Back-end.
- Navegação entre páginas.
- Componentes reutilizáveis.
- Contagem dinâmica de registros.
- Interface responsiva.

## 4. Estrutura do projeto

```text
AV2-FRONT-E-BACK-RONALDO/
├── backend/
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── app/
│   │   ├── alunos/
│   │   ├── cursos/
│   │   ├── professores/
│   │   ├── components/
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   ├── package.json
│   └── package-lock.json
├── .gitignore
└── README.md
```

## 5. Rotas da API

| Método | Alunos | Cursos | Professores |
|---|---|---|---|
| GET | /alunos | /cursos | /professores |
| GET | /alunos/:id | /cursos/:id | /professores/:id |
| POST | /alunos | /cursos | /professores |
| PUT | /alunos/:id | /cursos/:id | /professores/:id |
| DELETE | /alunos/:id | /cursos/:id | /professores/:id |

## 6. Como executar o projeto

### Pré-requisitos

- Node.js
- npm
- Git

Ambiente utilizado no desenvolvimento: Node.js 24.

### Executando o Back-end

No terminal, a partir da pasta principal do projeto:

```bash
cd backend
npm install
npm run dev
```

Servidor disponível em:

http://localhost:3001

### Executando o Front-end

Em outro terminal, a partir da pasta principal do projeto:

```bash
cd frontend
npm install
npm run dev
```

Aplicação disponível em:

http://localhost:3000

**Importante:** os dois servidores devem permanecer em execução simultaneamente.

## 7. Armazenamento dos dados

Os dados são armazenados em arrays na memória do servidor, sem utilização de banco de dados.

Ao reiniciar o Back-end, os registros retornam aos valores iniciais.

## 8. Testes realizados

- Consulta de registros.
- Consulta por ID.
- Cadastro de registros.
- Atualização de registros.
- Exclusão de registros.
- Integração entre Front-end e Back-end.
- Navegação entre páginas.
- Atualização das informações exibidas na interface.

Os testes da API foram realizados utilizando o Thunder Client.

---

Desenvolvido por Julia Carvalho Duran.

Sistemas de Informação | UNI7 | 2026.2
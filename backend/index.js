import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());


let alunos = [
    { id: 1, nome: "Julia", curso: "S.I" },
    { id: 2, nome: "Maria", curso: "Medicina" },
    { id: 3, nome: "Pedro", curso: "Direito" }
];
let proximoIdAluno = 4;

let professores = [
    { id: 1, nome: "João", area: "Matemática" },
    { id: 2, nome: "Ana", area: "Física" },
    { id: 3, nome: "Carlos", area: "Química" }
];
let proximoIdProfessor = 4;

let cursos = [
    { id: 1, nome: "S.I", duracao: "4 anos" },
    { id: 2, nome: "Medicina", duracao: "6 anos" },
    { id: 3, nome: "Direito", duracao: "5 anos" }
];
let proximoIdCurso = 4;

// Rotas para alunos: http://localhost:3001/alunos

app.get('/alunos', (req, res) => {
    res.json(alunos);
});

app.get('/alunos/:id', (req, res) => {
    const aluno = alunos.find(a => a.id === parseInt(req.params.id));
    if (!aluno) return res.status(404).send('Aluno não encontrado');
    res.json(aluno);
});

app.post('/alunos', (req, res) => {
    const aluno = {
        id: proximoIdAluno++,
        nome: req.body.nome,
        curso: req.body.curso
    };
    alunos.push(aluno);
    res.status(201).json(aluno);
});

app.put('/alunos/:id', (req, res) => {
    const aluno = alunos.find(a => a.id === parseInt(req.params.id));
    if (!aluno) return res.status(404).send('Aluno não encontrado');

    aluno.nome = req.body.nome;
    aluno.curso = req.body.curso;
    res.json(aluno);
});

app.delete('/alunos/:id', (req, res) => {
    const alunoIndex = alunos.findIndex(a => a.id === parseInt(req.params.id));
    if (alunoIndex === -1) return res.status(404).send('Aluno não encontrado');

    const deletedAluno = alunos.splice(alunoIndex, 1);
    res.json(deletedAluno[0]);
});

// Rotas para professores: http://localhost:3001/professores

app.get('/professores', (req, res) => {
    res.json(professores);
});

app.get('/professores/:id', (req, res) => {
    const professor = professores.find(p => p.id === parseInt(req.params.id));
    if (!professor) return res.status(404).send('Professor não encontrado');
    res.json(professor);
});

app.post('/professores', (req, res) => {
    const professor = {
        id: proximoIdProfessor++,
        nome: req.body.nome,
        area: req.body.area
    };
    professores.push(professor);
    res.status(201).json(professor);
});

app.put('/professores/:id', (req, res) => {
    const professor = professores.find(p => p.id === parseInt(req.params.id));
    if (!professor) return res.status(404).send('Professor não encontrado');

    professor.nome  = req.body.nome;
    professor.area = req.body.area;
    res.json(professor);
});

app.delete('/professores/:id', (req, res) => {
    const professorIndex = professores.findIndex(p => p.id === parseInt(req.params.id));
    if (professorIndex === -1) return res.status(404).send('Professor não encontrado');

    const deletedProfessor = professores.splice(professorIndex, 1);
    res.json(deletedProfessor[0]);
});

// Rotas para cursos: http://localhost:3001/cursos

app.get('/cursos', (req, res) => {
    res.json(cursos);
});

app.get('/cursos/:id', (req, res) => {
    const curso = cursos.find(c => c.id === parseInt(req.params.id));
    if (!curso) return res.status(404).send('Curso não encontrado');
    res.json(curso);
});

app.post('/cursos', (req, res) => {
    const curso = {
        id: proximoIdCurso++,
        nome: req.body.nome,
        duracao: req.body.duracao
    };
    cursos.push(curso);
    res.status(201).json(curso);
});

app.put('/cursos/:id', (req, res) => {
    const curso = cursos.find(c => c.id === parseInt(req.params.id));
    if (!curso) return res.status(404).send('Curso não encontrado');

    curso.nome = req.body.nome;
    curso.duracao = req.body.duracao;
    res.json(curso);
});

app.delete('/cursos/:id', (req, res) => {
    const cursoIndex = cursos.findIndex(c => c.id === parseInt(req.params.id));
    if (cursoIndex === -1) return res.status(404).send('Curso não encontrado');

    const deletedCurso = cursos.splice(cursoIndex, 1);
    res.json(deletedCurso[0]);
}); 

app.listen(PORT, () => {
    console.log("Servidor rodando na porta 3001");
});

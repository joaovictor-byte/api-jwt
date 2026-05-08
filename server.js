const express = require('express');
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const cors    = require('cors');
const path    = require('path');

const app = express();
const PORT = 3000;
const JWT_SECRET = 'minha_chave_secreta_troque_em_producao';

// ─── Middlewares ────────────────────────────────────────────────────────────
app.use(express.json());
app.use(cors());

// Serve os arquivos estáticos do frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// ─── "Banco de dados" em memória (substitua por um DB real depois) ───────────
const users = [];     // { id, name, email, passwordHash }
const notes = [];     // { id, userId, title, content, createdAt }
let nextUserId = 1;
let nextNoteId = 1;

// ─── Middleware de autenticação JWT ─────────────────────────────────────────
function authenticate(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

  if (!token) {
    return res.status(401).json({ error: 'Token não fornecido.' });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload; // { id, email }
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Token inválido ou expirado.' });
  }
}

// ─── Rotas de Autenticação ──────────────────────────────────────────────────

// POST /api/register — Cria um novo usuário
app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Preencha todos os campos.' });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'Senha deve ter ao menos 6 caracteres.' });
  }

  const exists = users.find(u => u.email === email);
  if (exists) {
    return res.status(409).json({ error: 'E-mail já cadastrado.' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: nextUserId++, name, email, passwordHash };
  users.push(user);

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '2h' });

  res.status(201).json({
    message: 'Usuário criado com sucesso!',
    token,
    user: { id: user.id, name: user.name, email: user.email }
  });
});

// POST /api/login — Autentica e retorna JWT
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Informe e-mail e senha.' });
  }

  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ error: 'Credenciais inválidas.' });
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    return res.status(401).json({ error: 'Credenciais inválidas.' });
  }

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '2h' });

  res.json({
    message: 'Login realizado!',
    token,
    user: { id: user.id, name: user.name, email: user.email }
  });
});

// GET /api/me — Retorna dados do usuário logado (rota protegida)
app.get('/api/me', authenticate, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'Usuário não encontrado.' });
  res.json({ id: user.id, name: user.name, email: user.email });
});

// ─── Rotas de Notas (CRUD protegido) ────────────────────────────────────────

// GET /api/notes — Lista notas do usuário logado
app.get('/api/notes', authenticate, (req, res) => {
  const userNotes = notes
    .filter(n => n.userId === req.user.id)
    .sort((a, b) => b.createdAt - a.createdAt);
  res.json(userNotes);
});

// POST /api/notes — Cria uma nova nota
app.post('/api/notes', authenticate, (req, res) => {
  const { title, content } = req.body;
  if (!title) return res.status(400).json({ error: 'Título é obrigatório.' });

  const note = {
    id: nextNoteId++,
    userId: req.user.id,
    title,
    content: content || '',
    createdAt: Date.now()
  };
  notes.push(note);
  res.status(201).json(note);
});

// PUT /api/notes/:id — Atualiza uma nota
app.put('/api/notes/:id', authenticate, (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id) && n.userId === req.user.id);
  if (!note) return res.status(404).json({ error: 'Nota não encontrada.' });

  const { title, content } = req.body;
  if (title !== undefined) note.title = title;
  if (content !== undefined) note.content = content;

  res.json(note);
});

// DELETE /api/notes/:id — Deleta uma nota
app.delete('/api/notes/:id', authenticate, (req, res) => {
  const index = notes.findIndex(n => n.id === parseInt(req.params.id) && n.userId === req.user.id);
  if (index === -1) return res.status(404).json({ error: 'Nota não encontrada.' });

  notes.splice(index, 1);
  res.json({ message: 'Nota removida.' });
});

// ─── Start ───────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📋 Rotas disponíveis:`);
  console.log(`   POST /api/register`);
  console.log(`   POST /api/login`);
  console.log(`   GET  /api/me          (protegida)`);
  console.log(`   GET  /api/notes       (protegida)`);
  console.log(`   POST /api/notes       (protegida)`);
  console.log(`   PUT  /api/notes/:id   (protegida)`);
  console.log(`   DELETE /api/notes/:id (protegida)\n`);
});
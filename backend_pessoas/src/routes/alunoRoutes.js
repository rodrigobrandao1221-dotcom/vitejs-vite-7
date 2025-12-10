const express = require('express');
const router = express.Router();
const alunoDAO = require('../dao/AlunoDAO');

router.get('/', async (req, res) => {
  try {
    const filtros = {
      nome: req.query.nome
    };
    const alunos = await alunoDAO.listar(filtros);
    res.json(alunos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const aluno = await alunoDAO.buscarPorId(req.params.id);
    if (!aluno) {
      return res.status(404).json({ error: 'Aluno não encontrado' });
    }
    res.json(aluno);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const aluno = await alunoDAO.salvar(req.body);
    res.status(201).json(aluno);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const aluno = await alunoDAO.atualizar(req.params.id, req.body);
    res.json(aluno);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await alunoDAO.excluir(req.params.id);
    res.json({ message: 'Aluno excluído com sucesso' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

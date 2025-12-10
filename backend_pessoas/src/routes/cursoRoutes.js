const express = require('express');
const router = express.Router();
const cursoDAO = require('../dao/CursoDAO');

router.get('/', async (req, res) => {
  try {
    const filtros = {
      titulo: req.query.titulo,
      instrutor_id: req.query.instrutor_id
    };
    const cursos = await cursoDAO.listar(filtros);
    res.json(cursos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const curso = await cursoDAO.buscarPorId(req.params.id);
    if (!curso) {
      return res.status(404).json({ error: 'Curso não encontrado' });
    }
    res.json(curso);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const curso = await cursoDAO.salvar(req.body);
    res.status(201).json(curso);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const curso = await cursoDAO.atualizar(req.params.id, req.body);
    res.json(curso);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await cursoDAO.excluir(req.params.id);
    res.json({ message: 'Curso excluído com sucesso' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

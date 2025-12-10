const express = require('express');
const router = express.Router();
const instrutorDAO = require('../dao/InstrutorDAO');

router.get('/', async (req, res) => {
  try {
    const filtros = {
      nome: req.query.nome
    };
    const instrutores = await instrutorDAO.listar(filtros);
    res.json(instrutores);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const instrutor = await instrutorDAO.buscarPorId(req.params.id);
    if (!instrutor) {
      return res.status(404).json({ error: 'Instrutor não encontrado' });
    }
    res.json(instrutor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const instrutor = await instrutorDAO.salvar(req.body);
    res.status(201).json(instrutor);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const instrutor = await instrutorDAO.atualizar(req.params.id, req.body);
    res.json(instrutor);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await instrutorDAO.excluir(req.params.id);
    res.json({ message: 'Instrutor excluído com sucesso' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

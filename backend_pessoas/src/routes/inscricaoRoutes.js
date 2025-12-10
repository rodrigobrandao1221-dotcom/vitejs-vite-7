const express = require('express');
const router = express.Router();
const inscricaoDAO = require('../dao/InscricaoDAO');

router.get('/', async (req, res) => {
  try {
    const filtros = {
      aluno_id: req.query.aluno_id,
      curso_id: req.query.curso_id
    };
    const inscricoes = await inscricaoDAO.listar(filtros);
    res.json(inscricoes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/relatorio', async (req, res) => {
  try {
    const relatorio = await inscricaoDAO.gerarRelatorio();
    res.json(relatorio);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const inscricao = await inscricaoDAO.buscarPorId(req.params.id);
    if (!inscricao) {
      return res.status(404).json({ error: 'Inscrição não encontrada' });
    }
    res.json(inscricao);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const inscricao = await inscricaoDAO.salvar(req.body);
    res.status(201).json(inscricao);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await inscricaoDAO.excluir(req.params.id);
    res.json({ message: 'Inscrição excluída com sucesso' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

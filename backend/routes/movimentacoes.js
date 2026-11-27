const express = require('express');
const router = express.Router();
const Movimentacao = require('../models/Movimentacao');

// GET /api/movimentacoes  (aceita ?categoria=Lazer)
router.get('/', async (req, res) => {
  try {
    const filtro = {};
    if (req.query.categoria) {
      filtro.categoria = req.query.categoria;
    }
    const lista = await Movimentacao.find(filtro).sort({ data: -1 });
    res.status(200).json(lista);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

// GET /api/movimentacoes/:id
router.get('/:id', async (req, res) => {
  try {
    const item = await Movimentacao.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ erro: 'Movimentação não encontrada' });
    }
    res.status(200).json(item);
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
});

// POST /api/movimentacoes
router.post('/', async (req, res) => {
  try {
    const nova = await Movimentacao.create(req.body);
    res.status(201).json(nova);
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
});

// PUT /api/movimentacoes/:id
router.put('/:id', async (req, res) => {
  try {
    const atualizada = await Movimentacao.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!atualizada) {
      return res.status(404).json({ erro: 'Movimentação não encontrada' });
    }
    res.status(200).json(atualizada);
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
});

// DELETE /api/movimentacoes/:id
router.delete('/:id', async (req, res) => {
  try {
    const removida = await Movimentacao.findByIdAndDelete(req.params.id);
    if (!removida) {
      return res.status(404).json({ erro: 'Movimentação não encontrada' });
    }
    res.status(200).json({ mensagem: 'Movimentação removida com sucesso' });
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
});

module.exports = router;

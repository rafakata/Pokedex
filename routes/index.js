const express = require('express');
const router = express.Router();
const pokemones = require('../data/pokemon.json');

// Ruta principal Pokédex
router.get('/', (req, res) => {
  res.render('index', { pokemones });
});

// Ruta para página individual de cada Pokémon
router.get('/pokemon/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const pokemon = pokemones.find(p => p.id === id);
  if (!pokemon) {
    return res.status(404).send('Pokémon no encontrado');
  }
  res.render('pokemon', { pokemon });
});

module.exports = router;


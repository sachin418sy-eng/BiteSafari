const express = require('express');
const router = express.Router();

// In-memory food data (temporary)
let foods = [
  { id: 1, name: 'Vada Pav', price: 40, eta: 15 },
  { id: 2, name: 'Pani Puri', price: 30, eta: 10 }
];

// GET all foods
router.get('/', (req, res) => {
  res.json(foods);
});

// POST add new food
router.post('/', (req, res) => {
  const { name, price, eta } = req.body;

  if (!name || !price || !eta) {
    return res.status(400).json({ message: 'All fields required' });
  }

  const newFood = {
    id: foods.length + 1,
    name,
    price,
    eta
  };

  foods.push(newFood);
  res.status(201).json(newFood);
});

module.exports = router;
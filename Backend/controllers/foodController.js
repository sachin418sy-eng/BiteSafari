// controllers/foodController.js
const Food = require('../models/Food');

// GET all foods
const getAllFoods = async (req, res) => {
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST a new food
const addFood = async (req, res) => {
  const { name, price, image, eta, category } = req.body;

  const food = new Food({
    name,
    price,
    image,
    eta,
    category
  });

  try {
    const newFood = await food.save();
    res.status(201).json(newFood);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { getAllFoods, addFood };
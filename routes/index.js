var express = require('express');
var router = express.Router();
const Product = require('../models/Product');

// Главная
router.get('/', function(req, res, next) {
  res.render('index', { title: "Главная — Mavashi" });
});

// Общая функция получения товара
async function renderProductPage(res, titleName) {
  try {
    const product = await Product.findOne({ title: titleName });

    if (!product) {
      return res.status(404).send("Товар не найден");
    }

    res.render('product', {
      title: product.title,
      image: product.image,
      description: product.description,
      benefits: product.benefits,
      cautions: product.cautions
    });

  } catch (err) {
    res.status(500).send("Ошибка сервера");
  }
}

// Креатин
router.get('/creatine', function (req, res) {
  renderProductPage(res, "Креатин Mavashi");
});

// Протеин
router.get('/protein', function (req, res) {
  renderProductPage(res, "Протеин Mavashi");
});

// Гейнер
router.get('/gainer', function (req, res) {
  renderProductPage(res, "Гейнер Mavashi");
});

module.exports = router;

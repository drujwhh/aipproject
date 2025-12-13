var express = require('express');
var router = express.Router();
var Product = require('../models/Product');

// тестовый маршрут — как в пособии
router.get('/', function(req, res, next) {
    res.send("Маршрутизатор /product работает");
});

// маршрут товара — как cats/:nick в пособии
router.get('/:slug', async function(req, res, next) {
    try {
        const product = await Product.findOne({ slug: req.params.slug });

        if (!product) {
            return next(new Error("Такого товара нет"));
        }

        res.render("product", {
            title: product.title,
            image: product.image,
            description: product.description,
            benefits: product.benefits,
            cautions: product.cautions
        });

    } catch (err) {
        next(err);
    }
});

module.exports = router;

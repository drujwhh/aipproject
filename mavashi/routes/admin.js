const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// --------------------------
// Страница добавления товара
// --------------------------
router.get("/addproduct", (req, res) => {
    res.render("addproduct", { title: "Добавить товар" });
});

// --------------------------
// Обработка формы добавления
// --------------------------
router.post("/addproduct", async (req, res) => {
    let { title, image, description, benefits, cautions } = req.body;

    // Превращаем textarea → массив строк
    benefits = benefits.split("\n").map(s => s.trim()).filter(Boolean);
    cautions = cautions.split("\n").map(s => s.trim()).filter(Boolean);

    await Product.create({
        title,
        image,
        description,
        benefits,
        cautions
    });

    res.redirect("/admin/addproduct");
});

module.exports = router;

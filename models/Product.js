const mongoose = require("mongoose");

// ---------------------------------------------
// Схема продукта (ProductSchema)
// По пособию: поля — простые типы
// ---------------------------------------------
const ProductSchema = new mongoose.Schema({
    title: String,
    image: String,
    description: String,
    benefits: [String],
    cautions: [String]
});

// ---------------------------------------------
// Модель Product — экспорт
// ---------------------------------------------
module.exports = mongoose.model("Product", ProductSchema);
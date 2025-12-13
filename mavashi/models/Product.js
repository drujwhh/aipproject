const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true }, // <-- главное поле
    image: { type: String, required: true },
    description: { type: String, required: true },
    benefits: { type: [String], required: true },
    cautions: { type: [String], required: true }
});

module.exports = mongoose.model("Product", ProductSchema);

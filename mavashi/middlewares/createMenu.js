var Product = require("../models/Product");

module.exports = async function (req, res, next) {
    res.locals.nav = [];

    try {
        // Берём название и slug товаров из БД
        let menu = await Product.find({}, { _id: 0, title: 1, slug: 1 });

        if (menu.length > 0) {
            res.locals.nav = menu;
        }
    } catch (err) {
        console.error("Ошибка меню:", err);
    }

    next();
};

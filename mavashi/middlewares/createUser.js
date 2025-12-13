const User = require("../models/user").User;

module.exports = async function (req, res, next) {

    res.locals.user = null;

    if (req.session.user_id) {
        try {
            const user = await User.findById(req.session.user_id);

            if (user) {
                res.locals.user = user;
            }
        } catch (err) {
            console.log("Ошибка поиска пользователя:", err);
        }
    }

    next();
};

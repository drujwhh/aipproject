var express = require('express');
var router = express.Router();
var User = require('../models/user').User;

/* GET главная */
router.get('/', function(req, res) {
  res.render('index', {
    title: "Главная — Mavashi",
    counter: req.session.counter
  });
});

/* GET логин */
router.get('/logreg', function(req, res) {
  res.render('logreg', {
    title: "Вход",
    error: null
  });
});

/* POST логин / регистрация */
router.post('/logreg', async function(req, res) {

  var username = req.body.username;
  var password = req.body.password;

  var users = await User.find({ username: username });

  if (!users.length) {
      var user = new User({
          username: username,
          password: password
      });

      await user.save();
      req.session.user_id = user._id;

      return res.redirect('/');
  }

  var foundUser = users[0];

  if (foundUser.checkPassword(password)) {
      req.session.user_id = foundUser._id;
      return res.redirect('/');
  }

  return res.render('logreg', {
    title: "Вход",
    error: "Неверный пароль!"
  });
});

/* POST LOGOUT */
router.post('/logout', function(req, res) {
    req.session.destroy(() => {
        res.locals.user = null;
        res.redirect('/');
    });
});

module.exports = router;

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// ejs-locals
var engine = require('ejs-locals');

// маршруты
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var adminRouter = require('./routes/admin');
var productRouter = require('./routes/products');

// подключение mongoose
const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/mavashi")
  .then(() => console.log("✔ MongoDB подключен успешно"))
  .catch(err => console.error("❌ Ошибка MongoDB:", err));

var app = express();

// ejs
app.engine('ejs', engine);
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

/* ---------------------------
    9.3 — CONNECT-MONGO (v3)
---------------------------- */
var session = require("express-session");
var MongoStore = require("connect-mongo")(session);

app.use(session({
  secret: "MavashiSecret",
  cookie: { maxAge: 60 * 1000 }, // 1 минута
  resave: true,
  saveUninitialized: true,
  store: new MongoStore({
      url: "mongodb://127.0.0.1:27017/mavashi"
  })
}));

/* ---------------------------
      9.4 — СЧЁТЧИК VISITS
---------------------------- */
app.use(function (req, res, next) {
  req.session.counter = req.session.counter + 1 || 1;
  next();
});

/* ---------------------------
      9.5 — ГЛОБАЛЬНОЕ МЕНЮ
---------------------------- */
app.use(require("./middlewares/createMenu"));

/* ---------------------------
      10.5 — ГЛОБАЛЬНЫЙ USER
---------------------------- */
app.use(require("./middlewares/createUser"));

// routes
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/admin', adminRouter);
app.use('/product', productRouter);

// 404
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error =
    req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;

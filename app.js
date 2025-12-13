var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// ejs-locals
var engine = require('ejs-locals');

// Маршруты
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

// Mongoose — подключение MongoDB
const mongoose = require("mongoose");

// =======================================
//   Подключение к MongoDB
// =======================================
mongoose.connect("mongodb://127.0.0.1:27017/mavashi")
  .then(() => console.log("✔ MongoDB подключен успешно"))
  .catch(err => console.error("❌ Ошибка подключения MongoDB:", err));

var app = express();

// Устанавливаем ejs-locals как шаблонизатор
app.engine('ejs', engine);
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Использование маршрутов
app.use('/', indexRouter);
app.use('/users', usersRouter);

// Ошибка 404
app.use(function(req, res, next) {
  next(createError(404));
});

// Обработчик ошибок
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;

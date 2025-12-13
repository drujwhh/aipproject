const mongoose = require("mongoose");
const Product = require("./Product");

// Подключение к базе (современный формат)
mongoose.connect("mongodb://127.0.0.1:27017/mavashi")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

const products = [
  {
    title: "Креатин Mavashi",
    image: "/images/creatine.png",
    description: "Креатин — популярная спортивная добавка, повышающая силу и энергию.",
    benefits: [
      "Увеличивает силовые показатели",
      "Повышает уровень энергии",
      "Ускоряет восстановление",
      "Увеличивает объём мышечных клеток"
    ],
    cautions: [
      "Нельзя при заболеваниях почек",
      "Может задерживать воду",
      "При передозировке вызывает дискомфорт"
    ]
  },
  {
    title: "Протеин Mavashi",
    image: "/images/protein.png",
    description: "Протеин — концентрат белка для роста мышц и восстановления.",
    benefits: [
      "Ускоряет восстановление",
      "Увеличивает рост мышц",
      "Подходит для набора массы"
    ],
    cautions: [
      "Может вызвать дискомфорт при непереносимости лактозы",
      "Не заменяет полноценную еду"
    ]
  },
  {
    title: "Гейнер Mavashi",
    image: "/images/gainer.png",
    description: "Гейнер — калорийная смесь для быстрого набора массы.",
    benefits: [
      "Быстрый набор массы",
      "Восполнение энергии",
      "Подходит худощавым спортсменам"
    ],
    cautions: [
      "Не рекомендуется при диабете",
      "Может привести к набору жира"
    ]
  }
];

async function seed() {
  try {
    await Product.deleteMany({});
    console.log("Products cleared");

    await Product.insertMany(products);
    console.log("Products inserted!");

  } catch (err) {
    console.error(err);
  } finally {
    mongoose.connection.close();
  }
}

seed();

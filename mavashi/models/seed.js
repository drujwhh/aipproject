const mongoose = require("mongoose");
const Product = require("./Product");

// подключаемся к базе
mongoose.connect("mongodb://127.0.0.1:27017/mavashi")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

// данные
const products = [
    {
        title: "Креатин",
        slug: "creatine",
        image: "creatine.png",
        description: "Креатин повышает силу, выносливость и мышечную энергию.",
        benefits: [
            "Рост силы",
            "Быстрое восстановление",
            "Увеличение производительности"
        ],
        cautions: [
            "Не превышать дозировку",
            "Пить больше воды",
            "Не рекомендуется при проблемах с почками"
        ]
    },
    {
        title: "Протеин",
        slug: "protein",
        image: "protein.png",
        description: "Протеин — источник чистого белка для роста мышц.",
        benefits: [
            "Рост мышц",
            "Ускорение восстановления",
            "Снижение голода"
        ],
        cautions: [
            "Не использовать при непереносимости лактозы",
            "Не замещает полноценное питание"
        ]
    },
    {
        title: "Гейнер",
        slug: "gainer",
        image: "gainer.png",
        description: "Гейнер помогает набрать массу и энергию.",
        benefits: [
            "Быстрый набор массы",
            "Увеличение калорийности рациона",
            "Энергия для тренировок"
        ],
        cautions: [
            "Может содержать много сахара",
            "Не подходит при лишнем весе"
        ]
    }
];

// затираем старые товары + вставляем новые
async function seedDB() {
    await Product.deleteMany({});
    console.log("Products cleared");

    await Product.insertMany(products);
    console.log("Products inserted!");

    mongoose.connection.close();
}

seedDB();


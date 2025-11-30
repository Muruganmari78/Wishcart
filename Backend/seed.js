const mongoose = require("mongoose");
const Product = require("./models/product");

mongoose.connect("mongodb://127.0.0.1:27017/wishcart", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const products = [
  { name: "iPhone 15", price: 79999, image: "https://via.placeholder.com/150" },
  { name: "Samsung Galaxy S23", price: 74999, image: "https://via.placeholder.com/150" },
  { name: "OnePlus 11", price: 58999, image: "https://via.placeholder.com/150" },
  { name: "MacBook Air M2", price: 114999, image: "https://via.placeholder.com/150" },
  { name: "Dell XPS 13", price: 99999, image: "https://via.placeholder.com/150" },
  { name: "Sony WH-1000XM5", price: 29999, image: "https://via.placeholder.com/150" },
  { name: "AirPods Pro 2", price: 26999, image: "https://via.placeholder.com/150" },
  { name: "Apple Watch Series 9", price: 41999, image: "https://via.placeholder.com/150" },
  { name: "iPad Pro 12.9", price: 112999, image: "https://via.placeholder.com/150" },
  { name: "Lenovo Legion 5", price: 89999, image: "https://via.placeholder.com/150" },
  { name: "HP Spectre x360", price: 105999, image: "https://via.placeholder.com/150" },
  { name: "Canon EOS R10", price: 84999, image: "https://via.placeholder.com/150" },
  { name: "Nikon Z50", price: 79999, image: "https://via.placeholder.com/150" },
  { name: "GoPro Hero 12", price: 45999, image: "https://via.placeholder.com/150" },
  { name: "Xiaomi Pad 6", price: 29999, image: "https://via.placeholder.com/150" },
  { name: "Asus ROG Phone 7", price: 72999, image: "https://via.placeholder.com/150" },
  { name: "MSI Gaming Laptop", price: 124999, image: "https://via.placeholder.com/150" },
  { name: "Samsung Galaxy Tab S9", price: 92999, image: "https://via.placeholder.com/150" },
  { name: "LG OLED TV 55\"", price: 154999, image: "https://via.placeholder.com/150" },
  { name: "PS5 Console", price: 49999, image: "https://via.placeholder.com/150" },
];

async function seedDB() {
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log("✅ 20 products inserted successfully!");
  mongoose.connection.close();
}

seedDB();
const mongoose = require("mongoose");
const Product = require("./models/product");

mongoose.connect("mongodb://127.0.0.1:27017/wishcart");

const product = [
  {
    name: "iPhone 15",
    price: 79999,
    image: "/Frontend/src/assets/iphone15.jpg",
  },
  {
    name: "Samsung Galaxy S23",
    price: 74999,
    image: "/Frontend/src/assets/samsungs23.jpg",
  },
  {
    name: "OnePlus 11",
    price: 58999,
    image: "https://image01.oneplus.net/ebp/202301/10/1-m00-48-11-rb8bwmneoqgaba3haagbcmvjf9g061.png",
  },
  {
    name: "MacBook Air M2",
    price: 114999,
    image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/macbook-air-m2.jpg",
  },
  {
    name: "Dell XPS 13",
    price: 99999,
    image: "https://i.dell.com/sites/csimages/Master_Imagery/all/xps-13-9310-laptop-campaign-hero-504x350-ng.psd",
  },

];

async function seedDB() {
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log("Products seeded with images ✅");
  mongoose.connection.close();
}

seedDB();

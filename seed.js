const mongoose = require("mongoose");
const Product = require("./models/Product");

mongoose.connect("mongodb://localhost:27017/nimbus_ecommerce")
  .then(async () => {
    console.log("✅ Connected. Seeding data...");

    await Product.deleteMany();

    await Product.insertMany([
      {
        name: "Winter Jacket",
        price: 200,
        category: "Apparel",
        variants: [
          { color: "Black", size: "S", stock: 8 },
          { color: "Gray", size: "M", stock: 12 }
        ]
      },
      {
        name: "Smartphone",
        price: 699,
        category: "Electronics",
        variants: []
      },
      {
        name: "Running Shoes",
        price: 120,
        category: "Footwear",
        variants: [
          { color: "Red", size: "M", stock: 10 },
          { color: "Blue", size: "L", stock: 5 }
        ]
      }
    ]);

    console.log("✅ Sample data inserted!");
    mongoose.connection.close();
  })
  .catch(err => console.error("❌ Error:", err));

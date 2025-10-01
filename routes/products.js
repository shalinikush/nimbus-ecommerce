const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// GET all products
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// GET products by category
router.get("/category/:category", async (req, res) => {
  const products = await Product.find({ category: req.params.category });
  res.json(products);
});

// GET products by color (filter variants)
router.get("/by-color/:color", async (req, res) => {
  const color = req.params.color;
  const products = await Product.aggregate([
    { $match: { "variants.color": color } },
    {
      $project: {
        name: 1,
        price: 1,
        category: 1,
        variants: {
          $filter: {
            input: "$variants",
            as: "v",
            cond: { $eq: ["$$v.color", color] }
          }
        }
      }
    }
  ]);
  res.json(products);
});

module.exports = router;

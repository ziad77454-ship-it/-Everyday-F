const mongoose = require("mongoose");

const FoodSchema = new mongoose.Schema({
  name: String,       // اسم الأكلة
  price: Number,      // سعر الأكلة
  image: String,      // رابط صورة الأكلة
  category: String    // التصنيف
});

module.exports = mongoose.model("Food", FoodSchema);
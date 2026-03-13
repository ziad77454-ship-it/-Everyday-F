const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  name: String,       // اسم العميل
  phone: String,      // رقم العميل
  address: String,    // عنوان العميل
  items: [String],    // قائمة الطلبات
  total: Number       // إجمالي السعر
});

module.exports = mongoose.model("Order", OrderSchema);
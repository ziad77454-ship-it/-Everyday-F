const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// الموديلات
const Food = require("./models/Food");
const Order = require("./models/Order");

// Routes API
app.get("/api/foods", async (req,res)=>{
  const foods = await Food.find();
  res.json(foods);
});

app.post("/api/foods", async (req,res)=>{
  const food = new Food(req.body);
  await food.save();
  res.json({message:"تم إضافة الأكلة"});
});

app.delete("/api/foods/:id", async (req,res)=>{
  await Food.findByIdAndDelete(req.params.id);
  res.json({message:"تم الحذف"});
});

app.post("/api/order", async (req,res)=>{
  const order = new Order(req.body);
  await order.save();
  res.json({message:"تم استلام الطلب"});
});

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB متصل"))
.catch(err=>console.log(err));

app.listen(3000,()=>console.log("السيرفر شغال على 3000"));
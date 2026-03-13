let cart = [];
let foods = [];

// جلب الأكلات من السيرفر
async function loadFoods(){
  const res = await fetch("/api/foods");
  foods = await res.json();
  displayFoods();
}

function displayFoods(){
  const menuDiv = document.getElementById("menu");
  menuDiv.innerHTML = "";
  
  foods.forEach(f => {
    const div = document.createElement("div");
    div.className = "food-item";
    div.innerHTML = `
      <img src="${f.image}" alt="${f.name}">
      <h3>${f.name}</h3>
      <p>${f.price} جنيه</p>
      <button onclick="addToCart('${f.name}',${f.price})">أضف للسلة</button>
    `;
    menuDiv.appendChild(div);
  });
}

function addToCart(name, price){
  cart.push({name, price});
  displayCart();
}

function displayCart(){
  const cartDiv = document.getElementById("cart");
  cartDiv.innerHTML = cart.map(c => `${c.name} - ${c.price} جنيه`).join("<br>");
}

function sendOrder(){
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;
  const items = cart.map(c=>c.name);
  const total = cart.reduce((a,b)=>a+b.price,0);

  fetch("/api/order", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({name, phone, address, items, total})
  }).then(()=>{
    alert("تم إرسال الطلب");
    // إرسال رسالة واتساب مباشرة
    const waMessage = `طلب جديد 🍔\nالاسم: ${name}\nالهاتف: ${phone}\nالعنوان: ${address}\nالطلبات: ${items.join(", ")}\nالسعر الإجمالي: ${total} جنيه`;
    const waNumber = "201274550004"; // الرقم اللي هيوصل عليه الطلب
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`, "_blank");
    cart = [];
    displayCart();
  });
}

loadFoods();
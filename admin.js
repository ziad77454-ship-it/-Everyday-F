const ADMIN_PASSWORD = "ziad@2006";

function login(){
  const pass = document.getElementById("adminPass").value;
  if(pass === ADMIN_PASSWORD){
    document.getElementById("adminPanel").style.display = "block";
  } else {
    alert("كلمة السر خاطئة");
  }
}

async function loadFoodList(){
  const res = await fetch("/api/foods");
  const foods = await res.json();
  const foodListDiv = document.getElementById("foodList");
  foodListDiv.innerHTML = "";
  foods.forEach(f=>{
    const div = document.createElement("div");
    div.innerHTML = `${f.name} - ${f.price} جنيه 
    <button onclick="deleteFood('${f._id}')">حذف</button>`;
    foodListDiv.appendChild(div);
  });
}

async function addFood(){
  const name = document.getElementById("foodName").value;
  const price = Number(document.getElementById("foodPrice").value);
  const category = document.getElementById("foodCategory").value;
  const image = document.getElementById("foodImage").value;

  await fetch("/api/foods", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({name, price, category, image})
  });
  loadFoodList();
  loadFoods(); // تحديث قائمة العملاء
}

async function deleteFood(id){
  await fetch("/api/foods/"+id, {method:"DELETE"});
  loadFoodList();
  loadFoods(); // تحديث قائمة العملاء
}

loadFoodList();
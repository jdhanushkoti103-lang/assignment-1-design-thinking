let cart = JSON.parse(localStorage.getItem("cart")) || []

const cartItems = document.getElementById("cart-items")
const cartCount = document.getElementById("cart-count")
const totalPrice = document.getElementById("total")



document.querySelectorAll(".add").forEach(button=>{

button.addEventListener("click",()=>{

let name = button.dataset.name
let price = Number(button.dataset.price)

cart.push({name,price})

saveCart()
updateCart()

})

})



function updateCart(){

cartItems.innerHTML=""

let total = 0

cart.forEach((item,index)=>{

let li = document.createElement("li")

li.innerHTML =
item.name + " - ₹" + item.price +
` <button onclick="removeItem(${index})">X</button>`

cartItems.appendChild(li)

total += item.price

})

cartCount.textContent = cart.length
totalPrice.textContent = total

}



function removeItem(index){

cart.splice(index,1)

saveCart()
updateCart()

}



function saveCart(){

localStorage.setItem("cart", JSON.stringify(cart))

}



updateCart()



function toggleCart(){

document.getElementById("cart").classList.toggle("active")

}



/* SEARCH */

let search = document.getElementById("search")

search.addEventListener("keyup",()=>{

let value = search.value.toLowerCase()

document.querySelectorAll(".card").forEach(card=>{

let text = card.innerText.toLowerCase()

card.style.display =
text.includes(value) ? "block" : "none"

})

})



/* WISHLIST */

document.querySelectorAll(".wishlist").forEach(btn=>{

btn.addEventListener("click",()=>{

btn.classList.toggle("active")

})

})
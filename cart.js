let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");

let total = 0;

cart.forEach(product => {

   total += product.price * product.quantity;

   cartItems.innerHTML += `

<div class="product">

    <img src="${product.image}">

    <h3>${product.name}</h3>

    <h2>₹${product.price * product.quantity}</h2>

<p>₹${product.price} × ${product.quantity}</p>
    <div class="quantity">

<button onclick="decrease(${product.id})">-</button>

<span>${product.quantity}</span>

<button onclick="increase(${product.id})">+</button>

</div>

    <button onclick="removeItem(${product.id})" class="remove-btn">
        🗑 Remove
    </button>

</div>

`;
});
function removeItem(id){

    cart = cart.filter(product => product.id !== id);

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload();
}
function increase(id){

    const item = cart.find(p => p.id === id);

    item.quantity++;

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload();

}
function decrease(id){

    const item = cart.find(p => p.id === id);

    if(item.quantity > 1){

        item.quantity--;

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload();

}
const gst = total * 0.18;
const grandTotal = total + gst;

document.getElementById("bill").innerHTML = `

<h2>Subtotal : ₹${total}</h2>

<h2>GST (18%) : ₹${gst.toFixed(2)}</h2>

<h1>Grand Total : ₹${grandTotal.toFixed(2)}</h1>

`;
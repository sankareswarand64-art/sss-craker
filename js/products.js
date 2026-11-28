let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.getElementById("cart-count").innerText = cart.length;

const productsContainer = document.getElementById("products");
function renderProducts(productList){

    productsContainer.innerHTML = "";

    productList.forEach(product => {

        const discount = Math.round(
            ((product.mrp - product.price) / product.mrp) * 100
        );

        productsContainer.innerHTML += `

<div class="product">

<img src="${product.image}" alt="${product.name}">

<h3>${product.name}</h3>

<p class="mrp">MRP ₹${product.mrp}</p>

<h2>₹${product.price}</h2>

<p class="offer">🔥 ${discount}% OFF</p>

<button onclick="addToCart(${product.id})">
🛒 Add To Cart
</button>

</div>

`;

    });

}

renderProducts(products);

function addToCart(id){

    const product = products.find(p => p.id === id);

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    document.getElementById("cart-count").innerText = cart.length;

    alert(product.name + " Added Successfully 🛒");

}

document.getElementById("search").addEventListener("keyup", function(){

    const value = this.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(value)
    );

    renderProducts(filtered);

});
function filterCategory(category){

    if(category === "All"){

        renderProducts(products);

        return;

    }

    const filtered = products.filter(product => product.category === category);

    renderProducts(filtered);

}
document.getElementById("place-order").addEventListener("click",function(){

    localStorage.removeItem("cart");

    window.location.href="success.html";

});
const cart = JSON.parse(localStorage.getItem("cart")) || [];

const summaryItems = document.getElementById("summary-items");
const summaryTotal = document.getElementById("summary-total");

let total = 0;

cart.forEach(item => {

    total += item.price * item.quantity;

    summaryItems.innerHTML += `
        <p>
            ${item.name} × ${item.quantity}
            - ₹${item.price * item.quantity}
        </p>
    `;

});

summaryTotal.textContent = total;
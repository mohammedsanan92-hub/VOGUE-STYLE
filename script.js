
/* VOGUE STYLE - SHOPPING CART SYSTEM */

let cart = JSON.parse(sessionStorage.getItem("vogueCart")) || [];

// ADD TO CART
function addToCart(productName, productPrice, productImage = "") {

    const existingProduct = cart.find(
        item => item.name === productName
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: productName,
            price: Number(productPrice),
            image: productImage,
            quantity: 1
        });
    }

    saveCart();

    alert(productName + " added to cart!");

    displayCart();
}

// SAVE CART
function saveCart() {
    sessionStorage.setItem(
        "vogueCart",
        JSON.stringify(cart)
    );
}

// DISPLAY CART
function displayCart() {

    const cartContainer = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");

    if (!cartContainer) return;

    cartContainer.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        const product = document.createElement("div");

        product.className = "cart-item";

        product.innerHTML = `
            <h3>${item.name}</h3>
            <p>Price: Rs. ${item.price}</p>
            <p>Quantity: ${item.quantity}</p>

            <button onclick="changeQuantity(${index}, -1)">
                -
            </button>

            <button onclick="changeQuantity(${index}, 1)">
                +
            </button>

            <button onclick="removeProduct(${index})">
                REMOVE
            </button>
        `;

        cartContainer.appendChild(product);
    });

    if (totalElement) {
        totalElement.textContent = "Rs. " + total;
    }
}

// CHANGE QUANTITY
function changeQuantity(index, amount) {

    if (!cart[index]) return;

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    displayCart();
}

// REMOVE PRODUCT
function removeProduct(index) {

    cart.splice(index, 1);

    saveCart();
    displayCart();
}

// PLACE ORDER
function placeOrder() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    saveCart();

    window.location.href = "customer.html";
}

// GO TO PAYMENT
function goToPayment() {

    if (cart.length === 0) {
        alert("Please add products to cart first!");
        return;
    }

    saveCart();

    window.location.href = "payment.html";
}

// CASH ON DELIVERY
function placeCOD() {

    const customer = sessionStorage.getItem("customerDetails");

    if (!customer) {
        alert("Please enter customer details first!");
        window.location.href = "customer.html";
        return;
    }

    window.location.href = "success.html";
}

// PAGE LOAD
document.addEventListener("DOMContentLoaded", function() {

    displayCart();

});

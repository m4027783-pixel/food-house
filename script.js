
// =================================
// FOOD HOUSE - JAVASCRIPT
// =================================


// 1. STICKY NAVBAR

const navbar = document.querySelector("nav");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


// 2. FOOD FILTER

const filterButtons = document.querySelectorAll(".filter-btn");

const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const category = button.dataset.category;

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        foodCards.forEach(function (card) {

            if (
                category === "all" ||
                card.dataset.category === category
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});


// 3. SHOPPING CART

let cart = [];

const cartItems = document.getElementById("cart-items");

const totalPrice = document.getElementById("total-price");

const cartCount = document.getElementById("cart-count");


// ADD TO CART

const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const name = button.dataset.name;

        const price = Number(button.dataset.price);

        const existingItem = cart.find(function (item) {
            return item.name === name;
        });

        if (existingItem) {

            existingItem.quantity++;

        } else {

            cart.push({
                name: name,
                price: price,
                quantity: 1
            });

        }

        renderCart();

    });

});


// DISPLAY CART

function renderCart() {

    cartItems.innerHTML = "";

    let total = 0;

    let count = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty.</p>';

    }

    cart.forEach(function (item, index) {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        count += item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        const name = document.createElement("span");

        name.textContent =
            `${item.name} - ₹${item.price} × ${item.quantity}`;

        const minus = document.createElement("button");

        minus.textContent = "-";

        minus.addEventListener("click", function () {
            changeQuantity(index, -1);
        });

        const plus = document.createElement("button");

        plus.textContent = "+";

        plus.addEventListener("click", function () {
            changeQuantity(index, 1);
        });

        const remove = document.createElement("button");

        remove.textContent = "Remove";

        remove.addEventListener("click", function () {
            removeItem(index);
        });

        div.append(name, minus, plus, remove);

        cartItems.appendChild(div);

    });

    totalPrice.textContent = total;

    cartCount.textContent = count;

}


// CHANGE QUANTITY

function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    renderCart();

}


// REMOVE ITEM

function removeItem(index) {

    cart.splice(index, 1);

    renderCart();

}


// CLEAR CART

document.getElementById("clear-cart")
    .addEventListener("click", function () {

        cart = [];

        renderCart();

    });


// PLACE ORDER

document.getElementById("checkout-btn")
    .addEventListener("click", function () {

        if (cart.length === 0) {

            alert("Please add food items to your cart first.");

            return;

        }

        const total = cart.reduce(function (sum, item) {
            return sum + item.price * item.quantity;
        }, 0);

        alert(
            "Order summary\nTotal Amount: ₹" + total +
            "\n\nThis is a demo. Online ordering is not connected yet."
        );

    });


// 4. RESERVATION FORM

const reservationForm =
    document.getElementById("reservation-form");

reservationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const date = document.getElementById("date").value;

    const time = document.getElementById("time").value;

    const guests = document.getElementById("guests").value;

    const selectedDate = new Date(date + "T00:00:00");

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {

        alert("Please select a valid future date.");

        return;

    }

    document.getElementById("reservation-message").textContent =
        `Thank you ${name}! Your demo reservation request for ${guests} guests on ${date} at ${time} has been received.`;

    reservationForm.reset();

});


// 5. SCROLL REVEAL

const revealElements = document.querySelectorAll(".section");

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.1
});

revealElements.forEach(function (element) {

    element.classList.add("reveal");

    observer.observe(element);

});


// 6. BACK TO TOP

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// INITIAL CART RENDER

renderCart();

let cartCount = 0;

const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach(button => {

button.addEventListener("click", () => {

cartCount++;

alert(
"Product Added To Cart\n\nItems In Cart: " + cartCount
);

});

});

document.getElementById("shopBtn").addEventListener("click", () => {

document.getElementById("products")
.scrollIntoView({
behavior:"smooth"
});

});
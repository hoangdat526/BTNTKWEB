function updateCartCount(){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let total = 0;
    cart.forEach(item => total += item.quantity);

    const cartCountDisplay = document.getElementById("cart-count");
    if(cartCountDisplay){
        cartCountDisplay.textContent = total;
    }
}

document.addEventListener("DOMContentLoaded", updateCartCount);
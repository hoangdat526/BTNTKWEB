// ================= MODAL =================
function openModal() {
    document.getElementById('shippingModal').classList.add('active');
}

function closeModal() {
    document.getElementById('shippingModal').classList.remove('active');
}

// Click ra ngoài để đóng
document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById('shippingModal');
    if(modal){
        modal.addEventListener('click', function(e) {
            if (e.target === this) closeModal();
        });
    }
});


// ================= LOAD GIỎ HÀNG =================
function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartList = document.getElementById("cart-list");
    const totalPriceEl = document.getElementById("total-price");

    if (!cartList || !totalPriceEl) return;

    cartList.innerHTML = "";

    let total = 0;

    if(cart.length === 0){
        cartList.innerHTML = "<p>Giỏ hàng trống</p>";
        totalPriceEl.textContent = "0đ";
        return;
    }

    cart.forEach((item, index) => {

        // chuyển giá về số
        let priceNumber = parseInt(item.price.replace(/\D/g, "")) || 0;
        total += priceNumber * item.quantity;

        const productHTML = `
            <div class="sanpham">
                
                <div class="product-info">
                    <div class="product-name">
                        ${item.name}
                    </div>

                    <div class="product-price">
                        ${item.price} x ${item.quantity}
                    </div>

                    <div style="margin-top:8px;">
                        <button onclick="increaseQty(${index})">+</button>
                        <button onclick="decreaseQty(${index})">-</button>
                        <button onclick="removeItem(${index})" style="color:red;">Xóa</button>
                    </div>
                </div>
            </div>
        `;

        cartList.innerHTML += productHTML;
    });

    totalPriceEl.textContent = total.toLocaleString('vi-VN') + "đ";
}


// ================= TĂNG / GIẢM / XOÁ =================
function increaseQty(index){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart[index].quantity++;
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

function decreaseQty(index){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if(cart[index].quantity > 1){
        cart[index].quantity--;
    }else{
        cart.splice(index, 1); // xoá luôn nếu =1
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

function removeItem(index){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}


// ================= LOAD KHI MỞ TRANG =================
document.addEventListener("DOMContentLoaded", loadCart);

function clearCart(){
    localStorage.removeItem("cart"); // xoá toàn bộ giỏ hàng
    loadCart(); // cập nhật lại giao diện
}
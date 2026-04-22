 function selectOption(btn, group) {
     const groupId = group === 'storage' ? 'storage-group' : 'color-group';
     document.querySelectorAll(`#${groupId} .option-btn`).forEach(b => b.classList.remove('active'));
     btn.classList.add('active');

     if (group === 'storage' && btn.dataset.price) {
         const price = parseInt(btn.dataset.price).toLocaleString('vi-VN');
         document.getElementById('display-price').textContent = price;
     }
 }

 const cartBtn = document.querySelector(".btn-cart");
 const cartCountDisplay = document.getElementById("cart-count");

 const message = document.createElement("div");
 message.textContent = "✔️ Đã thêm sản phẩm thành công";
 message.style.position = "fixed";
 message.style.top = "20px";
 message.style.right = "20px";
 message.style.background = "rgba(211, 253, 211, 0.5)";
 message.style.backdropFilter = "blur(6px)";
 message.style.color = "black";
 message.style.padding = "12px 20px";
 message.style.borderRadius = "20px";
 message.style.fontWeight = "bold";
 message.style.display = "none";
 message.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
 document.body.appendChild(message);

 // Khi bấm thêm giỏ hàng
 if(cartBtn){
    cartBtn.addEventListener("click", () => {

        const name = document.querySelector(".product-image-box h3").innerText;
        const price = document.getElementById("display-price").innerText;
        const storage = document.querySelector("#storage-group .option-btn.active").innerText;
        const color = document.querySelector("#color-group .option-btn.active").innerText;
        const product = {
            id: name + "-" + storage + "-" + color,
            name: name + " " + storage + " " + color,
            price: price,
            quantity: 1
        }

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        let existing = cart.find(item => item.id === product.id);

        if(existing){
            existing.quantity += 1;
        }else{
            cart.push(product);
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount(); // cập nhật lại số lượng

        // Hiện thông báo
        message.style.display = "block";

        setTimeout(() => {
            message.style.display = "none";
        }, 3000);
    });
}
function updateCartCount(){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let total = 0;
    cart.forEach(item => total += item.quantity);

    if(cartCountDisplay){
        cartCountDisplay.textContent = total;
    }
}
 // Thêm hiệu ứng mờ dần khi đổi ảnh cho chuyên nghiệp
 function changeImage(img) {
     const mainImage = document.getElementById("main-image");
     mainImage.style.opacity = "0.5"; // Mờ đi
     setTimeout(() => {
         mainImage.src = img.src;
         mainImage.style.opacity = "1"; // Hiện lại
     }, 150);

     document.querySelectorAll(".thumbnail-list img").forEach(i => i.classList.remove("active"));
     img.classList.add("active");
 }
 const productImages = {
     "silver": [
         "https://cdn2.cellphones.com.vn/358x/media/catalog/product/i/p/iphone-17-pro-3.jpg",
         "https://cdn2.cellphones.com.vn/358x/media/catalog/product/i/p/iphone-17-pro-2.jpg",
         "https://cdn2.cellphones.com.vn/358x/media/catalog/product/i/p/iphone-17-pro-cam.jpg",
         "https://cdn.tgdd.vn/Products/Images/42/342680/Slider/iphone-17-pro-max-512gb638949093971255116.jpg"
     ],
     "blue": [
         "https://cdn2.cellphones.com.vn/358x/media/catalog/product/i/p/iphone-17-pro-2.jpg",
         "https://cdn2.cellphones.com.vn/358x/media/catalog/product/i/p/iphone-17-pro-3.jpg",
         "https://cdn2.cellphones.com.vn/358x/media/catalog/product/i/p/iphone-17-pro-cam.jpg",
         "https://cdn.tgdd.vn/Products/Images/42/342680/Slider/iphone-17-pro-max-512gb638949093971255116.jpg"
     ],
     "orange": [
         "https://cdn2.cellphones.com.vn/358x/media/catalog/product/i/p/iphone-17-pro-cam.jpg",
         "https://cdn2.cellphones.com.vn/358x/media/catalog/product/i/p/iphone-17-pro-2.jpg",
         "https://cdn2.cellphones.com.vn/358x/media/catalog/product/i/p/iphone-17-pro-3.jpg",
         "https://cdn.tgdd.vn/Products/Images/42/342680/Slider/iphone-17-pro-max-512gb638949093971255116.jpg"
     ]
 };

 function selectColor(btn) {
     const color = btn.dataset.color;

     // đổi active nút màu
     document.querySelectorAll("#color-group .option-btn")
         .forEach(b => b.classList.remove("active"));
     btn.classList.add("active");

     const mainImage = document.getElementById("main-image");
     const thumbList = document.querySelector(".thumbnail-list");

     // lấy danh sách ảnh theo màu
     const images = productImages[color];

     // đổi ảnh chính
     mainImage.src = images[0];

     // render lại thumbnail
     thumbList.innerHTML = "";

     images.forEach((src, index) => {
         const img = document.createElement("img");
         img.src = src;

         if (index === 0) img.classList.add("active");

         img.onclick = () => changeImage(img);

         thumbList.appendChild(img);
     });
 }
 document.addEventListener("DOMContentLoaded", updateCartCount);
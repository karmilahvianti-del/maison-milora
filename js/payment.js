let cart = JSON.parse(localStorage.getItem("cart")) || [];

let html = "";
let total = 0;

cart.forEach(item => {

    html += `
    <div class="flex justify-between mb-3">
        <span>${item.name}</span>
        <span>Rp ${(item.price * (item.qty || 1)).toLocaleString('id-ID')}</span>
    </div>
    `;

    total += item.price * (item.qty || 1);

});

if (cart.length == 0) {

    html = "<p class='text-gray-500'>Belum ada produk.</p>";

}

document.getElementById("paymentItems").innerHTML = html;

document.getElementById("paymentTotal").innerHTML =
    "Rp " + total.toLocaleString('id-ID');

function payNow() {

    alert("💕 Pembayaran Berhasil!");

    localStorage.removeItem("cart");

    window.location.href = "success.html";

}
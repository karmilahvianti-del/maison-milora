let cart = JSON.parse(localStorage.getItem("cart")) || [];

let html = "";
let total = 0;

cart.forEach(item => {

    html += `
    <div class="flex justify-between mb-4">
        <span>${item.name}</span>
        <span>Rp ${item.price.toLocaleString('id-ID')}</span>
    </div>
    `;

    total += item.price * (item.qty || 1);

});

if (cart.length == 0) {
    html = "<p class='text-gray-500'>Belum ada produk.</p>";
}

document.getElementById("orderList").innerHTML = html;

document.getElementById("grandTotal").innerHTML =
    "Rp " + total.toLocaleString('id-ID');

// VALIDASI FORM
function validateCheckout() {

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const alamat = document.getElementById("alamat").value.trim();

    if (nama === "") {
        alert("Nama wajib diisi!");
        return;
    }

    if (email === "") {
        alert("Email wajib diisi!");
        return;
    }

    if (alamat === "") {
        alert("Alamat wajib diisi!");
        return;
    }

    location.href = "payment.html";
}
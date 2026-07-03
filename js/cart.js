let cart = JSON.parse(localStorage.getItem("cart")) || [];

let html = "";
let total = 0;

cart.forEach((item, index) => {

    if (!item.qty) item.qty = 1;

    html += `
    <div class="flex justify-between items-center border-b py-4">

        <div>
            <h2 class="font-bold text-lg">${item.name}</h2>

            <p class="text-pink-600">
                Rp ${item.price.toLocaleString('id-ID')}
            </p>

            <div class="flex items-center gap-3 mt-2">

                <button onclick="decreaseQty(${index})"
                class="bg-pink-200 px-3 rounded-full">−</button>

                <span class="font-bold">${item.qty}</span>

                <button onclick="increaseQty(${index})"
                class="bg-pink-200 px-3 rounded-full">+</button>

            </div>

        </div>

        <button
            onclick="removeItem(${index})"
            class="bg-red-500 text-white px-4 py-2 rounded-lg">

            Hapus

        </button>

    </div>
    `;

    total += item.price * item.qty;

});

if (cart.length == 0) {

    html = "<p class='text-center text-gray-500'>Keranjang masih kosong.</p>";

}

document.getElementById("cartItems").innerHTML = html;

document.getElementById("total").innerHTML =
    "Rp " + total.toLocaleString('id-ID');

function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload();

}

function clearCart() {

    localStorage.removeItem("cart");

    location.reload();

}
function increaseQty(index) {

    cart[index].qty++;

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload();

}

function decreaseQty(index) {

    if (cart[index].qty > 1) {

        cart[index].qty--;

    } else {

        cart.splice(index, 1);

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload();

}
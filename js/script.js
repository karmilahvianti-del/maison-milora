const products = {
    1: { name: "Blouse Floral", price: 189000 },
    2: { name: "Elegant Dress", price: 359000 },
    3: { name: "Soft Cardigan", price: 249000 },
    4: { name: "Classic Heels", price: 429000 },
    5: { name: "Luxury Bag", price: 499000 },
    6: { name: "Pearl Earrings", price: 119000 },
    7: { name: "Maxi Dress", price: 459000 },
    8: { name: "Short Skirt", price: 179000 },
    9: { name: "Pink Blazer", price: 399000 },
    10: { name: "Casual Shorts", price: 159000 }
};

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(products[id]);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.href = "cart.html";
}
// Search + Filter Produk
function filterProducts() {

    const keyword = document.getElementById("searchInput").value.toLowerCase();
    const category = document.getElementById("categoryFilter").value;

    const products = document.querySelectorAll(".product");

    products.forEach(product => {

        const name = product.dataset.name.toLowerCase();
        const cat = product.dataset.category;

        const matchName = name.includes(keyword);
        const matchCategory = category === "all" || cat === category;

        if (matchName && matchCategory) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

}

// Saat mengetik di search
function searchProducts() {
    filterProducts();
}
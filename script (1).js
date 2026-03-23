// 1. Array of at least 6 products (Requirement 1)
const products = [
    { id: 1, name: "Laptop", price: 800, category: "Electronics" },
    { id: 2, name: "Phone", price: 500, category: "Electronics" },
    { id: 3, name: "Shoes", price: 70, category: "Fashion" },
    { id: 4, name: "Watch", price: 120, category: "Fashion" },
    { id: 5, name: "Java Book", price: 45, category: "Books" },
    { id: 6, name: "Backpack", price: 60, category: "Fashion" }
];

// Initialize cart from localStorage (Requirement 8)
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// 2. Display Products using DOM Manipulation (Requirement 1)
function displayProducts(items) {
    const container = document.getElementById('product-container');
    container.innerHTML = ""; // Clear existing

    items.forEach(product => {
        const div = document.createElement('div');
        div.className = "product-card";
        div.innerHTML = `
            <h3>${product.name}</h3>
            <p>$${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        container.appendChild(div);
    });
}

// 3. Add to Cart Function (Requirement 2)
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveAndRefresh();
}

// 4. Save to Local Storage & Update UI
function saveAndRefresh() {
    localStorage.setItem('cart', JSON.stringify(cart));
    document.getElementById('cart-count').innerText = cart.length;
}

// 5. Search Bar (Requirement 6)
document.getElementById('searchBar').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(term));
    displayProducts(filtered);
});

// Initial Load
displayProducts(products);
saveAndRefresh();
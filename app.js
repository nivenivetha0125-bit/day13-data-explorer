
const API_URL = "https://dummyjson.com/products?limit=0";

let products = [];
let sortMode = "az";
let currentPage = 1;
const pageSize = 8;

// Load products from API
async function loadProducts() {
    const status = document.getElementById("status");

    status.textContent = "Loading products...";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load products");
        }

        const data = await response.json();

        products = data.products;

        applyFilters();

    } catch (error) {
        status.textContent = "Error: " + error.message;
    }
}

// Search, filter and sort
function applyFilters() {
    const searchText = document.getElementById("search").value.toLowerCase();
    const selectedCategory = document.getElementById("categoryFilter").value;

    let filteredProducts = products.filter(product => {

        const matchesSearch = product.title.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    // Sorting
    if (sortMode === "az") {
        filteredProducts.sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    } else {
        filteredProducts.sort((a, b) =>
            a.price - b.price
        );
    }

    displayProducts(filteredProducts);
}

// Display product cards with pagination
function displayProducts(list) {
    const grid = document.getElementById("grid");
    const status = document.getElementById("status");
    const pageInfo = document.getElementById("pageInfo");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    grid.innerHTML = "";

    if (list.length === 0) {
        status.textContent = "No products found.";
        pageInfo.textContent = "Page 0";
        prevBtn.disabled = true;
        nextBtn.disabled = true;
        return;
    }

    const totalPages = Math.ceil(list.length / pageSize);

    if (currentPage > totalPages) {
        currentPage = totalPages;
    }

    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;

    const pageProducts = list.slice(start, end);

    status.textContent = list.length + " products found";

    pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;

    pageProducts.forEach(product => {
        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}">

            <h3>${product.title}</h3>

            <p>Price: $${product.price}</p>

            <p>Rating: ⭐ ${product.rating}</p>

            <p>Brand: ${product.brand || "Not available"}</p>

            <p>Category: ${product.category}</p>
        `;

        grid.appendChild(card);
    });
}

// Search
document.getElementById("search").addEventListener("input", function () {
    currentPage = 1;
    applyFilters();
});

// Category filter
document.getElementById("categoryFilter").addEventListener("change", function () {
    currentPage = 1;
    applyFilters();
});

// Sort button
document.getElementById("sortBtn").addEventListener("click", function () {

    if (sortMode === "az") {
        sortMode = "price";
        this.textContent = "Sort A-Z";
    } else {
        sortMode = "az";
        this.textContent = "Sort Price Low-High";
    }

    currentPage = 1;
    applyFilters();
});

// Previous page
document.getElementById("prevBtn").addEventListener("click", function () {
    if (currentPage > 1) {
        currentPage--;
        applyFilters();
    }
});

// Next page
document.getElementById("nextBtn").addEventListener("click", function () {
    currentPage++;
    applyFilters();
});

// Start application
loadProducts();

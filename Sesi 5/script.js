
// ======================================
// 1. DATA PRODUK (50 PRODUK)
// ======================================

const products = [
    {
        id: 1,
        name: "Nike Air Max",
        description: "Sepatu olahraga dengan desain modern dan nyaman.",
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
        price: 1250000
    },
    {
        id: 2,
        name: "Adidas Sneakers",
        description: "Sneakers kasual untuk aktivitas sehari-hari.",
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600",
        price: 950000
    },
    {
        id: 3,
        name: "Classic T-Shirt",
        description: "Kaos cotton nyaman untuk penggunaan sehari-hari.",
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
        price: 150000
    },
    {
        id: 4,
        name: "Casual Jacket",
        description: "Jaket kasual dengan desain minimalis.",
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
        price: 450000
    },
    {
        id: 5,
        name: "Leather Backpack",
        description: "Tas ransel elegan untuk kebutuhan sehari-hari.",
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
        price: 350000
    },
    {
        id: 6,
        name: "Smart Watch",
        description: "Jam pintar dengan fitur pemantauan aktivitas.",
        category: "Elektronik",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
        price: 750000
    },
    {
        id: 7,
        name: "Wireless Headphone",
        description: "Headphone wireless dengan kualitas suara jernih.",
        category: "Elektronik",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
        price: 550000
    },
    {
        id: 8,
        name: "Bluetooth Speaker",
        description: "Speaker portabel dengan suara berkualitas.",
        category: "Elektronik",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
        price: 420000
    },
    {
        id: 9,
        name: "Wireless Mouse",
        description: "Mouse wireless ergonomis untuk komputer.",
        category: "Elektronik",
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600",
        price: 180000
    },
    {
        id: 10,
        name: "Mechanical Keyboard",
        description: "Keyboard mekanikal dengan respons cepat.",
        category: "Elektronik",
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=600",
        price: 650000
    },
    {
        id: 11,
        name: "Modern Chair",
        description: "Kursi minimalis untuk ruang kerja.",
        category: "Furniture",
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=600",
        price: 850000
    },
    {
        id: 12,
        name: "Wooden Table",
        description: "Meja kayu minimalis dengan desain elegan.",
        category: "Furniture",
        image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600",
        price: 1200000
    },
    {
        id: 13,
        name: "Minimalist Lamp",
        description: "Lampu meja modern untuk dekorasi ruangan.",
        category: "Furniture",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
        price: 275000
    },
    {
        id: 14,
        name: "Bookshelf",
        description: "Rak buku multifungsi untuk rumah.",
        category: "Furniture",
        image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600",
        price: 950000
    },
    {
        id: 15,
        name: "Sofa Minimalis",
        description: "Sofa nyaman dengan desain modern.",
        category: "Furniture",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600",
        price: 2500000
    },
    {
        id: 16,
        name: "Skincare Serum",
        description: "Serum wajah untuk membantu merawat kulit.",
        category: "Kecantikan",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
        price: 125000
    },
    {
        id: 17,
        name: "Face Moisturizer",
        description: "Pelembap wajah untuk menjaga kelembapan kulit.",
        category: "Kecantikan",
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600",
        price: 95000
    },
    {
        id: 18,
        name: "Perfume Luxury",
        description: "Parfum dengan aroma elegan dan tahan lama.",
        category: "Kecantikan",
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600",
        price: 350000
    },
    {
        id: 19,
        name: "Face Cleanser",
        description: "Pembersih wajah untuk penggunaan sehari-hari.",
        category: "Kecantikan",
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600",
        price: 85000
    },
    {
        id: 20,
        name: "Body Lotion",
        description: "Lotion tubuh untuk menjaga kelembutan kulit.",
        category: "Kecantikan",
        image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600",
        price: 110000
    },
    {
        id: 21,
        name: "Running Shoes",
        description: "Sepatu lari ringan dan nyaman.",
        category: "Olahraga",
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600",
        price: 650000
    },
    {
        id: 22,
        name: "Yoga Mat",
        description: "Matras yoga dengan material berkualitas.",
        category: "Olahraga",
        image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=600",
        price: 175000
    },
    {
        id: 23,
        name: "Dumbbell Set",
        description: "Dumbbell untuk latihan kekuatan di rumah.",
        category: "Olahraga",
        image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600",
        price: 300000
    },
    {
        id: 24,
        name: "Sports Bottle",
        description: "Botol minum praktis untuk aktivitas olahraga.",
        category: "Olahraga",
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600",
        price: 75000
    },
    {
        id: 25,
        name: "Gym Bag",
        description: "Tas olahraga dengan kapasitas besar.",
        category: "Olahraga",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
        price: 250000
    },
    {
        id: 26,
        name: "iPhone Case",
        description: "Casing smartphone dengan desain minimalis.",
        category: "Aksesoris",
        image: "https://images.unsplash.com/photo-1603313011101-320f26a4f6f6?w=600",
        price: 85000
    },
    {
        id: 27,
        name: "Sunglasses",
        description: "Kacamata stylish untuk aktivitas outdoor.",
        category: "Aksesoris",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
        price: 175000
    },
    {
        id: 28,
        name: "Leather Wallet",
        description: "Dompet kulit dengan desain simpel.",
        category: "Aksesoris",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
        price: 220000
    },
    {
        id: 29,
        name: "Classic Watch",
        description: "Jam tangan klasik dengan desain elegan.",
        category: "Aksesoris",
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600",
        price: 550000
    },
    {
        id: 30,
        name: "Travel Backpack",
        description: "Tas untuk perjalanan dan aktivitas outdoor.",
        category: "Aksesoris",
        image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=600",
        price: 475000
    },
    {
        id: 31,
        name: "Coffee Maker",
        description: "Mesin kopi praktis untuk kebutuhan rumah.",
        category: "Rumah Tangga",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
        price: 850000
    },
    {
        id: 32,
        name: "Electric Kettle",
        description: "Ketel listrik untuk memanaskan air.",
        category: "Rumah Tangga",
        image: "https://images.unsplash.com/photo-1594213114663-d94db9b17138?w=600",
        price: 250000
    },
    {
        id: 33,
        name: "Kitchen Set",
        description: "Peralatan dapur untuk memasak sehari-hari.",
        category: "Rumah Tangga",
        image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600",
        price: 450000
    },
    {
        id: 34,
        name: "Ceramic Vase",
        description: "Vas keramik sebagai dekorasi rumah.",
        category: "Rumah Tangga",
        image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600",
        price: 135000
    },
    {
        id: 35,
        name: "Wall Clock",
        description: "Jam dinding modern untuk interior rumah.",
        category: "Rumah Tangga",
        image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600",
        price: 190000
    },
    {
        id: 36,
        name: "Laptop Stand",
        description: "Stand laptop ergonomis untuk meja kerja.",
        category: "Elektronik",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600",
        price: 210000
    },
    {
        id: 37,
        name: "Tablet Device",
        description: "Tablet untuk produktivitas dan hiburan.",
        category: "Elektronik",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600",
        price: 3500000
    },
    {
        id: 38,
        name: "Digital Camera",
        description: "Kamera digital untuk fotografi berkualitas.",
        category: "Elektronik",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
        price: 4500000
    },
    {
        id: 39,
        name: "Portable Charger",
        description: "Power bank untuk mengisi daya perangkat.",
        category: "Elektronik",
        image: "https://images.unsplash.com/photo-1609592806596-b43bada9f5c7?w=600",
        price: 250000
    },
    {
        id: 40,
        name: "Gaming Controller",
        description: "Controller untuk pengalaman bermain game.",
        category: "Elektronik",
        image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=600",
        price: 450000
    },
    {
        id: 41,
        name: "Hiking Shoes",
        description: "Sepatu khusus untuk kegiatan pendakian.",
        category: "Olahraga",
        image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600",
        price: 1150000
    },
    {
        id: 42,
        name: "Camping Tent",
        description: "Tenda praktis untuk kegiatan camping.",
        category: "Olahraga",
        image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=600",
        price: 950000
    },
    {
        id: 43,
        name: "Hiking Backpack",
        description: "Tas gunung dengan kapasitas penyimpanan luas.",
        category: "Olahraga",
        image: "https://images.unsplash.com/photo-1622260614153-03223fb72052?w=600",
        price: 750000
    },
    {
        id: 44,
        name: "Sleeping Bag",
        description: "Kantong tidur untuk kegiatan outdoor.",
        category: "Olahraga",
        image: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=600",
        price: 350000
    },
    {
        id: 45,
        name: "Trekking Pole",
        description: "Tongkat trekking untuk membantu pendakian.",
        category: "Olahraga",
        image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600",
        price: 275000
    },
    {
        id: 46,
        name: "Ceramic Mug",
        description: "Cangkir keramik untuk kopi dan teh.",
        category: "Rumah Tangga",
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600",
        price: 65000
    },
    {
        id: 47,
        name: "Table Organizer",
        description: "Organizer meja untuk menyimpan perlengkapan.",
        category: "Furniture",
        image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=600",
        price: 120000
    },
    {
        id: 48,
        name: "Desk Mat",
        description: "Alas meja untuk ruang kerja minimalis.",
        category: "Aksesoris",
        image: "https://images.unsplash.com/photo-1616627451515-cbc80e5ece35?w=600",
        price: 95000
    },
    {
        id: 49,
        name: "Makeup Brush Set",
        description: "Set kuas makeup untuk kebutuhan kosmetik.",
        category: "Kecantikan",
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600",
        price: 165000
    },
    {
        id: 50,
        name: "Wireless Earbuds",
        description: "Earbuds nirkabel dengan desain compact.",
        category: "Elektronik",
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600",
        price: 390000
    }
];


// ======================================
// 2. ELEMENT HTML
// ======================================

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");
const pagination = document.getElementById("pagination");
const productCount = document.getElementById("productCount");
const emptyMessage = document.getElementById("emptyMessage");
const resetBtn = document.getElementById("resetBtn");

const modalContent = document.getElementById("modalContent");
const productModal = new bootstrap.Modal(
    document.getElementById("productModal")
);


// ======================================
// 3. PENGATURAN PAGINATION
// ======================================

let currentPage = 1;
const productsPerPage = 8;


// ======================================
// 4. FORMAT HARGA
// ======================================

function formatPrice(price) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(price);
}


// ======================================
// 5. FILTER KATEGORI OTOMATIS
// ======================================

const categories = [...new Set(
    products.map(product => product.category)
)];

categories.sort();

categories.forEach(category => {

    const option = document.createElement("option");

    option.value = category;
    option.textContent = category;

    categoryFilter.appendChild(option);

});


// ======================================
// 6. PENCARIAN, FILTER DAN SORTING
// ======================================

function getFilteredProducts() {

    let result = [...products];

    const keyword = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;
    const sort = sortFilter.value;


    // Pencarian nama dan deskripsi
    result = result.filter(product => {

        return (
            product.name.toLowerCase().includes(keyword) ||
            product.description.toLowerCase().includes(keyword)
        );

    });


    // Filter kategori
    if (category !== "all") {

        result = result.filter(product => {
            return product.category === category;
        });

    }


    // Sorting harga
    if (sort === "low") {

        result.sort((a, b) => a.price - b.price);

    } else if (sort === "high") {

        result.sort((a, b) => b.price - a.price);

    }

    return result;

}


// ======================================
// 7. MENAMPILKAN PRODUK
// ======================================

function displayProducts() {

    const filteredProducts = getFilteredProducts();

    const totalProducts = filteredProducts.length;

    const totalPages = Math.ceil(
        totalProducts / productsPerPage
    );


    // Mengatur halaman aktif
    if (currentPage > totalPages) {
        currentPage = Math.max(1, totalPages);
    }


    // Jika tidak ada produk
    if (totalProducts === 0) {

        productList.innerHTML = "";

        emptyMessage.classList.remove("d-none");

        productCount.textContent = "Menampilkan 0 produk";

        pagination.innerHTML = "";

        return;

    }


    emptyMessage.classList.add("d-none");


    // Mengambil produk berdasarkan halaman
    const startIndex = (currentPage - 1) * productsPerPage;

    const currentProducts = filteredProducts.slice(
        startIndex,
        startIndex + productsPerPage
    );


    productList.innerHTML = "";


    // Informasi produk
    productCount.textContent =
        `Menampilkan ${startIndex + 1}–${startIndex + currentProducts.length} dari ${totalProducts} produk`;


    // Membuat kartu produk
    currentProducts.forEach(product => {

        const card = document.createElement("div");

        card.className = "col-6 col-md-4 col-lg-3";

        card.innerHTML = `

            <div class="card product-card">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    class="product-image"
                    loading="lazy"
                >

                <div class="card-body">

                    <p class="product-category">
                        ${product.category}
                    </p>

                    <h6 class="product-name">
                        ${product.name}
                    </h6>

                    <p class="product-description">
                        ${product.description}
                    </p>

                    <h6 class="product-price">
                        ${formatPrice(product.price)}
                    </h6>

                    <button
                        class="detail-button"
                        data-product-id="${product.id}">
                        Lihat Detail
                    </button>

                </div>

            </div>

        `;

        productList.appendChild(card);

    });


    renderPagination(totalPages);

}


// ======================================
// 8. PAGINATION
// ======================================

function renderPagination(totalPages) {

    pagination.innerHTML = "";

    if (totalPages <= 1) return;


    // Tombol Previous
    const previous = document.createElement("li");

    previous.className =
        `page-item ${currentPage === 1 ? "disabled" : ""}`;

    previous.innerHTML = `
        <button class="page-link" aria-label="Previous">
            <i class="bi bi-chevron-left"></i>
        </button>
    `;

    previous.querySelector("button").addEventListener("click", () => {
        changePage(currentPage - 1);
    });

    pagination.appendChild(previous);


    // Nomor halaman
    for (let i = 1; i <= totalPages; i++) {

        const page = document.createElement("li");

        page.className =
            `page-item ${currentPage === i ? "active" : ""}`;

        page.innerHTML = `
            <button class="page-link">${i}</button>
        `;

        page.querySelector("button").addEventListener("click", () => {
            changePage(i);
        });

        pagination.appendChild(page);

    }


    // Tombol Next
    const next = document.createElement("li");

    next.className =
        `page-item ${currentPage === totalPages ? "disabled" : ""}`;

    next.innerHTML = `
        <button class="page-link" aria-label="Next">
            <i class="bi bi-chevron-right"></i>
        </button>
    `;

    next.querySelector("button").addEventListener("click", () => {
        changePage(currentPage + 1);
    });

    pagination.appendChild(next);

}


// ======================================
// 9. GANTI HALAMAN
// ======================================

function changePage(page) {

    const totalPages = Math.ceil(
        getFilteredProducts().length / productsPerPage
    );

    if (page < 1 || page > totalPages) return;

    currentPage = page;

    displayProducts();

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });

}


// ======================================
// 10. DETAIL PRODUK
// ======================================

function showProduct(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    modalContent.innerHTML = `

        <img
            src="${product.image}"
            class="modal-product-image mb-3"
            alt="${product.name}"
        >

        <p class="text-muted small mb-2">
            ${product.category}
        </p>

        <h5 class="fw-bold">
            ${product.name}
        </h5>

        <p class="text-muted">
            ${product.description}
        </p>

        <h5 class="fw-bold mt-3">
            ${formatPrice(product.price)}
        </h5>

    `;

    productModal.show();

}


// Event tombol detail menggunakan event delegation
productList.addEventListener("click", function(event) {

    const button = event.target.closest("[data-product-id]");

    if (!button) return;

    showProduct(Number(button.dataset.productId));

});


// ======================================
// 11. EVENT SEARCH
// ======================================

searchInput.addEventListener("input", () => {

    currentPage = 1;

    displayProducts();

});


// ======================================
// 12. EVENT FILTER KATEGORI
// ======================================

categoryFilter.addEventListener("change", () => {

    currentPage = 1;

    displayProducts();

});


// ======================================
// 13. EVENT SORTING
// ======================================

sortFilter.addEventListener("change", () => {

    currentPage = 1;

    displayProducts();

});


// ======================================
// 14. RESET FILTER
// ======================================

resetBtn.addEventListener("click", () => {

    searchInput.value = "";

    categoryFilter.value = "all";

    sortFilter.value = "default";

    currentPage = 1;

    displayProducts();

});


// ======================================
// 15. MENAMPILKAN DATA AWAL
// ======================================

displayProducts();

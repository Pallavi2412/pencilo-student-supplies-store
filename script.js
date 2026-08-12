// =====================================================
// PENCIL0 - COMPLETE APPLICATION SCRIPT
// =====================================================


// =====================================================
// PRODUCT DATA
// =====================================================

const products = [

    {
        id: 1,
        name: "Spiral Notebook",
        category: "Notebooks",
        price: 120,
        oldPrice: 150,
        rating: 4.8,
        icon: "📓",
        sale: true
    },

    {
        id: 2,
        name: "Blue Ball Pens",
        category: "Pens",
        price: 99,
        oldPrice: 120,
        rating: 4.6,
        icon: "🖊️",
        sale: false
    },

    {
        id: 3,
        name: "HB Pencils",
        category: "Pencils",
        price: 70,
        oldPrice: 90,
        rating: 4.7,
        icon: "✏️",
        sale: true
    },

    {
        id: 4,
        name: "Sticky Notes",
        category: "School Supplies",
        price: 49,
        oldPrice: 60,
        rating: 4.5,
        icon: "🗒️",
        sale: false
    },

    {
        id: 5,
        name: "Geometry Box",
        category: "School Supplies",
        price: 220,
        oldPrice: 250,
        rating: 4.8,
        icon: "📐",
        sale: true
    },

    {
        id: 6,
        name: "Color Pencils",
        category: "Art Supplies",
        price: 180,
        oldPrice: 220,
        rating: 4.9,
        icon: "🖍️",
        sale: true
    },

    {
        id: 7,
        name: "College Textbook",
        category: "Textbooks",
        price: 350,
        oldPrice: 400,
        rating: 4.4,
        icon: "📚",
        sale: false
    },

    {
        id: 8,
        name: "Drawing Kit",
        category: "Art Supplies",
        price: 299,
        oldPrice: 350,
        rating: 4.7,
        icon: "🎨",
        sale: true
    }

];


// =====================================================
// APPLICATION DATA
// =====================================================

let cart = [];

let wishlist = [];

let selectedProduct = null;

let productQuantity = 1;

let currentUser = null;


// =====================================================
// STORAGE KEYS
// =====================================================

const STORAGE = {

    users: "penciloUsers",

    currentUser: "penciloCurrentUser",

    guestCart: "penciloGuestCart",

    guestWishlist: "penciloGuestWishlist",

    orders: "penciloOrders"

};


// =====================================================
// LOCAL STORAGE HELPERS
// =====================================================

function getStoredData(key, defaultValue = []) {

    try {

        const data = localStorage.getItem(key);

        return data
            ? JSON.parse(data)
            : defaultValue;

    } catch (error) {

        console.error(
            `Error reading ${key}:`,
            error
        );

        return defaultValue;

    }

}


function saveStoredData(key, data) {

    try {

        localStorage.setItem(
            key,
            JSON.stringify(data)
        );

    } catch (error) {

        console.error(
            `Error saving ${key}:`,
            error
        );

    }

}


// =====================================================
// ACCOUNT SYSTEM
// =====================================================


// Get all registered users

function getUsers() {

    return getStoredData(
        STORAGE.users,
        []
    );

}


// Save users

function saveUsers(users) {

    saveStoredData(
        STORAGE.users,
        users
    );

}


// Get current logged-in user

function getCurrentUser() {

    return localStorage.getItem(
        STORAGE.currentUser
    );

}


// Save current user

function saveCurrentUser(email) {

    localStorage.setItem(
        STORAGE.currentUser,
        email
    );

}


// Clear current user

function clearCurrentUser() {

    localStorage.removeItem(
        STORAGE.currentUser
    );

}


// =====================================================
// INITIALIZE ACCOUNT
// =====================================================

function initializeAccount() {

    const email =
        getCurrentUser();


    if (!email) {

        currentUser = null;

        loadGuestData();

        updateAccountButton();

        return;

    }


    const users =
        getUsers();


    const user =
        users.find(
            item =>
                item.email === email
        );


    if (!user) {

        clearCurrentUser();

        currentUser = null;

        loadGuestData();

        updateAccountButton();

        return;

    }


    currentUser = user;

    loadUserData();

    updateAccountButton();

}


// =====================================================
// LOAD GUEST DATA
// =====================================================

function loadGuestData() {

    cart =
        getStoredData(
            STORAGE.guestCart,
            []
        );


    wishlist =
        getStoredData(
            STORAGE.guestWishlist,
            []
        );

}


// =====================================================
// LOAD USER DATA
// =====================================================

function loadUserData() {

    if (!currentUser) {

        loadGuestData();

        return;

    }


    cart =
        Array.isArray(currentUser.cart)
            ? currentUser.cart
            : [];


    wishlist =
        Array.isArray(currentUser.wishlist)
            ? currentUser.wishlist
            : [];

}


// =====================================================
// SAVE USER DATA
// =====================================================

function saveUserData() {

    if (!currentUser) {

        saveStoredData(
            STORAGE.guestCart,
            cart
        );

        saveStoredData(
            STORAGE.guestWishlist,
            wishlist
        );

        return;

    }


    const users =
        getUsers();


    const index =
        users.findIndex(
            user =>
                user.email ===
                currentUser.email
        );


    if (index === -1) return;


    users[index].cart = cart;

    users[index].wishlist = wishlist;


    currentUser =
        users[index];


    saveUsers(users);

}


// =====================================================
// UPDATE ACCOUNT BUTTON
// =====================================================

function updateAccountButton() {

    const button =
        document.getElementById(
            "account-btn"
        );


    if (!button) return;


    if (currentUser) {

        const firstName =
            currentUser.name
                ? currentUser.name.split(" ")[0]
                : "Account";


        button.textContent =
            `Hi, ${firstName}`;

        button.classList.add(
            "logged-in"
        );

    }

    else {

        button.textContent =
            "Login";

        button.classList.remove(
            "logged-in"
        );

    }

}


// =====================================================
// OPEN LOGIN
// =====================================================

function openLogin() {

    if (currentUser) {

        openAccountMenu();

        return;

    }


    const modal =
        document.getElementById(
            "loginModal"
        );


    if (!modal) return;


    modal.classList.add(
        "active"
    );

}


// =====================================================
// CLOSE LOGIN
// =====================================================

function closeLogin() {

    const modal =
        document.getElementById(
            "loginModal"
        );


    if (!modal) return;


    modal.classList.remove(
        "active"
    );

}


// =====================================================
// LOGIN
// =====================================================

function login(event) {

    event.preventDefault();


    const emailInput =
        document.getElementById(
            "email"
        );


    const passwordInput =
        document.getElementById(
            "password"
        );


    if (!emailInput || !passwordInput) {

        return;

    }


    const email =
        emailInput.value
            .trim()
            .toLowerCase();


    const password =
        passwordInput.value;


    const users =
        getUsers();


    const user =
        users.find(
            item =>
                item.email === email &&
                item.password === password
        );


    if (!user) {

        showNotification(
            "Invalid email or password ❌"
        );

        return;

    }


    currentUser = user;

    saveCurrentUser(
        user.email
    );


    loadUserData();

    updateAccountButton();

    updateCartCount();

    updateWishlistCount();

    displayProducts();


    closeLogin();


    emailInput.value = "";

    passwordInput.value = "";


    showNotification(
        `Welcome back, ${user.name}! 🎉`
    );

}


// =====================================================
// REGISTER ACCOUNT
// =====================================================

function registerAccount() {

    const name =
        prompt(
            "Enter your full name:"
        );


    if (!name || !name.trim()) {

        return;

    }


    const email =
        prompt(
            "Enter your email address:"
        );


    if (!email || !email.trim()) {

        return;

    }


    const password =
        prompt(
            "Create a password:"
        );


    if (!password) {

        return;

    }


    const cleanEmail =
        email
            .trim()
            .toLowerCase();


    const users =
        getUsers();


    const existingUser =
        users.find(
            user =>
                user.email ===
                cleanEmail
        );


    if (existingUser) {

        showNotification(
            "An account with this email already exists."
        );

        return;

    }


    const newUser = {

        id:
            "USR" +
            Date.now(),

        name:
            name.trim(),

        email:
            cleanEmail,

        password:
            password,

        cart: [],

        wishlist: [],

        createdAt:
            new Date().toISOString()

    };


    users.push(
        newUser
    );


    saveUsers(users);


    currentUser =
        newUser;


    saveCurrentUser(
        newUser.email
    );


    cart = [];

    wishlist = [];


    updateAccountButton();

    updateCartCount();

    updateWishlistCount();

    displayProducts();


    showNotification(
        "Account created successfully! 🎉"
    );

}


// =====================================================
// ACCOUNT MENU
// =====================================================

function openAccountMenu() {

    if (!currentUser) {

        openLogin();

        return;

    }


    const choice =
        confirm(
            `Hello ${currentUser.name}!\n\n` +
            `Press OK to view My Orders.\n` +
            `Press Cancel to logout.`
        );


    if (choice) {

        openOrders();

    }

    else {

        logout();

    }

}


// =====================================================
// LOGOUT
// =====================================================

function logout() {

    if (!currentUser) {

        return;

    }


    saveUserData();


    const name =
        currentUser.name;


    clearCurrentUser();


    currentUser = null;


    cart = [];

    wishlist = [];


    updateAccountButton();

    updateCartCount();

    updateWishlistCount();

    displayProducts();


    showNotification(
        `Goodbye ${name}! See you again 👋`
    );

}


// =====================================================
// PRODUCT DISPLAY
// =====================================================

function displayProducts(
    productList = products
) {

    const grid =
        document.getElementById(
            "product-grid"
        );


    if (!grid) return;


    grid.innerHTML = "";


    if (productList.length === 0) {

        grid.innerHTML = `

            <div style="
                grid-column:1/-1;
                text-align:center;
                padding:50px;
            ">

                <h2>
                    😕 No products found
                </h2>

                <p style="
                    margin-top:10px;
                    color:#777;
                ">
                    Try searching for something else.
                </p>

            </div>

        `;

        return;

    }


    productList.forEach(
        product => {

            const isWishlisted =
                wishlist.includes(
                    product.id
                );


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "product-card";


            card.innerHTML = `

                <div class="product-image">

                    ${
                        product.sale
                            ? `<span class="sale-badge">SALE</span>`
                            : ""
                    }

                    <button
                        class="product-wishlist ${
                            isWishlisted
                                ? "active"
                                : ""
                        }"
                        onclick="toggleWishlist(${product.id})">

                        ${
                            isWishlisted
                                ? "♥"
                                : "♡"
                        }

                    </button>

                    ${product.icon}

                </div>


                <div class="product-info">

                    <span class="product-category">
                        ${product.category}
                    </span>

                    <h3>
                        ${product.name}
                    </h3>

                    <div class="rating">
                        ⭐ ${product.rating}
                    </div>

                    <div>

                        <span class="price">
                            ₹${product.price}
                        </span>

                        <span class="old-price">
                            ₹${product.oldPrice}
                        </span>

                    </div>


                    <div class="product-buttons">

                        <button
                            class="view-details"
                            onclick="openProductDetails(${product.id})">

                            View Details

                        </button>


                        <button
                            class="add-cart"
                            onclick="addToCart(${product.id})">

                            🛒 Add to Cart

                        </button>

                    </div>

                </div>

            `;


            grid.appendChild(card);

        }
    );

}


// =====================================================
// ADD TO CART
// =====================================================

function addToCart(productId) {

    const product =
        products.find(
            p =>
                p.id === productId
        );


    if (!product) return;


    const existingProduct =
        cart.find(
            item =>
                item.id === productId
        );


    if (existingProduct) {

        existingProduct.quantity++;

    }

    else {

        cart.push({

            ...product,

            quantity: 1

        });

    }


    saveUserData();

    updateCartCount();


    showNotification(
        `${product.name} added to cart! 🛒`
    );

}


// =====================================================
// CART COUNT
// =====================================================

function updateCartCount() {

    const element =
        document.getElementById(
            "cart-count"
        );


    if (!element) return;


    const count =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    element.textContent =
        count;

}


// =====================================================
// OPEN CART
// =====================================================

function openCart() {

    const modal =
        document.getElementById(
            "cartModal"
        );


    if (!modal) return;


    modal.classList.add(
        "active"
    );


    displayCart();

}


// =====================================================
// CLOSE CART
// =====================================================

function closeCart() {

    const modal =
        document.getElementById(
            "cartModal"
        );


    if (!modal) return;


    modal.classList.remove(
        "active"
    );

}


// =====================================================
// DISPLAY CART
// =====================================================

function displayCart() {

    const container =
        document.getElementById(
            "cart-items"
        );


    const subtotalElement =
        document.getElementById(
            "cart-subtotal"
        );


    const deliveryElement =
        document.getElementById(
            "cart-delivery"
        );


    const totalElement =
        document.getElementById(
            "cart-total"
        );


    if (!container) return;


    if (cart.length === 0) {

        container.innerHTML = `

            <div class="empty-cart">

                <div class="empty-cart-icon">
                    🛒
                </div>

                <h3>
                    Your cart is empty
                </h3>

                <p>
                    Add some products to get started.
                </p>

            </div>

        `;


        if (subtotalElement)
            subtotalElement.textContent =
                "₹0";


        if (deliveryElement)
            deliveryElement.textContent =
                "₹0";


        if (totalElement)
            totalElement.textContent =
                "₹0";


        return;

    }


    container.innerHTML = "";


    let subtotal = 0;


    cart.forEach(
        item => {

            const itemTotal =
                item.price *
                item.quantity;


            subtotal +=
                itemTotal;


            const element =
                document.createElement(
                    "div"
                );


            element.className =
                "cart-product";


            element.innerHTML = `

                <div class="cart-product-icon">
                    ${item.icon}
                </div>


                <div class="cart-product-info">

                    <h4>
                        ${item.name}
                    </h4>

                    <p>
                        ₹${item.price} each
                    </p>


                    <div class="cart-quantity">

                        <button
                            onclick="changeCartQuantity(${item.id}, -1)">

                            −

                        </button>

                        <span>
                            ${item.quantity}
                        </span>

                        <button
                            onclick="changeCartQuantity(${item.id}, 1)">

                            +

                        </button>

                    </div>

                </div>


                <div class="cart-item-right">

                    <span class="cart-item-price">
                        ₹${itemTotal}
                    </span>

                    <button
                        class="remove-cart-item"
                        onclick="removeFromCart(${item.id})">

                        🗑️

                    </button>

                </div>

            `;


            container.appendChild(
                element
            );

        }
    );


    const delivery =
        subtotal >= 500
            ? 0
            : 40;


    const total =
        subtotal + delivery;


    if (subtotalElement)
        subtotalElement.textContent =
            `₹${subtotal}`;


    if (deliveryElement)
        deliveryElement.textContent =
            delivery === 0
                ? "FREE"
                : `₹${delivery}`;


    if (totalElement)
        totalElement.textContent =
            `₹${total}`;

}


// =====================================================
// CHANGE CART QUANTITY
// =====================================================

function changeCartQuantity(
    productId,
    amount
) {

    const item =
        cart.find(
            product =>
                product.id === productId
        );


    if (!item) return;


    item.quantity += amount;


    if (item.quantity <= 0) {

        cart =
            cart.filter(
                product =>
                    product.id !== productId
            );

    }


    saveUserData();

    updateCartCount();

    displayCart();

}


// =====================================================
// REMOVE FROM CART
// =====================================================

function removeFromCart(productId) {

    cart =
        cart.filter(
            item =>
                item.id !== productId
        );


    saveUserData();

    updateCartCount();

    displayCart();


    showNotification(
        "Product removed from cart 🗑️"
    );

}


// =====================================================
// SEARCH
// =====================================================

function searchProducts() {

    const input =
        document.getElementById(
            "searchInput"
        );


    if (!input) return;


    const value =
        input.value
            .toLowerCase()
            .trim();


    const filtered =
        products.filter(
            product =>

                product.name
                    .toLowerCase()
                    .includes(value)

                ||

                product.category
                    .toLowerCase()
                    .includes(value)
        );


    displayProducts(
        filtered
    );

}


// =====================================================
// CATEGORY FILTER
// =====================================================

function filterProducts(
    category
) {

    const filtered =
        products.filter(
            product =>
                product.category ===
                category
        );


    displayProducts(
        filtered
    );


    const section =
        document.getElementById(
            "products"
        );


    if (section) {

        section.scrollIntoView({
            behavior: "smooth"
        });

    }

}


// =====================================================
// SORT
// =====================================================

function sortProducts() {

    const element =
        document.getElementById(
            "sortProducts"
        );


    if (!element) return;


    const value =
        element.value;


    let sorted =
        [...products];


    if (value === "low") {

        sorted.sort(
            (a, b) =>
                a.price - b.price
        );

    }


    if (value === "high") {

        sorted.sort(
            (a, b) =>
                b.price - a.price
        );

    }


    if (value === "rating") {

        sorted.sort(
            (a, b) =>
                b.rating - a.rating
        );

    }


    displayProducts(
        sorted
    );

}


// =====================================================
// PRODUCT DETAILS
// =====================================================

function openProductDetails(
    productId
) {

    selectedProduct =
        products.find(
            product =>
                product.id ===
                productId
        );


    if (!selectedProduct)
        return;


    productQuantity = 1;


    const image =
        document.getElementById(
            "details-image"
        );


    const category =
        document.getElementById(
            "details-category"
        );


    const name =
        document.getElementById(
            "details-name"
        );


    const rating =
        document.getElementById(
            "details-rating"
        );


    const price =
        document.getElementById(
            "details-price"
        );


    const oldPrice =
        document.getElementById(
            "details-old-price"
        );


    const description =
        document.getElementById(
            "details-description"
        );


    const quantity =
        document.getElementById(
            "product-quantity"
        );


    if (image)
        image.textContent =
            selectedProduct.icon;


    if (category)
        category.textContent =
            selectedProduct.category;


    if (name)
        name.textContent =
            selectedProduct.name;


    if (rating)
        rating.textContent =
            `⭐ ${selectedProduct.rating}`;


    if (price)
        price.textContent =
            `₹${selectedProduct.price}`;


    if (oldPrice)
        oldPrice.textContent =
            `₹${selectedProduct.oldPrice}`;


    if (description)
        description.textContent =
            `A high-quality ${selectedProduct.category.toLowerCase()} product that is perfect for school, college and everyday student use.`;


    if (quantity)
        quantity.textContent =
            productQuantity;


    updateDetailsWishlistButton();


    const details =
        document.getElementById(
            "product-details"
        );


    if (details) {

        details.classList.add(
            "active"
        );


        details.scrollIntoView({
            behavior: "smooth"
        });

    }

}


// =====================================================
// CLOSE PRODUCT DETAILS
// =====================================================

function closeProductDetails() {

    const details =
        document.getElementById(
            "product-details"
        );


    if (details)
        details.classList.remove(
            "active"
        );


    scrollToProducts();

}


// =====================================================
// PRODUCT QUANTITY
// =====================================================

function changeQuantity(
    amount
) {

    productQuantity += amount;


    if (productQuantity < 1)
        productQuantity = 1;


    const element =
        document.getElementById(
            "product-quantity"
        );


    if (element)
        element.textContent =
            productQuantity;

}


// =====================================================
// ADD DETAILS PRODUCT TO CART
// =====================================================

function addDetailsToCart() {

    if (!selectedProduct)
        return;


    const existing =
        cart.find(
            item =>
                item.id ===
                selectedProduct.id
        );


    if (existing) {

        existing.quantity +=
            productQuantity;

    }

    else {

        cart.push({

            ...selectedProduct,

            quantity:
                productQuantity

        });

    }


    saveUserData();

    updateCartCount();


    showNotification(
        `${selectedProduct.name} added to cart! 🛒`
    );

}


// =====================================================
// WISHLIST
// =====================================================

function toggleWishlist(
    productId
) {

    const product =
        products.find(
            p =>
                p.id === productId
        );


    if (!product) return;


    const index =
        wishlist.indexOf(
            productId
        );


    if (index === -1) {

        wishlist.push(
            productId
        );


        showNotification(
            `${product.name} added to wishlist ❤️`
        );

    }

    else {

        wishlist.splice(
            index,
            1
        );


        showNotification(
            `${product.name} removed from wishlist`
        );

    }


    saveUserData();

    updateWishlistCount();

    displayProducts();


    if (
        selectedProduct &&
        selectedProduct.id === productId
    ) {

        updateDetailsWishlistButton();

    }


    if (
        document
            .getElementById(
                "wishlistModal"
            )
            ?.classList.contains(
                "active"
            )
    ) {

        displayWishlist();

    }

}


// =====================================================
// WISHLIST COUNT
// =====================================================

function updateWishlistCount() {

    const count =
        document.getElementById(
            "wishlist-count"
        );


    if (count)
        count.textContent =
            wishlist.length;


    const icon =
        document.getElementById(
            "header-wishlist-icon"
        );


    if (icon)
        icon.textContent =
            wishlist.length > 0
                ? "♥"
                : "♡";

}


// =====================================================
// DETAILS WISHLIST
// =====================================================

function toggleDetailsWishlist() {

    if (!selectedProduct)
        return;


    toggleWishlist(
        selectedProduct.id
    );

}


function updateDetailsWishlistButton() {

    const button =
        document.getElementById(
            "details-wishlist-btn"
        );


    if (
        !button ||
        !selectedProduct
    )
        return;


    const active =
        wishlist.includes(
            selectedProduct.id
        );


    button.classList.toggle(
        "active",
        active
    );


    button.textContent =
        active
            ? "♥"
            : "♡";

}


// =====================================================
// OPEN WISHLIST
// =====================================================

function openWishlist() {

    const modal =
        document.getElementById(
            "wishlistModal"
        );


    if (!modal) return;


    modal.classList.add(
        "active"
    );


    displayWishlist();

}


// =====================================================
// CLOSE WISHLIST
// =====================================================

function closeWishlist() {

    const modal =
        document.getElementById(
            "wishlistModal"
        );


    if (!modal) return;


    modal.classList.remove(
        "active"
    );

}


// =====================================================
// DISPLAY WISHLIST
// =====================================================

function displayWishlist() {

    const container =
        document.getElementById(
            "wishlist-items"
        );


    if (!container) return;


    if (wishlist.length === 0) {

        container.innerHTML = `

            <div class="empty-wishlist">

                <div class="empty-wishlist-icon">
                    ♡
                </div>

                <h3>
                    Your wishlist is empty
                </h3>

                <p>
                    Tap the heart on products you love.
                </p>

            </div>

        `;

        return;

    }


    container.innerHTML = "";


    wishlist.forEach(
        productId => {

            const product =
                products.find(
                    p =>
                        p.id ===
                        productId
                );


            if (!product)
                return;


            const element =
                document.createElement(
                    "div"
                );


            element.className =
                "wishlist-product";


            element.innerHTML = `

                <div class="wishlist-product-icon">
                    ${product.icon}
                </div>


                <div class="wishlist-product-info">

                    <h4>
                        ${product.name}
                    </h4>

                    <p>
                        ₹${product.price}
                    </p>

                </div>


                <button
                    class="wishlist-remove"
                    onclick="toggleWishlist(${product.id})">

                    ♥

                </button>

            `;


            container.appendChild(
                element
            );

        }
    );

}


// =====================================================
// SEARCH BUTTON
// =====================================================

function openSearch() {

    const input =
        document.getElementById(
            "searchInput"
        );


    scrollToProducts();


    setTimeout(
        () => {

            if (input)
                input.focus();

        },
        400
    );

}


// =====================================================
// SCROLL TO PRODUCTS
// =====================================================

function scrollToProducts() {

    const section =
        document.getElementById(
            "products"
        );


    if (!section) return;


    section.scrollIntoView({
        behavior: "smooth"
    });

}


// =====================================================
// CHECKOUT
// =====================================================

function proceedToCheckout() {

    if (cart.length === 0) {

        showNotification(
            "Your cart is empty! 🛒"
        );

        return;

    }


    // Require login before checkout

    if (!currentUser) {

        showNotification(
            "Please login before checkout 🔐"
        );


        closeCart();

        openLogin();

        return;

    }


    closeCart();


    const modal =
        document.getElementById(
            "checkoutModal"
        );


    if (!modal) return;


    modal.classList.add(
        "active"
    );


    displayCheckoutItems();

    loadCheckoutUser();

}


// =====================================================
// CLOSE CHECKOUT
// =====================================================

function closeCheckout() {

    const modal =
        document.getElementById(
            "checkoutModal"
        );


    if (!modal) return;


    modal.classList.remove(
        "active"
    );

}


// =====================================================
// DISPLAY CHECKOUT ITEMS
// =====================================================

function displayCheckoutItems() {

    const container =
        document.getElementById(
            "checkout-items"
        );


    const subtotalElement =
        document.getElementById(
            "checkout-subtotal"
        );


    const deliveryElement =
        document.getElementById(
            "checkout-delivery"
        );


    const totalElement =
        document.getElementById(
            "checkout-total"
        );


    if (
        !container ||
        !subtotalElement ||
        !deliveryElement ||
        !totalElement
    )
        return;


    container.innerHTML = "";


    let subtotal = 0;


    cart.forEach(
        item => {

            const itemTotal =
                item.price *
                item.quantity;


            subtotal +=
                itemTotal;


            const element =
                document.createElement(
                    "div"
                );


            element.className =
                "checkout-item";


            element.innerHTML = `

                <div class="checkout-item-info">

                    <div class="checkout-item-icon">
                        ${item.icon}
                    </div>

                    <div>

                        <div class="checkout-item-name">
                            ${item.name}
                        </div>

                        <div class="checkout-item-quantity">
                            Quantity: ${item.quantity}
                        </div>

                    </div>

                </div>


                <div class="checkout-item-price">
                    ₹${itemTotal}
                </div>

            `;


            container.appendChild(
                element
            );

        }
    );


    const delivery =
        subtotal >= 500
            ? 0
            : 40;


    const total =
        subtotal + delivery;


    subtotalElement.textContent =
        `₹${subtotal}`;


    deliveryElement.textContent =
        delivery === 0
            ? "FREE"
            : `₹${delivery}`;


    totalElement.textContent =
        `₹${total}`;

}


// =====================================================
// LOAD USER INTO CHECKOUT
// =====================================================

function loadCheckoutUser() {

    if (!currentUser)
        return;


    const name =
        document.getElementById(
            "checkout-name"
        );


    const email =
        document.getElementById(
            "checkout-email"
        );


    if (name)
        name.value =
            currentUser.name || "";


    if (email)
        email.value =
            currentUser.email || "";

}


// =====================================================
// GET ORDERS
// =====================================================

function getOrders() {

    return getStoredData(
        STORAGE.orders,
        []
    );

}


// =====================================================
// SAVE ORDERS
// =====================================================

function saveOrders(orders) {

    saveStoredData(
        STORAGE.orders,
        orders
    );

}


// =====================================================
// GENERATE ORDER ID
// =====================================================

function generateOrderId() {

    const random =
        Math.floor(
            1000 +
            Math.random() * 9000
        );


    return `PEN${Date.now()}${random}`;

}


// =====================================================
// PLACE ORDER
// =====================================================

function placeOrder() {

    if (!currentUser) {

        showNotification(
            "Please login before placing an order 🔐"
        );

        return;

    }


    if (cart.length === 0) {

        showNotification(
            "Your cart is empty! 🛒"
        );

        return;

    }


    // Get form values

    const name =
        document.getElementById(
            "checkout-name"
        )?.value.trim();


    const email =
        document.getElementById(
            "checkout-email"
        )?.value.trim();


    const phone =
        document.getElementById(
            "checkout-phone"
        )?.value.trim();


    const address =
        document.getElementById(
            "checkout-address"
        )?.value.trim();


    const city =
        document.getElementById(
            "checkout-city"
        )?.value.trim();


    const pincode =
        document.getElementById(
            "checkout-pincode"
        )?.value.trim();


    const payment =
        document.querySelector(
            'input[name="paymentMethod"]:checked'
        )?.value;


    // Validate

    if (
        !name ||
        !email ||
        !phone ||
        !address ||
        !city ||
        !pincode
    ) {

        showNotification(
            "Please complete all delivery details ❗"
        );

        return;

    }


    if (!/^\d{10}$/.test(phone)) {

        showNotification(
            "Please enter a valid 10-digit phone number 📱"
        );

        return;

    }


    if (!/^\d{6}$/.test(pincode)) {

        showNotification(
            "Please enter a valid 6-digit PIN code 📍"
        );

        return;

    }


    // Calculate totals

    let subtotal = 0;


    const orderItems =
        cart.map(
            item => {

                const itemTotal =
                    item.price *
                    item.quantity;


                subtotal +=
                    itemTotal;


                return {

                    id:
                        item.id,

                    name:
                        item.name,

                    category:
                        item.category,

                    price:
                        item.price,

                    quantity:
                        item.quantity,

                    icon:
                        item.icon,

                    total:
                        itemTotal

                };

            }
        );


    const delivery =
        subtotal >= 500
            ? 0
            : 40;


    const total =
        subtotal + delivery;


    // Create order

    const order = {

        id:
            generateOrderId(),

        userEmail:
            currentUser.email,

        customer: {

            name:
                name,

            email:
                email,

            phone:
                phone,

            address:
                address,

            city:
                city,

            pincode:
                pincode

        },

        items:
            orderItems,

        subtotal:
            subtotal,

        delivery:
            delivery,

        total:
            total,

        paymentMethod:
            payment,

        status:
            "Order Placed",

        date:
            new Date().toISOString()

    };


    // Save order

    const orders =
        getOrders();


    orders.unshift(
        order
    );


    saveOrders(
        orders
    );


    // Save checkout details to user

    updateUserAddress(
        order.customer
    );


    // Empty cart

    cart = [];


    saveUserData();

    updateCartCount();


    // Close checkout

    closeCheckout();


    // Show success

    showOrderSuccess(
        order
    );

}


// =====================================================
// SAVE USER ADDRESS
// =====================================================

function updateUserAddress(
    customer
) {

    if (!currentUser)
        return;


    const users =
        getUsers();


    const index =
        users.findIndex(
            user =>
                user.email ===
                currentUser.email
        );


    if (index === -1)
        return;


    users[index].address =
        customer;


    currentUser =
        users[index];


    saveUsers(users);

}


// =====================================================
// SHOW ORDER SUCCESS
// =====================================================

function showOrderSuccess(
    order
) {

    const modal =
        document.getElementById(
            "orderSuccessModal"
        );


    const orderId =
        document.getElementById(
            "success-order-id"
        );


    const total =
        document.getElementById(
            "success-order-total"
        );


    if (orderId)
        orderId.textContent =
            order.id;


    if (total)
        total.textContent =
            `₹${order.total}`;


    if (modal) {

        modal.classList.add(
            "active"
        );

    }


    showNotification(
        "Your order has been placed successfully! 🎉"
    );

}


// =====================================================
// CLOSE ORDER SUCCESS
// =====================================================

function closeOrderSuccess() {

    const modal =
        document.getElementById(
            "orderSuccessModal"
        );


    if (!modal) return;


    modal.classList.remove(
        "active"
    );

}


// =====================================================
// MY ORDERS
// =====================================================

function openOrders() {

    if (!currentUser) {

        showNotification(
            "Please login to view your orders 🔐"
        );

        openLogin();

        return;

    }


    const modal =
        document.getElementById(
            "ordersModal"
        );


    if (!modal) return;


    modal.classList.add(
        "active"
    );


    displayOrders();

}


// =====================================================
// CLOSE ORDERS
// =====================================================

function closeOrders() {

    const modal =
        document.getElementById(
            "ordersModal"
        );


    if (!modal) return;


    modal.classList.remove(
        "active"
    );

}


// =====================================================
// DISPLAY ORDERS
// =====================================================

function displayOrders() {

    const container =
        document.getElementById(
            "orders-list"
        );


    if (!container)
        return;


    if (!currentUser) {

        container.innerHTML = `

            <div class="empty-orders">

                <h3>
                    🔐 Please login
                </h3>

                <p>
                    Login to view your orders.
                </p>

            </div>

        `;

        return;

    }


    const allOrders =
        getOrders();


    const userOrders =
        allOrders.filter(
            order =>
                order.userEmail ===
                currentUser.email
        );


    if (userOrders.length === 0) {

        container.innerHTML = `

            <div class="empty-orders">

                <div class="empty-orders-icon">
                    📦
                </div>

                <h3>
                    No orders yet
                </h3>

                <p>
                    Your purchased products will appear here.
                </p>


                <button
                    class="primary-btn"
                    onclick="closeOrders(); scrollToProducts();">

                    Start Shopping →

                </button>

            </div>

        `;

        return;

    }


    container.innerHTML = "";


    userOrders.forEach(
        order => {

            const date =
                formatOrderDate(
                    order.date
                );


            const element =
                document.createElement(
                    "div"
                );


            element.className =
                "order-card";


            const itemsHTML =
                order.items
                    .map(
                        item => `

                            <div class="order-item">

                                <div class="order-item-icon">
                                    ${item.icon}
                                </div>

                                <div class="order-item-info">

                                    <strong>
                                        ${item.name}
                                    </strong>

                                    <span>
                                        Qty: ${item.quantity}
                                    </span>

                                </div>

                                <strong>
                                    ₹${item.total}
                                </strong>

                            </div>

                        `
                    )
                    .join("");


            element.innerHTML = `

                <div class="order-card-header">

                    <div>

                        <strong>
                            ${order.id}
                        </strong>

                        <p>
                            ${date}
                        </p>

                    </div>


                    <span class="order-status">
                        ${order.status}
                    </span>

                </div>


                <div class="order-card-items">

                    ${itemsHTML}

                </div>


                <div class="order-card-footer">

                    <span>
                        Payment:
                        ${formatPaymentMethod(order.paymentMethod)}
                    </span>

                    <strong>
                        Total: ₹${order.total}
                    </strong>

                </div>

            `;


            container.appendChild(
                element
            );

        }
    );

}


// =====================================================
// FORMAT ORDER DATE
// =====================================================

function formatOrderDate(
    dateString
) {

    const date =
        new Date(
            dateString
        );


    return date.toLocaleString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        }
    );

}


// =====================================================
// FORMAT PAYMENT METHOD
// =====================================================

function formatPaymentMethod(
    method
) {

    const methods = {

        cod:
            "Cash on Delivery",

        upi:
            "UPI",

        card:
            "Card"

    };


    return (
        methods[method] ||
        method ||
        "Unknown"
    );

}


// =====================================================
// NOTIFICATION
// =====================================================

function showNotification(
    message
) {

    const existing =
        document.querySelector(
            ".pencilo-notification"
        );


    if (existing)
        existing.remove();


    const notification =
        document.createElement(
            "div"
        );


    notification.className =
        "pencilo-notification";


    notification.textContent =
        message;


    notification.style.position =
        "fixed";


    notification.style.bottom =
        "25px";


    notification.style.right =
        "25px";


    notification.style.background =
        "#6324d9";


    notification.style.color =
        "white";


    notification.style.padding =
        "15px 22px";


    notification.style.borderRadius =
        "12px";


    notification.style.zIndex =
        "10000";


    notification.style.fontWeight =
        "600";


    notification.style.boxShadow =
        "0 10px 30px rgba(0,0,0,0.2)";


    notification.style.maxWidth =
        "350px";


    document.body.appendChild(
        notification
    );


    setTimeout(
        () => {

            if (
                notification &&
                notification.parentNode
            ) {

                notification.remove();

            }

        },
        2500
    );

}


// =====================================================
// CHECKOUT FORM EVENT
// =====================================================

function initializeCheckoutForm() {

    const form =
        document.getElementById(
            "checkoutForm"
        );


    if (!form)
        return;


    form.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            placeOrder();

        }
    );

}


// =====================================================
// REGISTER LINK
// =====================================================

function initializeRegisterLink() {

    const links =
        document.querySelectorAll(
            ".register-text a"
        );


    links.forEach(
        link => {

            link.addEventListener(
                "click",
                function(event) {

                    event.preventDefault();

                    registerAccount();

                }
            );

        }
    );

}


// =====================================================
// ESC KEY - CLOSE MODALS
// =====================================================

function initializeEscapeHandler() {

    document.addEventListener(
        "keydown",
        function(event) {

            if (event.key !== "Escape")
                return;


            closeCart();

            closeWishlist();

            closeLogin();

            closeCheckout();

            closeOrders();

            closeOrderSuccess();

        }
    );

}


// =====================================================
// INITIALIZE APPLICATION
// =====================================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        // Account

        initializeAccount();


        // Products

        displayProducts();


        // Counts

        updateCartCount();

        updateWishlistCount();


        // Checkout

        initializeCheckoutForm();


        // Registration

        initializeRegisterLink();


        // Keyboard controls

        initializeEscapeHandler();

    }
);
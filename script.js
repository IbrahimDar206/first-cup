// Dynamic Cafe Name

const cafeNameElement = document.querySelector("#cafe-name");

if (cafeNameElement) {
    cafeNameElement.textContent = window.SITE_CONFIG.cafeName + " ☕";
}

// DYNAMIC CAFE LOGO

const cafeLogoImage = document.querySelector("#cafe-logo-image");
const cafeNameText = document.querySelector("#cafe-name");

if (window.SITE_CONFIG.logoImage) {
    cafeLogoImage.src = window.SITE_CONFIG.logoImage;
    cafeLogoImage.style.display = "block";
    cafeNameText.style.display = "none";
} else {
    cafeLogoImage.style.display = "none";
    cafeNameText.style.display = "inline";
}

// Dynamic Hero Section

const heroTitle = document.querySelector("#hero-title");
const heroDescription = document.querySelector("#hero-description");

if (heroTitle) {
    heroTitle.textContent = window.SITE_CONFIG.hero.title;
}

if (heroDescription) {
    heroDescription.textContent = window.SITE_CONFIG.hero.description;
}

// Dynamic About Section

const aboutTagline = document.querySelector("#about-tagline");
const aboutTitle = document.querySelector("#about-title");
const aboutDescription1 = document.querySelector("#about-description-1");
const aboutDescription2 = document.querySelector("#about-description-2");

if (aboutTagline) {
    aboutTagline.textContent = window.SITE_CONFIG.about.tagline;
}

if (aboutTitle) {
    aboutTitle.textContent = window.SITE_CONFIG.about.title;
}

if (aboutDescription1) {
    aboutDescription1.textContent = window.SITE_CONFIG.about.description1;
}

if (aboutDescription2) {
    aboutDescription2.textContent = window.SITE_CONFIG.about.description2;
}


// DYNAMIC WHY CHOOSE US SECTION

const whyTagline = document.querySelector("#why-tagline");
const whyTitle = document.querySelector("#why-title");
const whySubtitle = document.querySelector("#why-subtitle");

if (whyTagline) {
    whyTagline.textContent = window.SITE_CONFIG.whyUs.tagline;
}

if (whyTitle) {
    whyTitle.textContent = window.SITE_CONFIG.whyUs.title;
}

if (whySubtitle) {
    whySubtitle.textContent = window.SITE_CONFIG.whyUs.subtitle;
}


// DYNAMIC CUSTOMER REVIEWS SECTION

const reviewsTagline = document.querySelector("#reviews-tagline");
const reviewsTitle = document.querySelector("#reviews-title");
const reviewsSubtitle = document.querySelector("#reviews-subtitle");

if (reviewsTagline) {
    reviewsTagline.textContent = window.SITE_CONFIG.reviews.tagline;
}

if (reviewsTitle) {
    reviewsTitle.textContent = window.SITE_CONFIG.reviews.title;
}

if (reviewsSubtitle) {
    reviewsSubtitle.textContent = window.SITE_CONFIG.reviews.subtitle;
}

// Dynamic Customer Review Cards

window.SITE_CONFIG.reviews.items.forEach(function(review, index) {

    const reviewNumber = index + 1;

    const stars = document.querySelector("#review-stars-" + reviewNumber);
    const text = document.querySelector("#review-text-" + reviewNumber);
    const name = document.querySelector("#review-name-" + reviewNumber);
    const role = document.querySelector("#review-role-" + reviewNumber);

    if (stars) {
        stars.textContent = review.stars;
    }

    if (text) {
        text.textContent = '"' + review.text + '"';
    }

    if (name) {
        name.textContent = review.name;
    }

    if (role) {
        role.textContent = review.role;
    }

});


// DYNAMIC CONTACT SECTION

const contactTagline = document.querySelector("#contact-tagline");
const contactTitle = document.querySelector("#contact-title");
const contactSubtitle = document.querySelector("#contact-subtitle");

if (contactTagline) {
    contactTagline.textContent = window.SITE_CONFIG.contact.tagline;
}

if (contactTitle) {
    contactTitle.textContent = window.SITE_CONFIG.contact.title;
}

if (contactSubtitle) {
    contactSubtitle.textContent = window.SITE_CONFIG.contact.subtitle;
}

// Location

document.querySelector("#contact-location-title").textContent =
    window.SITE_CONFIG.contact.locationTitle;

document.querySelector("#contact-location").textContent =
    window.SITE_CONFIG.contact.location;

// Phone Number

const contactPhone = document.querySelector("#contact-phone");

if (contactPhone) {
    contactPhone.textContent = window.SITE_CONFIG.contact.phone;
    contactPhone.href = "tel:" + window.SITE_CONFIG.contact.phoneLink;
}

// Email Address

const contactEmail = document.querySelector("#contact-email");

if (contactEmail) {
    contactEmail.textContent = window.SITE_CONFIG.contact.email;
    contactEmail.href = "mailto:" + window.SITE_CONFIG.contact.email;
}

// WhatsApp Orders

const contactWhatsapp = document.querySelector("#contact-whatsapp");

if (contactWhatsapp) {
    contactWhatsapp.textContent = window.SITE_CONFIG.contact.whatsappText;

    contactWhatsapp.href =
        "https://wa.me/" + window.SITE_CONFIG.whatsappNumber +
        "?text=" + encodeURIComponent(window.SITE_CONFIG.contact.whatsappMessage);
}

// Opening Hours

const contactHoursTitle = document.querySelector("#contact-hours-title");
const contactHours = document.querySelector("#contact-hours");

if (contactHoursTitle) {
    contactHoursTitle.textContent = window.SITE_CONFIG.contact.hoursTitle;
}

if (contactHours) {
    contactHours.textContent = window.SITE_CONFIG.contact.hours;
}


// DYNAMIC FOOTER SECTION

const footerCafeName = document.querySelector("#footer-cafe-name");
const footerDescription = document.querySelector("#footer-description");

if (footerCafeName) {
    footerCafeName.textContent = window.SITE_CONFIG.cafeName + " ☕";
}

if (footerDescription) {
    footerDescription.textContent = window.SITE_CONFIG.footer.description;
}

// DYNAMIC SOCIAL MEDIA LINKS

const instagramLink = document.querySelector("#social-instagram");
const facebookLink = document.querySelector("#social-facebook");
const tiktokLink = document.querySelector("#social-tiktok");

if (instagramLink) {
    if (window.SITE_CONFIG.socialMedia.instagram) {
        instagramLink.href = window.SITE_CONFIG.socialMedia.instagram;
    } else {
        instagramLink.style.display = "none";
    }
}

if (facebookLink) {
    if (window.SITE_CONFIG.socialMedia.facebook) {
        facebookLink.href = window.SITE_CONFIG.socialMedia.facebook;
    } else {
        facebookLink.style.display = "none";
    }
}

if (tiktokLink) {
    if (window.SITE_CONFIG.socialMedia.tiktok) {
        tiktokLink.href = window.SITE_CONFIG.socialMedia.tiktok;
    } else {
        tiktokLink.style.display = "none";
    }
}

// DYNAMIC NAVBAR SECTION

const navHome = document.querySelector("#nav-home");
const navAbout = document.querySelector("#nav-about");
const navMenu = document.querySelector("#nav-menu");
const navContact = document.querySelector("#nav-contact");
const navOrder = document.querySelector("#nav-order");

if (navHome) {
    navHome.textContent = window.SITE_CONFIG.navbar.home;
}

if (navAbout) {
    navAbout.textContent = window.SITE_CONFIG.navbar.about;
}

if (navMenu) {
    navMenu.textContent = window.SITE_CONFIG.navbar.menu;
}

if (navContact) {
    navContact.textContent = window.SITE_CONFIG.navbar.contact;
}

if (navOrder) {
    navOrder.textContent = window.SITE_CONFIG.navbar.order;
}

// DYNAMIC THEME COLORS

const root = document.documentElement;

root.style.setProperty(
    "--primary-color",
    window.SITE_CONFIG.theme.primaryColor
);

root.style.setProperty(
    "--secondary-color",
    window.SITE_CONFIG.theme.secondaryColor
);

root.style.setProperty(
    "--background-color",
    window.SITE_CONFIG.theme.backgroundColor
);

root.style.setProperty(
    "--surface-color",
    window.SITE_CONFIG.theme.surfaceColor
);

// Footer Navigation Links

const footerHome = document.querySelector("#footer-home");
const footerAbout = document.querySelector("#footer-about");
const footerMenu = document.querySelector("#footer-menu");
const footerContact = document.querySelector("#footer-contact");

if (footerHome) {
    footerHome.textContent = window.SITE_CONFIG.footer.links.home;
}

if (footerAbout) {
    footerAbout.textContent = window.SITE_CONFIG.footer.links.about;
}

if (footerMenu) {
    footerMenu.textContent = window.SITE_CONFIG.footer.links.menu;
}

if (footerContact) {
    footerContact.textContent = window.SITE_CONFIG.footer.links.contact;
}

// Footer Copyright

const footerCopyright = document.querySelector("#footer-copyright");

if (footerCopyright) {
    footerCopyright.textContent =
        "© " + window.SITE_CONFIG.footer.copyrightYear + " " +
        window.SITE_CONFIG.cafeName + ". " +
        window.SITE_CONFIG.footer.copyrightText;
}



// Dynamic Feature Cards

window.SITE_CONFIG.whyUs.features.forEach(function(feature, index) {

    const cardNumber = index + 1;

    const cardTitle = document.querySelector("#why-card-" + cardNumber + "-title");
    const cardDescription = document.querySelector("#why-card-" + cardNumber + "-description");

    if (cardTitle) {
        cardTitle.textContent = feature.title;
    }

    if (cardDescription) {
        cardDescription.textContent = feature.description;
    }

});


// First Cup Button Interaction

const orderButton = document.querySelector(".order-btn");

if (orderButton) {

    orderButton.addEventListener("click", function() {

        alert("Thank you for choosing First Cup! ☕");

    });

}


// Mobile Hamburger Menu

const menuToggle = document.querySelector("#menu-toggle");

const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {

        

        navLinks.classList.toggle("active");

        menuToggle.classList.toggle("open");

    });

}


// Close Mobile Menu When a Link is Clicked

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(link) {

    link.addEventListener("click", function() {

        if (navLinks && menuToggle) {

            navLinks.classList.remove("active");

            menuToggle.classList.remove("open");

        }

    });

});


// Dynamic Menu System


const menuContainer = document.querySelector("#menu-container");
const wishlistContainer = document.querySelector("#wishlist-container");
const menuCategories = document.querySelector("#menu-categories");
const menuSearch = document.querySelector("#menu-search");
const sortToggle = document.querySelector("#sort-toggle");
const sortOptions = document.querySelector("#sort-options");
let currentSort = "default";

// Wishlist System

let wishlist = JSON.parse(
    localStorage.getItem("firstCupWishlist")
) || [];

// Display Wishlist Products

function displayWishlist() {

    if (!wishlistContainer) return;

    wishlistContainer.innerHTML = "";

    const wishlistProducts = window.SITE_CONFIG.menuItems.filter(
        function(item) {
            return wishlist.includes(item.name);
        }
    );

    if (wishlistProducts.length === 0) {

        wishlistContainer.innerHTML = `
            <div class="wishlist-empty">
                <span>♡</span>
                <h3>Your Wishlist is Empty</h3>
                <p>Save your favorite coffees here and enjoy them later!</p>
            </div>
        `;

        return;

    }

    wishlistProducts.forEach(function(item) {

        const wishlistItem = document.createElement("div");
        wishlistItem.className = "wishlist-item";

        const image = document.createElement("img");
        image.className = "wishlist-item-image";
        image.src = item.image;
        image.alt = item.name;

        const details = document.createElement("div");
        details.className = "wishlist-item-details";

        const heading = document.createElement("h3");
        heading.textContent = item.name;

        const description = document.createElement("p");
        description.textContent = item.description;

        const price = document.createElement("span");
        price.className = "wishlist-item-price";
        price.textContent = "Rs. " + (item.discountPrice || item.price);

        const availability = document.createElement("span");
        availability.className = "wishlist-availability";
        availability.textContent = item.available === false
            ? "Currently Unavailable"
            : "Available";

        details.appendChild(heading);
        details.appendChild(description);
        details.appendChild(price);
        details.appendChild(availability);

        const actions = document.createElement("div");
        actions.className = "wishlist-item-actions";

        const addButton = document.createElement("button");
        addButton.className = "add-to-cart";
        addButton.textContent = "Add to Cart";
        addButton.dataset.name = item.name;
        addButton.dataset.price = item.discountPrice || item.price;
        addButton.disabled = item.available === false;

        const removeButton = document.createElement("button");
        removeButton.className = "remove-wishlist";
        removeButton.innerHTML = "♥ Remove";

        removeButton.addEventListener("click", function() {

            wishlist = wishlist.filter(function(name) {
                return name !== item.name;
            });

            localStorage.setItem(
                "firstCupWishlist",
                JSON.stringify(wishlist)
            );
            // Update Menu Wishlist Hearts

document.querySelectorAll(".wishlist-btn").forEach(function(button) {

    if (button.dataset.name === item.name) {

        button.textContent = "♡";

        button.classList.remove("active");

    }

});

            displayWishlist();

        });

        actions.appendChild(addButton);
        actions.appendChild(removeButton);

        wishlistItem.appendChild(image);
        wishlistItem.appendChild(details);
        wishlistItem.appendChild(actions);

        wishlistContainer.appendChild(wishlistItem);

    });

}

// Load Saved Wishlist Products
displayWishlist();

// Wishlist Add to Cart

wishlistContainer.addEventListener("click", function(event) {

    if (event.target.classList.contains("add-to-cart")) {

        const button = event.target;

        const name = button.dataset.name;

        const price = Number(button.dataset.price);

        addProductToCart(name, price);

    }

});
// Product Details Popup Elements

const productModal = document.querySelector("#product-modal");
const modalClose = document.querySelector("#modal-close");
const modalImage = document.querySelector("#modal-image");
const modalName = document.querySelector("#modal-name");
const modalDescription = document.querySelector("#modal-description");
const modalPrice = document.querySelector("#modal-price");
const modalAddToCart = document.querySelector("#modal-add-to-cart");

let selectedProduct = null;

if (menuContainer && menuCategories && window.SITE_CONFIG.menuItems) {

    // Generate Menu Categories

    const categories = ["All", ...new Set(
        window.SITE_CONFIG.menuItems.map(function(item) {
            return item.category;
        })
    )];

    categories.forEach(function(category) {

        const categoryButton = document.createElement("button");

        categoryButton.textContent = category;

        categoryButton.className =
            category === "All"
                ? "menu-category-btn active"
                : "menu-category-btn";

        categoryButton.addEventListener("click", function() {

            document.querySelectorAll(".menu-category-btn").forEach(function(button) {
                button.classList.remove("active");
            });

            categoryButton.classList.add("active");

            displayMenuItems(category);

        });

        menuCategories.appendChild(categoryButton);

    });


    // Display Menu Items

    function displayMenuItems(selectedCategory) {

        menuContainer.innerHTML = "";

        const searchText = menuSearch
    ? menuSearch.value.trim().toLowerCase()
    : "";

const filteredItems = window.SITE_CONFIG.menuItems.filter(function(item) {

    const matchesCategory =
        selectedCategory === "All" ||
        item.category === selectedCategory;

    const matchesSearch =
        item.name.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;

});

// Product Sorting Logic

const sortValue = currentSort;

filteredItems.sort(function(a, b) {

    const priceA =
        a.discountPrice > 0 && a.discountPrice < a.price
            ? a.discountPrice
            : a.price;

    const priceB =
        b.discountPrice > 0 && b.discountPrice < b.price
            ? b.discountPrice
            : b.price;

    if (sortValue === "price-low") {
        return priceA - priceB;
    }

    if (sortValue === "price-high") {
        return priceB - priceA;
    }

    if (sortValue === "name-az") {
        return a.name.localeCompare(b.name);
    }

    if (sortValue === "name-za") {
        return b.name.localeCompare(a.name);
    }

    return 0;

});

if (filteredItems.length === 0) {

    const message = document.createElement("p");

    message.className = "no-products-message";

    message.textContent =
        "Currently, no products are available in this category.";

    menuContainer.appendChild(message);

}
        filteredItems.forEach(function(item) {

            const menuCard = document.createElement("div");
            menuCard.className = "menu-card";

            // Out of Stock Badge

if (item.available === false) {

    const stockBadge = document.createElement("span");

    stockBadge.className = "stock-badge";

    stockBadge.textContent = "Out of Stock";

    menuCard.appendChild(stockBadge);

}

            // Featured Product Badge

if (item.featured === true) {

    const featuredBadge = document.createElement("span");

    featuredBadge.className = "featured-badge";

    featuredBadge.textContent = "⭐ Featured";

    menuCard.appendChild(featuredBadge);

}

            const image = document.createElement("img");
            image.src = item.image;
            image.alt = item.name;

            // Wishlist Button

const wishlistButton = document.createElement("button");

wishlistButton.className = "wishlist-btn";
wishlistButton.type = "button";
wishlistButton.dataset.name = item.name;

wishlistButton.textContent =
    wishlist.includes(item.name) ? "♥" : "♡";

if (wishlist.includes(item.name)) {
    wishlistButton.classList.add("active");
}

wishlistButton.addEventListener("click", function(event) {

    event.stopPropagation();

    if (wishlist.includes(item.name)) {

        wishlist = wishlist.filter(function(name) {
            return name !== item.name;
        });

    } else {

        wishlist.push(item.name);

    }

    localStorage.setItem(
        "firstCupWishlist",
        JSON.stringify(wishlist)
    );

    wishlistButton.textContent =
        wishlist.includes(item.name) ? "♥" : "♡";

    wishlistButton.classList.toggle(
        "active",
        wishlist.includes(item.name)
    );

    displayWishlist();

});

            const heading = document.createElement("h3");
            heading.textContent = item.name;

            const description = document.createElement("p");
            description.textContent = item.description;

           const price = document.createElement("h4");

if (
    Number.isFinite(item.discountPrice) &&
    item.discountPrice > 0 &&
    item.discountPrice < item.price
) {

    const originalPrice = document.createElement("span");
    originalPrice.className = "original-price";
    originalPrice.textContent =
        window.SITE_CONFIG.currency + " " + item.price;

    const discountedPrice = document.createElement("span");
    discountedPrice.className = "discounted-price";
    discountedPrice.textContent =
        window.SITE_CONFIG.currency + " " + item.discountPrice;

    price.appendChild(originalPrice);
    price.appendChild(discountedPrice);

} else {

    price.textContent =
        window.SITE_CONFIG.currency + " " + item.price;

}

// Product Quantity Selector

const quantitySelector = document.createElement("div");
quantitySelector.className = "menu-quantity-selector";

const decreaseButton = document.createElement("button");
decreaseButton.className = "quantity-decrease";
decreaseButton.type = "button";
decreaseButton.textContent = "-";

const quantityDisplay = document.createElement("span");
quantityDisplay.className = "menu-quantity-value";
quantityDisplay.textContent = "1";

const increaseButton = document.createElement("button");
increaseButton.className = "quantity-increase";
increaseButton.type = "button";
increaseButton.textContent = "+";

quantitySelector.appendChild(decreaseButton);
quantitySelector.appendChild(quantityDisplay);
quantitySelector.appendChild(increaseButton);

// Quantity Selector Functionality

decreaseButton.addEventListener("click", function(event) {

    event.stopPropagation();

    let quantity = Number(quantityDisplay.textContent);

    if (quantity > 1) {

        quantity--;

        quantityDisplay.textContent = quantity;

    }

});


increaseButton.addEventListener("click", function(event) {

    event.stopPropagation();

    let quantity = Number(quantityDisplay.textContent);

    quantity++;

    quantityDisplay.textContent = quantity;

});

            const button = document.createElement("button");
            button.className = "add-to-cart";
            button.dataset.name = item.name;
            button.dataset.price =
            Number.isFinite(item.discountPrice) &&
            item.discountPrice > 0 &&
            item.discountPrice < item.price
                ? item.discountPrice
            : item.price;
            button.textContent = "Add to Cart";
            // Disable Add to Cart if Product is Unavailable

if (item.available === false) {

    button.disabled = true;

    button.textContent = "Out of Stock";

}

            menuCard.appendChild(image);
            menuCard.appendChild(wishlistButton);
            menuCard.appendChild(heading);
            menuCard.appendChild(description);
            menuCard.appendChild(price);
            menuCard.appendChild(quantitySelector);
            menuCard.appendChild(button);

            menuContainer.appendChild(menuCard);
            // Open Product Details Popup

menuCard.addEventListener("click", function(event) {

    if (event.target.closest(".add-to-cart")) {
        return;
    }

    selectedProduct = item;

    modalImage.src = item.image;
    modalImage.alt = item.name;

    modalName.textContent = item.name;
    modalDescription.textContent = item.description;

    modalPrice.innerHTML = "";

    if (
        Number.isFinite(item.discountPrice) &&
        item.discountPrice > 0 &&
        item.discountPrice < item.price
    ) {

        const originalPrice = document.createElement("span");
        originalPrice.className = "original-price";
        originalPrice.textContent =
            window.SITE_CONFIG.currency + " " + item.price;

        const discountedPrice = document.createElement("span");
        discountedPrice.className = "discounted-price";
        discountedPrice.textContent =
            window.SITE_CONFIG.currency + " " + item.discountPrice;

        modalPrice.appendChild(originalPrice);
        modalPrice.appendChild(discountedPrice);

    } else {

        modalPrice.textContent =
            window.SITE_CONFIG.currency + " " + item.price;

    }

    productModal.classList.add("active");

});

        });

    }


    // Show All Products Initially

    displayMenuItems("All");

    // Product Search Event

if (menuSearch) {

    menuSearch.addEventListener("input", function() {

        const activeCategory =
            document.querySelector(".menu-category-btn.active");

        const selectedCategory = activeCategory
            ? activeCategory.textContent
            : "All";

        displayMenuItems(selectedCategory);

    });

}

// Custom Product Sorting Event

if (sortToggle && sortOptions) {

    sortToggle.addEventListener("click", function() {

        sortOptions.classList.toggle("show");

    });

    sortOptions.addEventListener("click", function(event) {

        if (event.target.dataset.sort) {

            currentSort = event.target.dataset.sort;

            sortToggle.textContent =
                event.target.textContent + " ▼";

            sortOptions.classList.remove("show");

            const activeCategory =
                document.querySelector(".menu-category-btn.active");

            const selectedCategory = activeCategory
                ? activeCategory.textContent
                : "All";

            displayMenuItems(selectedCategory);

        }

    });

}

}


// Shopping Cart Functionality

// Load Cart Data from Browser Storage

let cart = JSON.parse(localStorage.getItem("firstCupCart")) || [];

const cartItems = document.querySelector("#cart-items");

const cartTotal = document.querySelector("#cart-total");

const cartCount = document.querySelector("#cart-count");

// Reusable Add to Cart Function

function addProductToCart(name, price, quantity = 1) {

    const existingProduct = cart.find(function(item) {
        return item.name === name;
    });

    if (existingProduct) {

        existingProduct.quantity += quantity;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: quantity
        });

    }

    updateCart();

}


// Add Products to Cart

menuContainer.addEventListener("click", function(event) {

    if (event.target.classList.contains("add-to-cart")) {

        const button = event.target;

        const name = button.dataset.name;

        const price = Number(button.dataset.price);

        const menuCard = button.closest(".menu-card");

        const quantityDisplay = menuCard.querySelector(".menu-quantity-value");

        const quantity = Number(quantityDisplay.textContent) || 1;

        addProductToCart(name, price, quantity);

        quantityDisplay.textContent = "1";

    }

});

// Product Details Popup Controls

if (modalClose && productModal) {

    // Close Popup Button

    modalClose.addEventListener("click", function() {

        productModal.classList.remove("active");

    });


    // Close Popup When Clicking Outside

    productModal.addEventListener("click", function(event) {

        if (event.target === productModal) {

            productModal.classList.remove("active");

        }

    });

}


// Add Product to Cart from Popup

if (modalAddToCart && productModal) {

    modalAddToCart.addEventListener("click", function() {

        if (!selectedProduct) {

            return;

        }

        const matchingButton = Array.from(
            menuContainer.querySelectorAll(".add-to-cart")
        ).find(function(button) {

            return button.dataset.name === selectedProduct.name;

        });

        if (matchingButton) {

            matchingButton.click();

        }

        productModal.classList.remove("active");

    });

}


// Close Popup with Escape Key

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && productModal) {

        productModal.classList.remove("active");

    }

});

// Update Cart Display

function updateCart() {

    // Save Cart Data in Browser Storage

    localStorage.setItem("firstCupCart", JSON.stringify(cart));

    if (!cartItems || !cartTotal || !cartCount) {

        return;

    }

    cartItems.innerHTML = "";

    let total = 0;

    let itemCount = 0;


    // Check Empty Cart

    if (cart.length === 0) {

        cartItems.textContent =
            "Your cart is empty. Start adding some delicious coffee! ☕";

        cartTotal.textContent = window.SITE_CONFIG.currency + " " + total;

        cartCount.textContent = 0;

        return;

    }


    // Display Cart Items

    cart.forEach(function(item, index) {

        const itemElement = document.createElement("p");

        itemElement.textContent =
            item.name + " × " + item.quantity +
            " - " + window.SITE_CONFIG.currency + " " + (item.price * item.quantity) + " ";


        // Quantity Decrease Button

        const decreaseButton = document.createElement("button");

        decreaseButton.textContent = "-";

        decreaseButton.addEventListener("click", function() {

            item.quantity--;

            if (item.quantity === 0) {

                cart.splice(index, 1);

            }

            updateCart();

        });


        // Quantity Increase Button

        const increaseButton = document.createElement("button");

        increaseButton.textContent = "+";

        increaseButton.addEventListener("click", function() {

            item.quantity++;

            updateCart();

        });


        // Add Quantity Buttons

        itemElement.appendChild(decreaseButton);

        itemElement.appendChild(increaseButton);

        cartItems.appendChild(itemElement);


        // Calculate Total Price

        total = total + (item.price * item.quantity);


        // Calculate Total Item Quantity

        itemCount = itemCount + item.quantity;

    });


    // Update Total Price

    cartTotal.textContent = window.SITE_CONFIG.currency + " " + total;


    // Update Navbar Cart Count

    cartCount.textContent = itemCount;

}

// Clear Cart Functionality

const clearCartButton = document.querySelector("#clear-cart");

if (clearCartButton) {

    clearCartButton.addEventListener("click", function() {

        // Confirmation Popup

        const confirmClear = confirm(
            "Are you sure you want to clear your cart? 🛒"
        );

        if (confirmClear) {

            cart = [];

            updateCart();

            alert("Your cart has been cleared successfully! ☕");

        }

    });

}


// Display Saved Cart When Page Loads

updateCart();


// WhatsApp Checkout Functionality

const checkoutButton = document.querySelector("#checkout-btn");

if (checkoutButton) {

    checkoutButton.addEventListener("click", function() {

        // Get Customer Details

        const customerName = document.querySelector("#customer-name").value.trim();

        const customerPhone = document.querySelector("#customer-phone").value.trim();
        
         // Validate Pakistani Mobile Number

    const phonePattern = /^03[0-9]{9}$/;

    if (!phonePattern.test(customerPhone)) {
        alert("Please enter a valid 11-digit mobile number (e.g. 03201234567).");
        return;
    }

        const customerAddress = document.querySelector("#customer-address").value.trim();


        // Check Empty Cart

        if (cart.length === 0) {

            alert("Your cart is empty! Please add some coffee first. ☕");

            return;

        }


        // Check Customer Details

        if (customerName === "" || customerPhone === "" || customerAddress === "") {

            alert("Please fill in all customer details!");

            return;

        }


        // Create WhatsApp Message

        let message = "☕ " + window.SITE_CONFIG.cafeName + " Order\n\n";

        message += "Customer Details:\n";

        message += "Name: " + customerName + "\n";

        message += "Phone: " + customerPhone + "\n";

        message += "Address: " + customerAddress + "\n\n";

        message += "Order Details:\n";


        // Add Coffee Items

        cart.forEach(function(item) {

            message += item.name +
                       " x " + item.quantity +
                      " = " + window.SITE_CONFIG.currency + " " +
                       (item.price * item.quantity) + "\n";

        });


        // Calculate Total Bill

        let total = 0;

        cart.forEach(function(item) {

            total += item.price * item.quantity;

        });


        // Add Total to Message

        message += "\nTotal Bill: " + window.SITE_CONFIG.currency + " " + total;

        message += "\n\nThank you for choosing First Cup! ☕";


        // Create WhatsApp URL

        const whatsappURL =
    "https://wa.me/" + window.SITE_CONFIG.whatsappNumber +
    "?text=" + encodeURIComponent(message);


        // Show Order Success Message

const orderSuccess = document.querySelector("#order-success");

if (orderSuccess) {
    orderSuccess.textContent =
        "Your order details are ready! Please send the WhatsApp message to complete your order. ☕";

    orderSuccess.style.display = "block";
}


// Open WhatsApp

window.open(whatsappURL, "_blank");

});

}


// Register Service Worker

if ("serviceWorker" in navigator) {

    window.addEventListener("load", function() {

        navigator.serviceWorker.register("./service-worker.js")

            .then(function(registration) {

                console.log(
                    "Service Worker registered successfully!",
                    registration
                );

                // Detect New Version

                let hadController = Boolean(
                    navigator.serviceWorker.controller
                );

                navigator.serviceWorker.addEventListener(
                    "controllerchange",
                    function() {

                        if (hadController) {

                            let updateNow = confirm(
                                "A new version of First Cup is available! Would you like to refresh the app?"
                            );

                            if (updateNow) {
                                window.location.reload();
                            }

                        }

                        hadController = true;

                    }
                );

            })

            .catch(function(error) {

                console.log(
                    "Service Worker registration failed:",
                    error
                );

            });

    });

}

// Customer Reviews System

const reviewForm = document.querySelector("#review-form");
const customerReviewsList = document.querySelector("#customer-reviews-list");
const loadMoreReviews = document.querySelector("#load-more-reviews");
const showLessReviews = document.querySelector("#show-less-reviews");

const reviewsPerPage = 3;
let visibleReviews = 3;

let customerReviews = JSON.parse(
    localStorage.getItem("firstCupReviews")
) || [];

function displayCustomerReviews() {

    if (!customerReviewsList) return;

    customerReviewsList.innerHTML = "";

    const reviewsToShow = customerReviews.slice(0, visibleReviews);

    reviewsToShow.forEach(function(review) {

        const reviewCard = document.createElement("div");
        reviewCard.className = "customer-review-card";

        const stars = document.createElement("div");
        stars.className = "review-stars";
        stars.textContent = "★".repeat(review.rating);

        const message = document.createElement("p");
        message.textContent = review.message;

        const name = document.createElement("h3");
        name.textContent = review.name;

        const role = document.createElement("p");
        role.className = "review-customer";
        role.textContent = "Coffee Lover";

        reviewCard.appendChild(stars);
        reviewCard.appendChild(message);
        reviewCard.appendChild(name);
        reviewCard.appendChild(role);

        customerReviewsList.appendChild(reviewCard);

    });
        if (loadMoreReviews) {

        loadMoreReviews.style.display =
            visibleReviews < customerReviews.length ? "block" : "none";
if (loadMoreReviews) {

    loadMoreReviews.style.display =
        visibleReviews < customerReviews.length ? "block" : "none";

}

if (showLessReviews) {

    showLessReviews.style.display =
        visibleReviews > reviewsPerPage ? "block" : "none";

}
    }

}

if (loadMoreReviews) {

    loadMoreReviews.addEventListener("click", function() {

        visibleReviews += reviewsPerPage;

        displayCustomerReviews();

    });

}

if (showLessReviews) {

    showLessReviews.addEventListener("click", function() {

        visibleReviews = reviewsPerPage;

        displayCustomerReviews();

    });

}

if (reviewForm) {

    reviewForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.querySelector("#reviewer-name").value.trim();
        const rating = Number(document.querySelector("#review-rating").value);
        const message = document.querySelector("#review-message").value.trim();

        if (!name || !message || rating < 1 || rating > 5) {
            return;
        }

        const newReview = {
            name: name,
            rating: rating,
            message: message
        };

        customerReviews.unshift(newReview);

        localStorage.setItem(
            "firstCupReviews",
            JSON.stringify(customerReviews)
        );

        displayCustomerReviews();

        reviewForm.reset();

    });

}

displayCustomerReviews();


import { db } from "./firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// Load products from Firebase
async function loadPublicMenu() {

    try {

        const productsSnapshot = await getDocs(
            collection(db, "products")
        );

        const firebaseProducts = [];

        productsSnapshot.forEach(function(documentSnapshot) {

            firebaseProducts.push(documentSnapshot.data());

        });

        if (firebaseProducts.length > 0) {

    // Preserve original config.js product order
    const originalOrder = new Map(
        window.SITE_CONFIG.menuItems.map(function(item, index) {
            return [item.name, index];
        })
    );

    // Sort existing products first and new products at the end
    firebaseProducts.sort(function(a, b) {

        const orderA = originalOrder.has(a.name)
            ? originalOrder.get(a.name)
            : Infinity;

        const orderB = originalOrder.has(b.name)
            ? originalOrder.get(b.name)
            : Infinity;

        if (orderA !== orderB) {
            return orderA - orderB;
        }

        return (a.sortOrder || 0) - (b.sortOrder || 0);

    });

    window.SITE_CONFIG.menuItems = firebaseProducts;

}

    } catch (error) {

        console.error("Firebase menu loading failed:", error);

    }

    // Load existing website JavaScript after Firebase products
    const script = document.createElement("script");

    script.src = "./script.js";

    document.body.appendChild(script);

}

loadPublicMenu();

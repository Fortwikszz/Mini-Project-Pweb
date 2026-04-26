const CART_STORAGE_KEY = 'food_cart';

let cart = [];
let currentProduct = { id: null, name: '', price: 0 };

function loadCartFromStorage() {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        if (!raw) return [];

        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];

        return parsed
            .filter(item => item && typeof item === 'object')
            .map(item => ({
                id: Number(item.id),
                name: String(item.name || ''),
                price: Number(item.price) || 0,
                quantity: Math.max(1, Number(item.quantity) || 1)
            }));
    } catch (error) {
        console.warn('Invalid cart JSON in storage, resetting cart.', error);
        return [];
    }
}

function saveCartToStorage() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function addOrModifyCartItem(id, name, price, quantityToAdd) {
    const safeQty = Math.max(1, Number(quantityToAdd) || 1);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += safeQty;
    } else {
        cart.push({ id, name, price, quantity: safeQty });
    }

    saveCartToStorage();
}

function modifyCartItemQuantity(id, newQuantity) {
    const item = cart.find(cartItem => cartItem.id === id);
    if (!item) return;

    item.quantity = Math.max(1, Number(newQuantity) || 1);
    saveCartToStorage();
}

function addToCart(id, name, price) {
    currentProduct = { id, name, price };
    
    document.getElementById('modalProductName').textContent = name;
    document.getElementById('modalProductPrice').textContent = `Rp ${price.toLocaleString('id-ID')}`;
    document.getElementById('quantityInput').value = 1;
    
    openQuantityModal();
}

function openQuantityModal() {
    const modal = document.getElementById('quantityModal');
    modal.classList.add('active');
    document.getElementById('quantityInput').focus();
}

function closeQuantityModal() {
    const modal = document.getElementById('quantityModal');
    modal.classList.remove('active');
}

function incrementQuantity() {
    const input = document.getElementById('quantityInput');
    input.value = Math.min(100, parseInt(input.value) + 1);
}

function decrementQuantity() {
    const input = document.getElementById('quantityInput');
    input.value = Math.max(1, parseInt(input.value) - 1);
}

function confirmAddToCart() {
    const quantity = parseInt(document.getElementById('quantityInput').value, 10) || 1;
    const { id, name, price } = currentProduct;

    addOrModifyCartItem(id, name, price, quantity);
    
    closeQuantityModal();
    updateCartUI();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCartToStorage();
    updateCartUI();
}

function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');
    
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="color: #888; text-align: center; margin-top: 2rem;">Keranjang masih kosong</p>';
        totalPriceElement.innerText = 'Rp 0';
        return;
    }

    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItemHTML = `
            <div class="cart-item">
                <div style="flex-grow: 1; padding-right: 10px;">
                    <strong style="display: block; margin-bottom: 4px;">${item.name}</strong>
                    <small style="color: #666;">Rp ${item.price.toLocaleString('id-ID')} x ${item.quantity}</small>
                </div>
                <div style="text-align: right; min-width: 90px;">
                    <strong style="display: block; margin-bottom: 4px; color: var(--primary-color);">Rp ${itemTotal.toLocaleString('id-ID')}</strong>
                    <button onclick="removeFromCart(${item.id})" style="padding: 0.2rem 0.5rem; background: transparent; color: #dc3545; border: 1px solid #dc3545; cursor: pointer; width: auto; font-size: 0.8rem; text-transform: uppercase;">Hapus</button>
                </div>
            </div>
        `;
        cartItemsContainer.innerHTML += cartItemHTML;
    });

    totalPriceElement.innerText = `Rp ${total.toLocaleString('id-ID')}`;
}

document.addEventListener('DOMContentLoaded', function() {
    cart = loadCartFromStorage();
    updateCartUI();

    document.getElementById('quantityModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeQuantityModal();
        }
    });

    document.getElementById('quantityInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            confirmAddToCart();
        }
    });
});
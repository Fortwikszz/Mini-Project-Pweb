const CART_STORAGE_KEY = 'food_cart';
let cart = [];

function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
        cart = Array.isArray(saved) ? saved : [];
    } catch {
        cart = [];
    }
}

function saveCart() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function formatRupiah(value) {
    return `Rp ${Number(value).toLocaleString('id-ID')}`;
}

function changeQty(id, delta) {
    const item = cart.find((x) => Number(x.id) === Number(id));
    if (!item) return;

    item.quantity = Number(item.quantity || 1) + delta;

    if (item.quantity <= 0) {
        cart = cart.filter((x) => Number(x.id) !== Number(id));
    }

    saveCart();
    renderTable();
}

function renderTable() {
    const body = document.getElementById('checkout-items');
    const totalText = document.getElementById('total');
    if (!body || !totalText) return;

    if (cart.length === 0) {
        body.innerHTML = '<tr><td colspan="5" style="text-align:center; color:#777;">Keranjang masih kosong</td></tr>';
        totalText.innerText = 'Total: Rp 0';
        return;
    }

    let total = 0;
    body.innerHTML = '';

    cart.forEach((item) => {
        const qty = Number(item.quantity || 1);
        const price = Number(item.price || 0);
        total += qty * price;

        body.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td><img src="image/${item.name}.jpg" alt="${item.name}.jpg" width=200></td>
                <td>${qty}</td>
                <td>
                    <button type="button" onclick="changeQty(${item.id}, -1)">-</button>
                    <button type="button" onclick="changeQty(${item.id}, 1)">+</button>
                </td>
                <td>${formatRupiah(price)}</td>
            </tr>
        `;
    });

    totalText.innerText = `Total: ${formatRupiah(total)}`;
}

window.changeQty = changeQty;

document.addEventListener('DOMContentLoaded', function () {
    loadCart();
    renderTable();
});

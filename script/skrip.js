document.addEventListener("click", function(e) {
    if (e.target.matches("button[id$='_addfood']")) {
        const id = e.target.id;
        const item_id = id.replace("_addfood", "");
        add_qty(item_id);
    }

    if (e.target.matches("button[id$='_rmfood']")) {
        const id = e.target.id;
        const item_id = id.replace("_rmfood", "");
        subtract_qty(item_id);
    }
});


function add_qty(item_id) {
    var qty_element = document.getElementById(item_id + "_qty");
    var current_qty = parseInt(qty_element.innerText, 10);
    qty_element.innerText = current_qty + 1;

    var total = document.getElementById("total");
    var price_element = document.getElementById(item_id + "_price");
    var price = parseInt(price_element.innerText.replace("Rp ", ""));
    var current_total = parseInt(total.innerText.replace("Total: Rp ", ""));
    total.innerText = "Total: Rp " + (current_total + price).toFixed(2);
}


function subtract_qty(item_id) {
    var qty_element = document.getElementById(item_id + "_qty");
    var current_qty = parseInt(qty_element.innerText, 10);

    var total = document.getElementById("total");
    var price_element = document.getElementById(item_id + "_price");
    var price = parseInt(price_element.innerText.replace("Rp ", ""));
    var current_total = parseInt(total.innerText.replace("Total: Rp ", ""));
    total.innerText = "Total: Rp " + (current_total - price).toFixed(2);

    if (current_qty > 1) {
        qty_element.innerText = current_qty - 1;
    }
    if (current_qty == 1) {
        var item_element = qty_element.closest("tr");
        item_element.remove();
    }
}
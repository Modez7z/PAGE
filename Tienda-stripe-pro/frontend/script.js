let cart = [];

window.onload = () => {
    setTimeout(() => {
        document.getElementById("loading").style.display = "none";
    }, 1200);
};

fetch("http://localhost:3000/products")
.then(r => r.json())
.then(data => {
    const p = document.getElementById("products");
    data.forEach(item => {
        const d = document.createElement("div");
        d.className = "card";
        d.innerHTML = `
            <h3>${item.name}</h3>
            <p>$${item.price / 100}</p>
            <button onclick='add(${JSON.stringify(item)})'>Agregar</button>
        `;
        p.appendChild(d);
    });
});

function add(item) {
    cart.push(item);
}

document.getElementById("checkoutBtn").onclick = () => {
    fetch("http://localhost:3000/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart })
    })
    .then(r => r.json())
    .then(d => window.location.href = d.url);
};

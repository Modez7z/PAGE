const express = require("express");
const cors = require("cors");
const Stripe = require("stripe");
const products = require("./products");

const app = express();
app.use(cors());
app.use(express.json());

// 🔴 USA TU CLAVE DE STRIPE
require("dotenv").config();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.get("/products", (req, res) => {
    res.json(products);
});

app.post("/create-checkout-session", async (req, res) => {
    const { items } = req.body;

    const lineItems = items.map(item => ({
        price_data: {
            currency: "usd",
            product_data: { name: item.name },
            unit_amount: item.price * 100
        },
        quantity: 1
    }));

    const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: lineItems,
        mode: "payment",
        success_url: "http://localhost:5500/frontend/index.html?success=true",
        cancel_url: "http://localhost:5500/frontend/index.html?canceled=true"
    });

    res.json({ url: session.url });
});

app.post("/admin-login", (req, res) => {
    const { password } = req.body;
    if (password === "ADMIN-XctR44cgO94cm50") {
        return res.json({ success: true });
    }
    res.status(401).json({ success: false });
});

app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000");
});

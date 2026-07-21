const express = require('express');
const cors = require('cors');
const midtransClient = require('midtrans-client');

const app = express();
app.use(cors());
app.use(express.json());

// Konfigurasi Midtrans (Ganti dengan Server Key Sandbox Anda)
let snap = new midtransClient.Snap({
    isProduction: false,
    serverKey: 'Mid-server-rRS3QuG7yGmtpO7FY27-fBV8' 
});

// Jalur (Endpoint) untuk membuat transaksi
app.post('/buat-transaksi', (req, res) => {
    let parameter = {
        "transaction_details": {
            "order_id": "UMBASS-" + Math.floor(Math.random() * 1000000),
            "gross_amount": req.body.harga 
        },
        // Menerima data pelanggan dan produk dari index.html
        "customer_details": req.body.customer,
        "item_details": req.body.items
    };

    snap.createTransaction(parameter)
        .then((transaction) => {
            res.json({ token: transaction.token });
        })
        .catch((error) => {
            console.error("Error Midtrans:", error.message);
            res.status(500).json({ error: error.message });
        });
});

const express = require('express');
const cors = require('cors');
const midtransClient = require('midtrans-client');

const app = express();
app.use(cors());
app.use(express.json());

// Konfigurasi Midtrans
let snap = new midtransClient.Snap({
    isProduction: false,
    serverKey: 'Mid-server-rRS3QuG7yGmtpO7FY27-fBV8' 
});

// Jalur (Endpoint) untuk membuat transaksi
app.post('/buat-transaksi', (req, res) => {
    let parameter = {
        "transaction_details": {
            "order_id": "UMBASS-" + Math.floor(Math.random() * 1000000),
            "gross_amount": req.body.harga 
        },
        "customer_details": req.body.customer,
        "item_details": req.body.items
    };

    snap.createTransaction(parameter)
        .then((transaction) => {
            res.json({ token: transaction.token });
        })
        .catch((error) => {
            console.error("Error Midtrans:", error.message);
            res.status(500).json({ error: error.message });
        });
});
// Jalur utama untuk mengecek status server
app.get('/', (req, res) => {
    res.send("Server Backend Umbass Aktif & Berjalan!");
});
// PENTING: Ganti app.listen menjadi module.exports agar bisa dibaca oleh Vercel
module.exports = app;

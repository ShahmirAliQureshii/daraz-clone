const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const authRoutes = require("./routes/auth.routes");
const productRoutes = require("./routes/product.routes");
const cors = require('cors');

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}));

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

app.get('/', (req, res) => {
    res.send('Hello World!');
});


module.exports = app;
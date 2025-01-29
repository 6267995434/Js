// mkdir nodejs-form
// cd nodejs-form
// npm init -y
// npm install express cors body-parser

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public")); // Serve static files

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// Handle form submission
app.post("/submit", (req, res) => {
    const { productId, productName, price } = req.body;

    if (!productId || !productName || !price) {
        return res.status(400).send("All fields are required.");
    }

    console.log("Product Submitted:", { productId, productName, price });
    res.send("Product added successfully!");
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

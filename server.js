const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// MongoDB Local Connection
const MONGO_URI = "mongodb://localhost:27017/thiranex_ecommerce";
mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully!"))
  .catch(err => console.log("DB Connection Error: ", err));

// Routes Configuration
app.use('/api/auth', require('./routes/auth'));
// Routes Configuration kulla idhai sethukonga:
app.use('/api/products', require('./routes/product'));

app.get('/', (req, res) => {
    res.send("Backend and Database integration is ready!");
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
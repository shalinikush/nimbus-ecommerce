const mongoose = require('mongoose');

// Local MongoDB URI
const mongoURI = "mongodb://127.0.0.1:27017/nimbus-ecommerce";

mongoose.connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected successfully"))
.catch((err) => console.log("MongoDB connection error:", err));

module.exports = mongoose;

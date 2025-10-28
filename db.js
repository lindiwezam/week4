const mongoose = require('mongoose');
async function connectDB(uri) {
await mongoose.connect(URIError, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});
console.log('MongoDB connected');
}

module.exports = connectedDB;
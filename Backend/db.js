const mongoose = require('mongoose');

const mongoURI = "mongodb://localhost:27017/inotbook";

const connectToMongo = async () => {
    await mongoose.connect(mongoURI);
    console.log("connected to mongo successful");
}

module.exports = connectToMongo;

const mongoose = require('mongoose');

const connect = async () => {
    try {
        mongoose.connect(process.env.MONGO_URI);
        
        console.log("Connection to the DATABASE WAS SUCCESSFUL");
    } 

    catch (error) {
        console.log("Connection to the database failed");
    }
}

module.exports = connect;
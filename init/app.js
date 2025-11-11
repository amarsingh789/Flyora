const mongoose = require("mongoose");
const initdata = require("./data.js");

const Listing = require("../models/listing.js");

main()
    .then(() =>{
        console.log("Connected to DataBase")
    })
    .catch((err) => {
        console.log(err)
    });

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/Flyora');
}

const initDB = async () => {
    await Listing.deleteMany({});
    initdata.data = initdata.data.map((obj) =>({...obj,owner: '68de4b409f31258530d035cc'}));
    await Listing.insertMany(initdata.data);
    console.log("Data was initialized")
};

initDB();
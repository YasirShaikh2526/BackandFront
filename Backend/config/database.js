const mongoose = require("mongoose");

function connectingToDb(){
    mongoose.connect("mongodb://Yasir:Y%40sir2526@ac-t3ge4v2-shard-00-00.wv4nwts.mongodb.net:27017,ac-t3ge4v2-shard-00-01.wv4nwts.mongodb.net:27017,ac-t3ge4v2-shard-00-02.wv4nwts.mongodb.net:27017/?ssl=true&replicaSet=atlas-1ixcew-shard-0&authSource=admin&appName=Cluster0")
.then(()=>{
    console.log("connected to DB successfully")
})
}

module.exports = connectingToDb;
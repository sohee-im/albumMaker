const mysql = require("mysql");
const express = require("express");
const app = express();

let con = mysql.createConnection({host:"database-2.cqlqoa4a23io.us-east-1.rds.amazonaws.com", user:USERNAME, password:PASSWORD});
con.connect((e) => {
    if (e) {throw e;} 
    else {
        const queryval = `
        CREATE TABLE IF NOT EXISTS Users (
            User_ID INT AUTO_INCREMENT PRIMARY KEY, 
            Email VARCHAR(50), 
            Password VARCHAR(50), 
            Name VARCHAR(255)
        )
      `
        (con.query(queryval, (e, resl) => {
            if (e) {
                throw e;
            } 
        }))
    }}
);

const {Sequelize, DataTypes} = require('sequelize')

const sequelize = new Sequelize('Users', 'shadmin', 'Dofqja9Thgml37', {
    host: 'database-2.cqlqoa4a23io.us-east-1.rds.amazonaws.com', 
    dialect: 'mysql',
    operationAliases: false,
    pool: {
        max:5, //max num of connection simultaneous
        min:0,
        acquire: 30000, // connection wait max time,
        idle: 10000 // one connection can be idle till 10000
    }
});

const db = {};
db.sequelize = sequelize;
db.models = {}; //Theyre like tables?
db.models.Users = require("./models/users.js")(sequelize, Sequelize.DataTypes);
db.models.Albums = require("./models/albums.js")(sequelize, Sequelize.DataTypes);

app.get("/login.js", (req, res) => { 
    res.json({ message: "Hello from backend!" }); 
});
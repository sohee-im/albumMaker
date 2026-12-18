const path = require("path");
const express = require("express");   
const bodyParser = require("body-parser");
const router = express.Router();
const portNumber = 4000;
const app = express();
const multer = require("multer");

const mysql = require("mysql");
let con = mysql.createConnection({host:"localhost", user:"root", password:"0311"});
import React from "react";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Loginned from "./react/Loginned.js";

con.connect((e) => {
    if (e) {throw e;} 
    else {
        (con.query("SHOW DATABASES LIKE 'Album'", (e, resl) => {
            if (e) {
                throw e;
            } else {
                // console.log(resl);
                if (resl != []) {
                    con.query("USE Album");
                }
                else {
                    con.query("CREATE DATABASE Album", (e, resl) => {
                        if (e) throw e;
                        con.query("USE Album");
                    });
                }
            }
        }))
    }});

app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "views"));
app.use(bodyParser.urlencoded({extended:false}));
app.get("/", (req, res) => {
    res.render("start.ejs");
})
app.get("/login", (req, res) => {
    con.query("SHOW TABLES LIKE 'Users'", (e, resl)=>{
        if (e) throw e;
        if (resl != []) {
            con.query("CREATE TABLE Users(user_id INTEGER PRIMARY_KEY, name TEXT NOT NULL, email TEXT NOT NULL, password TEXT NOT NULL)");
        }
    });
    // con.connect((e)=>{
    //     if (e) throw e;
        
    // });
    // Login page. 
    res.render("login.ejs");
})

app.post("/loginCheck", (req, res) => {
    let {id, password} = req.body;
    let render = false;
    con.query(`SELECT password FROM Users WHERE user_id='${id}'`, (e,resl)=>{
        if (e) {
            throw e;
        }
        if (resl != []) {
            if (resl[0].password === password) {
                render = true;
            } else {
                alert("wrong password! Try again!");
                res.redirect("/login");
            }
        } else {
            alert("id does not exist!");
            res.redirect("/login");
        }
    });
})

app.get("/register", (req, res) => {
    res.render("registerPage.ejs");
})

app.post("/infocheck", (req, res) => {
    //
    let {firstName, lastName, id, password, check} = req.body;
    if (password != check) {
        alert("Passwords don't match!");
        res.redirect("/register");
    }
    con.query(`SELECT email FROM Users WHERE email='${email}'`, (e, resl)=> {
        if (e) throw e;
        if (resl) {
            alert("You already have an account associated with this email!");
            res.redirect("/login");
        } else {
            con.query(`SELECT id FROM Users WHERE user_id='${id}'`, (e,resl)=>{
                if (e) throw e;
                if (resl) {
                    alert("This id is already taken. Choose another one!")
                    // res.redirect("/register");
                } else {
                    con.query(`INSERT INTO Users VALUES('${id}', '${firstName} ${lastName}', '${email}', '${password}')`, (e, resl) => {
                        if (e) throw e;
                    });
                    alert("Account Created! Login with your credentials!");
                    res.redirect("/login");
                }
            })
        }
    });
})

app.post("/:userID", (req, res) => {
    // let's say we have a variable called id that notes user's unique id.
    let id = req.params;
    con.connect((e) => {
        if (e) {
            throw e;
        }
        let arr;
        con.query(`SELECT TABLE_NAMES FROM INFORMATION_SCHEMA.COLUMNS WHERE COLUMD_NAME='Album_id'`, (e, res) => {
            //
            if (e) {
                throw e;
            }
            if (res) {
                // 
            } else {
                // means album does not exist
                
                con.query(`CREATE TABLE`)

            }
        })
    }) 
});

app.get("/:albums/%albumname", (req, res)=>{
    //
    // retrieve data from database. Construct Albumname, and content (aka img links)
    // <a href="/edit">

    con.connect((e) => {
        if (e) {
            throw e;
        }
        let arr; 
        con.query(`SHOW TABLES WHERE Table_Type='Photos' AND `, (e, res)=> {
            if (res) {
                arr = res;
            }
        })
        let sql = "";
        let ans = "";
        if (arr.length == 0) {
            ans = "<h3>No photos in this album! Try adding a new photo! </h3>";
        } else {
            ans += "<table>";
            let rowend = false;
            for (let i = 0; i < arr.length ; i++) {
                if (i%5==0){
                    ans+="<tr>";
                    rowend = false;
    
                } 
                ans += `<td><img src=${arr[i].src} width="70" height="70"></td>`;
                if (i % 5 == 4) {
                    ans += "</tr>";
                    rowend=true;
                }
            }
            if (rowend) {
                ans += "</tr></table>";
            }
        }
        let variables = {
            Album: databaseAndCollection.collection,
            content: ans
        }
        res.render("addRemove.ejs", variables);
    });
    
})

app.get("/edit", (req, res) => {
    //
    res.render("deleteOrLike.ejs");
});

const storage = multer.memoryStorage();

// const storage = multer.diskStorage({destination:function (req, file, cb) {
//     cb(null, "/Users/sohee/Downloads/uploads");
// }, filename: function (req, file, cb) {
//     // 
//     const fn = `${file.originalname}`;
//     cb(null, fn);
// }});

const upload = multer({storage: storage});

app.post('/add', upload.single('filename'), (req, res) => {
    // res.send('File uploaded successfully');
    try{
        //
        let filename = req.file.originalname;
        // await client.connect();
        let arr; // retrieve table
        con.connect((e)=>{ {
            if (e) {
                throw e;
            }
            con.query("")
        }}
        )
        // if (arr.length == 0) {
        //     // await client.db(databaseAndCollection.db).collection(databaseAndCollection.collection).insertOne({"id":1 ,"photos": [{"likes": 0, "src": filename.originalname}]});
        // }
        // else {
        //     //
        //     await client.db(databaseAndCollection.db).collection(databaseAndCollection.collection).updateOne({ id: 1}, {$push: {"photos": {"likes": 0, "src": filename.originalname}}});
        // }
    } catch (e) {
        res.status(404);
    } finally {
        res.redirect("/");
    }
});

app.get("/deleteAll", async (req, res) => {
    //
    try {
        //
        await client.connect();
        await client.db(databaseAndCollection.db).collection(databaseAndCollection.collection).deleteMany({});
        
    } catch (e) {
        console.error(e)
        res.status(404);
    } finally {
        res.redirect("/");
    }
})

app.listen(portNumber);;
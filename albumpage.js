const path = require("path");
const express = require("express");   
const bodyParser = require("body-parser");
const router = express.Router();
const portNumber = 4000;
const app = express();
// const formidable = require("formidable");
// const fs = require("fs"); 
const multer = require("multer");
// const uploads = multer({ dest: 'uploads/' })
import React from "react";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom"

const mysql = require("mysql");
let con = mysql.createConnection({host:"localhost", user:"root", password:"0311"});

con.connect((e) => {if (e) {throw e;}});

app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "views"));
app.use(bodyParser.urlencoded({extended:false}));

// app.use(express.static(path.join(__dirname, 'views')));
// const { MongoClient, ServerApiVersion, Collection } = require("mongodb");
// const databaseAndCollection = {
//     db: "App",
//     collection:  "user's Album"
// };
// const MONGO_CONNECTION_STRING = "mongodb+srv://soheeim37:Rk9QlQpT4rvLVTsc@cluster0.ysabwsw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
// const client = new MongoClient(MONGO_CONNECTION_STRING, { 
//     serverApi: ServerApiVersion.v1 
// });

app.get("/", async (req, res) => {
    // retrieve data from database. Construct Albumname, and content (aka img links)
    // <a href="/edit">
    try {
        await client.connect();

        const cursor = client.db(databaseAndCollection.db).collection(databaseAndCollection.collection).find({});
        // console.log(cursor);
        // 
        let arr = await cursor.toArray();
        console.log(arr.photos);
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
    } catch (e) {
        console.error(e);
        res.status(404);
    } finally {

        await client.close();
    }
    
});

app.get("/edit", (req, res) => {
    //
    res.render("deleteOrLike.ejs");
})

// app.get("")

// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         cb(null, '/Users/sohee/Downloads/uploads/');
//     },
//     filename: (req, file, cb) => {
//         cb(null, file.originalname);
//     }
// });
// const upload = multer({ dest:"/Users/sohee/Downloads/uploads" , filename:`${dest}/`});

const storage = multer.diskStorage({destination:function (req, file, cb) {
    cb(null, "/Users/sohee/Downloads/uploads");
}, filename: function (req, file, cb) {
    // 
    const fn = `${file.originalname}`;
    cb(null, fn);
}});
const upload = multer({storage: storage});
app.post('/add', upload.single('filename'), async (req, res) => {
    // res.send('File uploaded successfully');
    try{
        //
        let filename = req.file;
        await client.connect();
        const result = (client.db(databaseAndCollection.db).collection(databaseAndCollection.collection).find({}));
        let arr = await result.toArray();
        if (arr.length == 0) {
            await client.db(databaseAndCollection.db).collection(databaseAndCollection.collection).insertOne({"id":1 ,"photos": [{"likes": 0, "src": filename.originalname}]});
        }
        else {
            //
            await client.db(databaseAndCollection.db).collection(databaseAndCollection.collection).updateOne({ id: 1}, {$push: {"photos": {"likes": 0, "src": filename.originalname}}});
        }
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

// app.post("/add", async (req, res) => {
    
//     let {filename} = req.body;
//     let upload = files.filename[0];
//     // let ogFile = upload.originalFilename;
//     // let temp = upload.filepath;
//     // let projectFilePath = path.join(__dirname, 'uploaded_files', ogFile)
//     // if (!fs.existsSync(path.join(__dirname, 'uploaded_files'))) {
//     //     fs.mkdirSync(path.join(__dirname, 'uploaded_files'));
//     // }
//     console.log(filename);
//     try{
//         await client.connect();
//         const result = (client.db(databaseAndCollection.db).collection(databaseAndCollection.collection).find({}))
//         let arr = await result.toArray();
//         if (arr.length == 0) {
//             await client.db(databaseAndCollection.db).collection(databaseAndCollection.collection).insertOne({"id":1 ,"photos": [{"likes": 0, "src": filename}]});
//         }
//         else {
//             //
//             await client.db(databaseAndCollection.db).collection(databaseAndCollection.collection).updateOne({ id: 1}, {$push: {"photos": {"likes": 0, "src": filename}}});
//         }
//         res.redirect("/");
//     } catch(e) {
//         console.error(e);
//         res.status(404);
//     } finally {
//         client.close();
//     }
// })

app.listen(portNumber);
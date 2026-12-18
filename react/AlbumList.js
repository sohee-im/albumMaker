import {React, useParams, Navigate} from "react";
import Loginned from "./Loginned";
import LoginPage from "./loginpage";
import Photolist from "./Photolist";
const mysql = require("mysql");
let con = mysql.createConnection({host:"localhost", user:"root", password:"0311"});

function createAlbum() {
    // Create new Album in the Album Table. prompt user to add a name
}

function NewAlbum() {
    return (
        <>
            <button onclick="createAlbum">Create new Album!</button>
        </>
    )
}

function UserName() {
    const { album_id } = useParams();
}

export default function AlbumList() {
    // This will list the albums they can view. If none, we will return a link to album creation page.
    const mysql = require("mysql");
    let con = mysql.createConnection({host:"localhost", user:"root", password:"0311"});
    return (
        <>
            
        </>
    )
}
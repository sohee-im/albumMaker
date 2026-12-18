import React, {useState, useEffect} from "react";
import { Navigate } from "react-router-dom";
import Main from "./MainPage.js";


function create_new_user(){
    // 
}

async function login(e) {
    e.preventDefault();
    // return Main if Login matches, else send back to /login
    fetch("../login.js", { 
        method: "POST", 
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify({ email, password })
    })
    return (
        Navigate("/")
    )
}

// This react page makes the /login page.
export default function LoginPage() {
    return (
        //
        <>
            <h1>Log In to AlbumMaker! </h1>
            <form id="login" onSubmit={login}>
                Username: <input type="text"></input> 
                Password: <input type="password"></input>
                <button type="submit">Log In!</button>
            </form>
            <button type="button" onclick = "create_new_user">Create Account</button>
        </>
    ); 
}
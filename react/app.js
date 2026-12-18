import React,{ useState, useEffect } from 'react';
import { Navigate, BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom";
import Loginned from "Loggined.js";
import LoginPage from './loginpage';
import Main from './MainPage';
import AlbumList from './AlbumList';
import ProtectedRoute from './ProtectedRoute';
const mysql = require("mysql");
let con = mysql.createConnection({host:"localhost", user:"root", password:"0311"});

export default function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Home</Link> |{" "}
                <Link to="/login">Log In</Link>
                {/* <Link to="/album/:album_id">Album</Link> */}
            </nav>
            <Routes>
                <Route exact path="/" element={<ProtectedRoute><Main /></ProtectedRoute>} />
                <Route path="/login" element={<LoginPage />}/>
                {/* <Route path="/album/:album_id" element={<ProtectedRoute><AlbumList /></ProtectedRoute>} /> */}
            </Routes>
        </BrowserRouter>
    );
};
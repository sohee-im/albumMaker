import React, {useState, useEffect} from "react";
import { Navigate } from "react-router-dom";
import Main from "./MainPage";
import LoginPage from "./loginpage";
const mysql = require("mysql");
let con = mysql.createConnection({host:"localhost", user:"root", password:"0311"});
// Trying to make a login function. 
// I don't quite know how to make the login function but it will check if its logged in or not.


const token = localStorage.getItem("token");
const isLoggedIn = Boolean(token);


/*
*const Loginned = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(null); // null = loading

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(Boolean(token));
  }, []);

  if (isLoggedIn === null) {
    return <div>Loading...</div>;
  }

  return isLoggedIn ? children : <LoginPage />;
};

export default Loginned;

*/

const Loginned = ({children}) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    useEffect(()=>{
        // some function code that checks if it is logged in
        // if logged in ==> setIsLoggedIn(true);
    })
    if (isLoggedIn) {
        return {children};
    } else{
        return <LoginPage></LoginPage>;
    }
}

export default Loginned;

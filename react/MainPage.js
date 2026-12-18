import React,{ useState, useEffect } from 'react';
import { Navigate } from "react-router-dom";
import AlbumList from './AlbumList';

export default function Main() {
    return (
        <>
                <body>
                    {/* Account Home. So here should be list of Albums */}
                    <h1>Album Name: </h1>
                    
                    <h2>Current Favorite Collection</h2>
                    <p>If collection exists, click thumbnail to download. Else, prompt user to make a collection!
                    </p>
                    <h2>Add/Delete an Image </h2>
                    <p>redirect to another page. This page will have add/delete features</p>
                    <h2>tbd</h2>
                </body>
        </>
        
    );
};
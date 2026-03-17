import React, { useEffect, useState } from 'react';
import { BACKENDURL, callApi } from './lib';
const Home = () => {
    const [fullname, setFullname] = useState("");

    useEffect(() => {
        // Fetch user data from the backend API
        const token=localStorage.getItem("token");
        if(!token){
            window.location.replace("/");
        }
        callApi("GET", BACKENDURL + "users/uinfo", "", getUserFullName, token);
    }, []);

    function getUserFullName(res) {
        const data = JSON.parse(res);
        if (data.code != 200){
            alert(data.msg);
            return;
        }
    
        setFullname(data.fullname);
    }
    return (
        <div>
            <h2>Welcome, {fullname}!</h2>
        </div>
    );
}

export default Home;

import React from "react";
import { Link } from "react-router-dom";

function Navigation() {
    return (
        <nav className="navigation">
            
                <li>
                    <Link to="/">Home</Link>
                    <Link to="/create">Add Exercise</Link>
                </li>
            
        </nav>
    );
}

export default Navigation;
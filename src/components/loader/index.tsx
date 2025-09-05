import React from "react";
import './style.css'

const BouncingDotsLoader = () => {
    return (
        <div className='loader-wrapper'>
            <div className="bouncing-loader">
                <div></div>
                <div></div>
                <div></div>
            </div>
        </div>
    );
};

export default BouncingDotsLoader;
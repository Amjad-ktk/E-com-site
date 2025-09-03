import React from "react";
import {FaFacebookF, FaTwitter,FaInstagram,FaLinkedinIn,} from "react-icons/fa"
import "./Newsletter.scss";
const Newsletter = () => {
    return (
        <>
        <div className="NewsLetter-Section">
            <div className="Newsletter-content">
                <span className="small-text">NewsLetter</span>
                <span className="Large-text">sign up for latest uptadte and offer</span>
                <div className="form">
                    <input type="text" placeholder="Enter your email"/>
                    <button className="button">Subscribe</button>
                </div>
                <div className="text">will be use accourdance to our policy</div>
                <div className="social-icons">
                    <div className="icons">
                    <FaFacebookF size={14}/>
                    </div>
                    <div className="icons">
                    <FaTwitter size={14}/>
                    </div>
                    <div className="icons">
                    <FaInstagram size={14}/>
                    </div>
                    <div className="icons">
                    <FaLinkedinIn size={14}/>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default Newsletter;

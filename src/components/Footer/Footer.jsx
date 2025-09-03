import React from "react";
import "./Footer.scss";
import { FaLocationArrow, FaMobileAlt, FaEnvelope } from "react-icons/fa"
import Payment from "../../assets/payments.png";
const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="footer-content">
          <div className="col">
            <div className="title">About</div>
            <div className="text">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores
              voluptas, aut illum expedita odio magni dicta ipsa in nostrum
              quaerat voluptatibus molestiae hic sequi dolore. Doloremque, non.
            </div>
          </div>
          <div className="col">
            <div className="title">Contect</div>
            <div className="c-icon">
            <FaLocationArrow/>
            <div className="text">ABC,DEF,xyz</div>
            </div>
            <div className="c-icon">
            <FaMobileAlt/>
            <div className="text">+921234566</div>
            </div>
            <div className="c-icon">
            <FaEnvelope/>
            <div className="text">Email:abc@gmail.com</div>
            </div>
          </div>
          <div className="col">
            <div className="title">Caregory</div>
            <span className="text">Headphones</span>
            <span className="text">smartwatches</span>
            <span className="text">BluetouthSpeaker</span>
            <span className="text">Home theatre</span>
            <span className="text">projectors</span>

          </div>
          <div className="col">
            <div className="title">Pages</div>
            <span className="text">Home</span>
            <span className="text">about</span>
            <span className="text">privacy policy</span>
            <span className="text">return</span>
            <span className="text">term and condition</span>
            <span className="text">contect us</span>
          </div>
        </div>
        <div className="bottom-bar">
            <div className="bottem-bar-content">
                <div className="text">© 2023 AMJADSTORE, Inc. All Rights Reserved</div>
                <img src={Payment} alt="abxc" />
            </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

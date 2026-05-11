import React, { useEffect, useState } from "react";
import "../Assets/Styles/Nav.css";
import { useNavigate } from "react-router-dom";

function Nav() {
  // --- (1) Variable Declaration ---
  const [show, handleShow] = useState(false);
  const navigate = useNavigate();

  // --- (2) useEffects ---
  useEffect(() => {
    window.addEventListener("scroll", transitionNavBar);
    return () => window.removeEventListener("scroll", transitionNavBar);
  }, []);

  // --- (3) Functions ---
  const transitionNavBar = () => {
    if (window.scrollY > 100) {
      handleShow(true);
    } else {
      handleShow(false);
    }
  };

  return (
    <div className={`nav ${show && "nav__black"}`}>
      <div className="nav__contents">
        <img
          onClick={() => navigate("/")}
          className="nav__logo"
          src="https://toppng.com/uploads/preview/netflix-logo-transparent-png-11660600805igxhzrr6b7.png"
          alt=""
        />

        <img
          onClick={() => navigate("/profile")}
          className="nav__avatar"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRKNdKRIgbcMkyGq1cQeq40IA-IQS-FDWnTQ&s"
          alt=""
        />
      </div>
    </div>
  );
}

export default Nav;

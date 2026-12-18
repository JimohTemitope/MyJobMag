import React from "react";
import "./CSS/AuthSideBar.css";

const AuthSideBar = ({ title, description, points }) => {
  return (
    <>
      <div className="auth-sidebar">
        <h2>{title}</h2>
        <p>{description}</p>
        <div className="sidebar-points">
          {/* {points.map((point, index) => (
            <p key={index}>{point}</p>
          ))} */}
        </div>
      </div>
    </>
  );
};

export default AuthSideBar;

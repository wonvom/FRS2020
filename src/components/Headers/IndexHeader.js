import asset0 from "assets/img/sections/han-ook.jpg";
import React from "react";

// reactstrap components

// core components

function IndexHeader() {
  return (
    <>
      <div
        className="page-header"
        style={{
          backgroundImage: "url(" + asset0 + ")"
        }}
      >
        {/* <div className="filter" /> */}
        <div className="content-center">
          {/* <div className="motto">
          </div> */}
        </div>
      </div>
    </>
  );
}

export default IndexHeader;

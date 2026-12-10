import asset0 from "assets/img/rihanna_cover.jpg";
import React from "react";

// reactstrap components

// core components

function TwitterRedesignHeader() {
  return (
    <>
      <div
        className="page-header page-header-small"
        style={{
          backgroundImage:
            "url(" + asset0 + ")"
        }}
      >
        <div className="filter" />
      </div>
    </>
  );
}

export default TwitterRedesignHeader;

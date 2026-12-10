import asset0 from "assets/img/sections/joshua-earles.jpg";
import React from "react";

// reactstrap components

// core components

function SettingsHeader() {
  return (
    <>
      <div
        className="page-header page-header-xs settings-background"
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

export default SettingsHeader;

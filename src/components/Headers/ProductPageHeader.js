import asset0 from "assets/img/sections/clark-street-mercantile.jpg";
import React from "react";

// reactstrap components

// core components

function ProductPageHeader() {
  document.documentElement.classList.remove("nav-open");
  React.useEffect(() => {
    document.body.classList.add("product-page");
    return function cleanup() {
      document.body.classList.remove("product-page");
    };
  });
  return (
    <>
      <div
        className="page-header page-header-xs"
        style={{
          backgroundImage:
            "url(" +
            asset0 +
            ")"
        }}
      >
        <div className="filter"/>
      </div>
    </>
  );
}

export default ProductPageHeader;

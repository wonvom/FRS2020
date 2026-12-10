import asset0 from "assets/img/sections/gwanganbridge.jpg";
import React from "react";

// reactstrap components
import { Container } from "reactstrap";

// core components

function AboutUsHeader() {
  return (
    <>
      <div
        className="page-header page-header-small"
        style={{
          backgroundImage:
            "url(" + asset0 + ")"
        }}
      >
        <div className="filter filter-secondary" />
        <div className="content-center">
          <Container>
            <h1>
              Hello, <br />
              We are FRS Team.
            </h1>
            <h3>Let us tell you more about what we do.</h3>
          </Container>
        </div>
      </div>
    </>
  );
}

export default AboutUsHeader;

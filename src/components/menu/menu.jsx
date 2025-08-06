
import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./menu.css";
import logo from "../../assets/logo.png";


export default function Menu() {
  return (
    <Navbar expand="lg" className="main-navbar py-3" bg="white">
      <Container fluid className="px-5">
        <Navbar.Brand as={Link} to="/" className="site-logo">
                 <img src={logo} alt="AeroPage Logo" className="logo-img" />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav" className="justify-content-center">
          <Nav className="mx-auto gap-5 align-items-center main-menu">
            <Nav.Link as={Link} to="/" className="nav-link-custom">Home</Nav.Link>
            <Nav.Link as={Link} to="/about" className="nav-link-custom">About</Nav.Link>
            <Nav.Link as={Link} to="/service" className="nav-link-custom">Service</Nav.Link>
            <Nav.Link as={Link} to="/contact" className="nav-link-custom">Contact</Nav.Link>
          </Nav>
        <Button className="download-btn ms-lg-5 mt-3 mt-lg-0 px-5 py-3 d-flex align-items-center gap-2">
            <i className="bi bi-cloud-arrow-down"></i>
            <span>Download</span>
        </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

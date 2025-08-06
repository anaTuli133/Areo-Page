
import React from "react";
import { Routes, Route } from "react-router-dom";
import Menu from "./components/menu/menu";
import "./components/App.css";
import heroImg from "./assets/image.png";
import { Container, Row, Col, Button } from "react-bootstrap";
import About from "./pages/About";
import Service from "./pages/Service";
import Contact from "./pages/Contact";
<link href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet"></link>

function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="hero-section">
        <Container>
          <Row className="align-items-center">
            {/* Left: Text */}
            <Col xs={12} md={6} className="hero-left">
              <div className="hero-badge mb-3">
                <span className="badge-icon">
                  <i className="bi bi-bell"></i>
                </span>
                <span className="badge-text">Startup Business</span>
              </div>
              <h1 className="hero-title">
                Empowering startups to fuel<br />
                their business growth
              </h1>
              <p className="hero-desc">
                Eu posuere mi sed purus proin quisque molestie. Ut amet, at amet, velit<br />
                nibh arcu eu. Id sem varius malesuada tincidunt sodales.
              </p>
              <Button className="get-started-btn">Get started now</Button>
            </Col>
            {/* Right: Image */}
           <Col xs={12} md={{ span: 5, offset: 2 }} className="hero-img-col text-end">
              <div className="hero-img-col">
                <div className="hero-img-wrap">
                <img
                  src={heroImg}
                  alt="Hero"
                  className="hero-img"
                />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Features Section */}
      <Container className="features-section">
        <Row className="g-4">
          {["Immediate Deployment", "Immediate Deployment", "Immediate Deployment"].map((title, i) => (
            <Col xs={12} md={4} key={i}>
              <div className="feature-card">
                <div className="feature-icon">
                 <i className="fas fa-basketball-ball"></i>
                </div>
                <div>
                  <div className="feature-title">{title}</div>
                  <div className="feature-desc">Et vero eos et accusamus et iusto odio dignissimos</div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}

export default function App() {
  return (
    <>
      <Menu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

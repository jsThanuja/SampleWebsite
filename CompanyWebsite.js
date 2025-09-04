import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function CompanyWebsite() {
  return (
    <div>
      {/* Navigation Bar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#home">MyCompany</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
              <li className="nav-item"><a className="nav-link" href="#services">Services</a></li>
              <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Header / Hero Section */}
      <header id="home" className="bg-primary text-white text-center d-flex align-items-center" style={{ height: "100vh" }}>
        <div className="container">
          <h1 className="display-3 fw-bold">Welcome to MyCompany</h1>
          <p className="lead">We provide innovative solutions to grow your business.</p>
          <a href="#services" className="btn btn-light btn-lg mt-3">Explore Services</a>
        </div>
      </header>

      {/* About Company */}
      <section id="about" className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">About Us</h2>
          <p className="text-muted">
            MyCompany is a leading provider of technology-driven solutions. Our mission is to deliver
            high-quality services that help businesses achieve their goals. With a dedicated team of professionals, 
            we focus on innovation, efficiency, and customer satisfaction.
          </p>
        </div>
      </section>

      {/* Our Services */}
      <section id="services" className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Our Services</h2>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card shadow h-100">
                <div className="card-body">
                  <h5 className="card-title fw-bold">Web Development</h5>
                  <p className="card-text">Responsive and user-friendly websites built with modern technologies.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card shadow h-100">
                <div className="card-body">
                  <h5 className="card-title fw-bold">Mobile Apps</h5>
                  <p className="card-text">Cross-platform mobile applications tailored for your business needs.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card shadow h-100">
                <div className="card-body">
                  <h5 className="card-title fw-bold">Digital Marketing</h5>
                  <p className="card-text">Boost your online presence with SEO, social media, and branding solutions.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-dark text-white text-center py-3">
        <p className="mb-0">&copy; {new Date().getFullYear()} MyCompany. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25"></path>
          <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5"></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"></path>
        </svg>
      </div>

      <Container className="footer-content">
        <Row className="footer-main">
          <Col lg={4} md={6} className="footer-about">
            <div className="footer-logo">
              <h3 className="footer-brand">JobPortal</h3>
            </div>
            <p className="footer-description">
              Connecting talent with opportunities. Find your dream job or hire the best candidates in our comprehensive job portal platform.
            </p>
            <div className="footer-contact">
              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <span>support@jobportal.com</span>
              </div>
              <div className="contact-item">
                <i className="fas fa-phone"></i>
                <span>+1 (555) 123-4567</span>
              </div>
            </div>
          </Col>

          <Col lg={2} md={6} className="footer-links">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-nav">
              <li><a href="#!">About Us</a></li>
              <li><a href="#!">How It Works</a></li>
              <li><a href="#!">Pricing</a></li>
              <li><a href="#!">FAQ</a></li>
            </ul>
          </Col>

          <Col lg={2} md={6} className="footer-links">
            <h5 className="footer-title">Support</h5>
            <ul className="footer-nav">
              <li><a href="#!">Contact Us</a></li>
              <li><a href="#!">Help Center</a></li>
              <li><a href="#!">Privacy Policy</a></li>
              <li><a href="#!">Terms of Service</a></li>
            </ul>
          </Col>

          <Col lg={4} md={6} className="footer-social">
            <h5 className="footer-title">Connect With Us</h5>
            <p className="social-text">Follow us on social media for the latest updates and job opportunities.</p>
            <div className="social-icons">
              <a href="#!" className="social-link facebook" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#!" className="social-link twitter" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#!" className="social-link linkedin" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="#!" className="social-link instagram" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#!" className="social-link whatsapp" aria-label="WhatsApp">
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
            <div className="newsletter">
              <h6>Subscribe to our Newsletter</h6>
              <div className="newsletter-input">
                <input type="email" placeholder="Enter your email" />
                <button type="submit" className="btn btn-primary">Subscribe</button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      <div className="footer-bottom">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <p className="copyright">
                © {new Date().getFullYear()} JobPortal. All rights reserved.
              </p>
            </Col>
            <Col md={6} className="text-md-end">
              <div className="footer-bottom-links">
                <a href="#!">Privacy</a>
                <a href="#!">Terms</a>
                <a href="#!">Cookies</a>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;

import { useState, useEffect } from "react";
import { useHistory } from "react-router-dom";
import { Navbar as BootstrapNavbar, Nav, Container, Button, Dropdown } from "react-bootstrap";
import axios from "axios";
import "./Navbar.css";

import isAuth, { userType } from "../lib/isAuth";
import apiList from "../lib/apiList";

const Navbar = (props) => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    try {
      return saved ? JSON.parse(saved) : false;
    } catch (error) {
      console.warn('Error parsing darkMode from localStorage:', error);
      return false;
    }
  });
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [userName, setUserName] = useState("");
  let history = useHistory();

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  useEffect(() => {
    if (isAuth()) {
      axios
        .get(apiList.user, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        })
        .then((response) => {
          setUserName(response.data.name);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }, []);

  const handleClick = (location) => {
    console.log(location);
    history.push(location);
  };

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', JSON.stringify(newDarkMode));
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <BootstrapNavbar className="enhanced-navbar" expand="lg" fixed="top">
        <Container>
          <BootstrapNavbar.Brand href="#" onClick={() => handleClick("/")} className="navbar-brand-enhanced">
            <i className="fas fa-briefcase"></i>
            JobPortal
          </BootstrapNavbar.Brand>
          <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" className="navbar-toggler-enhanced" />
          <BootstrapNavbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto navbar-nav-enhanced">
              {isAuth() ? (
                userType() === "recruiter" ? (
                  <>
                    <Nav.Link onClick={() => handleClick("/home")} className="nav-link-hover">
                      <i className="fas fa-home"></i>
                      Home
                    </Nav.Link>
                    <Nav.Link onClick={() => handleClick("/addjob")} className="nav-link-hover">
                      <i className="fas fa-plus-circle"></i>
                      Add Jobs
                    </Nav.Link>
                    <Nav.Link onClick={() => handleClick("/myjobs")} className="nav-link-hover">
                      <i className="fas fa-list"></i>
                      My Jobs
                    </Nav.Link>
                    <Nav.Link onClick={() => handleClick("/employees")} className="nav-link-hover">
                      <i className="fas fa-users"></i>
                      Employees
                    </Nav.Link>
                  </>
                ) : (
                  <>
                    <Nav.Link onClick={() => handleClick("/home")} className="nav-link-hover">
                      <i className="fas fa-home"></i>
                      Home
                    </Nav.Link>
                    <Nav.Link onClick={() => handleClick("/applications")} className="nav-link-hover">
                      <i className="fas fa-file-alt"></i>
                      Applications
                    </Nav.Link>
                  </>
                )
              ) : (
                <>
                  <Nav.Link onClick={() => handleClick("/login")} className="nav-link-hover">
                    <i className="fas fa-sign-in-alt"></i>
                    Login
                  </Nav.Link>
                  <Nav.Link onClick={() => handleClick("/signup")} className="nav-link-hover">
                    <i className="fas fa-user-plus"></i>
                    Signup
                  </Nav.Link>
                </>
              )}
            </Nav>
            <div className="navbar-actions">
              <Button className="dark-mode-toggle" onClick={toggleDarkMode}>
                <i className={`fas ${darkMode ? 'fa-sun' : 'fa-moon'}`}></i>
              </Button>
              {isAuth() && userName && (
                <span className="navbar-greeting">Hii {userName}</span>
              )}
              {isAuth() && (
                <Dropdown align="end">
                  <Dropdown.Toggle className="profile-dropdown-toggle" id="profile-dropdown">
                    <div className="profile-avatar">
                      <i className="fas fa-user-circle"></i>
                    </div>
                  </Dropdown.Toggle>
                  <Dropdown.Menu className="profile-dropdown-menu">
                    <Dropdown.Item onClick={() => handleClick("/profile")}>
                      <i className="fas fa-user"></i>
                      Profile
                    </Dropdown.Item>
                    <Dropdown.Item onClick={() => handleClick("/settings")}>
                      <i className="fas fa-cog"></i>
                      Settings
                    </Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item onClick={() => handleClick("/logout")}>
                      <i className="fas fa-sign-out-alt"></i>
                      Logout
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              )}
            </div>
          </BootstrapNavbar.Collapse>
        </Container>
      </BootstrapNavbar>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button className="scroll-to-top-btn" onClick={scrollToTop}>
          <i className="fas fa-arrow-up"></i>
        </button>
      )}
    </>
  );
};

export default Navbar;

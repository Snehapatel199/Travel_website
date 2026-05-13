import React, { useContext, useEffect, useRef, useState } from "react";
import { Container, Row, Button } from "reactstrap";
import { NavLink, Link } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import "./header.css";
import { AuthContext } from "../../context/AuthContext";

const nav_links = [
  { path: "/home", display: "Home" },
  { path: "/about", display: "About" },
  { path: "/tours", display: "Tours" },
];

const Header = () => {
  const { user, isLoggedIn, logout } = useContext(AuthContext);
  const [sticky, setSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <header className={sticky ? "header sticky__header" : "header"}>
      <Container>
        <Row>
          <div className="nav_wrapper d-flex align-items-center justify-content-between">

            {/* Logo */}
            <div className="logo">
              <img src={logo} alt="logo" />
            </div>

            {/* Navigation */}
            <div
              ref={menuRef}
              className={`navigation ${menuOpen ? "show__menu" : ""}`}
            >
              <ul className="menu d-flex align-items-center gap-5">
                {nav_links.map((item, index) => (
                  <li className="nav_item" key={index}>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) => (isActive ? "active_link" : "")}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.display}
                    </NavLink>
                  </li>
                ))}
                {isLoggedIn && (
                  <li className="nav_item">
                    <NavLink
                      to="/my-bookings"
                      className={({ isActive }) => (isActive ? "active_link" : "")}
                      onClick={() => setMenuOpen(false)}
                    >
                      My Bookings
                    </NavLink>
                  </li>
                )}
                {user?.role === "admin" && (
                  <>
                    <li className="nav_item">
                      <NavLink
                        to="/admin"
                        className={({ isActive }) => (isActive ? "active_link" : "")}
                        onClick={() => setMenuOpen(false)}
                      >
                        Admin
                      </NavLink>
                    </li>
                    <li className="nav_item">
                      <NavLink
                        to="/admin/tours"
                        className={({ isActive }) => (isActive ? "active_link" : "")}
                        onClick={() => setMenuOpen(false)}
                      >
                        Manage Tours
                      </NavLink>
                    </li>
                    <li className="nav_item">
                      <NavLink
                        to="/admin/bookings"
                        className={({ isActive }) => (isActive ? "active_link" : "")}
                        onClick={() => setMenuOpen(false)}
                      >
                        All Bookings
                      </NavLink>
                    </li>
                    <li className="nav_item">
                      <NavLink
                        to="/admin/users"
                        className={({ isActive }) => (isActive ? "active_link" : "")}
                        onClick={() => setMenuOpen(false)}
                      >
                        Users
                      </NavLink>
                    </li>
                  </>
                )}
              </ul>
            </div>

            {/* Right Buttons */}
            <div className="nav_right d-flex align-items-center gap-3">
              {isLoggedIn ? (
                <>
                  <span className="user__name">
                    <i className="ri-user-3-line"></i> {user?.username || "User"}
                  </span>
                  <Button className="register_btn" onClick={logout}>
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <NavLink to="/login" className="login_link">
                    Login
                  </NavLink>
                  <Button tag={Link} to="/register" className="register_btn">
                    Register
                  </Button>
                </>
              )}
              <span
                className="mobile__menu"
                role="button"
                tabIndex={0}
                onClick={() => setMenuOpen((prev) => !prev)}
                onKeyDown={(e) => e.key === "Enter" && setMenuOpen((prev) => !prev)}
              >
                <i className="ri-menu-line"></i>
              </span>
            </div>

          </div>
        </Row>
      </Container>
    </header>
  );
};

export default Header;
import React, { useContext, useState } from "react";
import { Container, Row, Col, Form, FormGroup, Button } from "reactstrap";
import { Link, useNavigate } from "react-router-dom";
import registerImg from "../assets/images/register.png";
import CommonSection from "../shared/CommonSection";
import { apiPost } from "../utils/api";
import { AuthContext } from "../context/AuthContext";
import "./auth.css";

const Register = () => {
  const navigate = useNavigate();
  const auth = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminSecret, setAdminSecret] = useState("");
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await apiPost("/auth/register", {
        username,
        email,
        password,
        role: isAdmin ? "admin" : "user",
        adminSecret,
      });
      auth.login({ token: res.token, user: res.data });
      navigate("/home");
    } catch (err) {
      alert(err.message || "Register failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <CommonSection title="Register" />
      <section className="auth__section">
        <Container>
          <Row className="align-items-center">
            <Col lg="6">
              <img className="auth__img" src={registerImg} alt="register" />
            </Col>
            <Col lg="6">
              <div className="auth__form">
                <h2>Create Account</h2>
                <Form onSubmit={submitHandler}>
                  <FormGroup>
                    <input
                      type="text"
                      placeholder="Username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  </FormGroup>
                  <FormGroup>
                    <input
                      type="email"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </FormGroup>
                  <FormGroup>
                    <input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </FormGroup>
                  <FormGroup className="d-flex align-items-center gap-2">
                    <input
                      type="checkbox"
                      checked={isAdmin}
                      onChange={(e) => setIsAdmin(e.target.checked)}
                      style={{ width: "16px" }}
                    />
                    <span>Register as admin</span>
                  </FormGroup>
                  {isAdmin && (
                    <FormGroup>
                      <input
                        type="password"
                        placeholder="Admin Secret"
                        value={adminSecret}
                        onChange={(e) => setAdminSecret(e.target.value)}
                        required
                      />
                    </FormGroup>
                  )}
                  <Button className="primary__btn w-100" disabled={loading}>
                    {loading ? "Creating..." : "Register"}
                  </Button>
                </Form>
                <p className="mt-3 mb-0">
                  Already have an account? <Link to="/login">Login</Link>
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Register;

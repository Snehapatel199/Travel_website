import React, { useContext, useState } from "react";
import { Container, Row, Col, Form, FormGroup, Button } from "reactstrap";
import { Link, useNavigate } from "react-router-dom";
import loginImg from "../assets/images/login.png";
import CommonSection from "../shared/CommonSection";
import { apiPost } from "../utils/api";
import { AuthContext } from "../context/AuthContext";
import "./auth.css";

const Login = () => {
  const navigate = useNavigate();
  const auth = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await apiPost("/auth/login", { email, password });
      auth.login({ token: res.token, user: res.data });
      navigate("/home");
    } catch (err) {
      alert(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <CommonSection title="Login" />
      <section className="auth__section">
        <Container>
          <Row className="align-items-center">
            <Col lg="6">
              <img className="auth__img" src={loginImg} alt="login" />
            </Col>
            <Col lg="6">
              <div className="auth__form">
                <h2>Welcome Back</h2>
                <Form onSubmit={submitHandler}>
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
                  <Button className="primary__btn w-100" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                  </Button>
                </Form>
                <p className="mt-3 mb-0">
                  Don&apos;t have an account? <Link to="/register">Create</Link>
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Login;

import React, { useContext, useEffect, useState } from "react";
import { Container, Row, Col } from "reactstrap";
import CommonSection from "../shared/CommonSection";
import { apiGet } from "../utils/api";
import { AuthContext } from "../context/AuthContext";
import "./admin.css";

const AdminDashboard = () => {
  const { token } = useContext(AuthContext);
  const [stats, setStats] = useState({ users: 0, tours: 0, bookings: 0 });

  useEffect(() => {
    apiGet("/users/stats", token)
      .then((res) => setStats(res.data || stats))
      .catch(() => {});
  }, [token]);

  return (
    <>
      <CommonSection title="Admin Dashboard" />
      <section className="admin__section">
        <Container>
          <Row className="g-4">
            <Col lg="4">
              <div className="admin__card admin__stat">
                <h3>{stats.users}</h3>
                <p className="mb-0">Total Users</p>
              </div>
            </Col>
            <Col lg="4">
              <div className="admin__card admin__stat">
                <h3>{stats.tours}</h3>
                <p className="mb-0">Total Tours</p>
              </div>
            </Col>
            <Col lg="4">
              <div className="admin__card admin__stat">
                <h3>{stats.bookings}</h3>
                <p className="mb-0">Total Bookings</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default AdminDashboard;


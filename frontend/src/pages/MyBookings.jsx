import React, { useContext, useEffect, useState } from "react";
import { Container, Table } from "reactstrap";
import CommonSection from "../shared/CommonSection";
import { apiGet } from "../utils/api";
import { AuthContext } from "../context/AuthContext";
import "./admin.css";

const MyBookings = () => {
  const { token } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    apiGet("/bookings/me", token)
      .then((res) => setBookings(res.data || []))
      .catch(() => {});
  }, [token]);

  return (
    <>
      <CommonSection title="My Bookings" />
      <section className="admin__section">
        <Container>
          <div className="admin__card">
            <Table responsive className="admin__table">
              <thead>
                <tr>
                  <th>Tour</th>
                  <th>Guest</th>
                  <th>Travel Date</th>
                  <th>Phone</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b._id}>
                    <td>{b.tourId?.title || "-"}</td>
                    <td>{b.guestSize}</td>
                    <td>{new Date(b.bookAt).toLocaleDateString()}</td>
                    <td>{b.phone}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Container>
      </section>
    </>
  );
};

export default MyBookings;


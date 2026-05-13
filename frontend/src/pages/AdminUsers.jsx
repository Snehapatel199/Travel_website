import React, { useContext, useEffect, useState } from "react";
import { Container, Table } from "reactstrap";
import CommonSection from "../shared/CommonSection";
import { apiGet } from "../utils/api";
import { AuthContext } from "../context/AuthContext";
import "./admin.css";

const AdminUsers = () => {
  const { token } = useContext(AuthContext);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    apiGet("/users", token)
      .then((res) => setUsers(res.data || []))
      .catch(() => {});
  }, [token]);

  return (
    <>
      <CommonSection title="Manage Users" />
      <section className="admin__section">
        <Container>
          <div className="admin__card">
            <Table responsive className="admin__table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    <td>
                      <span
                        className={`admin__badge ${
                          user.role === "admin" ? "admin__badge--admin" : ""
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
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

export default AdminUsers;

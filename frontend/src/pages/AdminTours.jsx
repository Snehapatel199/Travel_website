import React, { useContext, useEffect, useState } from "react";
import { Container, Row, Col, Form, FormGroup, Table } from "reactstrap";
import CommonSection from "../shared/CommonSection";
import { apiDelete, apiGet, apiPost, apiPut } from "../utils/api";
import { formatRupees } from "../utils/formatRupees";
import { AuthContext } from "../context/AuthContext";
import "./admin.css";

const initialForm = {
  title: "",
  city: "",
  address: "",
  distance: "",
  price: "",
  maxGroupSize: "",
  photo: "",
  desc: "",
  featured: false,
};

const AdminTours = () => {
  const { token } = useContext(AuthContext);
  const [tours, setTours] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

  const loadTours = () =>
    apiGet("/tours?limit=500", token)
      .then((res) => setTours(res.data || []))
      .catch(() => {});

  useEffect(() => {
    loadTours();
  }, [token]);

  const payloadFromForm = () => ({
    ...form,
    distance: Number(form.distance),
    price: Number(form.price),
    maxGroupSize: Number(form.maxGroupSize),
  });

  const startEdit = (t) => {
    setEditingId(t._id);
    setForm({
      title: t.title || "",
      city: t.city || "",
      address: t.address || "",
      distance: t.distance != null ? String(t.distance) : "",
      price: t.price != null ? String(t.price) : "",
      maxGroupSize: t.maxGroupSize != null ? String(t.maxGroupSize) : "",
      photo: t.photo || "",
      desc: t.desc || "",
      featured: Boolean(t.featured),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(initialForm);
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const body = payloadFromForm();
      if (editingId) {
        await apiPut(`/tours/${editingId}`, body, token);
        alert("Tour updated");
      } else {
        await apiPost("/tours", body, token);
        alert("Tour created");
      }
      setForm(initialForm);
      setEditingId(null);
      loadTours();
    } catch (err) {
      alert(err.message || "Failed");
    }
  };

  const removeTour = async (id) => {
    if (!window.confirm("Delete this tour?")) return;
    try {
      await apiDelete(`/tours/${id}`, token);
      if (editingId === id) cancelEdit();
      loadTours();
    } catch (err) {
      alert(err.message || "Delete failed");
    }
  };

  return (
    <>
      <CommonSection title="Manage Tours" />
      <section className="admin__section">
        <Container>
          <Row className="g-4">
            <Col lg="5">
              <div className="admin__card">
                <h5 className="mb-3">
                  {editingId ? "Edit Tour" : "Add New Tour"}
                </h5>
                <Form className="admin__form" onSubmit={submitHandler}>
                  {[
                    ["title", "Title"],
                    ["city", "City"],
                    ["address", "Address"],
                    ["distance", "Distance"],
                    ["price", "Price (₹)"],
                    ["maxGroupSize", "Max Group Size"],
                    ["photo", "Photo URL"],
                  ].map(([key, label]) => (
                    <FormGroup key={key}>
                      <input
                        placeholder={label}
                        value={form[key]}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, [key]: e.target.value }))
                        }
                        required={key !== "photo"}
                      />
                    </FormGroup>
                  ))}
                  <FormGroup>
                    <textarea
                      rows="4"
                      placeholder="Description"
                      value={form.desc}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, desc: e.target.value }))
                      }
                      required
                    />
                  </FormGroup>
                  <FormGroup className="d-flex align-items-center gap-2">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, featured: e.target.checked }))
                      }
                      style={{ width: "16px" }}
                    />
                    <span>Featured Tour</span>
                  </FormGroup>
                  <div className="d-flex flex-wrap gap-2 align-items-center">
                    <button type="submit" className="btn primary__btn">
                      {editingId ? "Update Tour" : "Add Tour"}
                    </button>
                    {editingId && (
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={cancelEdit}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </Form>
              </div>
            </Col>
            <Col lg="7">
              <div className="admin__card">
                <h5 className="mb-3">All Tours</h5>
                <Table responsive className="admin__table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>City</th>
                      <th>Price (INR)</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tours.map((t) => (
                      <tr key={t._id}>
                        <td>{t.title}</td>
                        <td>{t.city}</td>
                        <td>{formatRupees(t.price)}</td>
                        <td className="text-end text-nowrap">
                          <button
                            type="button"
                            className="btn btn-sm btn-primary me-2"
                            onClick={() => startEdit(t)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-danger"
                            onClick={() => removeTour(t._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default AdminTours;


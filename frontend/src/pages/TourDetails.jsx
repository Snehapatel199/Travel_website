import React, { useContext, useEffect, useMemo, useState } from "react";
import { Container, Row, Col, Form, FormGroup, ListGroup } from "reactstrap";
import { useParams, Link } from "react-router-dom";
import toursData from "../assets/data/tours";
import CommonSection from "../shared/CommonSection";
import "./tour-details.css";
import { apiGet, apiPost } from "../utils/api";
import { formatRupees } from "../utils/formatRupees";
import { AuthContext } from "../context/AuthContext";

function calcAvgRating(reviews = []) {
  if (!reviews.length) return 0;
  const sum = reviews.reduce((acc, r) => acc + Number(r.rating || 0), 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

const TourDetails = () => {
  const { id } = useParams();
  const auth = useContext(AuthContext);
  const [tourFromApi, setTourFromApi] = useState(null);
  const tour = useMemo(
    () => tourFromApi || toursData.find((t) => t.id === id),
    [id, tourFromApi]
  );
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(0);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [guestSize, setGuestSize] = useState(1);
  const [bookAt, setBookAt] = useState("");
  const subtotal = Number(tour?.price || 0) * Number(guestSize || 1);
  const totalCost = subtotal;

  useEffect(() => {
    let ignore = false;
    apiGet(`/tours/${id}`)
      .then((res) => {
        if (!ignore && res?.data) setTourFromApi(res.data);
      })
      .catch(() => {
        // fallback to local demo tour
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  const avgRating = useMemo(() => calcAvgRating(tour?.reviews || []), [tour]);

  if (!tour) {
    return (
      <>
        <CommonSection title="Tour not found" />
        <section>
          <Container>
            <p>
              This tour doesn’t exist. Go back to <Link to="/tours">Tours</Link>.
            </p>
          </Container>
        </section>
      </>
    );
  }

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!reviewText || !rating) return;
    if (!auth?.token) return alert("Please login to submit a review.");

    const tourId = tour?._id;
    if (!tourId) {
      alert("Reviews require API tour data (MongoDB).");
      return;
    }

    try {
      await apiPost(
        `/tours/${tourId}/reviews`,
        { reviewText, rating },
        auth.token
      );
      const refreshed = await apiGet(`/tours/${tourId}`);
      setTourFromApi(refreshed.data);
      setReviewText("");
      setRating(0);
    } catch (err) {
      alert(err.message || "Failed to submit review");
    }
  };

  const bookingHandler = async () => {
    if (!auth?.token) return alert("Please login to book a tour.");
    const tourId = tour?._id;
    if (!tourId) return alert("Booking requires API tour data (MongoDB).");
    if (!fullName || !phone || !bookAt || !guestSize) {
      return alert("Please fill booking information.");
    }

    try {
      await apiPost(
        "/bookings",
        { tourId, fullName, phone, guestSize: Number(guestSize), bookAt },
        auth.token
      );
      alert("Booking created!");
      setFullName("");
      setPhone("");
      setGuestSize(1);
      setBookAt("");
    } catch (err) {
      alert(err.message || "Booking failed");
    }
  };

  return (
    <>
      <CommonSection title={tour.title} />

      <section>
        <Container>
          <Row>
            <Col lg="8">
              <div className="tour__content">
                <img src={tour.photo} alt={tour.title} />

                <div className="tour__info">
                  <h2>{tour.title}</h2>

                  <div className="d-flex align-items-center gap-5">
                    <span className="tour__rating d-flex align-items-center gap-1">
                      <i className="ri-star-fill"></i>
                      {avgRating ? (
                        <span>
                          {avgRating} ({tour.reviews?.length || 0})
                        </span>
                      ) : (
                        <span>No rating</span>
                      )}
                    </span>

                    <span className="d-flex align-items-center gap-1">
                      <i className="ri-map-pin-line"></i> {tour.city}
                    </span>
                  </div>

                  <div className="tour__extra-details">
                    <span>
                      <i className="ri-coins-line"></i> {formatRupees(tour.price)} / person
                    </span>
                    <span>
                      <i className="ri-map-pin-time-line"></i> {tour.distance} km
                    </span>
                    <span>
                      <i className="ri-group-line"></i> {tour.maxGroupSize} people
                    </span>
                  </div>

                  <h5>Description</h5>
                  <p>{tour.desc}</p>
                </div>

                <div className="tour__reviews mt-4">
                  <h4>
                    Reviews ({tour.reviews?.length || 0}){" "}
                    <span className="ms-2">{avgRating || ""}</span>
                  </h4>

                  <Form onSubmit={submitHandler}>
                    <div className="rating__group d-flex align-items-center gap-3 mb-3">
                      {[1, 2, 3, 4, 5].map((v) => (
                        <span
                          key={v}
                          className={rating === v ? "active" : ""}
                          role="button"
                          tabIndex={0}
                          onClick={() => setRating(v)}
                          onKeyDown={(e) => e.key === "Enter" && setRating(v)}
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                    <FormGroup className="review__input d-flex align-items-center gap-3">
                      <input
                        type="text"
                        placeholder="Share your thoughts"
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                      />
                      <button className="btn primary__btn" type="submit">
                        Submit
                      </button>
                    </FormGroup>
                  </Form>

                  <ListGroup className="user__reviews mt-4">
                    {(tour.reviews || []).map((r, idx) => (
                      <div className="review__item" key={idx}>
                        <div className="w-100">
                          <div className="d-flex align-items-center justify-content-between">
                            <div>
                              <h5>{r.username || r.name || "Anonymous"}</h5>
                              <p className="mb-0">{r.reviewText || "Amazing experience!"}</p>
                            </div>
                            <span className="d-flex align-items-center gap-1">
                              <i className="ri-star-fill"></i> {r.rating}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </ListGroup>
                </div>
              </div>
            </Col>

            <Col lg="4">
              <div className="booking">
                <div className="booking__top d-flex align-items-center justify-content-between">
                  <h3>
                    {formatRupees(tour.price)} <span>/per person</span>
                  </h3>
                  <span className="d-flex align-items-center gap-1">
                    <i className="ri-star-fill"></i> {avgRating || "0"} (
                    {tour.reviews?.length || 0})
                  </span>
                </div>

                <div className="booking__form">
                  <h5>Information</h5>
                  <Form>
                    <FormGroup>
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </FormGroup>
                    <FormGroup>
                      <input
                        type="tel"
                        placeholder="Phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </FormGroup>
                    <FormGroup className="d-flex align-items-center gap-3">
                      <input
                        type="date"
                        value={bookAt}
                        onChange={(e) => setBookAt(e.target.value)}
                      />
                      <input
                        type="number"
                        placeholder="Guest"
                        min="1"
                        value={guestSize}
                        onChange={(e) => setGuestSize(e.target.value)}
                      />
                    </FormGroup>
                  </Form>
                </div>

                <div className="booking__bottom">
                  <ListGroup>
                    <div className="d-flex align-items-center justify-content-between">
                      <span>
                        {formatRupees(tour.price)} × {guestSize || 1} person
                      </span>
                      <span>{formatRupees(subtotal)}</span>
                    </div>
                    
                    <div className="d-flex align-items-center justify-content-between total">
                      <span>Total</span>
                      <span>{formatRupees(totalCost)}</span>
                    </div>
                  </ListGroup>

                  <button
                    className="btn primary__btn w-100 mt-4"
                    type="button"
                    onClick={bookingHandler}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

    </>
  );
};

export default TourDetails;

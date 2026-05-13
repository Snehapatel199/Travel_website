import React, { useMemo } from "react";
import { Card, CardBody } from "reactstrap";
import { Link } from "react-router-dom";
import { formatRupees } from "../utils/formatRupees";
import "./tour-card.css";

function calcAvgRating(reviews = []) {
  if (!reviews.length) return 0;
  const sum = reviews.reduce((acc, r) => acc + Number(r.rating || 0), 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

const TourCard = ({ tour }) => {
  const { title, city, photo, price, featured, reviews } = tour;
  const id = tour._id || tour.id;

  const avgRating = useMemo(() => calcAvgRating(reviews), [reviews]);
  const totalRating = reviews?.length || 0;

  return (
    <div className="tour__card">
      <Card>
        <div className="tour__img">
          <img src={photo} alt={title} />
          {featured && <span>Featured</span>}
        </div>

        <CardBody>
          <div className="card__top d-flex align-items-center justify-content-between">
            <span className="tour__location d-flex align-items-center gap-1">
              <i className="ri-map-pin-line"></i> {city}
            </span>
            <span className="tour__rating d-flex align-items-center gap-1">
              <i className="ri-star-fill"></i>
              {avgRating ? (
                <span>
                  {avgRating}{" "}
                  <span className="rating__count">({totalRating})</span>
                </span>
              ) : (
                <span>No rating</span>
              )}
            </span>
          </div>

          <h5 className="tour__title">
            <Link to={`/tours/${id}`}>{title}</Link>
          </h5>

          <div className="card__bottom d-flex align-items-center justify-content-between mt-3">
            <h5>
              {formatRupees(price)} <span>/per person</span>
            </h5>
            <button className="btn booking__btn">
              <Link to={`/tours/${id}`}>Book Now</Link>
            </button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default TourCard;


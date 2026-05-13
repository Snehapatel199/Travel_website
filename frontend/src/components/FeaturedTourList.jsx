import React, { useEffect, useState } from "react";
import { Col } from "reactstrap";
import toursData from "../assets/data/tours";
import TourCard from "../shared/TourCard";
import { apiGet } from "../utils/api";

const FeaturedTourList = () => {
  const [tours, setTours] = useState(toursData.filter((t) => t.featured));

  useEffect(() => {
    let ignore = false;
    apiGet("/tours/featured")
      .then((res) => {
        if (!ignore && Array.isArray(res?.data)) setTours(res.data);
      })
      .catch(() => {
        // keep fallback tours
      });

    return () => {
      ignore = true;
    };
  }, []);

  return tours.map((tour) => (
    <Col lg="3" md="6" sm="6" className="mb-4" key={tour._id || tour.id}>
      <TourCard tour={tour} />
    </Col>
  ));
};

export default FeaturedTourList;


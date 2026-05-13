import React, { useEffect, useMemo, useState } from "react";
import { Container, Row, Col } from "reactstrap";
import { useSearchParams, Link } from "react-router-dom";
import toursData from "../assets/data/tours";
import CommonSection from "../shared/CommonSection";
import TourCard from "../shared/TourCard";
import { apiGet } from "../utils/api";

const SearchResultList = () => {
  const [searchParams] = useSearchParams();
  const city = (searchParams.get("city") || "").trim().toLowerCase();
  const distance = Number(searchParams.get("distance") || 0);
  const maxGroupSize = Number(searchParams.get("maxGroupSize") || 0);
  const [tours, setTours] = useState(toursData);

  const result = useMemo(() => {
    return tours.filter((t) => {
      const okCity = city ? t.city.toLowerCase().includes(city) : true;
      const okDistance = distance ? Number(t.distance) >= distance : true;
      const okGroup = maxGroupSize ? Number(t.maxGroupSize) >= maxGroupSize : true;
      return okCity && okDistance && okGroup;
    });
  }, [city, distance, maxGroupSize, tours]);

  useEffect(() => {
    let ignore = false;
    apiGet(
      `/tours/search?city=${encodeURIComponent(
        city
      )}&distance=${encodeURIComponent(distance)}&maxGroupSize=${encodeURIComponent(
        maxGroupSize
      )}`
    )
      .then((res) => {
        if (!ignore && Array.isArray(res?.data)) setTours(res.data);
      })
      .catch(() => {
        // keep local fallback
      });
    return () => {
      ignore = true;
    };
  }, [city, distance, maxGroupSize]);

  return (
    <>
      <CommonSection title="Tour Search Result" />
      <section>
        <Container>
          <Row>
            {result.length ? (
              result.map((tour) => (
                <Col
                  lg="3"
                  md="6"
                  sm="6"
                  className="mb-4"
                  key={tour._id || tour.id}
                >
                  <TourCard tour={tour} />
                </Col>
              ))
            ) : (
              <Col lg="12" className="text-center">
                <h4 className="mb-3">No tours found.</h4>
                <p>
                  Try again from <Link to="/home">Home</Link>.
                </p>
              </Col>
            )}
          </Row>
        </Container>
      </section>
    </>
  );
};

export default SearchResultList;

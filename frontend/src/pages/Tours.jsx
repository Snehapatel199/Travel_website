import React, { useEffect, useMemo, useState } from "react";
import { Container, Row, Col } from "reactstrap";
import { useSearchParams } from "react-router-dom";
import toursData from "../assets/data/tours";
import CommonSection from "../shared/CommonSection";
import TourCard from "../shared/TourCard";
import { apiGet } from "../utils/api";

const Tours = () => {
  const [searchParams] = useSearchParams();
  const city = (searchParams.get("city") || "").trim().toLowerCase();
  const [tours, setTours] = useState(toursData);

  useEffect(() => {
    let ignore = false;
    apiGet("/tours?limit=200")
      .then((res) => {
        if (!ignore && Array.isArray(res?.data)) setTours(res.data);
      })
      .catch(() => {
        // keep local fallback
      });
    return () => {
      ignore = true;
    };
  }, []);

  const filtered = useMemo(() => {
    if (!city) return tours;
    return tours.filter((t) => (t.city || "").toLowerCase().includes(city));
  }, [city, tours]);

  return (
    <>
      <CommonSection title="All Tours" />
      <section>
        <Container>
          <Row>
            {filtered.map((tour) => (
              <Col
                lg="3"
                md="6"
                sm="6"
                className="mb-4"
                key={tour._id || tour.id}
              >
                <TourCard tour={tour} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Tours;

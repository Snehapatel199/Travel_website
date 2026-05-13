import React from "react";
import { Container, Row, Col } from "reactstrap";
import CommonSection from "../shared/CommonSection";
import Subtitle from "../shared/Subtitle";
import experienceImg from "../assets/images/experience.png";

const About = () => {
  return (
    <>
      <CommonSection title="About Us" />
      <section>
        <Container>
          <Row className="align-items-center">
            <Col lg="6">
              <div>
                <Subtitle subtitle="Our story" />
                <h2 className="mt-3 mb-4">We help you travel smarter</h2>
                <p style={{ color: "var(--text-color)", lineHeight: "1.7rem" }}>
                  We create unforgettable tour experiences with reliable
                  itineraries, vetted guides, and flexible booking. Explore top
                  destinations with confidence.
                </p>
              </div>
            </Col>
            <Col lg="6">
              <img src={experienceImg} alt="experience" className="w-100" />
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default About;


import React from 'react'
import '../styles/home.css'
import { Container, Row, Col } from 'reactstrap'

import heroImg from '../assets/images/hero-img01.jpg'
import heroImg02 from '../assets/images/hero-img02.jpg'
import heroVideo from '../assets/images/hero-video.mp4'
import worldImg from '../assets/images/world.png'
import experienceImg from '../assets/images/experience.png'

import Subtitle from '../shared/Subtitle'
import SearchBar from '../shared/SearchBar'
import ServiceCard from '../services/ServiceCard'
import serviceData from '../services/serviceData'
import FeaturedTourList from '../components/FeaturedTourList'
import ImageGallery from '../components/ImageGallery'

const Home = () => {
  return (
    <>
      <section className="hero_section">
        <Container>

        {/* HERO TOP */}
        <Row className="align-items-center">

          {/* LEFT CONTENT */}
          <Col lg='6'>
            <div className="hero_content">

              <div className="hero_subtitle d-flex align-items-center gap-2">
                <Subtitle subtitle={'Know Before You Go'} />
                <img src={worldImg} alt="" />
              </div>

              <h1>
                Traveling opens the door to creating{" "}
                <span className="highlight">memories</span>
              </h1>

              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Ullam ipsum nobis asperiores soluta voluptas quas voluptates.
              </p>

            </div>
          </Col>

          {/* RIGHT IMAGES */}
          <Col lg='2'>
            <div className="hero__img-box">
              <img src={heroImg} alt="" />
            </div>
          </Col>

          <Col lg='2'>
            <div className="hero__img-box">
              <video src={heroVideo} controls />
            </div>
          </Col>

          <Col lg='2'>
            <div className="hero__img-box">
              <img src={heroImg02} alt="" />
            </div>
          </Col>

        </Row>

        <Row>
          <Col lg='12' className="mt-5">
            <SearchBar />
          </Col>
        </Row>
        </Container>
      </section>

      <section>
        <Container>
          <Row>
            <Col lg='3' md='4' sm='6'>
              <h5 className="services__subtitle">What we serve</h5>
              <h2 className="services__title">we offer our best services</h2>
            </Col>
            {serviceData.map((item, index) => (
              <Col lg='3' md='4' sm='6' key={index}>
                <ServiceCard item={item} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section>
        <Container>
          <Row>
            <Col lg='12' className='mb-5'>
              <Subtitle subtitle={'Explore'} />
              <h2 className='featured__tour-title'>Our featured tours</h2>
            </Col>
            <FeaturedTourList />
          </Row>
        </Container>
      </section>

      <section>
        <Container>
          <Row>
            <Col lg='6'>
              <div className='experience__content'>
                <Subtitle subtitle={'Experience'} />
                <h2>
                  With our all experience <br /> we will serve you
                </h2>
                <p>
                  Trusted travel experts helping you discover top destinations
                  with smooth booking and curated tour packages.
                </p>
              </div>
              <div className='counter__wrapper d-flex align-items-center gap-5'>
                <div className='counter__box'>
                  <span>12k+</span>
                  <h6>Successful Trip</h6>
                </div>
                <div className='counter__box'>
                  <span>2k+</span>
                  <h6>Regular Clients</h6>
                </div>
                <div className='counter__box'>
                  <span>15</span>
                  <h6>Years experience</h6>
                </div>
              </div>
            </Col>
            <Col lg='6'>
              <div className='experience__img'>
                <img src={experienceImg} alt='experience' />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section>
        <Container>
          <Row>
            <Col lg='12'>
              <Subtitle subtitle={'Gallery'} />
              <h2 className='gallery__title'>Visit our customer tour gallery</h2>
            </Col>
            <Col lg='12'>
              <ImageGallery />
            </Col>
          </Row>
        </Container>
      </section>

    </>
  )
}

export default Home
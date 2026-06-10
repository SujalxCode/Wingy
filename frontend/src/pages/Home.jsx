import React, {useEffect} from 'react'
import '../styles/home.css'
import { Container, Row, Col } from 'reactstrap'
import heroImg01 from '../assets/images/hero-img01.jpg'
import heroImg02 from '../assets/images/hero-img02.jpg'
import heroVideo from '../assets/images/hero-video.mp4'
import worldimg from '../assets/images/world.png'
import experienceImg from '../assets/images/experience.png'


import Subtitle from '../shared/Subtitle'
import SearchBar from '../shared/SearchBar'
import ServiceList from '../services/ServiceList'
import FeaturedTourList from '../components/Featured-tours/FeaturedTourList'
import ImgGallery from '../components/image-gallery/ImgGallery'
import Testiminials from '../components/Testimonial/Testiminials'
import Newsletter from '../shared/Newsletter'


const Home = () => {

  useEffect(()=>{
    window.scrollTo(0,0)
  },[])

  return (
    <>

    {/* =========== hero section start ============= */}
    <section>
      <Container>
        <Row>
          <Col lg='6'>
            <div className="hero_content">
              <div className="hero_subtitle d-flex align-items-center">
                <Subtitle subtitle={'Know Before You Go'} />
                <img src={worldimg} alt="" />
              </div>
              <h1>Travelling opens the door to creating <span className="highlight"> memories</span></h1>
              <p>Welcome to Wingy, where every journey is a story waiting to be told. Our passion lies in crafting unforgettable experiences that transcend mere travel. We believe that each destination is not just a place on a map, but a gateway to a world of wonder and discovery.</p>
              
            </div>
          </Col>

          <Col lg='2'>
            <div className="hero_img-box">
              <img src={heroImg01} alt="" />
            </div>
          </Col>
          <Col lg='2'>
            <div className="hero_img-box hero_video-box mt-4">
              <video src={heroVideo}  loop autoPlay alt="" controls />
            </div>
          </Col>
          <Col lg='2'>
            <div className="hero_img-box mt-5">
              <img src={heroImg02} alt="" />
            </div>
          </Col>
          <SearchBar/>
          <span className='search text-secondary fs-6 px-5'>Search currently avail on London, Bali, Bangkok, Paris, Tokyo.</span>
        </Row>
      </Container>
    </section>
    {/* =========== hero section end ============= */}
    <section>
      <Container>
        <Row>
          <Col lg='3'>
            <h5 className="services_subtitle">What we serve</h5>
            <h2 className="service_title">We offer our best services</h2>
          </Col>
          <ServiceList />
        </Row>
      </Container>
    </section>


  {/* ====== featured tour section start ========= */}
  <section>
    <Container>
      <Row>
        <Col lg='12' className="mb-5">
          <Subtitle subtitle={'Explore'} />
          <div className="featured_tour-title">Our featured tours</div>
        </Col>
       <FeaturedTourList/>
      </Row>
    </Container>
  </section>
  {/* ====== featured tour section end ========= */}

  {/* ====== experience section start ========== */}

  <section>
    <Container>
      <Row>
        <Col lg='6'>
          <div className="experience_content">
            <Subtitle subtitle={'Experience'} />

            <h2>With our all experience <br /> we will serve you</h2>
            <p>
              We provide best support and guidance to our clients. 
              <br />
              Wingy gives a new way to see the world differently!
              </p>
          </div>
          <div className="counter_wrapper d-flex align-items-center gap-5">
            <div className="counter_box">
              <span>800+</span>
              <h6>Successfull trip</h6>
            </div>
          
            <div className="counter_box">
              <span>200+</span>
              <h6>Regular clients</h6>
            </div>
            <div className="counter_box">
              <span>3+</span>
              <h6>Years experience</h6>
            </div>
            </div>
        </Col>
        <Col lg='6'>
          <div className="experience_img">
            <img src={experienceImg} alt="" />
          </div>
        </Col>
      </Row>
    </Container>
  </section>
  {/* ====== experience section end ========== */}

   {/* =========== gallery section start ============= */}
   <section>
    <Container>
      <Row>
        <Col lg='12'>
          <Subtitle subtitle={'Gallery'} />
          <h2 className="gallery_title">Visit our customers tour gallery</h2>
        </Col>
        <Col lg='12'>
        <ImgGallery/>
        </Col>
      </Row>
    </Container>
   </section>
    {/* =========== gallery section end ============= */}

    {/* =========== testimonial section start ============= */}
    <section>
      <Container>
        <Row>
          <Col lg='12'>
            <Subtitle subtitle={'Fans Love'} />
            <h2 className="testimonial_title">What our fans says about us</h2>
          </Col>
          <Col lg='12'>
            <Testiminials />
          </Col>
        </Row>
      </Container>
    </section>
    {/* =========== testimonial section end ============= */}
      <Newsletter/>
    </>
  )
}

export default Home
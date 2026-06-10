import React from 'react'
import './footer.css'
import { Col, Container, ListGroup, ListGroupItem, Row} from 'reactstrap'
import {Link} from 'react-router-dom'
//


const quick_links=[
  {
  path:'/home',
  display:'Home'
},
{
  path:'/about',
  display:'About'
},
{
  path:'/tours',
  display:'Tours'
},
];
const quick_links2=[
  {
  path:'/tours',
  display:'Gallery'
},
{
  path:'/login',
  display:'Login'
},
{
  path:'/register',
  display:'Register'
},
]

const Footer = () => {

  const year = new Date().getFullYear()

  return (
    <footer className='footer'>
      <Container>
        <Row>
          <Col lg-3>
            <div className="logo">
            <h2>Wingy</h2>
              <p>Wingy here to help you to book your tour and have a wonderful journey.</p>

              <div className="social_links d-flex align-items-center gap-4">
                <span>
                  <Link to='#'><i class="ri-youtube-line"></i></Link>
                </span>
                <span>
                  <Link to='#'><i class="ri-facebook-circle-line"></i></Link>
                </span>
                <span>
                  <Link to='#'><i class="ri-instagram-line"></i></Link>
                </span>
                <span>
                  <Link to='#'><i class="ri-linkedin-line"></i></Link>
                </span>

              </div>
            </div>
          </Col>
          <Col lg='3'>
            <h5 className='footer_link-title'>Discover</h5>

            <ListGroup className='footer_quick-links'>
              {
                quick_links.map((item,index)=>(
                  <ListGroupItem key={index} className='ps-0 border-0'>
                    <Link to={item.path}>{item.display}</Link>
                  </ListGroupItem>
                ))
              }

            </ListGroup>
          </Col>
          <Col lg='3'>
            <h5 className='footer_link-title'>Quick Links</h5>

            <ListGroup className='footer_quick-links'>
              {
                quick_links2.map((item,index)=>(
                  <ListGroupItem key={index} className='ps-0 border-0'>
                    <Link to={item.path}>{item.display}</Link>
                  </ListGroupItem>
                ))
              }

            </ListGroup>
          </Col>
          <Col lg='3'>
            <h5 className='footer_link-title'>Contact</h5>

            <ListGroup className='footer_quick-links'>

                  <ListGroupItem className='ps-0 border-0 d-flex align-items-center gap-3'>
                    <h6 className='mb-0 d-flex align-items-center gap-2'>
                      <span><i class="ri-map-pin-line"></i></span>
                      Address:
                    </h6>
                    <p className='mb-0'>Kangra, H.P, India</p>
                  </ListGroupItem>

                  <ListGroupItem className='ps-0 border-0 d-flex align-items-center gap-3'>
                    <h6 className='mb-0 d-flex align-items-center gap-2'>
                      <span><i class="ri-mail-line"></i></span>
                      Email:
                    </h6>
                    <p className='mb-0'>sujalsheria001@gmail.com</p>
                  </ListGroupItem>

                  <ListGroupItem className='ps-0 border-0 d-flex align-items-center gap-3'>
                    <h6 className='mb-0 d-flex align-items-center gap-2'>
                      <span><i class="ri-phone-fill"></i></span>
                      Phone:
                    </h6>
                    <p className='mb-0'>9736303333</p>
                  </ListGroupItem>

            </ListGroup>
          </Col>
          <Col lg='12' className='text-center pt-5'>
            <p className="copyright">Copyright {year}, design and develop by Sujal. All rights reserverd.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
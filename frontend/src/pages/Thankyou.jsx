import React from 'react'
import {Container, Row ,Col, Button} from 'reactstrap'
import{Link} from 'react-router-dom'
import '../styles/thank-you.css'
import gpay from '../assets/images/gpay.jpg'

const Thankyou = () => {
  return (
    <section>
        <Container>
            <Row>
                <Col lg='12' className='pt-5 text-center'>
                    <img id='gpay' src={gpay} alt="For Payment" width={300} height={300} />
                    <div className="thank_you">
                        <h1 className="mb-2 mt-3 fw-semibold">Make Your Payment Now</h1>
                        <span><i class="ri-checkbox-circle-line"></i></span>
                        <h3 className="mb-4">Your Tour is Booked.</h3>

                        <Button className="btn primary__btn w-25"><Link to="/home">Back to Home</Link></Button>
                    </div>
                </Col>
            </Row>
        </Container>
    </section>
  )
}

export default Thankyou
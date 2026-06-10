import React from 'react'
import './nwesletter.css'
import { Container, Row, Col } from 'reactstrap'
import maleTourist from '../assets/images/male-tourist.png'

const Newsletter = () => {

    function handleClk(){
        return(
            alert("Subscribed Successfuly")
        )
    }
  return (
    <section className='newsletter'>
        <Container>
            <Row>
                <Col lg='6'>
                    <div className="newsletter_content">
                        <h2>Subscribe now to get useful traveling information.</h2>

                        <div className="newsletter_input">
                            <input type="email" placeholder='Enter your email' />
                            <button className='btn newsletter_btn' onClick={handleClk}>Subscribe</button>
                        </div>
                        <p>Subscribing Wingy provides you more information and help related to your tour booking.</p>
                    </div>
                </Col>
                <Col lg='6'>
                    <div className="newsletter_img">
                        <img src={maleTourist} alt="" />
                    </div>
                </Col>
            </Row>
        </Container>
    </section>
  )
}

export default Newsletter
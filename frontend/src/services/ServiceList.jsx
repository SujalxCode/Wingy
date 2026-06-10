import React from 'react'
import ServiceCard from './ServiceCard'
import { Col } from 'reactstrap'

import weatherImg from '../assets/images/weather.png'
import guideImg from '../assets/images/guide.png'
import customizationImg from '../assets/images/customization.png'

const servicesData =[
    {
        imgUrl:weatherImg,
        title:"Calculate weather",
        desc:"Wingy provides the service where clients can see the weather details."
    },
    {
        imgUrl:guideImg,
        title:"Best Tour Guide",
        desc:"Wingy provides the best guidance to their clients."
    },
    {
        imgUrl:customizationImg,
        title:"Customization",
        desc:"Wingy provides the customization according to the client need."
    },
    
]

const ServiceList = () => {
  return (
    <>
    {servicesData.map((item,index) => (<Col lg='3' md='6' sm='12' className='mb-4' key={index}>
        <ServiceCard item={item} />
        </Col>
    ))}
    </>
  )
}

export default ServiceList
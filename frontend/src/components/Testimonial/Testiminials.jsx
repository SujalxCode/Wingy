import React from 'react'
import Slider from 'react-slick'
import komal from '../../assets/images/komal.jpg'
import vishal from '../../assets/images/vishal.jpg'
import dip from '../../assets/images/dip.jpg'
import pan from '../../assets/images/pan.jpg'
import user from '../../assets/images/user.png'


const Testiminials = () => {

    const settings = {
        dots:true,
        infinite:true,
        autoplay:true,
        speed:1000,
        swipeToSlide:true,
        autoplaySpeed:2000,
        slideToShow:3,

        responsive:[
            {
                breakpoint: 992,
                settings:{
                    slideToShow:2,
                    slideToScroll:1,
                    infinite:true,
                    dots:true,
                },
            },
            {
                breakpoint: 576,
                settings:{
                    slideToShow:1,
                    slideToScroll:1,
                },
            },
        ]
    }


  return (
    <Slider {...settings}>
        <div className="testimonial py-4 px-3">
            <p>Traveling to Tokyo with Wingy was an absolute delight. The blend of ancient traditions and modern innovation was captivating. I'm grateful to Wingy for creating an enriching and unforgettable experience in this beautiful destination.</p>

            <div className="d-flex align-items-center gap-4 mt-3">
                <img src={vishal} className='w-25 h-25 rounded-2' alt="" />
                <div>
                    <h6 className='mb-0 mt-3'> Vishal</h6>
                    <p>Customer</p>
                </div>
            </div>
        </div>
        <div className="testimonial py-4 px-3">
            <p>Wingy made my trip to Paris an absolute dream come true! From the moment I landed, their attention to detail and personalized service exceeded my expectations. I can't wait to book my next adventure with Wingy!.</p>

            <div className="d-flex align-items-center gap-4 mt-3">
                <img src={user} className='w-25 h-25 rounded-2' alt="" />
                <div>
                    <h6 className='mb-0 mt-3'> It's You </h6>
                    <p>Customer</p>
                </div>
            </div>
        </div>
        <div className="testimonial py-4 px-3">
            <p>Exploring Bali with Wingy was a once-in-a-lifetime experience. The knowledgeable guides, breathtaking views, and seamless logistics made this trip truly remarkable.  I highly recommend them to anyone seeking adventure and authenticity in their travels.</p>

            <div className="d-flex align-items-center gap-4 mt-3">
                <img src={dip} className='w-25 h-25 rounded-2' alt="" />
                <div>
                    <h6 className='mb-0 mt-3'>Dipanshu</h6>
                    <p>Customer</p>
                </div>
            </div>
        </div>
        <div className="testimonial py-4 px-3">
            <p>I cannot thank Wingy enough for the incredible trip to Bangkok. I felt like I was living in a postcard-perfect paradise. Wingy's expertise and attention to detail made this trip . I'm already planning my next getaway with them!"</p>

            <div className="d-flex align-items-center gap-4 mt-3">
                <img src={pan} className='w-25 h-25 rounded-2' alt="" />
                <div>
                    <h6 className='mb-0 mt-3'> Pankhal</h6>
                    <p>Customer</p>
                </div>
            </div>
        </div>
    </Slider>
  )
}

export default Testiminials
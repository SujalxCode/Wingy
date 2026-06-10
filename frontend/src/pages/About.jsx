import React, {useEffect} from "react";
import '../styles/about.css'
import Newsletter from "../shared/Newsletter";
import CommonSection from "../shared/CommonSection";

const About = ()=> {

    useEffect(()=>{
        window.scrollTo(0,0)
      },[])

    return(
        <>
        
        <CommonSection title={"About Us"} />
        <div className="main">
        <h2>Our Story</h2>
        <p>WINGY was born out of a shared love for discovery and a desire to make travel accessible to everyone. Our founders, including Sujal, seasoned globetrotters themselves, recognized the transformative power of travel and sought to share this joy with the world. With a commitment to innovation and a deep understanding of traveler needs, WINGY was established as a platform to connect individuals with extraordinary destinations, cultures, and experiences.</p>

        <h2>What We Do</h2>
        <p> At WINGY, we're more than just a travel website. We're your trusted companion on the journey of a lifetime. Whether you're dreaming of scaling majestic peaks, wandering through ancient cities, or lounging on sun-kissed beaches, we've got you covered. From meticulously curated itineraries to personalized recommendations, we strive to tailor every aspect of your trip to your unique preferences and interests.</p>

        <h2>Our Mission</h2>
        <p>Our mission at WINGY is simple: to ignite wanderlust and empower exploration. We're here to inspire you to step out of your comfort zone, embrace new perspectives, and create lasting memories that transcend borders. Through our unwavering commitment to excellence, integrity, and sustainability, we aim to redefine the way you experience the world.</p>

        <h2>Join Us</h2>
        <p>Ready to embark on your next adventure? Join the WINGY community today and let us help you turn your travel dreams into reality. Whether you're a seasoned explorer or a first-time traveler, we're here to make every step of your journey unforgettable.
        </p>
        </div>
        

        <Newsletter/>
        </>
    )

}
export default About
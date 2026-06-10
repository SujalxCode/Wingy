import React, {useEffect, useState} from "react";
import '../styles/contact.css'
import CommonSection from "../shared/CommonSection";
import Newsletter from "../shared/Newsletter";

const Contact = ()=> {

    useEffect(()=>{
        window.scrollTo(0,0)
      },[])
      
      const [name, setName] = useState('');
      const [email, setEmail] = useState('');
      const [message, setMessage] = useState('');
    
      // Function to handle form submission
      const handleSubmit = (e) => {
        e.preventDefault();
        // Here you can add code to handle form submission, like sending data to a server or displaying a success message
        alert('Form submitted:', { name, email, message });
        // Clear form fields after submission
        setName('');
        setEmail('');
        setMessage('');

      };
    
      return (
        <>
        <CommonSection title={'Contact Us'}/>
        <div className="full">
        <p className="txt">Wingy provides 24/7 support, just contact us and we will guide you.</p>
        <div className="contact">
          <h2>Fill up the below form and get in touch with us</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name:</label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message:</label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              ></textarea>
            </div>
            <button type="submit">Submit</button>
          </form>
        </div>
        </div>
        <Newsletter/>
        </>
      );
    };
export default Contact
import "./style/Contact.css";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact-overlay">
        <h2>Contact   <span> IronFit Elite </span> </h2>
        <p> Have question or want to jion? Let's get in touch.</p>
        
          <form className="contact-form"> 
            <div className="input-form">
              <input type="name" placeholder="Your Name" required></input>
            <input type="email" placeholder="Your Email" required></input>
            
            </div>
            <textarea placeholder="Your Message" required></textarea>
            <button type="submit" className="contact-btn">Send Message</button>
            
          </form>
          
        </div>
    
    </section>
  )
};

export default Contact;
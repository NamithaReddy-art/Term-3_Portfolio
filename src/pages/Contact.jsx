function Contact() {
  return (
    <div className="contact-page">

      <h1>Contact Me</h1>

      <div className="contact-box">

        <input type="text" placeholder="Enter Name" />

        <input type="email" placeholder="Enter Email" />

        <textarea rows="5" placeholder="Enter Message"></textarea>

        <button>Send</button>

      </div>

    </div>
  );
}

export default Contact;
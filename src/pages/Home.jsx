import profile from "../assets/profile.jpg";

function Home() {
  return (
    <section className="about-section">

      <div className="text-box">
        <h2>About Me</h2>

        <p>
          Hi, my name is <b>B. Namitha Reddy</b>.
          I am a <b>Computer Science and Engineering</b> student.
        </p>

        <p>
          I am passionate about web development and enjoy creating websites
          using HTML, CSS, JavaScript, and React.
        </p>
      </div>

      <div className="image-box">
        <img
          src={profile}
          alt="Profile"
          className="profile"
        />
      </div>

    </section>
  );
}

export default Home;
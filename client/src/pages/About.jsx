import React from "react";
import Analytics from "../components/Analytics";
import { useAuth } from "../store/auth";
const About = () => {
  const { user } = useAuth();
  return (
    <>
      <section className="about-section">
        <div className="about-container grid grid-two-cols">
          <div className="about-content">
            <p>
              Welcome,{" "}
              {user ? `${user.username} to our website` : `to our website`}
            </p>
            <h1>Why Choose Us?</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore,
              sapiente. Itaque commodi temporibus molestiae. Nemo a officia est
              unde beatae.
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore,
              sapiente. Itaque commodi temporibus molestiae. Nemo a officia est
              unde beatae.
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore,
              sapiente. Itaque commodi temporibus molestiae. Nemo a officia est
              unde beatae.
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore,
              sapiente. Itaque commodi temporibus molestiae. Nemo a officia est
              unde beatae.
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore,
              sapiente. Itaque commodi temporibus molestiae. Nemo a officia est
              unde beatae.
            </p>
          </div>
          <div className="about-image">
            <img src="/images/about.png" alt="" width="400" height="500" />
          </div>
          <div className="about-btn btn btn-group">
            <a href="/contact">
              <button className="btn">connect now</button>
            </a>
            <a href="/services">
              <button className="btn secondary-btn">learn more</button>
            </a>
          </div>
        </div>
        <Analytics />
      </section>
    </>
  );
};

export default About;

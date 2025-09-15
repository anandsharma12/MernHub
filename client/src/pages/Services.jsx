import React from "react";
import { useAuth } from "../store/auth";

const Services = () => {
  const { services } = useAuth();
  return (
    <section className="services-section">
      <h2 className="services-heading">Our Services</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <img
              src="/images/design.png"
              alt={service.title}
              className="service-img"
            />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <div className="service-footer">
              <span className="price">{service.price}</span>
              <span className="provider">By {service.provider}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;

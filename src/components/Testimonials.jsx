import React from 'react';
import emily from "../assets/images/testimonials/image-emily.jpg";
import thomas from "../assets/images/testimonials/image-thomas.jpg";
import jennie from "../assets/images/testimonials/image-jennie.jpg";

const Testimonials = () => {
  return (
    <section className="testimonials">
        <div className="container">
            <h2>Client testimonials</h2>
            <div className="testimonial-grid">
                <div className="testimonial">
                    <img src={emily} alt="Emily R." className="testimonial-avatar" />
                    <p>We put our trust in Sunnyside and they delivered, making sure our needs were met and deadlines were always hit.</p>
                    <h4>Emily R.</h4>
                    <span>Marketing Director</span>
                </div>
                <div className="testimonial">
                    <img src={thomas} alt="Thomas S." className="testimonial-avatar" />
                    <p>Sunnyside's enthusiasm coupled with their keen interest in our brand's success made it a satisfying and enjoyable experience.</p>
                    <h4>Thomas S.</h4>
                    <span>Chief Operating Officer</span>
                </div>
                <div className="testimonial">
                    <img src={jennie} alt="Jennie F." className="testimonial-avatar" />
                    <p>Incredible end result! Our sales increased over 400% when we worked with Sunnyside. Highly recommended!</p>
                    <h4>Jennie F.</h4>
                    <span>Business Owner</span>
                </div>
            </div>
        </div>
    </section>
  );
};

export default Testimonials;
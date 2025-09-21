// import React from "react";
// import './Services.css';

// export default function Services() {
//   return (
//     <div className="container">
//       <h1>Our Services</h1>
//       <div className="services">
//           <h2>Web Design</h2>
//           <p>🔹 “We build stunning, responsive websites that load fast, rank high, and deliver results.”</p>
//              <p> 🔹 “From sleek design to seamless user experience, we create websites that grow your business.”</p>
//              <p> 🔹 “Our websites combine modern design, mobile optimization, and smart SEO for maximum impact.”</p>
//         </div>
//         <div className="service-card">
//           <h2>Chatbots</h2>
//           {/* <p>Enhance your customer support with intelligent AI-powered chatbots. Our solutions provide instant answers, automate routine tasks, and deliver personalized experiences—available 24/7 for your users</p> */}
//           <p>Instant & Accurate – Quick responses to customer questions in real time.</p>

//             <p>Always Available – 24/7 support without extra staffing.</p>

//           <p>Automated & Efficient – Handle FAQs, bookings, and routine tasks with ease.</p>
//         </div>
//         <div className="service-card">
//           <h2>UI/UX</h2>
//           {/* <p>We design intuitive and engaging interfaces for web and mobile apps. Our user-centric approach ensures every interaction is smooth, enjoyable, and tailored to your brand, boosting satisfaction and loyalty.</p> */}
//         <p>Intuitive & Engaging – Interfaces designed for smooth, enjoyable user experiences.</p>

//         <p>User-Centric – Every element crafted with your audience’s needs in mind.</p>

//         <p>Consistent Branding – Designs tailored to reflect your unique identity.</p>
//         </div>
//       </div>
//   );
// }


import React from "react";
import './Services.css';

export default function Services() {
  return (
    <section className="services-section">
      <h1>Our Services</h1>
      <div className="services-container">
        {/* Web Design */}
        <div className="service-card">
          <h2>Web Design</h2>
          <p>🔹 We build stunning, responsive websites that load fast, rank high, and deliver results.</p>
          <p>🔹 From sleek design to seamless user experience, we create websites that grow your business.</p>
          <p>🔹 Our websites combine modern design, mobile optimization, and smart SEO for maximum impact.</p>
        </div>

        {/* Chatbots */}
        <div className="service-card">
          <h2>Chatbots</h2>
          <p>🔹 Instant & Accurate – Quick responses to customer questions in real time.</p>
          <p>🔹 Always Available – 24/7 support without extra staffing.</p>
          <p>🔹 Automated & Efficient – Handle FAQs, bookings, and routine tasks with ease.</p>
        </div>

        {/* UI/UX */}
        <div className="service-card">
          <h2>UI/UX</h2>
          <p>🔹 Intuitive & Engaging – Interfaces designed for smooth, enjoyable user experiences.</p>
          <p>🔹 User-Centric – Every element crafted with your audience’s needs in mind.</p>
          <p>🔹 Consistent Branding – Designs tailored to reflect your unique identity.</p>
        </div>
      </div>
    </section>
  );
}

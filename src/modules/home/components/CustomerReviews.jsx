// ============================================================================
// NavTech Solutions — Customer Reviews Section
// Auto-moving horizontal carousel of text-based testimonials.
// No photographs. No company logos. Text-only cards with star ratings.
// ============================================================================

import React, { useRef } from 'react';
import { Star } from 'lucide-react';
import './CustomerReviews.css';

const reviewsData = [
  {
    id: 1,
    stars: 5,
    quote: "NavTech's AIS 140 GPS devices have transformed how we manage our logistics fleet. The real-time tracking accuracy is outstanding — well within sub-meter precision even on highway stretches.",
    name: "Rajesh Kulkarni",
    designation: "Fleet Operations Head",
    company: "Pan-India Freight Services"
  },
  {
    id: 2,
    stars: 5,
    quote: "The school bus tracking solution gave us complete peace of mind. Parents can now see exactly where the bus is, and the panic button system has already proven invaluable during one emergency.",
    name: "Priya Sharma",
    designation: "Transport Manager",
    company: "Delhi Public School Group"
  },
  {
    id: 3,
    stars: 5,
    quote: "We deployed NavTech's fuel sensor solution across our tanker fleet and reduced fuel pilferage by over 23% within the first quarter. The ROI was faster than we anticipated.",
    name: "Suresh Patel",
    designation: "Director — Supply Chain",
    company: "Gujarat Oil & Gas Carriers"
  },
  {
    id: 4,
    stars: 5,
    quote: "Our municipal waste collection efficiency improved significantly after implementing NavTech's route optimization and bin RFID tracking. Collection time reduced by 30% across zones.",
    name: "Anand Deshmukh",
    designation: "Deputy Municipal Commissioner",
    company: "Smart City Infrastructure Board"
  },
  {
    id: 5,
    stars: 5,
    quote: "The construction equipment tracking has helped us eliminate unauthorized equipment usage and idle time. Engine load diagnostics are extremely accurate and the support team is very responsive.",
    name: "Vikas Nair",
    designation: "Site Operations Director",
    company: "Maharashtra Infrastructure Projects"
  },
  {
    id: 6,
    stars: 5,
    quote: "Switching to NavTech's BHARAT101 devices was seamless. The hardware is AIS 140 certified, the platform is intuitive, and the data depth is exactly what our enterprise needs.",
    name: "Amitabh Rajan",
    designation: "Head of Technology",
    company: "National Express Logistics"
  },
  {
    id: 7,
    stars: 4,
    quote: "We use NavTech's ambulance tracking solution for our hospital network fleet. Patient safety has visibly improved with live route monitoring and the driver behaviour analytics module.",
    name: "Dr. Meenakshi Iyer",
    designation: "Head of Hospital Services",
    company: "Pan-India Healthcare Group"
  },
  {
    id: 8,
    stars: 5,
    quote: "NavTech's public transport tracking helped our MSRTC-affiliated routes reduce bus bunching by over 40%. The system integrates seamlessly with our existing dispatch infrastructure.",
    name: "Girish Bhosale",
    designation: "Regional Transport Officer",
    company: "State Road Transport Corporation"
  }
];

// Duplicate for seamless infinite loop
const carouselItems = [...reviewsData, ...reviewsData];

const StarRating = ({ count }) => (
  <div className="rev-stars">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        size={14}
        className={i < count ? 'star-filled' : 'star-empty'}
      />
    ))}
  </div>
);

const CustomerReviews = () => {
  const trackRef = useRef(null);

  const handleMouseEnter = () => {
    if (trackRef.current) trackRef.current.style.animationPlayState = 'paused';
  };

  const handleMouseLeave = () => {
    if (trackRef.current) trackRef.current.style.animationPlayState = 'running';
  };

  return (
    <section className="reviews-section" id="customer-reviews">
      <div className="rev-bg-deco">
        <div className="rev-bg-blob-1"></div>
        <div className="rev-bg-blob-2"></div>
      </div>

      <div className="container">
        <div className="rev-header">
          <span className="section-label-badge">Customer Reviews</span>
          <h2 className="rev-title">
            Trusted by Fleet Operators <span className="text-gradient">Across India</span>
          </h2>
          <p className="rev-subtitle">
            Thousands of fleet managers, municipal authorities, and enterprise logistics teams
            rely on NavTech Solutions every day for mission-critical vehicle tracking.
          </p>
        </div>
      </div>

      {/* Carousel viewport */}
      <div
        className="rev-carousel-viewport"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="rev-carousel-track" ref={trackRef}>
          {carouselItems.map((review, index) => (
            <div key={`${review.id}-${index}`} className="rev-card">
              {/* Large decorative quote mark */}
              <div className="rev-quote-mark">"</div>

              {/* Star rating */}
              <StarRating count={review.stars} />

              {/* Review text */}
              <p className="rev-text">{review.quote}</p>

              {/* Reviewer details */}
              <div className="rev-author">
                <div className="rev-author-avatar">
                  {review.name.charAt(0)}
                </div>
                <div className="rev-author-info">
                  <span className="rev-author-name">{review.name}</span>
                  <span className="rev-author-role">{review.designation}</span>
                  <span className="rev-author-company">{review.company}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edge fade masks */}
      <div className="rev-fade-left"></div>
      <div className="rev-fade-right"></div>
    </section>
  );
};

export default CustomerReviews;

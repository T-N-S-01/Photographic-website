import React from 'react';
import './WhatsAppButton.scss';

const WhatsAppButton = () => {
  const phoneNumber = '1234567890';
  const message = 'Hello! I would like to inquire about your photography services.';

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <button className="whatsapp-button" onClick={handleClick}>
      <span className="whatsapp-icon" aria-hidden="true">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
        />
      </span>
      {/* <span className="whatsapp-text">Chat on WhatsApp</span> */}
    </button>
  );
};

export default WhatsAppButton;
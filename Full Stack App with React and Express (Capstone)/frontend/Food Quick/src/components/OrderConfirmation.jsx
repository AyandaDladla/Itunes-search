import React from "react";

const OrderConfirmation = ({ orderNumber, onBackToMenu }) => {
  return (
    <div className="order-confirmation">
      <div className="success-message">
        <h2>Order Confirmed!</h2>
        <div className="order-details">
          <p>
            Your order number is: <strong>#{orderNumber}</strong>
          </p>
          <p>Thank you for choosing Food Quick!</p>
          <p>Your order is being prepared and will be delivered soon.</p>
        </div>
        <button onClick={onBackToMenu} className="back-to-menu-btn">
          Order Again
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmation;

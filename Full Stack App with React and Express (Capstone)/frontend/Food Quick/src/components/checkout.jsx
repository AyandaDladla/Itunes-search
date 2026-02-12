import React, { useState } from "react";
import axios from "axios";
import { useAppContext } from "./AppContext";

const Checkout = ({ onBackToMenu, onOrderComplete }) => {
  const { cart, getCartTotal, clearCart } = useAppContext();
  const [isProcessing, setIsProcessing] = useState(false);
  const [customerDetails, setCustomerDetails] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    suburb: "",
    specialInstructions: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckout = async () => {
    // Validate customer details
    if (
      !customerDetails.name ||
      !customerDetails.email ||
      !customerDetails.phone ||
      !customerDetails.address
    ) {
      alert("Please fill in all required customer details.");
      return;
    }

    setIsProcessing(true);

    try {
      // Prepare order data
      const orderData = {
        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          store: item.store,
          location: item.location,
        })),
        total: getCartTotal(),
        customerName: customerDetails.name,
        customerEmail: customerDetails.email,
        customerPhone: customerDetails.phone,
        deliveryAddress: {
          street: customerDetails.address,
          suburb: customerDetails.suburb,
        },
        specialInstructions: customerDetails.specialInstructions,
        userId: 1,
        deliveryLocation: cart.length > 0 ? cart[0].location : null,
      };

      // Call backend API to create order
      const response = await axios.post(
        "http://localhost:7050/api/orders",
        orderData
      );

      if (response.data.success) {
        const order = response.data.data;
        console.log("Order created successfully:", order);
        console.log("Assigned driver:", order.assignedDriver);

        if (order.invoiceGenerated) {
          console.log("Invoice generated:", order.invoiceFileName);
        }

        // Clear cart and show success
        clearCart();
        onOrderComplete(order.orderNumber);
      } else {
        throw new Error(response.data.error || "Failed to create order");
      }
    } catch (error) {
      console.error("Error creating order:", error);
      alert("Failed to place order. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-wrapper">
        <h2>Your Cart is Empty</h2>
        <button onClick={onBackToMenu}>Back to Menu</button>
      </div>
    );
  }

  return (
    <div className="checkout-wrapper">
      <h2>Checkout</h2>
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="item-details">
              <h4>{item.name}</h4>
              <p>
                {item.store} - {item.location}
              </p>
              <p>
                R{item.price.toFixed(2)} × {item.quantity}
              </p>
            </div>
            <div className="item-total">
              R{(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <div className="customer-details">
        <h3>Customer Details</h3>
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={customerDetails.name}
            onChange={handleInputChange}
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={customerDetails.email}
            onChange={handleInputChange}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={customerDetails.phone}
            onChange={handleInputChange}
            placeholder="123 456 7890"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="address">Street Address *</label>
          <input
            type="text"
            id="address"
            name="address"
            value={customerDetails.address}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="suburb">Suburb</label>
          <input
            type="text"
            id="suburb"
            name="suburb"
            value={customerDetails.suburb}
            onChange={handleInputChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="specialInstructions">Special Instructions</label>
          <textarea
            id="specialInstructions"
            name="specialInstructions"
            value={customerDetails.specialInstructions}
            onChange={handleInputChange}
            placeholder="e.g, extra tomato base on the Pepperoni pizza"
            rows="3"
          />
        </div>
      </div>

      <div className="cart-summary">
        <div className="total">
          <h3>Total: R{getCartTotal().toFixed(2)}</h3>
        </div>

        <div className="checkout-actions">
          <button onClick={onBackToMenu} disabled={isProcessing}>
            Back to Menu
          </button>
          <button
            onClick={handleCheckout}
            disabled={isProcessing}
            className="checkout-btn"
          >
            {isProcessing ? "Processing..." : "Place Order"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

import { useState } from "react";
import { useFormik } from "formik";
import axios from "axios";

const validate = (values) => {
  const errors = {};

  // Customer Name
  if (!values.customerName) {
    errors.customerName = "Required";
  } else if (values.customerName.length > 50) {
    errors.customerName = "Must be 50 characters or less";
  }

  // Contact Number
  if (!values.contactNumber) {
    errors.contactNumber = "Required";
  } else if (!/^\d{10}$/.test(values.contactNumber)) {
    errors.contactNumber = "Must be a valid 10-digit phone number";
  }

  // Address
  if (!values.address) {
    errors.address = "Required";
  } else if (values.address.length > 100) {
    errors.address = "Must be 100 characters or less";
  }

  // Location (City)
  if (!values.location) {
    errors.location = "Required";
  }

  // Email: required, valid format
  if (!values.email) {
    errors.email = "Required";
  } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
    errors.email = "Invalid email address";
  }

  // Password: required
  if (!values.password) {
    errors.password = "Required";
  } else if (
    !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(values.password)
  ) {
    errors.password =
      "Password must be 8+ chars, include upper/lowercase, a number, and a special character";
  }

  // Confirm Password: required, must match password
  if (!values.confirmPassword) {
    errors.confirmPassword = "Required";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match";
  }

  return errors;
};

const RegistrationForm = ({ onRegister, onBackToLogin }) => {
  const formik = useFormik({
    initialValues: {
      customerName: "",
      contactNumber: "",
      address: "",
      location: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validate,
    onSubmit: async (values, { setSubmitting, resetForm, setErrors }) => {
      try {
        // Send all required fields to backend
        await axios.post("http://localhost:7050/api/register", {
          customerName: values.customerName,
          contactNumber: values.contactNumber,
          address: values.address,
          location: values.location,
          email: values.email,
          password: values.password,
        });
        if (typeof onRegister === "function") {
          onRegister(values);
        }
        resetForm();
      } catch (error) {
        if (
          error.response &&
          error.response.data &&
          error.response.data.error
        ) {
          setErrors({ email: error.response.data.error });
        }
      }
      setSubmitting(false);
    },
  });

  return (
    <div className="registration-wrapper">
      <h2>Food Quick - Register</h2>
      <form className="registration-form" onSubmit={formik.handleSubmit}>
        <label htmlFor="customerName">Customer Name</label>
        <input
          id="customerName"
          name="customerName"
          type="text"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.customerName}
        />
        {formik.touched.customerName && formik.errors.customerName ? (
          <div>{formik.errors.customerName}</div>
        ) : null}

        <label htmlFor="contactNumber">Contact Number</label>
        <input
          id="contactNumber"
          name="contactNumber"
          type="tel"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.contactNumber}
        />
        {formik.touched.contactNumber && formik.errors.contactNumber ? (
          <div>{formik.errors.contactNumber}</div>
        ) : null}

        <label htmlFor="address">Address</label>
        <textarea
          id="address"
          name="address"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.address}
        />
        {formik.touched.address && formik.errors.address ? (
          <div>{formik.errors.address}</div>
        ) : null}

        <label htmlFor="location">Location (City)</label>
        <select
          id="location"
          name="location"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.location}
        >
          <option value="">Select a city</option>
          <option value="Cape Town">Cape Town</option>
          <option value="Johannesburg">Johannesburg</option>
          <option value="Durban">Durban</option>
        </select>
        {formik.touched.location && formik.errors.location ? (
          <div>{formik.errors.location}</div>
        ) : null}

        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
        />
        {formik.touched.email && formik.errors.email ? (
          <div>{formik.errors.email}</div>
        ) : null}

        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.password}
        />
        {formik.touched.password && formik.errors.password ? (
          <div>{formik.errors.password}</div>
        ) : null}

        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.confirmPassword}
        />
        {formik.touched.confirmPassword && formik.errors.confirmPassword ? (
          <div>{formik.errors.confirmPassword}</div>
        ) : null}

        <button type="submit">Register</button>
        <button type="button" onClick={onBackToLogin}>
          Back to Login
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;

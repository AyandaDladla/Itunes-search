import { useFormik } from "formik";
import { useAppContext } from "./AppContext";
import axios from "axios";

const validate = (values) => {
  const errors = {};

  if (!values.email) {
    errors.email = "Required";
  } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)) {
    errors.email = "Invalid email address";
  }

  if (!values.password) {
    errors.password = "Required";
  } else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  }

  return errors;
};

const SignupForm = ({ onLogin, onShowRegister, registeredUser }) => {
  const { setUser } = useAppContext();
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validate,
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      try {
        const response = await axios.post("http://localhost:7050/api/login", {
          email: values.email,
          password: values.password,
        });
        // Save the token
        localStorage.setItem("token", response.data.token);
        setUser(response.data.user);
        if (typeof onLogin === "function") {
          onLogin(response.data.user);
        }
      } catch (error) {
        setErrors({
          email: "Invalid email or password",
          password: "Invalid email or password",
        });
      }
      setSubmitting(false);
    },
  });

  return (
    <>
      <div className="Header">
        <h1>Food Quick</h1>
        <p>Order your favorite food from top restaurants</p>
      </div>
      <div className="login-wrapper">
        <form className="login-form" onSubmit={formik.handleSubmit}>
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
          />
          {formik.errors.email ? <div>{formik.errors.email}</div> : null}

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
          />
          {formik.errors.password ? <div>{formik.errors.password}</div> : null}

          <button type="submit">Login</button>
          <button type="button" onClick={onShowRegister}>
            Register
          </button>
        </form>
      </div>
    </>
  );
};

export default SignupForm;

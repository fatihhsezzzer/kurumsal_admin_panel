import React from "react";

export default function Login() {
  return (
    <div className="auth-wrapper">
      <div className="row">
        {/* Left Side Info */}
        <div className="col-xl-6 col-lg-6 order-lg-1">
          <div className="auth-info text-center">
            <div className="mb-5 mx-auto col-xxl-6">
              <div className="brand-logo mb-3">
                {/* Logo SVG */}
                <svg
                  className="logo-abbr"
                  width="39"
                  height="23"
                  viewBox="0 0 39 23"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Path codes burada */}
                </svg>
                <svg
                  className="brand-title"
                  width="47"
                  height="16"
                  viewBox="0 0 47 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Path codes burada */}
                </svg>
              </div>
              <p className="info-text">
                The CRM dashboard visualizes customer-related metrics and trends
                over time, providing valuable insights for better
                decision-making.
              </p>
            </div>
            <div className="auth-media">
              <img
                className="w-100 img-fluid"
                src="assets/images/login.png"
                alt="login"
              />
            </div>
          </div>
        </div>

        {/* Right Side Form */}
        <div className="col-xl-6 col-lg-6 mx-auto align-self-center">
          <div className="auth-form">
            <div className="text-center mb-4">
              <h3 className="mb-0">Sign In</h3>
              <p className="mb-0">Log in to continue your journey!</p>
            </div>
            <form action="#">
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control form-control-lg"
                  placeholder="hello@example.com"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <div className="position-relative">
                  <input
                    type="password"
                    autoComplete="current-password"
                    className="form-control form-control-lg dz-password"
                    placeholder="Enter your password"
                  />
                  <span className="show-pass position-absolute top-50 end-0 me-2 translate-middle">
                    <span className="show">
                      <i className="fa fa-eye-slash"></i>
                    </span>
                    <span className="hide">
                      <i className="fa fa-eye"></i>
                    </span>
                  </span>
                </div>
              </div>
              <div className="d-flex gap-2 flex-wrap justify-content-between mb-4 mb-lg-5">
                <div className="form-check custom-checkbox mb-0">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="customCheckBox1"
                    required
                  />
                  <label className="form-check-label" htmlFor="customCheckBox1">
                    Remember me
                  </label>
                </div>
                <a
                  href="page-forgot-password.html"
                  className="btn-link text-primary"
                >
                  Forgot Password?
                </a>
              </div>
              <div className="text-center mb-4">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100 mb-3"
                >
                  Sign In
                </button>
              </div>
              <div className="text-center border-bottom border-grey position-relative my-3">
                <span className="small bg-light position-absolute top-50 start-50 translate-middle px-2 ">
                  Or continue with
                </span>
              </div>
              <div className="d-flex align-self-center justify-content-center gap-2 py-3">
                <a
                  target="_blank"
                  rel="noreferrer"
                  href="https://www.facebook.com/"
                  className="btn btn-sm btn-facebook btn-square rounded-circle"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  target="_blank"
                  rel="noreferrer"
                  href="https://twitter.com/"
                  className="btn btn-sm btn-twitter btn-square rounded-circle"
                >
                  <i className="fab fa-x-twitter"></i>
                </a>
                <a
                  target="_blank"
                  rel="noreferrer"
                  href="https://www.linkedin.com/"
                  className="btn btn-sm btn-linkedin btn-square rounded-circle"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
              <p className="text-center">
                Not registered?{" "}
                <a className="btn-link text-primary" href="page-register.html">
                  Register
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

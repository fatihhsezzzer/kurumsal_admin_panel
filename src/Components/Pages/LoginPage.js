import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../api/auth";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();
  const [mail, setMail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const data = await login(mail, password);

      if (data?.token) {
        authLogin(data); // AuthContext üzerinden login işlemini yap
        navigate("/", { replace: true });
      }
    } catch (err) {
      setError("Kullanıcı adı veya şifre hatalı!");
      console.error("Login hatası:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="accountbg"></div>
      <div className="wrapper-page">
        <div className="card">
          <div className="card-body">
            <h3 className="text-center mt-0 mb-4">
              <a href="/" className="logo logo-admin">
                <img
                  src="assets/images/softana-logo.png"
                  height="24"
                  alt="logo"
                />
              </a>
            </h3>
            <div className="p-3">
              <form className="form-horizontal mt-4" onSubmit={handleSubmit}>
                <div className="form-group row">
                  <div className="col-12">
                    <input
                      className="form-control"
                      placeholder="Email"
                      value={mail}
                      onChange={(e) => setMail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group row">
                  <div className="col-12">
                    <input
                      className="form-control"
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {error && (
                  <div className="alert alert-danger text-center">{error}</div>
                )}

                <div className="form-group text-center row mt-4">
                  <div className="col-12">
                    <button
                      className="btn btn-danger btn-block waves-effect waves-light"
                      type="submit"
                      disabled={loading}
                    >
                      {loading ? "Loading..." : "Log In"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

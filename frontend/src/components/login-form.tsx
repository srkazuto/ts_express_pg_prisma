import { useState } from "react";
import * as UI from "../library/primereact"; // tu barril de PrimeReact
import { LoginUser } from "../services/userServices";
import type { Login } from "../types/LoginTypes";
import { useNavigate } from "react-router-dom";
import '../css/PagesStyles/Login.css';

export default function LoginForm() {
  const [loginData, setLoginData] = useState<Login>({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError(null);
    setLoading(true);

    try {
      const response = await LoginUser(loginData);

      if ((response as any).message && !(response as any).user) {
        setError((response as any).message);
        setLoading(false);
        return;
      }

      const user = (response as any).user || response;
      localStorage.setItem("user", JSON.stringify(user));

      setTimeout(() => {
        setLoading(false);
        navigate("/dashboard");
      }, 1000);

    } catch (err: any) {
      setError(err.message || "Error desconocido al iniciar sesión");
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <h1>Loading...</h1>
      </div>
    );
  }

  return (
    <div className="form-login-container">
      <div className="login-form">
        <h1>Login</h1>
        {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

        <UI.FloatLabel>
          <UI.InputText
            id="email"
            value={loginData.email}
            onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
            className="p-inputtext-lg"
          />
          <label htmlFor="email">Email</label>
        </UI.FloatLabel>

        <UI.FloatLabel>
          <UI.Password
            id="password"
            value={loginData.password}
            style={{width:'100%'}}
            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
            feedback={false}
            className="p-password-lg"
          />
          <label htmlFor="password">Password</label>
        </UI.FloatLabel>

        <UI.Button
          label="Login"
          onClick={handleLogin}
          className="p-button-login p-mt-4"
        />
      </div>
    </div>
  );
}

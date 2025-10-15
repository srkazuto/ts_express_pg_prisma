import { useState } from "react";
import * as P from "../library/primereact";
import "../css/PagesStyles/Contact.css";
import { LoginUser } from "../services/userServices";
import type { Login } from "../types/LoginTypes";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [loginData, setLoginData] = useState<Login>({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await LoginUser(loginData);

      if ((response as any).message) {
        setError((response as any).message);
        return;
      }

      const user = (response as any).user || response;
      if (!user) {
        setError("No se pudo obtener el usuario");
        return;
      }

      localStorage.setItem("user", JSON.stringify(user));

      navigate("/dashboard"); // ✅ redirige al dashboard

    } catch (err: any) {
      setError(err.message || "Error desconocido al iniciar sesión");
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h1>Login</h1>
        {error && <p style={{ color: "red" }}>{error}</p>}

        <P.FloatLabel>
          <P.InputText
            id="email"
            value={loginData.email}
            onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
            style={{ width: "100%" }}
          />
          <label htmlFor="email">Email</label>
        </P.FloatLabel>

        <P.FloatLabel>
          <P.Password
            id="password"
            value={loginData.password}
            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
            style={{ width: "100%" }}
          />
          <label htmlFor="password">Password</label>
        </P.FloatLabel>

        <P.Button
          label="Login"
          onClick={handleLogin}
          className="p-mt-3"
          style={{ width: "100%" }}
        />
      </div>
    </div>
  );
}

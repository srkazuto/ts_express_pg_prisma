import { Link, useNavigate, useLocation } from "react-router-dom";
import * as UI from "../library/primereact";
import { confirmLogout } from "../utils/alerts/alerts";
import "../css/PagesStyles/navbar.css";

export default function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = localStorage.getItem("user");

  const handleLogout = async () => {
    const confirm = await confirmLogout();
    if (confirm) {
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  return (
    <nav className="nav-container">
      <div className="nav-left">
        {user && (
          <>
            <Link className="nav-link" to="/dashboard">My Dashboard</Link>
            <Link className="nav-link" to="/products">My Products</Link>
          </>
        )}
        {!user && location.pathname !== "/login" && (
          <Link className="nav-link" to="/login">Login</Link>
        )}
      </div>

      {user && (
        <div className="nav-right">
          <UI.Button
            label="Logout"
            icon="pi pi-sign-out"
            className="p-button-danger p-button-sm"
            style={{ width: '100%' }}
            onClick={handleLogout}
          />
        </div>
      )}
    </nav>
  );
}

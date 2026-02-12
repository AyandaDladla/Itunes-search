import { useAppContext } from "../components/AppContext";

export default function NavBar({ onViewChange, currentView }) {
  const { cart, getCartTotal } = useAppContext();

  return (
    <div className="navbar">
      <nav>
        <div className="nav-brand">
          <h2>Food Quick</h2>
        </div>
        <ul className="nav-links">
          <li>
            <button
              onClick={() => onViewChange("menu")}
              className={`nav-btn ${currentView === "menu" ? "active" : ""}`}
            >
              Menu
            </button>
          </li>
          <li>
            <button
              onClick={() => onViewChange("checkout")}
              className={`nav-btn ${
                currentView === "checkout" ? "active" : ""
              }`}
              disabled={cart.length === 0}
            >
              Cart ({cart.length})
            </button>
          </li>
          <li className="cart-total">R{getCartTotal().toFixed(2)}</li>
        </ul>
      </nav>
    </div>
  );
}

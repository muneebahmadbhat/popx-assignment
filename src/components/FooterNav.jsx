import { Home, ArrowLeft, ArrowRight } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const order = ["/", "/login", "/create-account", "/home"];

export default function FooterNav() {
  const nav = useNavigate();
  const loc = useLocation();
  const idx = order.indexOf(loc.pathname);
  const goPrev = () => {
    if (idx > 0) nav(order[idx - 1]);
  };
  const goNext = () => {
    if (idx < order.length - 1) nav(order[idx + 1]);
  };
  const goHome = () => nav("/");

  return (
    <div className="footer-nav">
      <button
        className={"icon-btn footer-button" + (idx <= 0 ? " disabled" : "")}
        onClick={goHome}
        aria-label="Home"
      >
        <Home size={18} />
      </button>

      <button
        className={"icon-btn footer-button" + (idx <= 0 ? " disabled" : "")}
        onClick={goPrev}
        aria-label="Previous"
      >
        <ArrowLeft size={18} />
      </button>

      <div className="page-counter">
        {idx + 1} of {order.length}
      </div>

      <button
        className={
          "icon-btn footer-button" +
          (idx >= order.length - 1 ? " disabled" : "")
        }
        onClick={goNext}
        aria-label="Next"
      >
        <ArrowRight size={18} />
      </button>
    </div>
  );
}

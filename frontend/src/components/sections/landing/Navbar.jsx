import { Link,   useNavigate } from "react-router-dom";
import { navbarData } from "../../../data/landing/constants";

export default function Navbar() {
  const { logo, cta } = navbarData;
  const navigate = useNavigate();

  return (
    <nav className="sticky border-b border-[#E5E7EB] top-0 left-0 right-0 z-[100] bg-white ">
      <div className="flex items-center justify-between px-6 md:px-10 py-3 max-w-7xl mx-auto">
        {/* Logo */}
      <Link to="/" className="logo-font text-base md:text-lg font-bold text-[#111827]">
        Custom<span className="text-[#2563EB] logo-font">Path</span>
      </Link>

      {/* CTA */}
      <button
        onClick={() => navigate("/form", { state: { resetStep: true } })}
        className="btn-primary para-font text-xs font-semibold rounded-md px-4 py-2 hover:bg-[#155DFC] transition-colors duration-200 cursor-pointer"
      >
        {cta.label}
      </button>
      </div>
    </nav>
  );
}

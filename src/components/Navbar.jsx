import { useState } from "react";
import "../App.css";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        "Home",
        "About Us",
        "Schools",
        "Research",
        "Examination",
        "Admissions",
        "Student Life",
        "Notices",
        "International",
        "Contact Us",
    ];

    return (
        <nav className="navbar">
            {/* Logo */}
            <div className="navbar__logo">
                <img src="/MIU_Logo.webp" alt="MIU Logo" />
            </div>

            {/* Mobile Toggle */}
            <button
                className="navbar__toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={isOpen}
            >
                <span className={isOpen ? "open" : ""}></span>
                <span className={isOpen ? "open" : ""}></span>
                <span className={isOpen ? "open" : ""}></span>
            </button>

            {/* Navigation */}
            <div className={`navbar__menu ${isOpen ? "active" : ""}`}>
                <div className="navbar__links">
                    {navItems.map((label) => (
                        <span
                            key={label}
                            onClick={() => setIsOpen(false)}
                            className={`navbar__link ${label === "International" ? "is-highlighted" : ""
                                }`}
                        >
                            {label}
                        </span>
                    ))}
                    <span className="navbar__apply">
                        APPLY <span>(UG/PG)</span>
                    </span>
                </div>

            </div>
        </nav>
    );
}
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

function Header() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={`${isScrolled ? 'bg-black/80' : 'bg-transparent'} fixed z-20 w-full text-hero-text/80 backdrop-blur-sm top-0 px-6 py-2.5 border-b border-border/80 flex items-center justify-between`}>
            <nav className="text-sm flex gap-4">
                <NavLink to="/" className={({isActive}) => isActive ? "transition duration-300 font-bold text-md text-hero-text" : "hover:text-hero-text transition duration-300"}>Home</NavLink>
                <NavLink to="/vehicles" className={({isActive}) => isActive ? "transition duration-300 font-bold text-md text-hero-text" : "hover:text-hero-text transition duration-300"}>Vehicles</NavLink>
            </nav>

            <img src="logo.svg" alt="Abrid Logo" className="absolute left-1/2 -translate-x-1/2 w-18" />

            <div className="text-sm flex items-center gap-4">
                <button className="leading-none transition duration-300 hover:text-hero-text cursor-pointer">
                    Create Account
                </button>
                <button className="px-4 py-2 rounded-xl leading-none border border-accent text-on-accent bg-accent transition duration-300 hover:border-accent-hover hover:bg-accent-hover hover:scale-98 hover:shadow-lg cursor-pointer">
                    Sign In
                </button>
            </div>
        </header>
    );
}

export default Header;

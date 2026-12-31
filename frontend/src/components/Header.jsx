// feat: add theme toggle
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

    const [theme, setTheme] = useState("dark")
    const themeToggle = () => theme === "dark" ? setTheme("light") : setTheme("dark");
    const lightStyle = theme === "light" 
                        ? "text-on-accent"
                        : "text-text opacity-70 scale-80 hover:opacity-90" 
    const darkStyle = theme === "dark" 
                        ? "text-on-accent" 
                        : "text-text opacity-70 scale-80 hover:opacity-90" 
    useEffect(()=>{
        document.documentElement.classList.toggle('dark', theme === "dark");
    }, [theme])

    return (
        <header className={`${isScrolled ? 'bg-black/80' : 'bg-transparent'} fixed z-20 w-full text-hero-text/80 backdrop-blur-sm top-0 px-6 py-2.5 border-b border-border/50 flex items-center justify-between`}>
            <nav className="text-sm flex gap-4 items-center">
                <div className="relative flex bg-accent/10 border border-border rounded-full p-1">
                    <button onClick={themeToggle} className={`z-23 cursor-pointer flex items-center justify-center rounded-full size-6 p-0.5 transition duration-300 ${darkStyle}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-moon preview-icon size-5"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>                    
                    </button>
                    <button onClick={themeToggle} className={`z-23 cursor-pointer flex items-center justify-center rounded-full size-6 p-0.5 transition duration-300 ${lightStyle}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sun-medium preview-icon size-5"><circle cx="12" cy="12" r="4"/><path d="M12 3v1"/><path d="M12 20v1"/><path d="M3 12h1"/><path d="M20 12h1"/><path d="m18.364 5.636-.707.707"/><path d="m6.343 17.657-.707.707"/><path d="m5.636 5.636.707.707"/><path d="m17.657 17.657.707.707"/></svg>
                    </button>
                    <div className={`absolute z-22 bottom-1 top-1 w-6 rounded-full bg-accent transition duration-300 ${theme === "dark" ? "translate-x-0" : "translate-x-6"}`}></div>
                </div>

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

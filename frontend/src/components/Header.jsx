function Header(){
    return (
        <header className="fixed z-20 w-full bg-surface/30 backdrop-blur-xl top-0 px-6 py-2 border-b border-border/30 flex items-center justify-between">
            <div className="flex gap-2 items-center">
                <img src="logo.svg" alt="Abrid Logo" className="w-8"/>
                <p className="text-xl text-semibold tracking-tight">Abrid</p>
            </div>

            <nav>
                <nav className="text-sm  flex gap-6">
                    <a href="" className="hover:text-text transition duration-300 hover:scale-103">Home</a>
                    <a href="" className="hover:text-text transition duration-300 hover:scale-103">Popular vehicles</a>
                    <a href="" className="hover:text-text transition duration-300 hover:scale-103">How it works</a>
                    <a href="" className="hover:text-text transition duration-300 hover:scale-103">Locations</a>
                    <a href="" className="hover:text-text transition duration-300 hover:scale-103">Contact</a>
                </nav>
            </nav>

            <button className="px-4 py-2 rounded-xl leading-none border border-red transition duration-300 text-white hover:border-red-hover hover:bg-red-hover hover:scale-98 hover:shadow-lg text-red cursor-pointer">Login</button>
        </header>
    )
}

export default Header;
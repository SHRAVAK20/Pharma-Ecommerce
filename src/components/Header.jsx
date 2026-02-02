/**
 * Header Component
 */
function Header() {
  return (
    <header className="bg-white/90 backdrop-blur-xl border-b border-black/5 sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-6 h-[72px] flex items-center justify-between gap-8">
        <a href="/" className="flex items-center gap-2.5 no-underline text-gray-900 font-extrabold text-xl transition-opacity hover:opacity-80" aria-label="VitaShop - Go to homepage">
          <span className="text-2xl" aria-hidden="true">💊</span>
          <span className="bg-gradient-to-br from-accent to-accent-dark bg-clip-text text-transparent">VitaShop</span>
        </a>
        <nav className="flex-1 flex justify-center max-md:hidden" aria-label="Main navigation">
          <ul className="flex gap-2 list-none m-0 p-0">
            <li><a href="/" className="block px-4 py-2.5 text-accent bg-accent/10 no-underline font-medium text-[0.95rem] rounded-lg transition-all hover:text-gray-900 hover:bg-black/5 focus:outline-2 focus:outline-accent focus:outline-offset-2">Shop All</a></li>
            <li><a href="#vitamins" className="block px-4 py-2.5 text-gray-500 no-underline font-medium text-[0.95rem] rounded-lg transition-all hover:text-gray-900 hover:bg-black/5 focus:outline-2 focus:outline-accent focus:outline-offset-2">Vitamins</a></li>
            <li><a href="#supplements" className="block px-4 py-2.5 text-gray-500 no-underline font-medium text-[0.95rem] rounded-lg transition-all hover:text-gray-900 hover:bg-black/5 focus:outline-2 focus:outline-accent focus:outline-offset-2">Supplements</a></li>
            <li><a href="#herbal" className="block px-4 py-2.5 text-gray-500 no-underline font-medium text-[0.95rem] rounded-lg transition-all hover:text-gray-900 hover:bg-black/5 focus:outline-2 focus:outline-accent focus:outline-offset-2">Herbal</a></li>
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <button className="flex items-center justify-center w-11 h-11 border-none bg-transparent text-gray-500 rounded-lg cursor-pointer transition-all hover:bg-black/5 hover:text-gray-900 focus:outline-2 focus:outline-accent focus:outline-offset-2" aria-label="Search products" type="button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          </button>
          <button className="flex items-center justify-center w-11 h-11 border-none bg-transparent text-gray-500 rounded-lg cursor-pointer transition-all relative hover:bg-black/5 hover:text-gray-900 focus:outline-2 focus:outline-accent focus:outline-offset-2" aria-label="Shopping cart, 0 items" type="button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            <span className="absolute top-1 right-1 bg-accent text-white text-[0.65rem] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center">0</span>
          </button>
        </div>
      </div>
    </header>
  );
}
export default Header;

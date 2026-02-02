function HeroBanner() {
  return (
    <section className="bg-gradient-to-br from-[#f0ebe3] to-[#faf8f5] py-8 px-6 pb-12 relative overflow-hidden border-b border-black/5" aria-labelledby="hero-title">
      <nav className="max-w-[1400px] mx-auto mb-6" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 list-none m-0 p-0 text-[0.85rem]" itemScope itemType="https://schema.org/BreadcrumbList">
          <li className="flex items-center gap-2 after:content-['›'] after:text-gray-500 after:text-lg after:ml-2" itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <a itemProp="item" href="/" className="text-gray-500 no-underline transition-colors hover:text-accent"><span itemProp="name">Home</span></a>
            <meta itemProp="position" content="1" />
          </li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem" aria-current="page">
            <span itemProp="name" className="text-gray-900 font-medium">Vitamins & Supplements</span>
            <meta itemProp="position" content="2" />
          </li>
        </ol>
      </nav>
      <div className="max-w-[1400px] mx-auto relative z-10">
        <h1 id="hero-title" className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold text-gray-900 mb-4 tracking-tight leading-[1.1]">Vitamins & Supplements</h1>
        <p className="text-lg text-gray-500 max-w-[600px] mb-8 leading-relaxed">Discover premium quality vitamins, minerals, and supplements to support your health journey. From immune boosters to daily multivitamins, find everything you need for optimal wellness.</p>
        <div className="flex items-center gap-6 flex-wrap">
          <div className="flex flex-col gap-0.5"><span className="text-2xl font-extrabold text-accent">12</span><span className="text-xs text-gray-500 uppercase tracking-wider">Products</span></div>
          <div className="w-px h-10 bg-black/10" aria-hidden="true"></div>
          <div className="flex flex-col gap-0.5"><span className="text-2xl font-extrabold text-accent">6</span><span className="text-xs text-gray-500 uppercase tracking-wider">Categories</span></div>
          <div className="w-px h-10 bg-black/10" aria-hidden="true"></div>
          <div className="flex flex-col gap-0.5"><span className="text-2xl font-extrabold text-accent">4.7★</span><span className="text-xs text-gray-500 uppercase tracking-wider">Avg Rating</span></div>
        </div>
      </div>
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute w-[400px] h-[400px] bg-accent rounded-full opacity-15 -top-[150px] -right-[100px] blur-[80px]"></div>
        <div className="absolute w-[300px] h-[300px] bg-accent-secondary rounded-full opacity-15 -bottom-[100px] right-[20%] blur-[60px]"></div>
        <div className="absolute w-[200px] h-[200px] bg-accent rounded-full opacity-15 top-1/2 -left-[50px] blur-[50px]"></div>
      </div>
    </section>
  );
}
export default HeroBanner;

const Footer = () => (
  <footer className="border-t border-white/10 bg-slate-950/70 py-10 text-slate-300">
    <div className="page-shell flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-lg font-semibold text-white">SnapMart </p>
        <p className="text-sm">Modern full stack e-commerce platform for product browsing, checkout, and admin control.</p>
      </div>
      <p className="text-sm">Built with React, Express, MongoDB, and Tailwind CSS.</p>
    </div>
  </footer>
);

export default Footer;

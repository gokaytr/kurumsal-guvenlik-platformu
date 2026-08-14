export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-slate-950 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
        <p>© {year} Shield SaaS. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#features" className="hover:text-slate-300">
            Features
          </a>
          <a href="#packages" className="hover:text-slate-300">
            Packages
          </a>
          <a href="#compliance" className="hover:text-slate-300">
            Compliance
          </a>
          <a href="#contact" className="hover:text-slate-300">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

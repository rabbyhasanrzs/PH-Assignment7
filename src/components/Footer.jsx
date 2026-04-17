
import { FaInstagram, FaFacebookF, FaXTwitter } from "react-icons/fa6"; // Standard Font Awesome icons

const Footer = () => {
  return (
    <footer className="bg-[#1B4332] text-[#E0E0E0] py-8 px-6 text-center">
  
  {/* BRANDING */}
  <div className="flex flex-col items-center max-w-2xl mx-auto mb-10">
    <h1 className="text-white text-4xl font-bold mb-4 leading-tight">
      KeenKeeper
    </h1>

    <p className="text-[#A3A3A3] text-sm font-light max-w-lg leading-relaxed">
      Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
    </p>
  </div>

  {/* SOCIAL */}
  <div className="mb-12">
    <h4 className="text-white/80 text-base font-semibold mb-5">
      Social Links
    </h4>

    <div className="flex justify-center gap-4 text-black">
      <a href="#" className="bg-white p-2.5 rounded-full text-base hover:bg-white/90">
        <FaInstagram />
      </a>
      <a href="#" className="bg-white p-2.5 rounded-full text-base hover:bg-white/90">
        <FaFacebookF />
      </a>
      <a href="#" className="bg-white p-2.5 rounded-full text-base hover:bg-white/90">
        <FaXTwitter />
      </a>
    </div>
  </div>

  {/* FOOTER BOTTOM */}
  <div className="flex flex-col sm:flex-row justify-between items-center max-w-7xl mx-auto border-t border-white/10 pt-6 text-xs text-[#A3A3A3]">
    <p className="mb-3 sm:mb-0">© 2026 KeenKeeper. All rights reserved.</p>

    <div className="flex gap-5">
      <a href="#" className="hover:text-white">Privacy Policy</a>
      <a href="#" className="hover:text-white">Terms of Service</a>
      <a href="#" className="hover:text-white">Cookies</a>
    </div>
  </div>
</footer>

  );
};

export default Footer;

// components/Footer.tsx
import { FaWhatsapp, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="font-marcellus relative bg-cover bg-center text-white"
      style={{ backgroundImage: "url('/assets/bg.png')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-950/90"></div>

      {/* Top Contact Bar */}
      <div className="relative z-10 border-b border-white/20">
        <div className="max-w-7xl mx-auto p-10 sm:p-16 lg:p-20 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-4">
          {/* Email */}
          <div>
            <h3 className="text-lg font-semibold">Send Email</h3>
            <p className="text-sm">peacefulqode@gmail.com</p>
          </div>

          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src="/footerimage.png" alt="Logo" className="h-[120px]" />
          </div>

          {/* Phone */}
          <div>
            <h3 className="text-lg font-semibold">Call Now</h3>
            <p className="text-sm">1800-2546-2200</p>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto p-10 sm:p-20 lg:p-24 grid gap-24 md:grid-cols-3 items-stretch">
        {/* About */}
        <div>
          <h2 className="text-2xl font-bold mb-4">About</h2>
          <p className="text-sm leading-relaxed">
            XYZ provides strategic legal solutions for high-stakes disputes, IP protection, and financial restructuring 
            — enabling businesses to grow with confidence.
          </p>
        </div>

        {/* Services */}
        <ul className="text-sm space-y-2">
          <li><a href="/services" className="hover:underline">– Commercial Litigation</a></li>
          <li><a href="/services" className="hover:underline">– Intellectual Property Rights (IPR)</a></li>
          <li><a href="/services" className="hover:underline">– Insolvency & Bankruptcy (IBC)</a></li>
          <li><a href="/services" className="hover:underline">– Taxation & GST</a></li>
          <li><a href="/services" className="hover:underline">– Advisory & Regulatory Compliance</a></li>
        </ul>

        {/* Contact */}
        <div>
          <h2 className="text-xl sm:text-2xl font-bold mb-4">Contact Us</h2>

          <p className="text-sm mb-1"><strong>Office:</strong> Your Office Address Here</p>
          <p className="text-sm mb-1"><strong>Phone:</strong> </p>
          <p className="text-sm mb-1"><strong>Email:</strong> </p>
          <p className="text-sm mb-4"><strong>Hours:</strong> Mon–Sat, 9:30 AM–6:30 PM IST</p>

          <div className="flex flex-wrap gap-3 text-xl">
            <div className="bg-white/20 p-3 rounded-full hover:bg-white/30 transition cursor-pointer">
              <FaLinkedin />
            </div>
            <div className="bg-white/20 p-3 rounded-full hover:bg-white/30 transition cursor-pointer">
              <FaWhatsapp />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

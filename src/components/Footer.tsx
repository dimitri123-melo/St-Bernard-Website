import { Link } from "react-router-dom";
import yourLogo from "@/assets/logo.jpg";

import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  MessageCircle,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative border-t bg-muted/20 backdrop-blur-sm">
      {/* Soft animated gradient background */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-primary/5 animate-subtleGlow" />

      <div className="container relative mx-auto px-4 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 animate-fadeSlideUp">
          
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary shadow-md shadow-primary/20 overflow-hidden">
  <img 
    src={yourLogo} 
    alt="University Logo" 
    className="h-full w-full object-cover"
  />
</div>

              <div className="flex flex-col leading-tight">
                <span className="font-bold text-lg">St-Bernard</span>
                <span className="text-sm text-muted-foreground">University</span>
              </div>
            </div>

            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Excellence in education since our founding. Shaping future leaders
              through quality academic programs in Douala, Cameroon.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold tracking-wide">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              {[
                { to: "/about", label: "About Us" },
                { to: "/programs", label: "Academic Programs" },
                { to: "/admissions", label: "Admissions" },
                { to: "/contact", label: "Contact Us" },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-muted-foreground transition-all duration-200 hover:text-primary hover:translate-x-1 inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg font-semibold tracking-wide">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                <span className="text-muted-foreground leading-tight">
                  Bonabéri, Mboppi <br /> Douala, Cameroon
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">+237 XXX XXX XXX</span>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary" />
                <a
                  href="mailto:info@stbernard.cm"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  info@stbernard.cm
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="mb-5 text-lg font-semibold tracking-wide">Follow Us</h3>
            <div className="flex gap-4">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: MessageCircle, label: "Whatsapp" },
                { Icon: Twitter, label: "Twitter" },
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Instagram, label: "Instagram" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/8 text-primary shadow-sm transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-lg hover:-translate-y-1"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground animate-fadeIn">
          <p>
            © {new Date().getFullYear()} St-Bernard University. All rights reserved.
          </p>
        </div>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes subtleGlow {
            0% { opacity: 0.2; }
            50% { opacity: 0.35; }
            100% { opacity: 0.2; }
          }
          .animate-subtleGlow {
            animation: subtleGlow 6s ease-in-out infinite;
          }

          @keyframes fadeSlideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeSlideUp {
            animation: fadeSlideUp 0.8s ease-out forwards;
          }

          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .animate-fadeIn {
            animation: fadeIn 1.2s ease-out forwards;
          }
        `}
      </style>
    </footer>
  );
};

export default Footer;

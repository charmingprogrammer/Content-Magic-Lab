import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const XIcon = ({ size = 18 }: { size?: number }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2H21l-6.56 7.5L22 22h-6.828l-5.35-6.98L3.8 22H1l7.03-8.03L2 2h6.92l4.84 6.36L18.244 2zm-1.2 18h1.9L7.06 4h-2l12 16z" />
    </svg>
  );
};

const Footer = () => {
  return (
    <footer className="bg-background border-border mt-20">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 items-start">
          {/* Brand */}
          <div className="max-w-sm">
            <a href="#" className="flex items-center gap-3">
              {/* Logo */}
              <img
                src="/logo.png"
                alt="Dynamic Media Craft"
                className="w-10 h-10 object-contain border-border rounded"
              />

              {/* Text */}
              <span className="font-bold text-lg bg-gradient-to-r from-cyan-400 to-indigo-600 bg-clip-text text-transparent cursor-pointer">
                Content Magic Lab
              </span>
            </a>

            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Empowering creators with AI-driven content solutions. From
              ideation to creation, we help you craft engaging scripts,
              captions, and more for every platform. Unleash your creativity
              with us!
            </p>

            {/* Social Links */}
            {/* Custome links for each of the platform */}

            <div className="flex gap-3 mt-6">
              {[
                {
                  name: "Facebook",
                  icon: Facebook,
                  href: "#",
                },
                {
                  name: "Instagram",
                  icon: Instagram,
                  href: "https://www.instagram.com/contentmagiclab/",
                },
                {
                  name: "Linkedin",
                  icon: Linkedin,
                  href: "#",
                },
                {
                  name: "X",
                  icon: XIcon,
                  href: "#",
                },
                {
                  name: "Youtube",
                  icon: Youtube,
                  href: "#",
                },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-card border border-border hover:border-primary hover:scale-105 transition-all"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Resources</h3>

            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link to="/blog" className="hover:text-primary transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="hover:text-primary transition"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="hover:text-primary transition"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/refund-policy"
                  className="hover:text-primary transition"
                >
                  Refund & Cancellation
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Contact (Small but powerful upgrade) */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Contact</h3>

            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href="mailto:contentmagiclab@gmail.com"
                  className="hover:text-primary transition"
                >
                  Email: contentmagiclab@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {new Date().getFullYear()} Content Magic Lab. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link to="/about" className="hover:text-primary transition">
              About Us
            </Link>
            <Link to="/blog" className="hover:text-primary transition">
              Blog
            </Link>
            <Link
              to="/privacy-policy"
              className="hover:text-primary transition"
            >
              Privacy
            </Link>
            <Link
              to="/terms-and-conditions"
              className="hover:text-primary transition"
            >
              Terms
            </Link>
            <Link to="/refund-policy" className="hover:text-primary transition">
              Refund
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

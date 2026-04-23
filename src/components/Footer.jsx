import React from 'react';
import {
  Facebook,
  Instagram,
  LinkedIn,
  Email,
  Phone,
  LocationOn,
  GitHub,
} from '@mui/icons-material';

const Footer = () => {
  const navItems = [
    { label: "Home", id: "home" },
    { label: "Education", id: "education" },
    { label: "Services", id: "services" },
    { label: "Projects", id: "projects" }, // "Website" ko replace kiya (zyada professional)
    { label: "Testimonials", id: "testimonials" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <footer
      id="footer"
      className="w-full bg-black border-t border-[#7cc1b7] py-12 px-6"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* About */}
        <div className="text-white">
          <h2 className="text-2xl mb-4 text-[#7cc1b7] font-bold">
            Abdul Rauf
          </h2>
          <p className="text-gray-300 leading-relaxed text-sm">
            MERN stack developer focused on building scalable, secure, and
            production-ready web applications. Open to freelance projects and collaborations.
          </p>
        </div>

        {/* Navigation */}
        <div className="text-white">
          <h3 className="text-lg mb-4 text-[#7cc1b7] font-semibold">
            Navigation
          </h3>
          <ul className="space-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => {
                    const section = document.getElementById(item.id);
                    if (section) {
                      section.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="hover:text-[#7cc1b7] transition-colors duration-300"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="text-white">
          <h3 className="text-lg mb-4 text-[#7cc1b7] font-semibold">
            Contact
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3 text-gray-300">
              <LocationOn className="text-[#7cc1b7]" fontSize="small" />
              <span>Pakistan</span>
            </li>
            <li className="flex items-center gap-3 text-gray-300">
              <Phone className="text-[#7cc1b7]" fontSize="small" />
              <span>+92 3148659943</span> {/* real number tabhi lagao jab ready ho */}
            </li>
            <li className="flex items-center gap-3 text-gray-300">
              <Email className="text-[#7cc1b7]" fontSize="small" />
              <span>araof1803@gmail.com</span>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div className="text-white">
          <h3 className="text-lg mb-4 text-[#7cc1b7] font-semibold">
            Follow Me
          </h3>
          <div className="flex gap-5 text-[#7cc1b7]">
            <a
              href="https://github.com/Abdulrauf0767/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-white transition-colors duration-300"
            >
              <GitHub />
            </a>
            <a
              href="https://www.linkedin.com/in/abdul-rauf-47574a361"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-white transition-colors duration-300"
            >
              <LinkedIn />
            </a>
            <a
              href="https://www.instagram.com/rauf16476?igsh=cWVoNWRvdzl1aTZj"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-white transition-colors duration-300"
            >
              <Instagram />
            </a>
            <a
              href="https://www.facebook.com/share/16sLrYFNbt/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-white transition-colors duration-300"
            >
              <Facebook />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-12 text-center text-gray-500 text-xs">
        © {new Date().getFullYear()} Abdul Rauf. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Youtube } from 'lucide-react';
import { MicrosoftBanner } from '../common/MicrosoftBanner';
import { PUBLIC_EVENTS_AND_HACKATHONS_ENABLED } from '../../config/features';

const socialLinks = [
  { label: 'Facebook', url: 'https://www.facebook.com/msclubuwu/', icon: Facebook },
  {
    label: 'LinkedIn',
    url: 'https://lk.linkedin.com/company/ms-club-of-uva-wellassa-university',
    icon: Linkedin,
  },
  { label: 'Instagram', url: 'https://www.instagram.com/msclubuwu/', icon: Instagram },
  { label: 'YouTube', url: 'https://www.youtube.com/@msclubofuwu', icon: Youtube },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#040C18] text-slate-300 relative border-t border-slate-800">
      <MicrosoftBanner />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div
          className={`grid grid-cols-1 gap-8 lg:gap-10 md:grid-cols-2 ${
            PUBLIC_EVENTS_AND_HACKATHONS_ENABLED ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
          }`}
        >
          {/* Branding */}
          <div className="space-y-4">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-block">
              <Link to="/" className="inline-flex items-center gap-3 bg-white p-2.5 rounded-2xl shadow-sm hover:opacity-95 transition-opacity">
                <img
                  src="/logo.png"
                  alt="MS Club UWU Official Logo"
                  className="h-11 sm:h-12 w-auto object-contain shrink-0"
                />
                <div className="flex flex-col pr-2 text-left">
                  <span className="font-black text-base sm:text-lg tracking-tight text-slate-900 leading-none">
                    MS CLUB <span className="text-[#0078D4]">UWU</span>
                  </span>
                  <span className="text-[9px] text-slate-500 font-semibold tracking-wider uppercase mt-1">
                    Uva Wellassa University
                  </span>
                </div>
              </Link>
            </motion.div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Empowering the next generation of tech innovators and leaders at Uva Wellassa University through Microsoft cloud, AI, and developer ecosystems.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map(({ icon: Icon, ...social }) => (
                <motion.a
                  key={social.label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-[#0078D4] hover:text-white flex items-center justify-center text-slate-300 transition-colors"
                  aria-label={social.label}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </motion.a>
              ))}
            </div>

            
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h4 className="text-xs font-bold text-cyan-300 tracking-wider uppercase mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/team" className="text-slate-400 hover:text-white transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/articles" className="text-slate-400 hover:text-white transition-colors">
                  Articles
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-slate-400 hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {PUBLIC_EVENTS_AND_HACKATHONS_ENABLED && (
            <div>
              <h4 className="text-xs font-bold text-cyan-300 tracking-wider uppercase mb-4">
                Opportunities & Events
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/hackathons" className="text-slate-400 hover:text-white transition-colors">
                    Annual Hackathon
                  </Link>
                </li>
                <li>
                  <Link to="/events" className="text-slate-400 hover:text-white transition-colors">
                    Workshops & Bootcamps
                  </Link>
                </li>
                <li>
                  <Link to="/events" className="text-slate-400 hover:text-white transition-colors">
                    Azure Certifications
                  </Link>
                </li>
                <li>
                  <Link to="/events" className="text-slate-400 hover:text-white transition-colors">
                    Tech Talks & Webinars
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-slate-400 hover:text-white transition-colors">
                    Community Projects
                  </Link>
                </li>
              </ul>
            </div>
          )}

          {/* Col 5: University & Contact */}
          <div>
            <h4 className="text-xs font-bold text-cyan-300 tracking-wider uppercase mb-4">
              University & Contact
            </h4>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <span>
                  University Campus, Tech Building, Room 101, Uva Wellassa University,
                  Badulla, Sri Lanka
                </span>
              </li>
              {['ms_club@std.uwu.ac.lk', 'info@msclub.edu'].map((email) => (
                <li key={email} className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                  <a
                    href={`mailto:${email}`}
                    className="break-all hover:text-white transition-colors"
                  >
                    {email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            Copyright © 2026 MS Club UWU — Microsoft Student Club Uva Wellassa University. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              Built by Students for Students
            </span>
            <span>•</span>
            <Link to="/about" className="hover:text-slate-300">
              Code of Conduct
            </Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-slate-300">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

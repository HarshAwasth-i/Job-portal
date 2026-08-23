import { Link } from "react-router-dom";
import { BriefcaseBusiness, Mail, Phone, MapPin, ArrowRight, Sparkles, Globe } from "lucide-react";
import { FaGithub, FaXTwitter, FaLinkedin } from "react-icons/fa6";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="mt-28 bg-slate-900 text-slate-300 border-t border-slate-800 relative overflow-hidden transition-colors duration-300">
      {/* Decorative ambient background glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12 relative z-10">
        
        {/* Newsletter Banner */}
        <div className="mb-16 p-8 rounded-3xl bg-gradient-to-r from-indigo-900/60 via-purple-900/60 to-slate-900 border border-indigo-500/20 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="max-w-xl">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              Stay ahead in your career <Sparkles className="h-5 w-5 text-amber-400" />
            </h3>
            <p className="text-slate-400 mt-2 text-sm">
              Subscribe to get personalized job alerts, industry insights, and career tips directly in your inbox.
            </p>
          </div>
          <div className="flex w-full md:w-auto items-center gap-2">
            <input
              type="email"
              placeholder="Enter your email address"
              className="px-5 py-3.5 rounded-full bg-slate-950/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm flex-1 md:w-72"
            />
            <Button className="rounded-full px-6 py-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 shrink-0 cursor-pointer">
              Subscribe <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo & About */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <BriefcaseBusiness className="h-5 w-5 text-white" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Job<span className="text-indigo-400">Portal</span>
              </span>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering job seekers and recruiters worldwide. Find your next career move or hire top engineering & business talent effortlessly.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-indigo-600 text-slate-400 hover:text-white flex items-center justify-center transition-all duration-200">
                <FaLinkedin size={18} />
              </a>
              <a href="#" aria-label="X (Twitter)" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-indigo-600 text-slate-400 hover:text-white flex items-center justify-center transition-all duration-200">
                <FaXTwitter size={18} />
              </a>
              <a href="#" aria-label="GitHub" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-indigo-600 text-slate-400 hover:text-white flex items-center justify-center transition-all duration-200">
                <FaGithub size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4 border-l-4 border-indigo-500 pl-3">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-indigo-400 transition-colors flex items-center gap-1.5">
                  Home Page
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="hover:text-indigo-400 transition-colors flex items-center gap-1.5">
                  Browse All Jobs
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-indigo-400 transition-colors flex items-center gap-1.5">
                  Candidate Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-indigo-400 transition-colors flex items-center gap-1.5">
                  Employer Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Trending Categories */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4 border-l-4 border-purple-500 pl-3">
              Popular Roles
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/jobs?search=Frontend" className="hover:text-indigo-400 transition-colors">
                  Frontend Engineers
                </Link>
              </li>
              <li>
                <Link to="/jobs?search=Backend" className="hover:text-indigo-400 transition-colors">
                  Backend & API Developers
                </Link>
              </li>
              <li>
                <Link to="/jobs?search=AI" className="hover:text-indigo-400 transition-colors">
                  AI & Data Science Specialists
                </Link>
              </li>
              <li>
                <Link to="/jobs?search=Remote" className="hover:text-indigo-400 transition-colors">
                  Remote & Flexible Jobs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4 border-l-4 border-pink-500 pl-3">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin size={18} className="text-indigo-400 shrink-0 mt-0.5" />
                <span>Tech Hub Boulevard, Bangalore, India</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Mail size={18} className="text-indigo-400 shrink-0" />
                <span>support@jobportal.com</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Phone size={18} className="text-indigo-400 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 JobPortal. Built with React, TailwindCSS & Modern UI UX Design.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400 transition">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition">Terms of Service</a>
            <a href="#" className="hover:text-slate-400 transition">Cookie Preferences</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
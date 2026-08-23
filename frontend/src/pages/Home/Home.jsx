import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import JobCard from "@/components/JobCard/JobCard";
import CompanyCard from "@/components/CompanyCard/CompanyCard";

import jobs from "@/utils/jobsData";
import companies from "@/utils/companyData";

import {
  Search,
  BriefcaseBusiness,
  Building2,
  Users,
  MapPin,
  TrendingUp,
  Sparkles,
  ArrowRight,
  UserCheck,
  Zap,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

const Home = () => {
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [selectedCategoryTab, setSelectedCategoryTab] = useState("All");

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const queryParams = new URLSearchParams();
    if (searchKeyword) queryParams.append("search", searchKeyword);
    if (searchLocation) queryParams.append("location", searchLocation);
    navigate(`/jobs?${queryParams.toString()}`);
  };

  const trendingSkills = ["React", "Node.js", "Python", "AI", "Java", "SQL", "Remote"];

  // Filter jobs based on active tab
  const filteredJobs = jobs.filter((j) => {
    if (selectedCategoryTab === "Featured") return j.featured;
    if (selectedCategoryTab === "Remote") return j.location?.toLowerCase().includes("remote") || j.type?.toLowerCase().includes("remote");
    if (selectedCategoryTab === "Full Time") return j.type?.toLowerCase().includes("full");
    return true;
  });

  return (
    <div className="relative overflow-hidden bg-hero-pattern">
      {/* Ambient background glow accents */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-glow" />
      <div className="absolute top-[600px] -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="relative pt-16 pb-24 px-4 sm:px-6 max-w-7xl mx-auto text-center">
        {/* Pulsing Pill Badge */}
        <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200/80 dark:border-indigo-800/80 text-indigo-700 dark:text-indigo-300 px-5 py-2 rounded-full text-xs font-bold shadow-sm mb-8 animate-float">
          <span className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-ping" />
          <span>🚀 India's #1 Next-Gen Job Platform</span>
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.15] max-w-5xl mx-auto">
          Find Your <span className="text-gradient">Dream Career</span> <br className="hidden sm:inline" />
          & Shape The Future
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
          Discover over 10,000+ verified engineering, product, and remote opportunities from top high-growth companies.
        </p>

        {/* Hero Search Box */}
        <form
          onSubmit={handleSearchSubmit}
          className="max-w-4xl mx-auto mt-12 p-3 bg-white/90 dark:bg-gray-900/90 rounded-3xl shadow-2xl shadow-indigo-500/10 border border-gray-200/80 dark:border-gray-800 backdrop-blur-xl flex flex-col md:flex-row items-center gap-3"
        >
          {/* Job Title / Skill Input */}
          <div className="flex items-center gap-3 flex-1 w-full px-4 py-3 bg-gray-50/80 dark:bg-gray-800/60 rounded-2xl border border-gray-200/60 dark:border-gray-700/50">
            <Search className="text-indigo-500 shrink-0" size={20} />
            <input
              type="text"
              placeholder="Job title, skills, or company..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="w-full bg-transparent text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none"
            />
          </div>

          {/* Location Input */}
          <div className="flex items-center gap-3 flex-1 w-full px-4 py-3 bg-gray-50/80 dark:bg-gray-800/60 rounded-2xl border border-gray-200/60 dark:border-gray-700/50">
            <MapPin className="text-purple-500 shrink-0" size={20} />
            <input
              type="text"
              placeholder="Location or 'Remote'..."
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              className="w-full bg-transparent text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none"
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full md:w-auto px-8 py-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-base shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:scale-[1.02] cursor-pointer shrink-0"
          >
            Search Jobs <ArrowRight className="ml-1 h-5 w-5" />
          </Button>
        </form>

        {/* Popular Tags */}
        <div className="mt-8 flex justify-center items-center gap-2 flex-wrap text-xs text-gray-500">
          <span className="font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1">
            <TrendingUp size={14} className="text-indigo-500" /> Popular Searches:
          </span>
          {trendingSkills.map((skill) => (
            <button
              key={skill}
              type="button"
              onClick={() => navigate(`/jobs?search=${skill}`)}
              className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700/80 shadow-sm px-3.5 py-1.5 rounded-full text-xs text-gray-700 dark:text-gray-300 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition cursor-pointer"
            >
              {skill}
            </button>
          ))}
        </div>
      </section>

      {/* Statistics Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="glass-card p-6 rounded-3xl text-center flex flex-col items-center">
            <div className="w-14 h-14 rounded-2xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
              <BriefcaseBusiness size={28} />
            </div>
            <h3 className="text-4xl font-extrabold text-gray-900 dark:text-white">10K+</h3>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">Active Job Roles</p>
          </div>

          <div className="glass-card p-6 rounded-3xl text-center flex flex-col items-center">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
              <Building2 size={28} />
            </div>
            <h3 className="text-4xl font-extrabold text-gray-900 dark:text-white">500+</h3>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">Verified Employers</p>
          </div>

          <div className="glass-card p-6 rounded-3xl text-center flex flex-col items-center">
            <div className="w-14 h-14 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
              <Users size={28} />
            </div>
            <h3 className="text-4xl font-extrabold text-gray-900 dark:text-white">50K+</h3>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">Placed Candidates</p>
          </div>

          <div className="glass-card p-6 rounded-3xl text-center flex flex-col items-center">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
              <ShieldCheck size={28} />
            </div>
            <h3 className="text-4xl font-extrabold text-gray-900 dark:text-white">98%</h3>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">Satisfaction Rate</p>
          </div>

        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-bold tracking-wider uppercase text-indigo-600 dark:text-indigo-400">
              Handpicked Roles
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-1">
              Featured Opportunities
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
              Discover top openings matching high software engineering & tech demand.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800/80 p-1.5 rounded-2xl border border-gray-200/60 dark:border-gray-700/60 self-start md:self-auto overflow-x-auto max-w-full">
            {["All", "Featured", "Remote", "Full Time"].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedCategoryTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  selectedCategoryTab === tab
                    ? "bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-sm border border-gray-200/50 dark:border-gray-700/50"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/jobs">
            <Button variant="outline" className="rounded-2xl px-8 py-6 border-indigo-500/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 font-semibold cursor-pointer">
              Explore All {jobs.length}+ Available Jobs <ArrowRight size={16} className="ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-wider uppercase text-indigo-400">
              Simple 3-Step Process
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold mt-2">
              How JobPortal Works
            </h2>
            <p className="text-slate-400 mt-4 text-base">
              Get matched with companies looking for your specific stack in minutes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800/60 border border-slate-700/60 p-8 rounded-3xl relative">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white font-extrabold text-xl flex items-center justify-center mb-6">
                1
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Create Free Account</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Build your profile, upload your resume, and set your salary & work environment preferences.
              </p>
            </div>

            <div className="bg-slate-800/60 border border-slate-700/60 p-8 rounded-3xl relative">
              <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white font-extrabold text-xl flex items-center justify-center mb-6">
                2
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Search & Filter</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Filter jobs by tech stack, salary expectation, experience level, and remote vs on-site preference.
              </p>
            </div>

            <div className="bg-slate-800/60 border border-slate-700/60 p-8 rounded-3xl relative">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white font-extrabold text-xl flex items-center justify-center mb-6">
                3
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Apply & Connect</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Apply with 1-click and get directly reviewed by top hiring managers and tech recruiter teams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Top Companies Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-wider uppercase text-purple-600 dark:text-purple-400">
            Top Employers
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-1">
            Top Companies Hiring Now
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
            Join engineering teams at leading tech scale-ups and global tech giants.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {companies.map((company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="relative rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-10 sm:p-16 text-white text-center shadow-2xl shadow-indigo-500/30 overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />

          <h2 className="text-4xl sm:text-5xl font-extrabold relative z-10">
            Ready to Take Your Career to the Next Level?
          </h2>

          <p className="mt-4 text-indigo-100 text-base sm:text-lg max-w-2xl mx-auto relative z-10">
            Join thousands of software engineers, designers, and project managers finding their dream roles today.
          </p>

          <div className="mt-10 flex justify-center items-center gap-4 flex-wrap relative z-10">
            <Link to="/jobs">
              <Button className="px-8 py-6 rounded-2xl bg-white text-indigo-600 hover:bg-gray-100 font-bold text-base shadow-lg transition-transform hover:scale-105 cursor-pointer">
                Explore All Open Roles
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="outline" className="px-8 py-6 rounded-2xl border-white/40 text-white hover:bg-white/10 font-bold text-base backdrop-blur-md cursor-pointer">
                Employer Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
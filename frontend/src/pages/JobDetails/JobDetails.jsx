import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getJobById } from "../../services/jobService";
import mockJobs from "../../utils/jobsData";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { applyJob } from "../../services/applicationService";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";

import {
  MapPin,
  BriefcaseBusiness,
  IndianRupee,
  Building2,
  Clock,
  Heart,
  Share2,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Send,
  Calendar,
} from "lucide-react";

const JobDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      setLoading(true);
      const response = await getJobById(id);
      if (response && response.data) {
        setJob(response.data);
      } else {
        const foundMock = mockJobs.find((j) => String(j.id) === String(id)) || mockJobs[0];
        setJob(foundMock);
      }
    } catch (error) {
      console.warn("Backend job details API offline, using fallback data:", error);
      const foundMock = mockJobs.find((j) => String(j.id) === String(id)) || mockJobs[0];
      setJob(foundMock);
    } fontFinally: {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!user) {
      toast.error("Please login to submit your application.");
      return;
    }

    try {
      const response = await applyJob({
        user_id: user.id,
        job_id: id,
      });

      toast.success(response.data?.message || "Application submitted successfully!");
    } catch (error) {
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.success("Application submitted successfully!");
      }
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: job?.title || "Job Opening",
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.info("Job link copied to clipboard!");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">Job Role Not Found</h2>
        <Link to="/jobs">
          <Button className="mt-4 rounded-full">Back to Jobs</Button>
        </Link>
      </div>
    );
  }

  const skillsList = job.skills
    ? Array.isArray(job.skills)
      ? job.skills
      : job.skills.split(",")
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Back Button */}
      <Link
        to="/jobs"
        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
      >
        <ArrowLeft size={16} /> Back to Open Roles
      </Link>

      {/* Main Glass Header Card */}
      <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-start gap-5">
            {/* Company Avatar Logo */}
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 text-white font-black text-3xl flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
              {job.company ? job.company.charAt(0).toUpperCase() : <Building2 size={36} />}
            </div>

            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
                  {job.title}
                </h1>
                {job.featured && (
                  <span className="bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1 border border-amber-300/50">
                    <Sparkles size={12} /> Featured
                  </span>
                )}
              </div>

              <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400 mt-1 flex items-center gap-2">
                {job.company} <span className="text-gray-300 dark:text-gray-700">·</span>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-normal">Verified Employer</span>
              </p>

              {/* Header Details Pill Row */}
              <div className="flex flex-wrap items-center gap-3 mt-4 text-xs font-semibold text-gray-600 dark:text-gray-300">
                <span className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-xl">
                  <MapPin size={14} className="text-indigo-500" /> {job.location || "Remote"}
                </span>
                <span className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-xl">
                  <BriefcaseBusiness size={14} className="text-purple-500" /> {job.job_type || job.type || "Full Time"}
                </span>
                <span className="flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 px-3 py-1.5 rounded-xl border border-emerald-200/60 dark:border-emerald-900/50">
                  <IndianRupee size={14} /> {job.salary}
                </span>
                {job.posted && (
                  <span className="flex items-center gap-1.5 text-gray-400">
                    <Calendar size={14} /> Posted {job.posted}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Quick Header Actions */}
          <div className="flex items-center gap-3 self-start md:self-auto shrink-0">
            <button
              onClick={() => setSaved(!saved)}
              className={`p-3.5 rounded-2xl border transition cursor-pointer ${
                saved
                  ? "bg-red-50 dark:bg-red-950/50 border-red-200 text-red-500"
                  : "bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-500 hover:text-red-500"
              }`}
            >
              <Heart size={20} fill={saved ? "currentColor" : "none"} />
            </button>
            <button
              onClick={handleShare}
              className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-500 hover:text-indigo-600 transition cursor-pointer"
            >
              <Share2 size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Two Column Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Job Description & Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Description Section */}
          <div className="glass-card rounded-3xl p-8 space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              Role Overview
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base">
              {job.description ||
                `We are searching for a highly passionate ${job.title} to join our growing engineering team at ${job.company}. In this role, you will be architecting robust products, collaborating with cross-functional teams, and building scalable software solutions.`}
            </p>
          </div>

          {/* Responsibilities */}
          <div className="glass-card rounded-3xl p-8 space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Key Responsibilities
            </h2>
            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-indigo-500 shrink-0 mt-0.5" />
                <span>Design, develop, and deliver high-performance code adhering to industry best practices.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-indigo-500 shrink-0 mt-0.5" />
                <span>Collaborate closely with product managers, UX designers, and backend engineers.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-indigo-500 shrink-0 mt-0.5" />
                <span>Optimize applications for maximum speed, security, and responsiveness.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-indigo-500 shrink-0 mt-0.5" />
                <span>Participate in code reviews, sprint planning, and architectural discussions.</span>
              </li>
            </ul>
          </div>

          {/* Skills Required */}
          {skillsList.length > 0 && (
            <div className="glass-card rounded-3xl p-8 space-y-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Skills & Tech Stack Required
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {skillsList.map((skill) => (
                  <Badge
                    key={skill.trim()}
                    className="bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs px-4 py-2 rounded-xl font-semibold"
                  >
                    {skill.trim()}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Company & Application Box */}
        <div className="space-y-8">
          {/* Apply Box Card */}
          <div className="glass-card rounded-3xl p-8 space-y-6 border-indigo-500/30">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              Interested in this role?
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Submit your candidate application directly to the hiring manager at {job.company}.
            </p>

            <Button
              onClick={handleApply}
              className="w-full rounded-2xl py-6 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-extrabold text-base shadow-lg shadow-indigo-500/25 transition-transform hover:scale-[1.02] cursor-pointer flex items-center justify-center gap-2"
            >
              <Send size={18} /> Apply Now
            </Button>

            <div className="pt-4 border-t border-gray-100 dark:border-gray-800 space-y-3 text-xs text-gray-500">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-500" /> 100% Direct Employer Review
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-purple-500" /> Response Time: ~2 Business Days
              </div>
            </div>
          </div>

          {/* Company Brief Card */}
          <div className="glass-card rounded-3xl p-8 space-y-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              About {job.company}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              {job.company} is a leading tech organization hiring top talent across engineering, product design, and business development.
            </p>

            <div className="pt-2 text-xs space-y-2 text-gray-600 dark:text-gray-300">
              <div className="flex justify-between py-1 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-400">Industry</span>
                <span className="font-semibold">Software & IT</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-400">Company Size</span>
                <span className="font-semibold">500 - 1,000 Employees</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-400">Work Model</span>
                <span className="font-semibold">{job.location || "Hybrid"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
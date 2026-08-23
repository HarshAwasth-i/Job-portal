import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  BriefcaseBusiness,
  IndianRupee,
  Heart,
  Sparkles,
  ArrowUpRight,
  Building2,
  Clock,
} from "lucide-react";

const JobCard = ({ job }) => {
  const [saved, setSaved] = useState(false);

  // Generate deterministic gradient background for company avatar based on company name
  const getCompanyColor = (name = "") => {
    const colors = [
      "from-blue-600 to-indigo-600",
      "from-purple-600 to-pink-600",
      "from-emerald-500 to-teal-700",
      "from-amber-500 to-orange-600",
      "from-indigo-600 to-purple-600",
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash += name.charCodeAt(i);
    return colors[hash % colors.length];
  };

  const skillsList = job.skills
    ? Array.isArray(job.skills)
      ? job.skills
      : job.skills.split(",")
    : [];

  return (
    <Card className="group relative rounded-3xl border border-gray-200/80 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-lg shadow-gray-200/40 dark:shadow-none hover:shadow-2xl hover:shadow-indigo-500/10 hover:border-indigo-500/40 dark:hover:border-indigo-500/40 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between">
      {/* Featured Ribbon Glow */}
      {job.featured && (
        <div className="absolute -top-12 -right-12 w-28 h-28 bg-gradient-to-br from-amber-400/30 to-indigo-500/30 rounded-full blur-xl pointer-events-none" />
      )}

      <CardContent className="p-6 relative z-10 flex-1 flex flex-col justify-between">
        <div>
          {/* Header row: Company logo avatar, Company name, Bookmark */}
          <div className="flex justify-between items-start gap-4">
            <div className="flex items-center gap-3.5">
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${getCompanyColor(
                  job.company
                )} text-white font-black text-lg flex items-center justify-center shadow-md shrink-0 group-hover:scale-105 transition-transform duration-300`}
              >
                {job.company ? job.company.charAt(0).toUpperCase() : <Building2 size={20} />}
              </div>

              <div>
                <p className="text-xs font-bold tracking-wide uppercase text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                  {job.company}
                  {job.featured && (
                    <span className="bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 text-[10px] px-2 py-0.5 rounded-full font-extrabold flex items-center gap-0.5 border border-amber-300/50">
                      <Sparkles size={10} /> Featured
                    </span>
                  )}
                </p>

                <h3 className="text-xl font-bold mt-1 text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                  {job.title}
                </h3>
              </div>
            </div>

            <button
              onClick={() => setSaved(!saved)}
              aria-label="Save job"
              className={`p-2.5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                saved
                  ? "bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-800 text-red-500 scale-110"
                  : "bg-gray-50 dark:bg-gray-800/60 border-gray-200 dark:border-gray-700 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
              }`}
            >
              <Heart size={18} fill={saved ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Quick Details Badges */}
          <div className="grid grid-cols-2 gap-2.5 mt-5 text-xs text-gray-600 dark:text-gray-300">
            <div className="flex items-center gap-1.5 bg-gray-100/70 dark:bg-gray-800/50 px-3 py-2 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
              <MapPin size={14} className="text-indigo-500 shrink-0" />
              <span className="truncate">{job.location || "Remote"}</span>
            </div>

            <div className="flex items-center gap-1.5 bg-gray-100/70 dark:bg-gray-800/50 px-3 py-2 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
              <BriefcaseBusiness size={14} className="text-purple-500 shrink-0" />
              <span className="truncate">{job.job_type || job.type || "Full Time"}</span>
            </div>

            <div className="flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-semibold px-3 py-2 rounded-xl border border-emerald-200/60 dark:border-emerald-900/50 col-span-2">
              <IndianRupee size={14} className="shrink-0" />
              <span>{job.salary || "Competitive"}</span>
              {job.experience && (
                <span className="ml-auto text-[11px] font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  <Clock size={12} /> {job.experience}
                </span>
              )}
            </div>
          </div>

          {/* Skills Chips */}
          {skillsList.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-4">
              {skillsList.slice(0, 4).map((skill) => (
                <Badge
                  key={skill.trim()}
                  variant="secondary"
                  className="bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 border border-indigo-200/50 dark:border-indigo-800/40 text-[11px] px-2.5 py-0.5 rounded-lg font-medium"
                >
                  {skill.trim()}
                </Badge>
              ))}
              {skillsList.length > 4 && (
                <Badge variant="outline" className="text-[10px] text-gray-400">
                  +{skillsList.length - 4} more
                </Badge>
              )}
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800">
          <Link to={`/job/${job.id}`}>
            <Button className="w-full rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold shadow-md shadow-indigo-500/20 group-hover:shadow-lg group-hover:shadow-indigo-500/30 transition-all duration-300 py-5 flex items-center justify-center gap-2 cursor-pointer">
              View Role & Apply <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default JobCard;
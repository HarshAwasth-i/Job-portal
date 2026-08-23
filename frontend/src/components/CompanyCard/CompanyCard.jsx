import { Building2, Star, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CompanyCard = ({ company }) => {
  // Deterministic gradient background for company avatar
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

  return (
    <div className="group relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-gray-200/80 dark:border-gray-800 rounded-3xl p-6 shadow-lg shadow-gray-200/40 dark:shadow-none hover:shadow-2xl hover:shadow-indigo-500/10 hover:border-indigo-500/40 dark:hover:border-indigo-500/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${getCompanyColor(company.name)} text-white font-black text-xl flex items-center justify-center shadow-md shrink-0 group-hover:scale-105 transition-transform duration-300`}>
            {company.name ? company.name.charAt(0).toUpperCase() : <Building2 size={24} />}
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {company.name}
            </h3>
            <div className="flex items-center gap-1.5 mt-1 text-xs text-amber-500 font-semibold">
              <Star size={14} fill="currentColor" />
              <span>4.8</span>
              <span className="text-gray-400 font-normal">· Product & Tech</span>
            </div>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold border border-indigo-200/50 dark:border-indigo-800/40">
          {company.jobs} Jobs
        </span>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800/80 flex items-center justify-between">
        <span className="text-xs text-gray-500 dark:text-gray-400">Actively Hiring</span>
        <Link
          to={`/jobs?search=${encodeURIComponent(company.name)}`}
          className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center gap-1 group-hover:translate-x-1 transition-transform"
        >
          View Roles <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default CompanyCard;
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BriefcaseBusiness, User, Sparkles, ArrowRight, FileText, PlusCircle } from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
              <Sparkles size={14} /> Personal Dashboard
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mt-1">
              Welcome Back, {user?.name || "Member"} 👋
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Select your role portal to manage applications or post engineering roles.
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="glass-card rounded-3xl p-8 space-y-4 hover:border-indigo-500/40 transition">
          <div className="w-14 h-14 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <User size={28} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Job Seeker Portal
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
            Track your submitted job applications, manage uploaded resume files, and check recruiter interview schedules.
          </p>
          <Link to="/candidate" className="block pt-2">
            <Button className="w-full rounded-2xl py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold">
              Open Candidate Dashboard <ArrowRight size={16} className="ml-1" />
            </Button>
          </Link>
        </div>

        <div className="glass-card rounded-3xl p-8 space-y-4 hover:border-purple-500/40 transition">
          <div className="w-14 h-14 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center">
            <BriefcaseBusiness size={28} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Recruiter & Employer Portal
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
            Create new job postings, edit existing role specifications, and evaluate candidate applications and resumes.
          </p>
          <Link to="/recruiter" className="block pt-2">
            <Button className="w-full rounded-2xl py-5 bg-purple-600 hover:bg-purple-700 text-white font-bold">
              Open Recruiter Dashboard <ArrowRight size={16} className="ml-1" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
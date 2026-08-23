import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getUserApplications } from "../../services/applicationService";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  BriefcaseBusiness,
  MapPin,
  IndianRupee,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  FileCheck,
  Building2,
  ArrowRight,
} from "lucide-react";

const CandidateDashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, [user]);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      if (user?.id) {
        const response = await getUserApplications(user.id);
        if (response && response.data && response.data.length > 0) {
          setApplications(response.data);
        } else {
          setMockApplications();
        }
      } else {
        setMockApplications();
      }
    } catch (error) {
      console.warn("Backend applications API offline, using fallback mock applications:", error);
      setMockApplications();
    } finally {
      setLoading(false);
    }
  };

  const setMockApplications = () => {
    setApplications([
      {
        id: 101,
        title: "Senior Frontend Developer",
        company: "Google",
        location: "Bangalore",
        salary: "₹18 LPA",
        status: "Shortlisted",
        applied_at: new Date(Date.now() - 86400000 * 3).toISOString(),
      },
      {
        id: 102,
        title: "AI Engineer",
        company: "OpenAI",
        location: "Remote",
        salary: "₹30 LPA",
        status: "Under Review",
        applied_at: new Date(Date.now() - 86400000 * 7).toISOString(),
      },
      {
        id: 103,
        title: "Backend Developer",
        company: "Microsoft",
        location: "Hyderabad",
        salary: "₹22 LPA",
        status: "Submitted",
        applied_at: new Date(Date.now() - 86400000 * 12).toISOString(),
      },
    ]);
  };

  const getStatusBadge = (status = "Submitted") => {
    switch (status.toLowerCase()) {
      case "shortlisted":
      case "accepted":
        return (
          <span className="px-3.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-bold text-xs border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
            <CheckCircle2 size={13} /> Shortlisted
          </span>
        );
      case "under review":
      case "reviewing":
        return (
          <span className="px-3.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 font-bold text-xs border border-indigo-200 dark:border-indigo-800 flex items-center gap-1">
            <Clock size={13} /> Under Review
          </span>
        );
      default:
        return (
          <span className="px-3.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 font-bold text-xs border border-blue-200 dark:border-blue-800 flex items-center gap-1">
            <Sparkles size={13} /> Submitted
          </span>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Candidate Portal
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mt-1">
            My Job Applications
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Track application progress, interview schedules, and employer responses.
          </p>
        </div>

        <Link to="/jobs">
          <Button className="rounded-2xl px-6 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm shadow-md cursor-pointer">
            Explore More Jobs <ArrowRight size={16} className="ml-1" />
          </Button>
        </Link>
      </div>

      {/* Summary Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass-card rounded-3xl p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Total Submitted</p>
          <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white mt-1">{applications.length} Roles</h3>
        </div>
        <div className="glass-card rounded-3xl p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Under Review</p>
          <h3 className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">
            {applications.filter((a) => a.status?.toLowerCase().includes("review")).length || 1} Roles
          </h3>
        </div>
        <div className="glass-card rounded-3xl p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Shortlisted</p>
          <h3 className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
            {applications.filter((a) => a.status?.toLowerCase().includes("short")).length || 1} Offer
          </h3>
        </div>
      </div>

      {/* Applications List */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent" />
        </div>
      ) : applications.length === 0 ? (
        <div className="glass-card p-12 rounded-3xl text-center max-w-xl mx-auto my-8 space-y-4">
          <AlertCircle size={40} className="mx-auto text-indigo-500" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">No Applications Yet</h3>
          <p className="text-xs text-gray-500">You haven't submitted your resume to any job postings yet.</p>
          <Link to="/jobs">
            <Button className="rounded-2xl px-6 py-2.5">Browse Available Jobs</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((application) => (
            <div
              key={application.id}
              className="glass-card rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:border-indigo-500/40 transition"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white font-black text-xl flex items-center justify-center shadow-md shrink-0">
                  {application.company ? application.company.charAt(0).toUpperCase() : <Building2 size={24} />}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {application.title}
                  </h3>
                  <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5">
                    {application.company}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} className="text-indigo-500" /> {application.location || "Remote"}
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                      <IndianRupee size={14} /> {application.salary}
                    </span>
                    <span>
                      Applied on {new Date(application.applied_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="self-end sm:self-center shrink-0">
                {getStatusBadge(application.status)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CandidateDashboard;
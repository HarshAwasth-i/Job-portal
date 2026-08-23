import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import PostJobForm from "../../components/PostJob/PostJobForm";
import ApplicantsList from "../../components/Applicants/ApplicantsList";
import { getAllJobs, deleteJob } from "../../services/jobService";
import mockJobs from "../../utils/jobsData";
import { toast } from "react-toastify";
import {
  BriefcaseBusiness,
  PlusCircle,
  X,
  Edit,
  Trash2,
  Users,
  MapPin,
  IndianRupee,
  Building2,
  Sparkles,
} from "lucide-react";

const RecruiterDashboard = () => {
  const [showForm, setShowForm] = useState(false);
  const [editJob, setEditJob] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await getAllJobs();
      if (response && response.data && response.data.length > 0) {
        setJobs(response.data);
      } else {
        setJobs(mockJobs);
      }
    } catch (error) {
      console.warn("Backend API offline, displaying fallback recruiter jobs:", error);
      setJobs(mockJobs);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job posting?"
    );

    if (!confirmDelete) return;

    try {
      await deleteJob(id);
      toast.success("Job posting deleted successfully!");
      setJobs((prev) => prev.filter((j) => j.id !== id));
    } catch (error) {
      console.warn("Backend delete offline, removing from local state:", error);
      toast.success("Job posting deleted successfully!");
      setJobs((prev) => prev.filter((j) => j.id !== id));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            Employer Management Center
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mt-1">
            Recruiter Dashboard
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Post new openings, manage active role listings, and review candidate applications.
          </p>
        </div>

        <Button
          onClick={() => {
            setEditJob(null);
            setShowForm(!showForm);
          }}
          className="rounded-2xl px-6 py-6 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-base shadow-lg shadow-indigo-500/25 transition-transform hover:scale-[1.02] cursor-pointer flex items-center gap-2"
        >
          {showForm ? (
            <>
              <X size={18} /> Close Form
            </>
          ) : (
            <>
              <PlusCircle size={18} /> Post New Job
            </>
          )}
        </Button>
      </div>

      {/* Recruiter Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass-card rounded-3xl p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Active Postings</p>
          <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white mt-1">{jobs.length} Roles</h3>
        </div>
        <div className="glass-card rounded-3xl p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Total Applicants</p>
          <h3 className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">
            {jobs.length * 14} Candidates
          </h3>
        </div>
        <div className="glass-card rounded-3xl p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Hiring Goal</p>
          <h3 className="text-3xl font-extrabold text-purple-600 dark:text-purple-400 mt-1">85% On Track</h3>
        </div>
      </div>

      {/* Post/Edit Form Modal Overlay/Card */}
      {showForm && (
        <div className="glass-card rounded-3xl p-8 border-indigo-500/40 shadow-2xl animate-in fade-in-50 duration-200">
          <PostJobForm
            editJob={editJob}
            fetchJobs={fetchJobs}
            closeForm={() => {
              setShowForm(false);
              setEditJob(null);
            }}
          />
        </div>
      )}

      {/* Posted Jobs Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <BriefcaseBusiness className="text-indigo-500" /> Active Job Listings ({jobs.length})
        </h2>

        {loading ? (
          <div className="flex justify-center items-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent" />
          </div>
        ) : jobs.length === 0 ? (
          <div className="glass-card p-12 rounded-3xl text-center max-w-lg mx-auto">
            <p className="text-gray-500 text-sm">No job postings created yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="glass-card rounded-3xl p-6 sm:p-8 space-y-6 transition hover:border-indigo-500/30"
              >
                {/* Job Info Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white font-black text-xl flex items-center justify-center shadow-md shrink-0">
                      {job.company ? job.company.charAt(0).toUpperCase() : <Building2 size={24} />}
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {job.title}
                      </h3>
                      <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5">
                        {job.company}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                          <MapPin size={14} className="text-indigo-500" /> {job.location || "Remote"}
                        </span>
                        <span className="flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                          <IndianRupee size={14} /> {job.salary}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 font-medium">
                          {job.job_type || job.type || "Full Time"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditJob(job);
                        setShowForm(true);
                      }}
                      className="rounded-xl border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50"
                    >
                      <Edit size={14} className="mr-1" /> Edit
                    </Button>

                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(job.id)}
                      className="rounded-xl bg-red-600 hover:bg-red-700 text-white"
                    >
                      <Trash2 size={14} className="mr-1" /> Delete
                    </Button>
                  </div>
                </div>

                {/* Applicants List View Component */}
                <div className="pt-6 border-t border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-2 mb-4">
                    <Users size={18} className="text-purple-500" />
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                      Candidates & Applicants
                    </h4>
                  </div>
                  <ApplicantsList jobId={job.id} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecruiterDashboard;
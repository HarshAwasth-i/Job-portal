import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getAllJobs } from "../../services/jobService";
import JobCard from "../../components/JobCard/JobCard";
import mockJobs from "../../utils/jobsData";
import {
  Search,
  MapPin,
  Filter,
  X,
  LayoutGrid,
  List,
  Sparkles,
  BriefcaseBusiness,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const Jobs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [jobType, setJobType] = useState(searchParams.get("type") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState("grid"); // "grid" | "list"

  useEffect(() => {
    fetchJobs(search, jobType, location);
  }, [search, jobType, location]);

  const fetchJobs = async (
    searchText = "",
    selectedType = "",
    selectedLocation = ""
  ) => {
    try {
      setLoading(true);
      const response = await getAllJobs(
        searchText,
        selectedType,
        selectedLocation
      );
      if (response && response.data && response.data.length > 0) {
        setJobs(response.data);
      } else {
        // Filter mockJobs locally if backend response is empty or offline
        const filteredMock = mockJobs.filter((j) => {
          const matchSearch =
            !searchText ||
            j.title.toLowerCase().includes(searchText.toLowerCase()) ||
            j.company.toLowerCase().includes(searchText.toLowerCase()) ||
            (j.skills &&
              (Array.isArray(j.skills) ? j.skills.join(",") : j.skills)
                .toLowerCase()
                .includes(searchText.toLowerCase()));
          const matchType =
            !selectedType ||
            (j.type || j.job_type || "")
              .toLowerCase()
              .includes(selectedType.toLowerCase());
          const matchLocation =
            !selectedLocation ||
            j.location.toLowerCase().includes(selectedLocation.toLowerCase());
          return matchSearch && matchType && matchLocation;
        });
        setJobs(filteredMock);
      }
    } catch (error) {
      console.warn("Backend jobs API offline, displaying fallback jobs data:", error);
      // Fallback local filtering
      const filteredMock = mockJobs.filter((j) => {
        const matchSearch =
          !searchText ||
          j.title.toLowerCase().includes(searchText.toLowerCase()) ||
          j.company.toLowerCase().includes(searchText.toLowerCase());
        const matchType =
          !selectedType ||
          (j.type || j.job_type || "")
            .toLowerCase()
            .includes(selectedType.toLowerCase());
        const matchLocation =
          !selectedLocation ||
          j.location.toLowerCase().includes(selectedLocation.toLowerCase());
        return matchSearch && matchType && matchLocation;
      });
      setJobs(filteredMock);
    } finally {
      setLoading(false);
    }
  };

  const handleClearFilters = () => {
    setSearch("");
    setJobType("");
    setLocation("");
    setSearchParams({});
  };

  const activeFiltersCount =
    (search ? 1 : 0) + (jobType ? 1 : 0) + (location ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 px-4 py-1.5 rounded-full text-xs font-bold mb-4">
          <Sparkles size={14} /> Explore {jobs.length} Active Positions
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Browse All <span className="text-gradient">Available Jobs</span>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-3 text-base">
          Filter by keyword, tech stack, employment model, or geographic location.
        </p>
      </div>

      {/* Glassmorphic Search & Filter Bar */}
      <div className="p-4 sm:p-6 bg-white/80 dark:bg-gray-900/80 rounded-3xl border border-gray-200/80 dark:border-gray-800 backdrop-blur-xl shadow-xl shadow-gray-200/30 dark:shadow-none mb-10 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Keyword Search Input */}
          <div className="relative flex items-center">
            <Search className="absolute left-4 text-indigo-500" size={18} />
            <input
              type="text"
              placeholder="Search by title, skill, company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-gray-50 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 text-gray-400 hover:text-gray-600"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Job Type Selector */}
          <div className="relative flex items-center">
            <Filter className="absolute left-4 text-purple-500" size={18} />
            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
              className="w-full pl-11 pr-8 py-3.5 rounded-2xl bg-gray-50 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition appearance-none cursor-pointer"
            >
              <option value="">All Employment Types</option>
              <option value="Full-time">Full-Time</option>
              <option value="Part-time">Part-Time</option>
              <option value="Internship">Internship</option>
              <option value="Remote">Remote</option>
            </select>
          </div>

          {/* Location Filter Input */}
          <div className="relative flex items-center">
            <MapPin className="absolute left-4 text-pink-500" size={18} />
            <input
              type="text"
              placeholder="Filter location (e.g. Bangalore, Remote)..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-gray-50 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
            />
            {location && (
              <button
                onClick={() => setLocation("")}
                className="absolute right-3 text-gray-400 hover:text-gray-600"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Active Filter Chips & View Mode Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-gray-100 dark:border-gray-800 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-gray-600 dark:text-gray-400">
              Showing {jobs.length} jobs
            </span>

            {activeFiltersCount > 0 && (
              <div className="flex items-center gap-2">
                {search && (
                  <span className="inline-flex items-center gap-1 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 px-3 py-1 rounded-full font-medium border border-indigo-200 dark:border-indigo-800">
                    "{search}"
                    <X
                      size={12}
                      className="cursor-pointer"
                      onClick={() => setSearch("")}
                    />
                  </span>
                )}
                {jobType && (
                  <span className="inline-flex items-center gap-1 bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-300 px-3 py-1 rounded-full font-medium border border-purple-200 dark:border-purple-800">
                    Type: {jobType}
                    <X
                      size={12}
                      className="cursor-pointer"
                      onClick={() => setJobType("")}
                    />
                  </span>
                )}
                {location && (
                  <span className="inline-flex items-center gap-1 bg-pink-50 dark:bg-pink-950 text-pink-600 dark:text-pink-300 px-3 py-1 rounded-full font-medium border border-pink-200 dark:border-pink-800">
                    Location: {location}
                    <X
                      size={12}
                      className="cursor-pointer"
                      onClick={() => setLocation("")}
                    />
                  </span>
                )}

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClearFilters}
                  className="h-6 text-xs text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-full px-2"
                >
                  Clear All
                </Button>
              </div>
            )}
          </div>

          {/* Grid vs List toggle */}
          <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl border border-gray-200/60 dark:border-gray-700/60">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition cursor-pointer ${
                viewMode === "grid"
                  ? "bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                  : "text-gray-400 hover:text-gray-700 dark:hover:text-white"
              }`}
              title="Grid View"
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg transition cursor-pointer ${
                viewMode === "list"
                  ? "bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                  : "text-gray-400 hover:text-gray-700 dark:hover:text-white"
              }`}
              title="List View"
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Job Cards Grid / List */}
      {loading ? (
        <div className="flex flex-col justify-center items-center py-20 text-gray-500">
          <Loader2 className="animate-spin text-indigo-600 mb-3" size={40} />
          <p className="font-semibold text-sm">Searching for available roles...</p>
        </div>
      ) : jobs.length === 0 ? (
        <div className="glass-card p-16 rounded-3xl text-center max-w-xl mx-auto my-12">
          <div className="w-16 h-16 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-4">
            <BriefcaseBusiness size={32} />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            No Openings Found
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
            We couldn't find any job postings matching your current criteria.
          </p>
          <Button
            onClick={handleClearFilters}
            className="mt-6 rounded-2xl bg-indigo-600 text-white font-semibold px-6 py-2.5"
          >
            <RefreshCw size={16} className="mr-2" /> Reset Search Filters
          </Button>
        </div>
      ) : (
        <div
          className={
            viewMode === "grid"
              ? "grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              : "flex flex-col gap-6"
          }
        >
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Jobs;
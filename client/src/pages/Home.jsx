import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import bgImage from "../assets/bg.jpg";

export default function Home() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalStudents: 0,
    averageMarks: 0,
    topper: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      fetchStats();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchStats = async () => {
    try {
      const res = await API.get("/students/dashboard");
      setStats(res.data);
    } catch (error) {
      console.log("Stats not available for public view");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-b from-white via-blue-300 to-blue-600 min-h-screen text-black">
      {/* Navigation Bar */}
      <nav className="bg-white backdrop-blur-md border-b border-purple-500/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            
           <h1 className="text-2xl font-bold text-black">
  EduTrack
</h1>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => navigate("/login")}
              className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition transform hover:scale-105 text-white font-semibold"
            >
              Login
            </button>
            <button
              onClick={() => navigate("/signup")}
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 transition transform hover:scale-105 text-white font-semibold"
            >
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text */}
          <div className="space-y-8">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
                <span className="bg-gradient-to-r from-black via-gray-500 to-gray-700 bg-clip-text text-transparent">
                  Smart Student
                </span>
                <br />
                <span className="text-black">Management System</span>
              </h2>
              <p className="text-xl text-gray-700 mb-6 leading-relaxed">
                Simplify the management of your educational institution with a
                modern and user-friendly platform. Monitor student performance,
                handle grades efficiently, and make smart decisions based on
                data with ease.
              </p>
            </div>

            {/* Feature List */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-500/30 rounded-lg flex items-center justify-center">
                  ✓
                </div>
                <span className="text-lg">
                  Real-time student performance tracking
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-500/30 rounded-lg flex items-center justify-center">
                  ✓
                </div>
                <span className="text-lg">
                  Comprehensive analytics dashboard
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-pink-500/30 rounded-lg flex items-center justify-center">
                  ✓
                </div>
                <span className="text-lg">
                  Secure admin and student portals
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-500/30 rounded-lg flex items-center justify-center">
                  ✓
                </div>
                <span className="text-lg">Instant password management</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={() => navigate("/login")}
                className="px-8 py-4 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 font-semibold text-lg transition transform hover:scale-105 shadow-lg text-white font-semibold"
              >
                Get Started
              </button>
              <button
                onClick={() => navigate("/signup")}
                className="px-8 py-4 rounded-lg border-2 border-purple-500 text-purple-700 hover:bg-purple-500/10 font-semibold text-lg transition transform hover:scale-105"
              >
                Create Account
              </button>
            </div>
          </div>

          {/* Right Side - Illustration */}
          <div className="relative h-96 md:h-full">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-3xl blur-3xl"></div>
            <div className="relative bg-gradient-to-br from-blue-500/10 to-purple-600/10 backdrop-blur-xl rounded-3xl border border-purple-500/20 h-full flex items-center justify-center">
              <div
                className="h-full w-full text-center rounded-2xl p-14"
                style={{
                  backgroundImage: `url(${bgImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {!loading && stats.totalStudents > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Live Statistics
            </h3>
            <p className="text-gray-400 text-lg">Current performance metrics</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Total Students Card */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-blue-500/30 hover:border-blue-500/60 transition">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-semibold text-gray-300">
                    Total Students
                  </h4>
                  <div className="text-4xl">👥</div>
                </div>
                <p className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                  {stats.totalStudents}
                </p>
                <p className="text-gray-400 mt-2 text-sm">Enrolled students</p>
              </div>
            </div>

            {/* Average Marks Card */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-purple-400 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-purple-500/30 hover:border-purple-500/60 transition">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-semibold text-gray-300">
                    Avg. Marks
                  </h4>
                  <div className="text-4xl">📈</div>
                </div>
                <p className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                  {stats.averageMarks.toFixed(1)}
                </p>
                <p className="text-gray-400 mt-2 text-sm">Out of 100</p>
              </div>
            </div>

            {/* Topper Card */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-pink-400 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-pink-500/30 hover:border-pink-500/60 transition">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-semibold text-gray-300">
                    Top Performer
                  </h4>
                  <div className="text-4xl">🏆</div>
                </div>
                <p className="text-3xl font-bold text-pink-400 truncate">
                  {stats.topper?.userId?.name || "N/A"}
                </p>
                <p className="text-gray-400 mt-2 text-sm">
                  {stats.topper
                    ? `${stats.topper.marks} marks`
                    : "No data available"}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Powerful Features
          </h3>
          <p className="text-white text-lg">
            Everything you need to manage your institution
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-white">
          {[
            {
              icon: "👨‍💼",
              title: "Admin Dashboard",
              desc: "Complete control over students and grades",
            },
            {
              icon: "📊",
              title: "Analytics",
              desc: "Detailed insights and performance metrics",
            },
            {
              icon: "🔐",
              title: "Secure Access",
              desc: "Role-based authentication and authorization",
            },
            {
              icon: "⚡",
              title: "Real-time Sync",
              desc: "Instant updates across all devices",
            },
            {
              icon: "🎓",
              title: "Student Portal",
              desc: "Personal profile and progress tracking",
            },
            {
              icon: "🔔",
              title: "Notifications",
              desc: "Stay updated with instant alerts",
            },
            {
              icon: "🛡️",
              title: "Data Security",
              desc: "Enterprise-grade encryption",
            },
            {
              icon: "🚀",
              title: "Lightning Fast",
              desc: "Optimized for performance",
            },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-purple-500/20 rounded-xl p-14 hover:border-purple-500/60 hover:bg-slate-800/80 transition group"
            >
              <div className="text-4xl mb-3 group-hover:scale-125 transition">
                {feature.icon}
              </div>
              <h4 className="text-lg font-semibold mb-4">{feature.title}</h4>
              <p className="text-gray-400 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 backdrop-blur-xl rounded-3xl border border-purple-500/30 p-12 md:p-16 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Institution?
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of educational institutions already using EduTrack to
            streamline their operations.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/signup")}
              className="px-10 py-4 rounded-lg bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 font-semibold text-lg transition transform hover:scale-105 shadow-lg"
            >
              Start Free Trial
            </button>
            <button
              onClick={() => navigate("/login")}
              className="px-10 py-4 rounded-lg border-2 border-blue-500 text-blue-400 hover:bg-blue-500/10 font-semibold text-lg transition transform hover:scale-105"
            >
              Login to Dashboard
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* <footer className="border-t border-purple-500/20 bg-black/20 backdrop-blur mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-sm">📚</div>
                <h4 className="font-bold">EduTrack</h4>
              </div>
              <p className="text-gray-400 text-sm">Smart student management made easy</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-purple-400 transition">Features</a></li>
                <li><a href="#" className="hover:text-purple-400 transition">Pricing</a></li>
                <li><a href="#" className="hover:text-purple-400 transition">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-purple-400 transition">About</a></li>
                <li><a href="#" className="hover:text-purple-400 transition">Blog</a></li>
                <li><a href="#" className="hover:text-purple-400 transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-purple-400 transition">Privacy</a></li>
                <li><a href="#" className="hover:text-purple-400 transition">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-purple-500/20 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 EduTrack. All rights reserved.</p>
          </div>
        </div>
      </footer> */}
    </div>
  );
}

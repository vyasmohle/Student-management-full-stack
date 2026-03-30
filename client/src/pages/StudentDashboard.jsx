import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function StudentDashboard() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [passwordForm, setPasswordForm] = useState({ oldPassword: "", newPassword: "", confirmPassword: "" });

  useEffect(() => {
    API.get("/students/me").then((res) => {
      setData(res.data);
      setLoading(false);
    });
  }, []);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess("");
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError("Passwords do not match!");
      return;
    }

    try {
      await API.post("/auth/change-password", {
        oldPassword: passwordForm.oldPassword,
        newPassword: passwordForm.newPassword,
      });
      setPasswordSuccess("✅ Password changed successfully!");
      setTimeout(() => {
        setShowPasswordModal(false);
        setPasswordForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
        setPasswordSuccess("");
      }, 2000);
    } catch (error) {
      setPasswordError(error.response?.data?.msg || "Failed to change password");
    }
  };

  return (
    <div className="bg-gradient-to-b from-white via-blue-400 to-blue-600  min-h-screen text-white">
      <Navbar />
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl text-black font-bold mb-2">My Profile</h1>
            <p className="text-gray-700">View your academic information and manage your account</p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-80">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-400">Loading your profile...</p>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {/* Profile Card */}
              <div className="md:col-span-2 group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-75 transition duration-500"></div>
                
                <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/30 hover:border-purple-500/60 transition">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-3xl">
                      👨‍🎓
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{data.userId?.name}</h2>
                      <p className="text-gray-400">{data.userId?.email}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-700/30 rounded-lg p-4 border border-purple-500/20">
                        <p className="text-gray-400 text-sm mb-1">Age</p>
                        <p className="text-2xl font-bold text-blue-400">{data.userId?.age}</p>
                      </div>
                      <div className="bg-slate-700/30 rounded-lg p-4 border border-purple-500/20">
                        <p className="text-gray-400 text-sm mb-1">Course</p>
                        <p className="text-2xl font-bold text-purple-400">{data.course || "N/A"}</p>
                      </div>
                    </div>

                    <div className="bg-slate-700/30 rounded-lg p-4 border border-purple-500/20">
                      <p className="text-gray-400 text-sm mb-3">📋 Subject Marks</p>
                      {data.subjects && data.subjects.length > 0 ? (
                        <div className="space-y-3">
                          <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                              <thead>
                                <tr className="border-b border-purple-500/20">
                                  <th className="text-left py-2 px-2 text-gray-400">Subject</th>
                                  <th className="text-right py-2 px-2 text-gray-400">Marks</th>
                                </tr>
                              </thead>
                              <tbody>
                                {data.subjects.map((subject, idx) => (
                                  <tr key={idx} className="border-b border-purple-500/10 hover:bg-slate-600/20">
                                    <td className="py-2 px-2 text-gray-300">{subject.name}</td>
                                    <td className="py-2 px-2 text-right text-green-400 font-semibold">
                                      {subject.marks !== null && subject.marks !== undefined ? subject.marks : "—"}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          
                          {data.result?.totalMarks !== null && data.result?.totalMarks !== undefined && (
                            <div className="bg-slate-600/30 rounded p-3 border border-green-500/20 mt-3">
                              <div className="flex justify-between items-center">
                                <span className="text-gray-300 font-semibold">Total</span>
                                <span className="text-2xl font-bold text-green-400">{data.result.totalMarks}</span>
                              </div>
                            </div>
                          )}
                          
                          {data.result?.grade && (
                            <div className="text-center p-3 bg-blue-500/20 rounded border border-blue-500/30">
                              <p className="text-gray-400 text-sm">Grade</p>
                              <p className="text-3xl font-bold text-blue-400">{data.result.grade}</p>
                            </div>
                          )}
                        </div>
                      ) : (
                        <p className="text-gray-500">Awaiting subject marks</p>
                      )}
                    </div>

                    {data.result?.comments && (
                      <div className="bg-slate-700/30 rounded-lg p-4 border border-purple-500/20">
                        <p className="text-gray-400 text-sm mb-3">💬 Feedback</p>
                        <p className="text-gray-300 leading-relaxed">{data.result.comments}</p>
                        {data.result.resultDate && (
                          <p className="text-xs text-gray-500 mt-2">
                            Published: {new Date(data.result.resultDate).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    )}

                    <button 
                      onClick={() => setShowPasswordModal(true)}
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 rounded-lg transition transform hover:scale-105 mt-6"
                    >
                      🔐 Change Password
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Stats Card */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl blur opacity-0 group-hover:opacity-75 transition duration-500"></div>
                
                <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/30 hover:border-purple-500/60 transition h-full">
                  <h3 className="text-lg font-bold mb-6">Account Status</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-gray-300">Active Student</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-300">Full Access</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <span className="text-gray-300">Verified Email</span>
                    </div>
                  </div>

                  <div className="mt-8 p-4 bg-slate-700/30 rounded-lg border border-purple-500/20">
                    <p className="text-xs text-gray-400 mb-2">Account Created</p>
                    <p className="text-sm text-gray-300">
                      {data.userId?.createdAt ? new Date(data.userId?.createdAt).toLocaleDateString() : "N/A"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Password Modal */}
        {showPasswordModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center p-4 z-50">
            <div className="group relative max-w-md w-full">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-75 transition duration-500"></div>
              
              <div className="relative bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/30">
                <h3 className="text-2xl font-bold mb-6">Change Password</h3>

                {passwordError && (
                  <div className="mb-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
                    <p className="text-red-300 text-sm">{passwordError}</p>
                  </div>
                )}

                {passwordSuccess && (
                  <div className="mb-4 p-4 bg-green-500/20 border border-green-500/50 rounded-lg">
                    <p className="text-green-300 text-sm">{passwordSuccess}</p>
                  </div>
                )}

                <form onSubmit={handleChangePassword} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Current Password
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      required
                      className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                      onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
                      value={passwordForm.oldPassword}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      New Password
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      required
                      minLength="6"
                      className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                      onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                      value={passwordForm.newPassword}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      required
                      minLength="6"
                      className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                      onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                      value={passwordForm.confirmPassword}
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-semibold py-3 rounded-lg transition transform hover:scale-105"
                    >
                      Update Password
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowPasswordModal(false);
                        setPasswordForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
                        setPasswordError("");
                        setPasswordSuccess("");
                      }}
                      className="flex-1 bg-slate-600 hover:bg-slate-700 text-white font-semibold py-3 rounded-lg transition"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
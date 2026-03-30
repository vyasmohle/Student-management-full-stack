import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function AdminDashboard() {
  const [data, setData] = useState({});
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({});
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [resetPasswordModal, setResetPasswordModal] = useState({ show: false, userId: null });
  const [newPassword, setNewPassword] = useState("");
  const [resultModal, setResultModal] = useState({ show: false, studentId: null });
  const [resultForm, setResultForm] = useState({ subjects: [], grade: "", comments: "" });

  useEffect(() => {
    fetchDashboard();
    fetchStudents();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/students/dashboard");
      setData(res.data);
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await API.get("/students");
      setStudents(res.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await API.post("/students", form);
      setForm({});
      fetchStudents();
      fetchDashboard();
      setMessage("✅ Student added successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage(error.response?.data?.msg || "Error adding student");
    }
  };

  const handleUpdate = async (id) => {
    try {
      await API.put(`/students/${id}`, form);
      setEditId(null);
      setForm({});
      fetchStudents();
      fetchDashboard();
      setMessage("✅ Student updated successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage(error.response?.data?.msg || "Error updating student");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        await API.delete(`/students/${id}`);
        fetchStudents();
        fetchDashboard();
        setMessage("✅ Student deleted successfully!");
        setTimeout(() => setMessage(""), 3000);
      } catch (error) {
        setMessage("Error deleting student");
      }
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/reset-password", {
        userId: resetPasswordModal.userId,
        newPassword: newPassword,
      });
      setMessage("✅ Password reset successfully!");
      setResetPasswordModal({ show: false, userId: null });
      setNewPassword("");
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage(error.response?.data?.msg || "Error resetting password");
    }
  };

  const handlePublishResult = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/students/${resultModal.studentId}`, {
        subjects: resultForm.subjects,
        grade: resultForm.grade || null,
        comments: resultForm.comments,
      });
      setMessage("✅ Subject marks published successfully!");
      setResultModal({ show: false, studentId: null });
      setResultForm({ subjects: [], grade: "", comments: "" });
      fetchStudents();
      fetchDashboard();
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage(error.response?.data?.msg || "Error saving subject marks");
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 min-h-screen text-white">
      <Navbar />
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-gray-400">Manage students and track institution performance</p>
          </div>

          {/* Message Alert */}
          {message && (
            <div className={`mb-6 p-4 rounded-lg border ${message.includes("✅") ? "bg-green-500/20 border-green-500/50" : "bg-red-500/20 border-red-500/50"}`}>
              <p className={message.includes("✅") ? "text-green-300" : "text-red-300"}>{message}</p>
            </div>
          )}

          {/* Analytics Cards */}
          {!loading && (
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {/* Total Students */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl blur opacity-0 group-hover:opacity-75 transition duration-500"></div>
                <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-8 border border-blue-500/30 hover:border-blue-500/60 transition">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-gray-300">Total Students</h4>
                    <div className="text-4xl">👥</div>
                  </div>
                  <p className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                    {data.totalStudents}
                  </p>
                  <p className="text-gray-400 mt-2 text-sm">Enrolled students</p>
                </div>
              </div>

              {/* Average Marks */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-purple-400 rounded-2xl blur opacity-0 group-hover:opacity-75 transition duration-500"></div>
                <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/30 hover:border-purple-500/60 transition">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-gray-300">Avg. Marks</h4>
                    <div className="text-4xl">📈</div>
                  </div>
                  <p className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                    {data.averageMarks?.toFixed(1) || 0}
                  </p>
                  <p className="text-gray-400 mt-2 text-sm">Out of 400</p>
                </div>
              </div>

              {/* Topper */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-pink-400 rounded-2xl blur opacity-0 group-hover:opacity-75 transition duration-500"></div>
                <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-8 border border-pink-500/30 hover:border-pink-500/60 transition">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-gray-300">Top Performer</h4>
                    <div className="text-4xl">🏆</div>
                  </div>
                  <p className="text-3xl font-bold text-pink-400 truncate">
                    {data.topper?.userId?.name || "N/A"}
                  </p>
                  <p className="text-gray-400 mt-2 text-sm">
                    {data.topper ? `${data.topper.marks} marks` : "No data available"}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Add Student Form */}
          <div className="group relative mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl blur opacity-0 group-hover:opacity-75 transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/30 hover:border-purple-500/60 transition">
              <h2 className="text-2xl font-bold mb-6">➕ Add New Student</h2>

              <form onSubmit={handleAdd} className="grid md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />

                <input
                  type="email"
                  placeholder="Email"
                  required
                  className="px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />

                <input
                  type="number"
                  placeholder="Age"
                  required
                  className="px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                />

                <input
                  type="password"
                  placeholder="Password"
                  required
                  className="px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />

                <input
                  type="text"
                  placeholder="Course"
                  required
                  className="px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                  onChange={(e) => setForm({ ...form, course: e.target.value })}
                />

                <button className="md:col-span-3 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-semibold py-3 rounded-lg transition transform hover:scale-105">
                  Add Student
                </button>
              </form>
            </div>
          </div>

          {/* Students Table */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-75 transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/30 hover:border-purple-500/60 transition overflow-x-auto">
              <h2 className="text-2xl font-bold mb-6">📋 All Students</h2>

              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-purple-500/20">
                    <th className="p-3 text-gray-300">Name</th>
                    <th className="p-3 text-gray-300">Email</th>
                    <th className="p-3 text-gray-300">Age</th>
                    <th className="p-3 text-gray-300">Course</th>
                    <th className="p-3 text-gray-300">Total</th>
                    <th className="p-3 text-gray-300">Joined</th>
                    <th className="p-3 text-gray-300">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {students.map((s) => (
                    <tr key={s._id} className="border-b border-purple-500/10 hover:bg-slate-700/30 transition">
                      <td className="p-3">{s.userId?.name}</td>
                      <td className="p-3 text-gray-400">{s.userId?.email}</td>
                      <td className="p-3">{s.userId?.age}</td>

                      <td className="p-3">
                        {editId === s._id ? (
                          <input
                            className="w-full px-3 py-2 bg-slate-700/50 border border-purple-500/30 rounded text-white"
                            defaultValue={s.course}
                            onChange={(e) => setForm({ ...form, course: e.target.value })}
                          />
                        ) : (
                          s.course || "N/A"
                        )}
                      </td>

                      <td className="p-3">
                        {s.result?.totalMarks !== null && s.result?.totalMarks !== undefined ? (
                          <div>
                            <span className="text-green-400 font-semibold">{s.result.totalMarks}</span>
                            {s.result.grade && <span className="text-blue-400 ml-2">({s.result.grade})</span>}
                          </div>
                        ) : (
                          <span className="text-gray-500">Not graded</span>
                        )}
                      </td>

                      <td className="p-3 text-sm text-gray-400">{formatDate(s.userId?.createdAt)}</td>

                      <td className="p-3">
                        <div className="flex gap-2 flex-wrap">
                          {editId === s._id ? (
                            <>
                              <button
                                onClick={() => handleUpdate(s._id)}
                                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm transition transform hover:scale-105"
                              >
                                Save
                              </button>
                              <button
                                onClick={() => {
                                  setEditId(null);
                                  setForm({});
                                }}
                                className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-sm transition"
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => setEditId(s._id)}
                                className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1 rounded text-sm transition transform hover:scale-105"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => {
                                  setResultForm({
                                    subjects: s.subjects || [],
                                    grade: s.result?.grade || "",
                                    comments: s.result?.comments || "",
                                  });
                                  setResultModal({ show: true, studentId: s._id });
                                }}
                                className="bg-orange-600 hover:bg-orange-700 text-white px-3 py-1 rounded text-sm transition transform hover:scale-105"
                              >
                                📋 Subjects
                              </button>
                              <button
                                onClick={() =>
                                  setResetPasswordModal({ show: true, userId: s.userId._id })
                                }
                                className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded text-sm transition transform hover:scale-105"
                              >
                                Reset Pass
                              </button>
                              <button
                                onClick={() => handleDelete(s._id)}
                                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition transform hover:scale-105"
                              >
                                Delete
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {students.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-400 text-lg">No students found. Add one to get started!</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reset Password Modal */}
        {resetPasswordModal.show && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center p-4 z-50">
            <div className="group relative max-w-md w-full">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-75 transition duration-500"></div>
              
              <div className="relative bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/30">
                <h3 className="text-2xl font-bold mb-6">Reset Student Password</h3>

                <form onSubmit={handleResetPassword} className="space-y-4">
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
                      onChange={(e) => setNewPassword(e.target.value)}
                      value={newPassword}
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 rounded-lg transition transform hover:scale-105"
                    >
                      Reset Password
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setResetPasswordModal({ show: false, userId: null });
                        setNewPassword("");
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

        {/* Publish Result Modal */}
        {resultModal.show && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center p-4 z-50 overflow-y-auto">
            <div className="group relative max-w-2xl w-full my-8">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl blur opacity-0 group-hover:opacity-75 transition duration-500"></div>
              
              <div className="relative bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/30 max-h-[80vh] overflow-y-auto">
                <h3 className="text-2xl font-bold mb-6">📋 Add Subject Marks</h3>

                <form onSubmit={handlePublishResult} className="space-y-4">
                  {/* Subjects Input */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <label className="block text-sm font-medium text-gray-300">
                        Subjects & Marks
                      </label>
                      <span className="text-xs text-gray-400">
                        {resultForm.subjects.length}/4
                      </span>
                    </div>
                    <div className="space-y-3">
                      {resultForm.subjects.map((subject, idx) => (
                        <div key={idx} className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Subject name"
                            value={subject.name}
                            onChange={(e) => {
                              const updated = [...resultForm.subjects];
                              updated[idx].name = e.target.value;
                              setResultForm({ ...resultForm, subjects: updated });
                            }}
                            className="flex-1 px-4 py-2 bg-slate-700/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                          />
                          <input
                            type="number"
                            placeholder="Marks (0-100)"
                            min="0"
                            max="100"
                            value={subject.marks || ""}
                            onChange={(e) => {
                              const updated = [...resultForm.subjects];
                              updated[idx].marks = e.target.value ? parseInt(e.target.value) : null;
                              setResultForm({ ...resultForm, subjects: updated });
                            }}
                            className="w-24 px-4 py-2 bg-slate-700/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const updated = resultForm.subjects.filter((_, i) => i !== idx);
                              setResultForm({ ...resultForm, subjects: updated });
                            }}
                            className="bg-red-500/50 hover:bg-red-600 text-white px-3 py-2 rounded transition"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        disabled={resultForm.subjects.length >= 4}
                        onClick={() => {
                          if (resultForm.subjects.length < 4) {
                            setResultForm({
                              ...resultForm,
                              subjects: [...resultForm.subjects, { name: "", marks: null }],
                            });
                          }
                        }}
                        className={`w-full py-2 rounded-lg transition border border-dashed ${
                          resultForm.subjects.length >= 4
                            ? 'bg-slate-700/20 border-gray-500/20 text-gray-500 cursor-not-allowed'
                            : 'bg-slate-700/50 hover:bg-slate-600/50 border-purple-500/30 text-gray-300 hover:text-gray-200'
                        }`}
                      >
                        + Add Subject {resultForm.subjects.length >= 4 && '(Max 4 reached)'}
                      </button>
                    </div>
                  </div>

                  {/* Display Total */}
                  {resultForm.subjects.length > 0 && resultForm.subjects.some(s => s.marks !== null) && (
                    <div className="bg-slate-700/30 rounded-lg p-3 border border-purple-500/20">
                      <p className="text-sm text-gray-400">Total Marks</p>
                      <p className="text-2xl font-bold text-green-400">
                        {resultForm.subjects.reduce((sum, s) => sum + (s.marks || 0), 0)}
                      </p>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Grade
                    </label>
                    <select
                      className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                      onChange={(e) => setResultForm({ ...resultForm, grade: e.target.value })}
                      value={resultForm.grade}
                    >
                      <option value="">-- Select Grade --</option>
                      <option value="A">A (Excellent)</option>
                      <option value="B">B (Good)</option>
                      <option value="C">C (Average)</option>
                      <option value="D">D (Below Average)</option>
                      <option value="F">F (Fail)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Comments
                    </label>
                    <textarea
                      placeholder="Add feedback or comments..."
                      rows="3"
                      className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition resize-none"
                      onChange={(e) => setResultForm({ ...resultForm, comments: e.target.value })}
                      value={resultForm.comments}
                    ></textarea>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white font-semibold py-3 rounded-lg transition transform hover:scale-105"
                    >
                      Save Marks
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setResultModal({ show: false, studentId: null });
                        setResultForm({ subjects: [], grade: "", comments: "" });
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
import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { FiUsers, FiBook, FiBarChart2, FiTrash2, FiLock, FiUnlock, FiSearch, FiLogOut, FiRefreshCw } from "react-icons/fi"
import "./AdminDashboard.css"

function AdminDashboard() {
  const navigate = useNavigate()
  const [admin, setAdmin] = useState(null)
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("stats")
  const [searchTerm, setSearchTerm] = useState("")
  const [deleting, setDeleting] = useState(null)

  useEffect(() => {
    const storedAdmin = localStorage.getItem("admin")
    if (!storedAdmin) {
      navigate("/adminlogin")
      return
    }
    setAdmin(JSON.parse(storedAdmin))
    fetchData()
  }, [navigate])

  const fetchData = async () => {
    setLoading(true)
    try {
      const [statsRes, usersRes, skillsRes] = await Promise.all([
        axios.get("http://localhost:5000/admin/stats"),
        axios.get("http://localhost:5000/admin/users"),
        axios.get("http://localhost:5000/admin/skills"),
      ])

      setStats(statsRes.data)
      setUsers(usersRes.data || [])
      setSkills(skillsRes.data || [])
    } catch (error) {
      console.error("Error fetching data:", error)
      alert("Error loading data. Please try again.")
    }
    setLoading(false)
  }

  const deleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user? All their skills will also be deleted.")) {
      return
    }

    setDeleting(userId)
    try {
      const res = await axios.delete(`http://localhost:5000/admin/user/${userId}`)
      if (res.data.success) {
        setUsers((prev) => prev.filter((u) => u.id !== userId))
        setSkills((prev) => prev.filter((s) => s.user_id !== userId))
        alert("User deleted successfully")
      }
    } catch (error) {
      alert("Error deleting user: " + error.response?.data?.message)
    }
    setDeleting(null)
  }

  const blockUser = async (userId, shouldBlock) => {
    try {
      const res = await axios.put(`http://localhost:5000/admin/user/${userId}/block`, {
        shouldBlock,
      })
      if (res.data.success) {
        setUsers((prev) =>
          prev.map((u) => (u.id === userId ? { ...u, status: shouldBlock ? "blocked" : "active" } : u))
        )
        alert(`User ${shouldBlock ? "blocked" : "unblocked"} successfully`)
      }
    } catch (error) {
      alert("Error updating user status: " + error.response?.data?.message)
    }
  }

  const deleteSkill = async (skillId) => {
    if (!window.confirm("Are you sure you want to delete this skill?")) {
      return
    }

    setDeleting(skillId)
    try {
      const res = await axios.delete(`http://localhost:5000/admin/skill/${skillId}`)
      if (res.data.success) {
        setSkills((prev) => prev.filter((s) => s.id !== skillId))
        alert("Skill deleted successfully")
      }
    } catch (error) {
      alert("Error deleting skill: " + error.response?.data?.message)
    }
    setDeleting(null)
  }

  const logout = () => {
    localStorage.removeItem("admin")
    navigate("/adminlogin")
  }

  if (loading) {
    return <div className="admin-dashboard"><p>Loading dashboard...</p></div>
  }

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredSkills = skills.filter(
    (skill) =>
      skill.skill_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      skill.user_name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <div className="admin-header">
        <div className="admin-title">
          <FiBarChart2 size={32} />
          <div>
            <h1>Skill bridge Admin Dashboard</h1>
            <p>Welcome, {admin?.name}</p>
          </div>
        </div>
        <button className="btn-logout" onClick={logout}>
          <FiLogOut size={18} />
          Logout
        </button>
      </div>

      {/* Stats Grid */}
      {activeTab === "stats" && stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon users-icon">👥</div>
            <div className="stat-content">
              <p className="stat-label">Total Users</p>
              <p className="stat-value">{stats.total_users}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon skills-icon">📚</div>
            <div className="stat-content">
              <p className="stat-label">Total Skills</p>
              <p className="stat-value">{stats.total_skills}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon admins-icon">🔑</div>
            <div className="stat-content">
              <p className="stat-label">Admins</p>
              <p className="stat-value">{stats.total_admins}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon messages-icon">💬</div>
            <div className="stat-content">
              <p className="stat-label">Total Messages</p>
              <p className="stat-value">{stats.total_messages}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon blocked-icon">⛔</div>
            <div className="stat-content">
              <p className="stat-label">Blocked Users</p>
              <p className="stat-value">{stats.blocked_users}</p>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === "stats" ? "active" : ""}`}
          onClick={() => setActiveTab("stats")}
        >
          <FiBarChart2 size={18} />
          Statistics
        </button>
        <button
          className={`tab-btn ${activeTab === "users" ? "active" : ""}`}
          onClick={() => setActiveTab("users")}
        >
          <FiUsers size={18} />
          Users ({users.length})
        </button>
        <button
          className={`tab-btn ${activeTab === "skills" ? "active" : ""}`}
          onClick={() => setActiveTab("skills")}
        >
          <FiBook size={18} />
          Skills ({skills.length})
        </button>
        <button className="tab-btn refresh-btn" onClick={fetchData}>
          <FiRefreshCw size={18} />
          Refresh
        </button>
      </div>

      {/* Users Tab */}
      {activeTab === "users" && (
        <div className="admin-section">
          <h2>Manage Users</h2>
          <div className="search-box">
            <FiSearch size={20} />
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone || "—"}</td>
                    <td>
                      <span className={`badge badge-${user.role}`}>{user.role}</span>
                    </td>
                    <td>
                      <span className={`badge badge-${user.status}`}>{user.status}</span>
                    </td>
                    <td className="actions-cell">
                      {user.role === "user" && (
                        <>
                          <button
                            className="action-btn block-btn"
                            onClick={() => blockUser(user.id, user.status === "active")}
                            disabled={deleting === user.id}
                            title={user.status === "active" ? "Block user" : "Unblock user"}
                          >
                            {user.status === "active" ? <FiLock size={16} /> : <FiUnlock size={16} />}
                          </button>
                          <button
                            className="action-btn delete-btn"
                            onClick={() => deleteUser(user.id)}
                            disabled={deleting === user.id}
                            title="Delete user"
                          >
                            <FiTrash2 size={16} />
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Skills Tab */}
      {activeTab === "skills" && (
        <div className="admin-section">
          <h2>Manage Skills</h2>
          <div className="search-box">
            <FiSearch size={20} />
            <input
              type="text"
              placeholder="Search skills by name or user..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>User Email</th>
                  <th>Teaching</th>
                  <th>Wants to Learn</th>
                  <th>Type</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSkills.map((skill) => (
                  <tr key={skill.id}>
                    <td>{skill.user_name}</td>
                    <td>{skill.user_email}</td>
                    <td>{skill.skill_name}</td>
                    <td>{skill.learn_skill}</td>
                    <td>
                      <span className={`badge badge-${skill.skill_type}`}>{skill.skill_type}</span>
                    </td>
                    <td className="actions-cell">
                      <button
                        className="action-btn delete-btn"
                        onClick={() => deleteSkill(skill.id)}
                        disabled={deleting === skill.id}
                        title="Delete skill"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard

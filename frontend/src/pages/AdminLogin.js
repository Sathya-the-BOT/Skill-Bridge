import { useState } from "react"
import axios from "axios"
import { useNavigate, Link } from "react-router-dom"
import { FiMail, FiLock, FiAlertCircle, FiCheckCircle, FiArrowRight } from "react-icons/fi"
import "./Auth.css"

function AdminLogin() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [msg, setMsg] = useState("")
  const [msgType, setMsgType] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const login = async () => {
    if (!email || !password) {
      setMsg("Please fill in all fields")
      setMsgType("error")
      return
    }

    setLoading(true)
    try {
      const res = await axios.post("http://localhost:5000/adminLogin", {
        email,
        password,
      })

      if (res.data.success) {
        localStorage.setItem("admin", JSON.stringify(res.data.admin))
        setMsg("Admin login successful! Redirecting...")
        setMsgType("success")
        setTimeout(() => navigate("/admin/dashboard"), 1500)
      } else {
        setMsg(res.data.message || "Login failed")
        setMsgType("error")
      }
    } catch (error) {
      setMsg(error.response?.data?.message || "Connection error. Please try again.")
      setMsgType("error")
    }
    setLoading(false)
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter") login()
  }

  return (
    <div className="auth-container">
      <div className="auth-sidebar">
        <div className="auth-sidebar-content">
          <h1 className="auth-sidebar-title">Admin Portal</h1>
          <p className="auth-sidebar-text">
            Access the Skill bridge admin dashboard to manage users, skills, and platform settings.
          </p>
          <div className="auth-features">
            <div className="feature">
              <span className="feature-icon">🔐</span>
              <p>Secure Access</p>
            </div>
            <div className="feature">
              <span className="feature-icon">📊</span>
              <p>Analytics & Stats</p>
            </div>
            <div className="feature">
              <span className="feature-icon">⚙️</span>
              <p>Manage Platform</p>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-form-container">
        <div className="auth-card">
          <div className="auth-header">
            <h2>Admin Sign In</h2>
            <p>Access your admin dashboard</p>
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className="input-wrapper">
              <FiMail className="input-icon" />
              <input
                type="email"
                placeholder="Enter your admin email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={handleKeyPress}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="input-wrapper">
              <FiLock className="input-icon" />
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                className="form-input"
              />
            </div>
          </div>

          {msg && (
            <div className={`message message-${msgType}`}>
              {msgType === "error" ? (
                <FiAlertCircle className="message-icon" />
              ) : (
                <FiCheckCircle className="message-icon" />
              )}
              <span>{msg}</span>
            </div>
          )}

          <button
            className="btn-primary btn-block"
            onClick={login}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Signing In...
              </>
            ) : (
              <>
                Sign In to Admin Dashboard
                <FiArrowRight size={18} />
              </>
            )}
          </button>

          <div className="auth-divider">
            <span>New admin?</span>
          </div>

          <Link to="/adminregister" style={{ textDecoration: "none" }}>
            <button className="btn-secondary btn-block">
              Create Admin Account
            </button>
          </Link>

          <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid #e5e7eb", textAlign: "center", fontSize: "12px", color: "#9ca3af" }}>
            <span>Looking for user login?</span>
            <Link to="/" style={{ color: "#667eea", textDecoration: "none", fontWeight: "600", marginLeft: "4px" }}>
              Sign in as User
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin

import { useState } from "react"
import axios from "axios"
import { Link } from "react-router-dom"
import { FiUser, FiMail, FiLock, FiKey, FiAlertCircle, FiCheckCircle, FiArrowRight } from "react-icons/fi"
import "./Auth.css"

function AdminRegister() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [secretKey, setSecretKey] = useState("")
  const [msg, setMsg] = useState("")
  const [msgType, setMsgType] = useState("")
  const [loading, setLoading] = useState(false)

  const validatePassword = (pwd) => {
    const regex = /^(?=.*[!@#$%^&*]).{8,}$/
    return regex.test(pwd)
  }

  const register = async () => {
    if (!name || !email || !password || !secretKey) {
      setMsg("Please fill in all fields")
      setMsgType("error")
      return
    }

    if (!validatePassword(password)) {
      setMsg("Password must be 8+ chars with at least one special character (!@#$%^&*)")
      setMsgType("error")
      return
    }

    setLoading(true)
    try {
      const res = await axios.post("http://localhost:5000/adminRegister", {
        name,
        email,
        password,
        secretKey,
      })

      if (res.data.success) {
        setMsg("Admin account created! Redirecting to admin login...")
        setMsgType("success")
        setTimeout(() => (window.location.href = "/adminlogin"), 2000)
      } else {
        setMsg(res.data.message || "Registration failed")
        setMsgType("error")
      }
    } catch (error) {
      setMsg(error.response?.data?.message || "Connection error. Please try again.")
      setMsgType("error")
    }
    setLoading(false)
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter") register()
  }

  return (
    <div className="auth-container">
      <div className="auth-sidebar">
        <div className="auth-sidebar-content">
          <h1 className="auth-sidebar-title">Admin Access</h1>
          <p className="auth-sidebar-text">
            Create an admin account to manage Skill bridge platform, users, and skills.
          </p>
          <div className="auth-features">
            <div className="feature">
              <span className="feature-icon">🔐</span>
              <p>Secure Admin Access</p>
            </div>
            <div className="feature">
              <span className="feature-icon">⚙️</span>
              <p>Full Control</p>
            </div>
            <div className="feature">
              <span className="feature-icon">👥</span>
              <p>Manage Users</p>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-form-container">
        <div className="auth-card">
          <div className="auth-header">
            <h2>Admin Registration</h2>
            <p>Set up your admin account</p>
          </div>

          <div className="form-group">
            <label className="form-label">Full Name</label>
            <div className="input-wrapper">
              <FiUser className="input-icon" />
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyPress={handleKeyPress}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className="input-wrapper">
              <FiMail className="input-icon" />
              <input
                type="email"
                placeholder="Enter your email"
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
                placeholder="Min 8 chars + 1 special char (!@#$%^&*)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Admin Secret Key</label>
            <div className="input-wrapper">
              <FiKey className="input-icon" />
              <input
                type="password"
                placeholder="Enter admin secret key"
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
                onKeyPress={handleKeyPress}
                className="form-input"
              />
            </div>
            <span className="placeholder-hint">Ask your system administrator for the secret key</span>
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
            onClick={register}
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Admin Account"}
          </button>

          <div className="auth-footer">
            <span>Already have an admin account?</span>
            <Link to="/adminlogin" style={{ textDecoration: "none" }}>
              <button className="btn-link">
                Sign In
                <FiArrowRight size={16} />
              </button>
            </Link>
          </div>

          <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid #e5e7eb", textAlign: "center", fontSize: "12px", color: "#9ca3af" }}>
            <span>Looking for user registration?</span>
            <Link to="/register" style={{ color: "#667eea", textDecoration: "none", fontWeight: "600", marginLeft: "4px" }}>
              Sign up as User
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminRegister

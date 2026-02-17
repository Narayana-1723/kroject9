import { useState } from 'react'
import React from 'react'
import './App.css'

export default function App() {

  const IMGURL = import.meta.env.BASE_URL;

  const [isLoginView, setIsLoginView] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  function switchView() {
    setIsLoginView(!isLoginView);
    setErrorMsg(""); // clear error when switching
  }

  function handleLogin() {

    // simple validation
    if (email.trim() === "" || password.trim() === "") {
      setErrorMsg("⚠ Please enter both email and password");
      return;
    }

    if (password.length < 6) {
      setErrorMsg("⚠ Password must be at least 6 characters");
      return;
    }

    // If everything correct
    setErrorMsg("");
    alert("Login Successful 🎉");
  }

  return (
    <div className='app'>

      {isLoginView &&
        <div className='login-container'>
          <h2>Sign in with email</h2>

          <div className='input-group'>
            <img className='left-icon' src={IMGURL + "msg.jpg"} alt="" />
            <input
              type='text'
              placeholder='Enter email ID'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className='input-group'>
            <img className='left-icon' src={IMGURL + "lock.jpg"} alt="" />
            <input
              type='password'
              placeholder='Enter a valid password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <img className='right-icon' src={IMGURL + "spectate.jpg"} alt="" />
          </div>

          {/* 🔴 Error Message */}
          {errorMsg && <p className="error-text">{errorMsg}</p>}

          <button onClick={handleLogin}>Sign in</button>

          <p>
            Don't have an account?
            <label onClick={switchView}> Sign up</label>
          </p>
        </div>
      }

      {!isLoginView &&
        <div className='login-container'>
          <h2>Register for new account</h2>
          <p>
            If you already have an account?
            <label onClick={switchView}> Sign in</label>
          </p>
        </div>
      }

    </div>
  )
}
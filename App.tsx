import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Deadlines from './deadlines.jsx';

export default function App() {
  const [page, setPage] = useState('login');

  if (page === 'deadlines') return <Deadlines />;

  return (
    <div className="page">
      <div className="frame">
        <div className="left">
          <div className="illustration">
            <ArtWaves />
          </div>
          <h2 className="left-title">Autocom Deadliner</h2>
          <p className="left-sub">
            Streamline your energy project management and never meet a complaints deadline again.
          </p>
        </div>
        <div className="right">
          <div className="card">
            <h1 className="h1">Sign in to your account</h1>
            <p className="sub">Welcome back</p>
            <p className="sub">Please enter your details</p>
            <form
              className="form"
              onSubmit={(e) => {
                e.preventDefault();
                setPage('deadlines');
              }}
            >
              <div className="field">
                <span className="label">Email address</span>
                <input type="email" className="input" placeholder="you@example.com" />
              </div>
              <div className="field">
                <span className="label">Password</span>
                <input type="password" className="input" placeholder="••••••••" />
              </div>
              <div className="row">
                <label className="cb">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <a className="link" href="" onClick={(e)=>e.preventDefault()}>Forgot your password?</a>
              </div>
              <button className="btn" type="submit">Sign in</button>
              <p className="note">
                Don’t have an account?{' '}
                <a className="link" href="" onClick={(e)=>{e.preventDefault();setPage('deadlines')}}>Sign up</a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArtWaves() {
  return (
    <svg viewBox="0 0 400 400" style={{width:'100%',height:'100%'}}>
      <defs>
        <linearGradient id="bg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#0f766e"/><stop offset="100%" stopColor="#0b876f"/>
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#bg)"/>
      <path d="M0 260 C 60 230, 140 300, 200 270 C 260 240, 340 300, 400 270 L 400 400 L 0 400 Z" fill="#71dbc7" opacity="0.7"/>
      <path d="M0 220 C 60 190, 140 260, 200 230 C 260 200, 340 260, 400 230 L 400 400 L 0 400 Z" fill="#a3efe2" opacity="0.9"/>
      <path d="M0 200 C 60 170, 140 230, 200 200 C 260 170, 340 230, 400 200" stroke="#e6fffb" strokeWidth="6" fill="none"/>
    </svg>
  );
}
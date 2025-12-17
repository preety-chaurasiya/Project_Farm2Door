import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const { login, signup, resetPassword } = useContext(AuthContext);
  const [mode, setMode] = useState('login'); // login | signup | forgot
  const nav = useNavigate();
  // feedback state
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // login state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // signup state
  const [name, setName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  //for Setting avatar preview
  useEffect(() => {
    if (!avatarFile) return setAvatarPreview(null);
    const fr = new FileReader();
    fr.onload = () => setAvatarPreview(fr.result);
    fr.readAsDataURL(avatarFile);
  }, [avatarFile]);
  //file to base64
  function toBase64(file) {
    return new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onload = () => res(fr.result);
      fr.onerror = rej;
      fr.readAsDataURL(file);
    });
  }

  async function handleSignup(e) {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!name || !signupEmail || !signupPassword) return setError('Please fill required fields');
    let avatar = null;

    if (avatarFile) {
      try { avatar = await toBase64(avatarFile); } catch { }
    }
    const res = signup({ name, email: signupEmail, password: signupPassword, phone, avatar });
    if (!res.ok) return alert(res.message || 'Signup failed');
    setSuccess('Signup successful — you are logged in');
    nav('/');
  }
  //function for login
  function handleLogin(e) {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!email || !password) return setError('Enter email and password');
    const res = login({ email, password });
    if (!res.ok) return setError(res.message || 'Login failed');
    setSuccess('Login successful');
    nav('/');
  }
  //function for reset password
  function handleReset(e) {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!email) return setError('Enter your email');
    const res = resetPassword(email);
    if (!res.ok) return setError(res.message || 'Reset failed');
    setSuccess(`Password reset. New password: ${res.newPassword}`);
  }
  //rendering login/signup/forgot password forms
  return (
    <div className="page-container">
      <div className="auth-card">
        <h2 style={{ margin: 0, marginBottom: 6, textAlign: 'center' }}>{mode === 'signup' ? 'Create your account' : mode === 'forgot' ? 'Reset password' : 'Welcome back'}</h2>
        <p style={{ marginTop: 0, marginBottom: 14, textAlign: 'center', color: 'var(--muted)' }}>{mode === 'signup' ? 'Sign up to start ordering from local farms' : 'Sign in to continue to Farm2Door'}</p>

        <div className="auth-tabs">
          <button className={`nav-btn ${mode === 'login' ? 'active' : ''}`} onClick={() => setMode('login')}>Login</button>
          <button className={`nav-btn ${mode === 'signup' ? 'active' : ''}`} onClick={() => setMode('signup')}>Sign up</button>
          {/* <button className={`nav-btn ${mode === 'forgot' ? 'active' : ''}`} onClick={() => setMode('forgot')}>Forgot</button> */}
        </div>

        {mode === 'login' && (
          <form onSubmit={handleLogin} className="auth-form">
            {error && <div style={{ color: 'var(--danger)' }}>{error}</div>}
            {success && <div style={{ color: 'var(--accent)' }}>{success}</div>}
            <input aria-label="Email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input aria-label="Password" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <div className="auth-help">
              <div />
              {/* <button type="button" className="btn-link" onClick={() => setMode('forgot')}>Forgot password?</button> */}
            </div>
            <button type="submit" className="btn-primary">Sign in</button>
            <div style={{ textAlign: 'center', marginTop: 6 }}>
              <small className="auth-help">Don't have an account? <button className="btn-link" onClick={() => setMode('signup')}>Create one</button></small>
            </div>
          </form>
        )}

        {mode === 'signup' && (
          <form onSubmit={handleSignup} className="auth-form">
            {error && <div style={{ color: 'var(--danger)' }}>{error}</div>}
            {success && <div style={{ color: 'var(--accent)' }}>{success}</div>}
            <input aria-label="Name" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
            <input aria-label="Email" placeholder="Email" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} />
            <input aria-label="Password" placeholder="Password" type="password" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} />
            <input aria-label="Phone" placeholder="Phone (optional)" value={phone} onChange={(e) => setPhone(e.target.value)} />

            <div className="avatar-upload" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <label style={{ display: 'block', marginBottom: 6, color: 'var(--muted)', cursor: 'pointer' }}>
                <input style={{ display: 'none' }} type="file" accept="image/*" onChange={(e) => setAvatarFile(e.target.files?.[0] || null)} />
                Upload photo
              </label>
              {avatarPreview && <img src={avatarPreview} alt="preview" className="avatar-small" />}
            </div>

            <button type="submit" className="btn-primary">Create account</button>
          </form>
        )}

        {/* {mode === 'forgot' && (
          <form onSubmit={handleReset} className="auth-form">
            {error && <div style={{ color: 'var(--danger)' }}>{error}</div>}
            {success && <div style={{ color: 'var(--accent)' }}>{success}</div>}
            <input aria-label="Email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button type="submit" className="btn-primary">Reset Password</button>
            <div style={{ textAlign: 'center', marginTop: 6 }}>
              <small className="auth-help">Remembered? <button className="btn-link" onClick={() => setMode('login')}>Sign in</button></small>
            </div>
          </form>
        )} */}
      </div>
    </div>
  );
}

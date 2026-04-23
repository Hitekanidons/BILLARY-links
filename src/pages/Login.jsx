import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);  // toggle between login and register
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  // If already logged in, redirect to home
  if (currentUser) {
    navigate('/');
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!isLogin && password !== confirmPassword) {
      setErrorMsg("Passwords do not match");
      return;
    }

    try {
      if (isLogin) {
        // Sign In
        await signInWithEmailAndPassword(auth, email, password);
        setSuccessMsg(`Welcome back, ${email.split('@')[0]}! ✨`);
        setTimeout(() => navigate('/'), 1500);
      } else {
        // Sign Up
        await createUserWithEmailAndPassword(auth, email, password);
        setSuccessMsg('Account created successfully! Redirecting...');
        setTimeout(() => navigate('/'), 1500);
      }
    } catch (error) {
      let message = error.message;
      if (message.includes('auth/email-already-in-use')) message = 'Email already registered. Please login.';
      else if (message.includes('auth/invalid-email')) message = 'Invalid email format.';
      else if (message.includes('auth/weak-password')) message = 'Password should be at least 6 characters.';
      else if (message.includes('auth/user-not-found')) message = 'No user found with this email.';
      else if (message.includes('auth/wrong-password')) message = 'Incorrect password.';
      setErrorMsg(message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>{isLogin ? 'Sign In' : 'Create Account'}</h2>
        <p className="login-sub">
          {isLogin ? 'Access your curated universe' : 'Join Billary x Kentrelle'}
        </p>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {!isLogin && (
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          )}
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>
            {isLogin ? 'Login' : 'Register'}
          </button>
        </form>

        <div className="auth-toggle">
          <p>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setErrorMsg('');
                setSuccessMsg('');
                setEmail('');
                setPassword('');
                setConfirmPassword('');
              }}
              className="toggle-btn"
            >
              {isLogin ? 'Register' : 'Sign In'}
            </button>
          </p>
        </div>

        {errorMsg && <p className="error-message">{errorMsg}</p>}
        {successMsg && <p className="success-message">{successMsg}</p>}
      </div>
    </div>
  );
};

export default Login;
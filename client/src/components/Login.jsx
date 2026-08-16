import React, { useContext, useState } from 'react'
import { GeneralContext } from '../context/GeneralContext';

const Login = ({setAuthType}) => {

  const {setEmail, setPassword, login} = useContext(GeneralContext);
  const [showPassword, setShowPassword] = useState(false);
  const [showResetForm, setShowResetForm] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const handleLogin = async (e) =>{
    e.preventDefault();
    await login();
  }

  const handleResetPassword = () => {
    if(resetEmail.trim()) {
      alert(`Password reset link sent to ${resetEmail}`);
      setShowResetForm(false);
      setResetEmail('');
    } else {
      alert('Please enter your email address');
    }
  }

  return (
    <form className="authForm">
        <h2>Login</h2>
        <div className="form-floating mb-3 authFormInputs">
            <input type="email" className="form-control" id="floatingInput" placeholder="name@example.com" 
                                                                  onChange={(e) => setEmail(e.target.value)} />
            <label htmlFor="floatingInput">Email address</label>
        </div>
        <div className="form-floating mb-3 authFormInputs passwordContainer">
            <input type={showPassword ? "text" : "password"} className="form-control" id="floatingPassword" placeholder="Password" 
                                                                  onChange={(e) => setPassword(e.target.value)} /> 
            <label htmlFor="floatingPassword">Password</label>
            <button type="button" className="passwordToggle" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? '🙈' : '👁️'}
            </button>
        </div>
        <button type="submit" className="btn btn-primary" onClick={handleLogin}>Sign in</button>

        {!showResetForm && (
          <p className="forgotPasswordLink" onClick={() => setShowResetForm(true)}>Forgot password?</p>
        )}

        {showResetForm && (
          <div className="resetPasswordForm">
            <input type="email" className="form-control resetEmailInput" placeholder="Enter your email" 
                   value={resetEmail} onChange={(e) => setResetEmail(e.target.value)} />
            <button type="button" className="btn btn-sm btn-secondary" onClick={handleResetPassword}>Send Reset Link</button>
            <button type="button" className="btn btn-sm btn-light" onClick={() => setShowResetForm(false)}>Cancel</button>
          </div>
        )}

        <p>Not registered? <span onClick={()=> setAuthType('register')}>Register</span></p>
    </form>
  )
}

export default Login
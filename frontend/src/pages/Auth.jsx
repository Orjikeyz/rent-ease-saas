
import React, { useState } from 'react'
import '../assets/auth.css'
import AlertPopUp from '../components/AlertPopUp'

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const API_URL = import.meta.env.VITE_BACKEND_API_URL;

  // Alert Pop Up 
  const [notification, setNotification] = useState({ show: false, message: '', type: ''})
  const showNotification = (message, type) => {
    setNotification({ show: true, message: message, type: type })
  }

const handleSubmit = async e => {
  e.preventDefault()
 
  if (isLoading) return

  if (!isLogin && password !== confirmPassword) {
    alert('Passwords do not match')
    return
  }

  setIsLoading(true)

  try {
    const url = isLogin ? `${API_URL}/api/auth/login` : `${API_URL}/api/auth/register`

    const response = await fetch(url, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(
        isLogin
          ? {
              email: email,
              password: password
            }
          : {
              name: fullName,
              email: email,
              password: password
            }
      )
    })

    const data = await response.json()

    if (!response.ok || data.status === "error") {
      setIsLoading(false)
      showNotification(data.message, 'error')

      if (data.message === "Too many requests. Try again later.") return
      return 
    }

    showNotification(data.message, 'success')    
    setTimeout(() => {
      // window.location.href = "./"
    }, 3000);

    console.log(data)
  } catch (error) {
    setIsLoading(false)
    showNotification(data.message || "Something went wrong. Check your server.", 'error')
    return
  }
}

  const switchMode = () => {
    setIsLogin(!isLogin)
    setShowPassword(false)
    setShowConfirmPassword(false)
  }

  return (
    <>
    <AlertPopUp notification={notification} setNotification={setNotification}/>
    <div className='auth-page'>

      {/* Brand / Visual Section */}
      <section className='auth-visual'>
        <div className='visual-top'>
          <div className='auth-logo'>
            <span className='logo-symbol'>R</span>
            <span>rent<span>ease</span></span>
          </div>

          <div className='visual-tag'>
            <span className='tag-dot'></span>
            PROPERTY MANAGEMENT, REIMAGINED
          </div>
        </div>

        <div className='visual-main'>
          <div className='visual-copy'>
            <span className='visual-eyebrow'>
              A BETTER WAY TO MANAGE
            </span>

            <h1>Your properties.<br />Your people. <br />
              <span>Your peace of mind.</span>
            </h1>

            <p> Everything you need to manage properties, connect with tenants and stay ahead of your everyday operations.</p>
          </div>

          {/* Decorative Dashboard Preview */}
          <div className='visual-dashboard'>
            <div className='preview-header'>
              <div>
                <span className='preview-label'>PORTFOLIO OVERVIEW</span>
                <h3>Good things are growing.</h3>
              </div>

              <div className='preview-icon'>✦</div>
            </div>

            <div className='preview-stats'>
              <div className='preview-stat'>
                <span>Total properties</span>
                <strong>03</strong>
                <small>Across your portfolio</small>
              </div>

              <div className='preview-stat'>
                <span>Occupancy rate</span>
                <strong>82%</strong>
                <div className='preview-progress'>
                  <span></span>
                </div>
              </div>
            </div>

            <div className='preview-bottom'>
              <div className='preview-avatar-group'>
                <span>JD</span>
                <span>AM</span>
                <span>TK</span>
                <span>+</span>
              </div>

              <div>
                <strong>Everything in one place.</strong>
                <small>Property management made easier.</small>
              </div>
            </div>
          </div>

          <div className='visual-decoration decoration-one'></div>
          <div className='visual-decoration decoration-two'></div>
        </div>

        <div className='visual-footer'>
          <span>GROW</span>
          <i></i>
          <span>CONNECT</span>
          <i></i>
          <span>THRIVE</span>
        </div>
      </section>

      {/* Authentication Section */}
      <section className='auth-form-section'>
        <div className='auth-mobile-logo'>
          <div className='auth-logo'>
            <span className='logo-symbol'>R</span>
            <span>rent<span>ease</span></span>
          </div>
        </div>

        <div className='auth-container'>

          <div className='auth-heading'>
            <div className='auth-welcome'>
              <span className='welcome-line'></span>
              {isLogin ? 'WELCOME BACK' : 'GET STARTED'}
            </div>

            <h2>
              {isLogin
                ? 'Good to have you back.'
                : 'Create your account.'}
            </h2>

            <p>
              {isLogin
                ? 'Enter your details to access your property workspace.'
                : 'Start building a smarter way to manage your properties.'}
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {!isLogin && (
              <div className='form-group'>
                <label htmlFor='fullName'>Full name</label>

                <div className='input-shell'>
                  <span className='input-icon'>♙</span>
                  <input id='fullName' type='text' placeholder='Enter your full name' onChange={(e)=> setFullName(e.target.value)} autoComplete='name' required />
                </div>
              </div>
            )}

            <div className='form-group'>
              <label htmlFor='email'>Email address</label>

              <div className='input-shell'>
                <span className='input-icon'>✉</span>
                <input id='email' type='email' placeholder='name@example.com' onChange={(e)=> setEmail(e.target.value)} autoComplete='email' required/>
              </div>
            </div>

            <div className='form-group'>
              <div className='label-row'>
                <label htmlFor='password'>Password</label>

                {isLogin && (
                  <a href='/forgot-password'> Forgot password?</a>
                )}
              </div>

              <div className='input-shell'>
                <span className='input-icon'>♧</span>

                <input id='password' type={showPassword ? 'text' : 'password'} onChange={(e)=> setPassword(e.target.value)} placeholder='Enter your password' autoComplete={isLogin ? 'current-password' : 'new-password'} required minLength={6}/>

                <button type='button' className='password-toggle' onClick={() => setShowPassword(!showPassword)}  aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button>
              </div>
            </div>

            {!isLogin && (
              <div className='form-group'>
                <label htmlFor='confirmPassword'>Confirm password</label>

                <div className='input-shell'>
                  <span className='input-icon'>♧</span>

                  <input id='confirmPassword' type={showConfirmPassword ? 'text' : 'password'} onChange={(e)=> setConfirmPassword(e.target.value)} placeholder='Re-enter your password' autoComplete='new-password' required minLength={6} />

                  <button type='button' className='password-toggle' onClick={() => setShowConfirmPassword(!showConfirmPassword)} aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}>{showConfirmPassword ? 'Hide' : 'Show'}</button>
                </div>
              </div>
            )}

            {isLogin && (
              <label className='remember-me'>
                <input type='checkbox' />
                <span>Remember me</span>
              </label>
            )}

          

            <button type='submit' className={isLoading ? 'auth-submit loading': "auth-submit"}>
              <span>
                {isLogin ? 'Sign in to your account' : 'Create your account'}
              </span>
              <span className='submit-arrow'>↗</span>
            </button>

          </form>

          <div className='auth-switch'>
            <span>{isLogin ? "New to Rent Ease?" : 'Already have an account?'}</span>

            <button type='button' onClick={switchMode}>
              {isLogin ? 'Create an account' : 'Sign in instead'}
            </button>
          </div>

          <div className='auth-security'>
            <span>✧</span>
            Your property workspace, always within reach.
          </div>
        </div>

        <div className='auth-bottom'>
          <span>© {new Date().getFullYear()} Rent Ease</span>
          <span>Made for better property management.</span>
        </div>
      </section>

    </div>
    </>
  )
}

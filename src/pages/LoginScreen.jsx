import React, { useState } from 'react';
import { Phone } from 'lucide-react';
import Header from '../components/Header';
import { toast } from 'react-toastify';

const LoginScreen = ({ onNavigate, onLogin }) => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOTP = () => {
    if (phone.length !== 10) {
      toast.error('Please enter valid 10 digit phone number');
      return;
    }

    setOtpSent(true);
    toast.success('OTP sent successfully! Use: 1234 (Demo)');
  };

  const handleLogin = () => {
    if (otp === '1234') {
      onLogin({ phone });
      toast.success('Login successful! Welcome back 🎉');
      onNavigate('home');
    } else {
      toast.error('Invalid OTP. Please use: 1234');
    }
  };

  return (
    <div className="screen gradient-bg">
      <div className="floating-squares">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="floating-square"></div>
        ))}
      </div>
      <Header title="Login" onBack={() => onNavigate('welcome')} />

      <div className="login-content">
        <h2 className="welcome-title" style={{ paddingTop: '2rem', paddingBottom: '1rem' }}>Welcome Back!</h2>
        <p className="welcome-subtitle">Enter your phone number to receive an OTP and access your account</p>
        
        <div className="input-group">
          <Phone size={20} className="input-icon" />
          <input
            type="tel"
            placeholder="Enter 10 digit phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
            maxLength={10}
            disabled={otpSent}
          />
        </div>

        {otpSent && (
          <div className="input-group">
            <input
              type="text"
              placeholder="Enter 4 digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
              maxLength={4}
              style={{ paddingLeft: '1.1rem' }}
            />
          </div>
        )}

        <button 
          className="btn-primary" 
          onClick={otpSent ? handleLogin : handleSendOTP}
        >
          {otpSent ? 'Verify OTP & Login' : 'Send OTP'}
        </button>

        {otpSent && (
          <button 
            className="btn-text" 
            onClick={() => {
              setOtpSent(false);
              setOtp('');
              toast.info('Enter your phone number again');
            }}
          >
            Change Phone Number
          </button>
        )}

        <p className="link-text">
          Don't have an account? <span onClick={() => onNavigate('signup')}>Sign Up</span>
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;
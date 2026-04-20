"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Lock, User } from 'lucide-react';
import InputField from '@/components/InputField';
import Button from '@/components/Button';
import { GoogleIcon, AppleIcon } from '@/components/SocialIcons';

/**
 * LoginPage Component
 * 
 * Provides a secure interface for users to authenticate. 
 * Features integrated form validation and responsive design elements.
 */
export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  /**
   * handleLogin
   * 
   * Orchestrates the authentication flow by communicating with the backend API.
   * On success, alerts the user with the session token.
   */
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
      const response = await fetch(`${apiUrl}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await response.json();

      if (response.ok && data.success) {
        alert('Login Successful! Token: ' + data.token);
        // Redirect or store token logic here
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err: any) {
      setError('Connection error. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="iphone-container">
      <h1 style={{ marginTop: '20px', marginBottom: '40px' }}>Login</h1>

      <form onSubmit={handleLogin}>
        <InputField 
          id="email"
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          icon={Mail}
        />
        <InputField 
          id="password"
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          icon={Lock}
        />

        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <Link href="#" className="footer-link" style={{ fontSize: '14px', fontWeight: '400', color: '#666', borderBottom: '1px solid #666' }}>
            Forgot Password?
          </Link>
        </div>

        {error && <p style={{ color: 'red', marginBottom: '16px' }}>{error}</p>}

        <Button type="submit" variant="primary">
          {loading ? 'Logging in...' : 'Login'}
        </Button>
      </form>

      <div className="divider">or</div>

      <div className="button-group" style={{ marginTop: '0' }}>
        <Button variant="google" icon={<GoogleIcon />}>
          Continue with Google
        </Button>
        <Button variant="apple" icon={<AppleIcon />}>
          Continue with Apple
        </Button>
        <Button variant="guest" icon={<User size={20} />}>
          Continue As Guest
        </Button>
      </div>

      <div style={{ textAlign: 'center', marginTop: 'auto' }}>
        <p className="footer-text">
          Need an account? 
          <Link href="#" className="footer-link">Sign up</Link>
        </p>
      </div>
    </main>
  );
}

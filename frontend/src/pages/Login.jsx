import React, { useEffect } from 'react';
import { SignIn, useUser } from '@stackframe/react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const user = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      // Small delay to ensure session is fully updated
      setTimeout(() => {
        // Here we'd typically store the token in localStorage for our API interceptor
        // StackAuth tokens can be retrieved via user.getAuthJson()
        user.getAuthJson().then(auth => {
          if (auth && auth.accessToken) {
            localStorage.setItem('stack-access-token', auth.accessToken);
          }
          navigate('/');
        });
      }, 500);
    }
  }, [user, navigate]);

  return (
    <div style={{ maxWidth: '400px', margin: '5rem auto' }} className="animate-fade">
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem' }}>Welcome Back</h1>
        <p>Sign in to your MetaGen account</p>
      </div>
      <div className="card glass">
        <SignIn fullPage={false} />
      </div>
    </div>
  );
};

export default Login;

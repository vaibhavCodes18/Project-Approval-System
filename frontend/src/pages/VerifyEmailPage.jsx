import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { apiService } from '@/services/api';
import { Button, CircularProgress } from '@mui/material';
import CheckCircle from '@mui/icons-material/CheckCircle';
import ErrorOutline from '@mui/icons-material/ErrorOutlined';

const VerifyEmailPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const navigate = useNavigate();
  
  const [status, setStatus] = useState('loading'); // loading, success, error
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('Invalid verification link. Token is missing.');
      return;
    }

    const verify = async () => {
      try {
        await apiService.verifyAccount(token);
        setStatus('success');
        setMessage('Your email has been successfully verified! You can now log in.');
      } catch (err) {
        setStatus('error');
        setMessage(err.message || 'Failed to verify email. The token might be expired or invalid.');
      }
    };

    verify();
  }, [token]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-card border border-border rounded-xl p-8 text-center shadow-sm">
        {status === 'loading' && (
          <div className="flex flex-col items-center">
            <CircularProgress size={48} sx={{ color: 'hsl(217, 91%, 50%)' }} />
            <h2 className="mt-6 text-xl font-semibold">Verifying your email...</h2>
            <p className="mt-2 text-muted-foreground">Please wait a moment.</p>
          </div>
        )}

        {status === 'success' && (
          <div className="flex flex-col items-center">
            <CheckCircle color="success" sx={{ fontSize: 64, color: '#10b981' }} />
            <h2 className="mt-6 text-2xl font-bold text-foreground">Email Verified!</h2>
            <p className="mt-2 text-muted-foreground">{message}</p>
            <Button
              variant="contained"
              fullWidth
              onClick={() => navigate('/login')}
              sx={{
                mt: 4, py: 1.5, borderRadius: '0.75rem', textTransform: 'none', fontWeight: 600,
                bgcolor: 'hsl(217, 91%, 50%)', '&:hover': { bgcolor: 'hsl(217, 91%, 43%)' }
              }}
            >
              Go to Login
            </Button>
          </div>
        )}

        {status === 'error' && (
          <div className="flex flex-col items-center">
            <ErrorOutline color="error" sx={{ fontSize: 64, color: '#ef4444' }} />
            <h2 className="mt-6 text-2xl font-bold text-foreground">Verification Failed</h2>
            <p className="mt-2 text-muted-foreground">{message}</p>
            <Button
              variant="outlined"
              fullWidth
              component={Link}
              to="/signup"
              sx={{
                mt: 4, py: 1.5, borderRadius: '0.75rem', textTransform: 'none', fontWeight: 600,
              }}
            >
              Back to Sign Up
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyEmailPage;

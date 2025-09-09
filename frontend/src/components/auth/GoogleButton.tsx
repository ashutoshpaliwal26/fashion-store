import React, { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { apiClient } from '../../utils/apiClient';

interface GoogleButtonProps {
  text: string;
  onClick?: () => void;
}

const GoogleButton: React.FC<GoogleButtonProps> = ({ text }) => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSuccess = async (credentials : any) => {
    setIsLoading(true);
    // Simulate API call
    try{
      const res = await apiClient.post("/auth/google", {token : credentials});

      if(res.status === 200){
        toast.success("Successfull");
        localStorage.setItem("uuid", JSON.stringify(res.data.user));
        localStorage.setItem("user_token", JSON.stringify(res.data.token));
        navigate("/");
      }
    }catch(err){
      toast.error((err as Error).message);
    }finally {
      setIsLoading(false);
    }
  };

  const handleError = () => {
    alert('Google sign in failed. Please try again.');
  };

  return (
    <div className="w-full">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={handleError}
        useOneTap={false}
        text={text === 'Sign in with Google' ? 'signin_with' : 'signup_with'}
        shape="pill"
        theme="outline"
        size="large"
        width="100%"
        logo_alignment="center"
      />
      {/* Fallback for development */}
      <button
        onClick={handleSuccess}
        className={`mt-4 w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-full shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 ${isLoading ? 'opacity-75' : ''}`}
        disabled={isLoading}
      >
        {isLoading ? 'Signing in...' : `${text} (Demo)`}
      </button>
    </div>
  );
};

export default GoogleButton;

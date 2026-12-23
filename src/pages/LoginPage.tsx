import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Activity, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LoginForm } from "@/components/auth/LoginForm";
import { LoginVisuals } from "@/components/auth/LoginVisuals";
import { ForgotPasswordModal } from "@/components/auth/ForgotPasswordModal";
import { authApi, LoginRequest, RegisterRequest, DecodedToken } from "@/api/auth";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { jwtDecode } from "jwt-decode";
import { isAxiosError } from "axios";
import { API_ROUTES } from "@/api/endpoints";
import { GlassLoader } from "@/components/ui/GlassLoader";

const LoginPage = () => {
  const [, setLocation] = useLocation();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const { login, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      setLocation("/dashboard");
    }
  }, [isAuthenticated, setLocation]);

  // The backend redirects here with ?error=oauth_failed when Google sign-in fails.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("error") === "oauth_failed") {
      toast.error("Google sign-in failed. Please try again or use email and password.");
      // Drop the query so a refresh doesn't show the message again.
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  const goToDashboard = () => {
    setLocation("/dashboard");   // navigate programmatically
  };

  // Unified handler for both Login and Signup
  const handleAuth = async (data: LoginRequest | RegisterRequest) => {
    setIsLoading(true);
    try {
      let response;
      if (isLogin) {
        // Path A: Sign In
        response = await authApi.login(data);
        toast.success("Welcome back!");
      } else {
        // Path B: Sign Up 
        const signupData = data as RegisterRequest;
        response = await authApi.register({
          email: signupData.email,
          password: signupData.password,
          otp: signupData.otp,
          val: "verifyEmail"// Fallback name since we removed the field
        });
        toast.success("Account created! Logging you in...");
      }

      // The backend sets the access token as an HttpOnly cookie automatically.
      // Verify auth by fetching user data (the cookie is sent via withCredentials).
      const backendUser = await authApi.getUser();
      if (backendUser) {
        const userData = {
          id: backendUser.id || backendUser.userId || "user",
          email: backendUser.email || backendUser.userEmail || data.email,
          name: backendUser.name || backendUser.userName || data.email.split("@")[0],
          role: backendUser.userRole || "ROLE_USER",
        };
        login(userData);
        setLocation("/dashboard");
      } else {
        toast.error("Authentication failed. Please try again.");
        setIsLogin(true);
      }

    } catch (error: unknown) {
      console.error("Auth Failed:", error);
      const msg = (isAxiosError<{ message?: string }>(error) && error.response?.data?.message) || "Authentication failed. Please try again.";
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };



  return (
    <div className="min-h-screen bg-background flex relative w-full">
      {/* Background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[clamp(300px,80vw,600px)] h-[clamp(300px,80vw,600px)] bg-primary/5 organic-blob" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 organic-blob" style={{ animationDelay: "-3s" }} />
      </div>

      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8 relative z-10">
        <div className="w-full max-w-md space-y-6 sm:space-y-8">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Activity className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold">HealthTrack</span>
          </Link>

          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold">
              {isLogin ? "Welcome back!" : "Create your account"}
            </h1>
            <p className="text-muted-foreground">
              {isLogin
                ? "Sign in to continue your health journey"
                : "Start tracking your health today"}
            </p>
          </div>

          {/* Google Sign In */}
          <Button
            variant="outline"
            className="w-full py-6 border-primary/20 hover:bg-primary/5 hover:border-primary/30"
            onClick={() => {
              // Redirect to backend OAuth2 endpoint. 
              const baseUrl = import.meta.env.VITE_API_URL;
              window.location.href = `${baseUrl}${API_ROUTES.AUTH.GOOGLE_AUTH}`;
            }}
          >
            <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </Button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-primary/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-background text-muted-foreground">OR CONTINUE WITH EMAIL</span>
            </div>
          </div>


          {/* Form */}
          <LoginForm
            isLogin={isLogin}
            onSubmit={handleAuth}
            isLoading={isLoading}
            onForgotPassword={() => setShowForgotPassword(true)}
          />

          {/* Toggle */}
          <p className="text-center text-muted-foreground">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:underline font-medium"
            >
              {isLogin ? "Sign up for free" : "Sign in"}
            </button>
          </p>

          {/* Free forever badge */}
          <div className="glass-card p-4 border-primary/20 inner-glow">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Check className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="font-medium text-primary">100% Free Forever</p>
                <p className="text-sm text-muted-foreground">
                  Track meals, workouts, steps, and health checkups without any charges. Ever.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Visual (hidden on mobile) */}
      <div className="hidden lg:block">
        <LoginVisuals />
      </div>

      {isLoading && (
        <GlassLoader state="fetching" message="Authenticating..." />
      )}

      {/* Forgot Password multi-step modal */}
      <ForgotPasswordModal
        isOpen={showForgotPassword}
        onClose={() => setShowForgotPassword(false)}
      />
    </div>
  );
};

export default LoginPage;

import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "./ui/input-otp";
import { Alert, AlertDescription } from "./ui/alert";
import { Badge } from "./ui/badge";
import { useUser } from "./UserContext";
import { toast } from "sonner";
import {
  Shield,
  Train,
  AlertTriangle,
  Eye,
  EyeOff,
} from "lucide-react";

export function LoginPage() {
  const [step, setStep] = useState<
    "credentials" | "otp" | "captcha"
  >("credentials");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [userType, setUserType] = useState("system_admin");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [captchaChallenge] = useState("5 + 3 = ?");

  const { login } = useUser();

  const handleCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Please enter both username and password");
      return;
    }

    setStep("captcha");
  };

  const handleCaptcha = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (captcha !== "8") {
      setError("Incorrect CAPTCHA answer");
      return;
    }

    setStep("otp");
    toast.success("OTP sent to your registered device");
  };

  const handleOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const success = await login(username, password, otp);
      if (success) {
        toast.success("Login successful");
      } else {
        setError("Invalid credentials or OTP");
      }
    } catch (error) {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const mockUsers = [
    {
      id: "ADMIN-001",
      role: "System Admin",
      desc: "Full system access",
    },
    {
      id: "HQ-NR-001",
      role: "HQ Officer",
      desc: "Northern Railway HQ",
    },
    {
      id: "CTL-WR-MUM-001",
      role: "Controller",
      desc: "Mumbai Division",
    },
    {
      id: "SM-NDLS-001",
      role: "Station Master",
      desc: "New Delhi Station",
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-2">
            <Train className="w-8 h-8 text-blue-400" />
            <Shield className="w-8 h-8 text-green-400" />
          </div>
          <h1 className="text-white text-2xl font-bold">
            iRAIL-Control
          </h1>
          <p className="text-slate-400">
            Secure Multi-Factor Authentication
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-center space-x-2">
          <div
            className={`w-3 h-3 rounded-full ${step === "credentials" ? "bg-blue-500" : "bg-green-500"}`}
          />
          <div
            className={`w-8 h-1 ${step === "captcha" || step === "otp" ? "bg-green-500" : "bg-slate-600"}`}
          />
          <div
            className={`w-3 h-3 rounded-full ${step === "captcha" ? "bg-blue-500" : step === "otp" ? "bg-green-500" : "bg-slate-600"}`}
          />
          <div
            className={`w-8 h-1 ${step === "otp" ? "bg-green-500" : "bg-slate-600"}`}
          />
          <div
            className={`w-3 h-3 rounded-full ${step === "otp" ? "bg-blue-500" : "bg-slate-600"}`}
          />
        </div>

        {/* Login Form */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">
              {step === "credentials" && "Step 1: Credentials"}
              {step === "captcha" &&
                "Step 2: CAPTCHA Verification"}
              {step === "otp" && "Step 3: OTP Verification"}
            </CardTitle>
            <CardDescription className="text-slate-400">
              {step === "credentials" &&
                "Enter your username and password"}
              {step === "captcha" &&
                "Solve the CAPTCHA to continue"}
              {step === "otp" &&
                "Enter the OTP sent to your device"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <Alert className="border-red-500 bg-red-500/10">
                <AlertTriangle className="h-4 w-4 text-red-500" />
                <AlertDescription className="text-red-200">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            {step === "credentials" && (
              <form
                onSubmit={handleCredentials}
                className="space-y-4"
              >
                {/* User Type Dropdown */}
                <div className="space-y-2">
                  <Label
                    htmlFor="userType"
                    className="text-slate-200"
                  >
                    User Type
                  </Label>
                  <select
                    id="userType"
                    name="userType"
                    value={userType}
                    onChange={(e) =>
                      setUserType(e.target.value)
                    }
                    className="w-full bg-slate-700/50 border border-slate-600 text-white p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 backdrop-blur-sm appearance-none"
                    required
                  >
                    <option value="system_admin">
                      System Admin
                    </option>
                    <option value="divisional_headquarter">
                      Divisional Headquarter
                    </option>
                    <option value="train_controller">
                      Train Controller
                    </option>
                    <option value="station_master">
                      Station Master
                    </option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="username"
                    className="text-white"
                  >
                    User ID
                  </Label>
                  <Input
                    id="username"
                    type="text"
                    placeholder="Enter User ID (e.g., ADMIN-001)"
                    value={username}
                    onChange={(e) =>
                      setUsername(e.target.value)
                    }
                    className="bg-slate-700 border-slate-600 text-white placeholder-slate-400"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="password"
                    className="text-white"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) =>
                        setPassword(e.target.value)
                      }
                      className="bg-slate-700 border-slate-600 text-white placeholder-slate-400 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-white"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="bg-blue-900/30 border border-blue-700 p-2 rounded text-xs text-center">
                    <span className="text-blue-200">
                      <strong>Default Admin:</strong> ADMIN-001
                      / password123
                    </span>
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  Continue to CAPTCHA
                </Button>
              </form>
            )}

            {step === "captcha" && (
              <form
                onSubmit={handleCaptcha}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label className="text-white">
                    CAPTCHA Challenge
                  </Label>
                  <div className="bg-slate-700 p-4 rounded border border-slate-600 text-center">
                    <span className="text-white text-lg font-mono">
                      {captchaChallenge}
                    </span>
                  </div>
                  <Input
                    type="text"
                    placeholder="Enter your answer"
                    value={captcha}
                    onChange={(e) => setCaptcha(e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white placeholder-slate-400"
                    required
                  />
                </div>
                <div className="flex space-x-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700"
                    onClick={() => setStep("credentials")}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    Verify CAPTCHA
                  </Button>
                </div>
              </form>
            )}

            {step === "otp" && (
              <form onSubmit={handleOTP} className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-white">
                    6-Digit OTP
                  </Label>
                  <div className="flex justify-center">
                    <InputOTP
                      maxLength={6}
                      value={otp}
                      onChange={(value) => setOtp(value)}
                    >
                      <InputOTPGroup>
                        {[0, 1, 2, 3, 4, 5].map((index) => (
                          <InputOTPSlot
                            key={index}
                            index={index}
                            className="bg-slate-700 border-slate-600 text-white"
                          />
                        ))}
                      </InputOTPGroup>
                    </InputOTP>
                  </div>
                  <p className="text-sm text-slate-400 text-center">
                    OTP sent to your registered device
                  </p>
                </div>
                <div className="flex space-x-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700"
                    onClick={() => setStep("captcha")}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-green-600 hover:bg-green-700"
                    disabled={loading || otp.length !== 6}
                  >
                    {loading ? "Verifying..." : "Login"}
                  </Button>
                </div>
                <Button
                  type="button"
                  variant="link"
                  className="w-full text-blue-400 hover:text-blue-300"
                  onClick={() => toast.success("New OTP sent")}
                >
                  Resend OTP
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, User, Shield } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

function LoginForm() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") === "admin" ? "admin" : "user";
  
  const [activeTab, setActiveTab] = useState<"user" | "admin">(initialTab);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    if (activeTab === "user") {
        // User Login
        if (email === "user@crescenttracking.com" && password === "user123") {
          localStorage.setItem("user_auth", "true");
          window.location.href = "/dashboard";
        } else {
          alert("Invalid credentials. Try user@crescenttracking.com / user123");
          setIsLoading(false);
        }
    } else {
        // Admin Login
        if (email === "admin@crescenttracking.com" && password === "admin123") {
          localStorage.setItem("admin_auth", "true");
          window.location.href = "/admin";
        } else {
          alert("Invalid credentials. Try admin@crescenttracking.com / admin123");
          setIsLoading(false);
        }
    }
  };

  return (
    <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">
            {activeTab === "user" ? "User Login" : "Admin Login"}
          </CardTitle>
          <CardDescription className="text-center">
            {activeTab === "user" 
              ? "Enter your credentials to access the tracking dashboard" 
              : "Enter your credentials to access the admin panel"}
          </CardDescription>
        </CardHeader>
        
        {/* Custom Tabs */}
        <div className="px-6 pb-4">
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setActiveTab("user");
                setEmail("");
                setPassword("");
              }}
              className={cn(
                "flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all",
                activeTab === "user" 
                  ? "bg-white text-brand-green shadow-sm" 
                  : "text-slate-500 hover:text-slate-900"
              )}
            >
              <User className="w-4 h-4" />
              User
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab("admin");
                setEmail("");
                setPassword("");
              }}
              className={cn(
                "flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all",
                activeTab === "admin" 
                  ? "bg-white text-brand-red shadow-sm" 
                  : "text-slate-500 hover:text-slate-900"
              )}
            >
              <Shield className="w-4 h-4" />
              Admin
            </button>
          </div>
        </div>

        <form onSubmit={handleLogin}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder={activeTab === "user" ? "user@crescenttracking.com" : "admin@crescenttracking.com"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                {activeTab === "user" && (
                  <Link href="#" className="text-sm text-brand-red hover:underline">
                    Forgot password?
                  </Link>
                )}
              </div>
              <Input 
                id="password" 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button 
              className={cn(
                "w-full transition-colors",
                activeTab === "user" ? "bg-brand-green hover:bg-green-700" : "bg-brand-red hover:bg-red-700"
              )} 
              type="submit" 
              disabled={isLoading}
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Sign In
            </Button>
            {activeTab === "user" && (
              <div className="text-sm text-center text-slate-500">
                Don't have an account?{" "}
                <Link href="/contact" className="text-brand-red hover:underline">
                  Contact Sales
                </Link>
              </div>
            )}
          </CardFooter>
        </form>
      </Card>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <Suspense fallback={<div>Loading...</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}

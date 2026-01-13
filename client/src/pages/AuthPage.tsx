import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertUserSchema, type InsertUser } from "@shared/schema";
import { useAuth, isAuthenticated } from "@/hooks/use-auth";
import { Redirect } from "wouter";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckSquare } from "lucide-react";
import { api } from "@shared/routes";
import { z } from "zod";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

// Login schema is a subset of user schema
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});

export default function AuthPage() {
  const { login, register, isLoggingIn, isRegistering } = useAuth();
  const [activeTab, setActiveTab] = useState("login");

  // Redirect if already logged in
  if (isAuthenticated()) {
    return <Redirect to="/" />;
  }

  // Login Form
  const LoginView = () => {
    const { register: formRegister, handleSubmit, formState: { errors } } = useForm({
      resolver: zodResolver(loginSchema),
    });

    return (
      <form onSubmit={handleSubmit((data: any) => login(data))} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input 
            id="email" 
            type="email" 
            placeholder="name@example.com" 
            {...formRegister("email")} 
            className="bg-secondary/20"
          />
          {errors.email && <span className="text-xs text-destructive">{errors.email.message as string}</span>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input 
            id="password" 
            type="password" 
            {...formRegister("password")} 
            className="bg-secondary/20"
          />
          {errors.password && <span className="text-xs text-destructive">{errors.password.message as string}</span>}
        </div>
        <Button type="submit" className="w-full mt-2 font-semibold" disabled={isLoggingIn}>
          {isLoggingIn ? "Signing in..." : "Sign In"}
        </Button>
      </form>
    );
  };

  // Register Form
  const RegisterView = () => {
    const { register: formRegister, handleSubmit, formState: { errors } } = useForm<InsertUser>({
      resolver: zodResolver(insertUserSchema),
    });

    return (
      <form onSubmit={handleSubmit((data) => register(data))} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="reg-name">Full Name</Label>
          <Input 
            id="reg-name" 
            placeholder="John Doe" 
            {...formRegister("name")} 
            className="bg-secondary/20"
          />
          {errors.name && <span className="text-xs text-destructive">{errors.name.message}</span>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="reg-email">Email</Label>
          <Input 
            id="reg-email" 
            type="email" 
            placeholder="name@example.com" 
            {...formRegister("email")} 
            className="bg-secondary/20"
          />
          {errors.email && <span className="text-xs text-destructive">{errors.email.message}</span>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="reg-password">Password</Label>
          <Input 
            id="reg-password" 
            type="password" 
            {...formRegister("password")} 
            className="bg-secondary/20"
          />
          {errors.password && <span className="text-xs text-destructive">{errors.password.message}</span>}
        </div>
        <Button type="submit" className="w-full mt-2 font-semibold" disabled={isRegistering}>
          {isRegistering ? "Creating account..." : "Create Account"}
        </Button>
      </form>
    );
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left: Branding & Visual */}
      <div className="hidden lg:flex flex-col justify-between bg-primary p-12 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-purple-700 to-indigo-900 opacity-90" />
        
        {/* Unsplash background with overlay */}
        <div className="absolute inset-0 mix-blend-overlay opacity-20">
          {/* scenic mountain landscape abstract */}
          <img 
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2000" 
            alt="Background" 
            className="object-cover w-full h-full"
          />
        </div>

        <div className="relative z-10 flex items-center gap-3">
          <div className="p-2 bg-white/10 backdrop-blur-sm rounded-lg">
            <CheckSquare className="w-6 h-6" />
          </div>
          <span className="font-display font-bold text-2xl tracking-tight">TaskFlow</span>
        </div>

        <div className="relative z-10 max-w-md space-y-6">
          <h1 className="font-display text-5xl font-bold leading-tight">
            Focus on what matters most.
          </h1>
          <p className="text-primary-foreground/80 text-lg leading-relaxed">
            A clean, minimal workspace to organize your tasks, projects, and life. 
            Designed for clarity and built for speed.
          </p>
        </div>

        <div className="relative z-10 text-sm text-primary-foreground/60">
          © 2024 TaskFlow Inc.
        </div>
      </div>

      {/* Right: Auth Forms */}
      <div className="flex items-center justify-center p-6 bg-background">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center space-y-2 lg:hidden">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="p-2 bg-primary rounded-lg text-white">
                <CheckSquare className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl">TaskFlow</span>
            </div>
            <h1 className="text-3xl font-bold font-display">Welcome Back</h1>
          </div>

          <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-4">
                  <TabsTrigger value="login">Login</TabsTrigger>
                  <TabsTrigger value="register">Register</TabsTrigger>
                </TabsList>
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <TabsContent value="login">
                      <CardTitle className="mb-2">Sign In</CardTitle>
                      <CardDescription className="mb-6">
                        Enter your credentials to access your account.
                      </CardDescription>
                      <LoginView />
                    </TabsContent>
                    
                    <TabsContent value="register">
                      <CardTitle className="mb-2">Create Account</CardTitle>
                      <CardDescription className="mb-6">
                        Start organizing your life today.
                      </CardDescription>
                      <RegisterView />
                    </TabsContent>
                  </motion.div>
                </AnimatePresence>
              </Tabs>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
}

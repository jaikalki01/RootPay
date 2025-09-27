import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GradientCard, GradientCardContent, GradientCardDescription, GradientCardHeader, GradientCardTitle } from "@/components/ui/gradient-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { CreditCard, Shield } from "lucide-react";
import rootpayLogo from "@/assets/logo.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const { toast } = useToast();

  const handleLogin = async (role: 'merchant' | 'admin') => {
    setIsLoading(true);
    try {
      await login(email, password, role);
      toast({
        title: "Login successful",
        description: `Welcome to RootPay ${role} portal`,
      });
    } catch (error) {
      toast({
        title: "Login failed",
        description: "Invalid credentials. Try merchant@example.com or admin@example.com",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary/30 to-primary/5 p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <img src={rootpayLogo} alt="RootPay Logo" className="h-30 w-[50%]" />
          </div>
         
          <p className="mt-2 text-muted-foreground">
            Secure wallet-to-wallet payments
          </p>
        </div>

        <GradientCard variant="elevated">
          <GradientCardHeader>
            <GradientCardTitle>Sign In</GradientCardTitle>
            <GradientCardDescription>
              Choose your portal and enter your credentials
            </GradientCardDescription>
          </GradientCardHeader>
          <GradientCardContent>
            <Tabs defaultValue="merchant" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="merchant" className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  Merchant
                </TabsTrigger>
                <TabsTrigger value="admin" className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Admin
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="merchant" className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="merchant@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button
                  onClick={() => handleLogin('merchant')}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-primary to-primary-glow hover:shadow-[var(--shadow-glow)] transition-all"
                >
                  {isLoading ? "Signing in..." : "Sign in as Merchant"}
                </Button>
              </TabsContent>
              
              <TabsContent value="admin" className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label htmlFor="admin-email">Email</Label>
                  <Input
                    id="admin-email"
                    type="email"
                    placeholder="admin@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-password">Password</Label>
                  <Input
                    id="admin-password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button
                  onClick={() => handleLogin('admin')}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-accent to-accent-glow hover:shadow-lg transition-all"
                >
                  {isLoading ? "Signing in..." : "Sign in as Admin"}
                </Button>
              </TabsContent>
            </Tabs>
          </GradientCardContent>
        </GradientCard>

        <div className="text-center text-sm text-muted-foreground">
          <p>Demo credentials:</p>
          <p>Merchant: merchant@example.com</p>
          <p>Admin: admin@example.com</p>
        </div>
      </div>
    </div>
  );
}
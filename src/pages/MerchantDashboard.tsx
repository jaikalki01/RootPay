import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { GradientCard, GradientCardContent, GradientCardDescription, GradientCardHeader, GradientCardTitle } from "@/components/ui/gradient-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockTransactions, mockSettlements, mockApiKeys, mockMerchants } from "@/data/mockData";
import { useAuth } from "@/contexts/AuthContext";
import { Wallet, TrendingUp, CreditCard, DollarSign, Copy, Plus, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function MerchantDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showApiKey, setShowApiKey] = useState<string | null>(null);
  const { user } = useAuth();
  const { toast } = useToast();

  // Filter data for current merchant
  const merchantData = mockMerchants.find(m => m.id === user?.merchantId);
  const merchantTransactions = mockTransactions.filter(t => t.merchantId === user?.merchantId);
  const merchantSettlements = mockSettlements.filter(s => s.merchantId === user?.merchantId);
  const merchantApiKeys = mockApiKeys.filter(k => k.merchantId === user?.merchantId);

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      completed: "default",
      pending: "secondary", 
      failed: "destructive",
      approved: "default",
      rejected: "destructive",
      requested: "secondary"
    };
    return <Badge variant={variants[status] || "outline"}>{status}</Badge>;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard",
      description: "API key copied successfully",
    });
  };

  const renderDashboard = () => (
    <div className="space-y-8">
      {/* Balance Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        <GradientCard variant="primary">
          <GradientCardHeader>
            <GradientCardTitle className="flex items-center">
              <Wallet className="h-6 w-6 mr-2" />
              INR Balance
            </GradientCardTitle>
            <GradientCardDescription>Available balance</GradientCardDescription>
          </GradientCardHeader>
          <GradientCardContent>
            <div className="text-3xl font-bold">₹{merchantData?.balances.INR.toLocaleString()}</div>
          </GradientCardContent>
        </GradientCard>

        <GradientCard variant="accent">
          <GradientCardHeader>
            <GradientCardTitle className="flex items-center">
              <DollarSign className="h-6 w-6 mr-2" />
              USDT Balance
            </GradientCardTitle>
            <GradientCardDescription>Available balance</GradientCardDescription>
          </GradientCardHeader>
          <GradientCardContent>
            <div className="text-3xl font-bold">{merchantData?.balances.USDT.toFixed(2)} USDT</div>
          </GradientCardContent>
        </GradientCard>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Volume</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{merchantData?.totalVolume.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{merchantTransactions.length}</div>
            <p className="text-xs text-muted-foreground">+3 from yesterday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Fees</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{merchantData?.totalFees.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">3% fee rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Your latest payment activities</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {merchantTransactions.slice(0, 5).map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-mono text-sm">{transaction.id}</TableCell>
                  <TableCell className="capitalize">{transaction.type}</TableCell>
                  <TableCell>
                    {transaction.currency === 'INR' ? '₹' : ''}{transaction.amount.toLocaleString()}
                    {transaction.currency === 'USDT' ? ' USDT' : ''}
                  </TableCell>
                  <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                  <TableCell>{new Date(transaction.createdAt).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  const renderTransactions = () => (
    <Card>
      <CardHeader>
        <CardTitle>All Transactions</CardTitle>
        <CardDescription>Complete transaction history</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transaction ID</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Currency</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Fees</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Reference</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {merchantTransactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell className="font-mono text-sm">{transaction.id}</TableCell>
                <TableCell className="capitalize">{transaction.type}</TableCell>
                <TableCell className="font-medium">{transaction.amount.toLocaleString()}</TableCell>
                <TableCell>{transaction.currency}</TableCell>
                <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                <TableCell>₹{transaction.fees}</TableCell>
                <TableCell>{new Date(transaction.createdAt).toLocaleString()}</TableCell>
                <TableCell className="font-mono text-sm">{transaction.txRef}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  const renderSettlements = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Request Settlement</CardTitle>
          <CardDescription>Request payout to your bank account or USDT address</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" placeholder="Enter amount" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="INR">INR</SelectItem>
                  <SelectItem value="USDT">USDT</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="method">Settlement Method</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bank_transfer">Bank Transfer (INR)</SelectItem>
                <SelectItem value="usdt_payout">USDT Payout</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="bg-gradient-to-r from-primary to-primary-glow">
            Request Settlement
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Settlement History</CardTitle>
          <CardDescription>Your payout requests and status</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Currency</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Requested</TableHead>
                <TableHead>Processed</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {merchantSettlements.map((settlement) => (
                <TableRow key={settlement.id}>
                  <TableCell className="font-mono text-sm">{settlement.id}</TableCell>
                  <TableCell className="font-medium">{settlement.amount.toLocaleString()}</TableCell>
                  <TableCell>{settlement.currency}</TableCell>
                  <TableCell className="capitalize">{settlement.method.replace('_', ' ')}</TableCell>
                  <TableCell>{getStatusBadge(settlement.status)}</TableCell>
                  <TableCell>{new Date(settlement.requestedAt).toLocaleDateString()}</TableCell>
                  <TableCell>
                    {settlement.processedAt ? new Date(settlement.processedAt).toLocaleDateString() : '-'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  const renderDeveloper = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>API Keys</CardTitle>
          <CardDescription>Manage your API keys for integration</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Generate New API Key
            </Button>
            
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Key</TableHead>
                  <TableHead>Environment</TableHead>
                  <TableHead>Permissions</TableHead>
                  <TableHead>Last Used</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {merchantApiKeys.map((apiKey) => (
                  <TableRow key={apiKey.id}>
                    <TableCell className="font-medium">{apiKey.name}</TableCell>
                    <TableCell className="font-mono text-sm">
                      <div className="flex items-center space-x-2">
                        <span>
                          {showApiKey === apiKey.id 
                            ? `${apiKey.keyPrefix}abc123def456ghi789` 
                            : `${apiKey.keyPrefix}${'*'.repeat(20)}`}
                        </span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setShowApiKey(showApiKey === apiKey.id ? null : apiKey.id)}
                        >
                          {showApiKey === apiKey.id ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(`${apiKey.keyPrefix}abc123def456ghi789`)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={apiKey.environment === 'live' ? 'default' : 'secondary'}>
                        {apiKey.environment}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {apiKey.permissions.map((permission) => (
                          <Badge key={permission} variant="outline" className="text-xs">
                            {permission}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      {apiKey.lastUsed ? new Date(apiKey.lastUsed).toLocaleDateString() : 'Never'}
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">Revoke</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>API Documentation</CardTitle>
          <CardDescription>Integration guides and endpoints</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">Base URL</h4>
              <code className="bg-muted px-2 py-1 rounded text-sm">https://api.rootpay.com/v1</code>
            </div>
            
            <div>
              <h4 className="font-medium mb-2">Key Endpoints</h4>
              <div className="space-y-2 text-sm">
                <div><code className="bg-muted px-2 py-1 rounded">POST /merchant/payin</code> - Create payment</div>
                <div><code className="bg-muted px-2 py-1 rounded">POST /merchant/payout-request</code> - Request settlement</div>
                <div><code className="bg-muted px-2 py-1 rounded">GET /merchant/transactions</code> - List transactions</div>
                <div><code className="bg-muted px-2 py-1 rounded">GET /merchant/me</code> - Get merchant profile</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'transactions':
        return renderTransactions();
      case 'settlements':
        return renderSettlements();
      case 'developer':
        return renderDeveloper();
      default:
        return renderDashboard();
    }
  };

  return (
    <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </DashboardLayout>
  );
}
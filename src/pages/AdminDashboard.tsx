import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { GradientCard, GradientCardContent, GradientCardDescription, GradientCardHeader, GradientCardTitle } from "@/components/ui/gradient-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockTransactions, mockSettlements, mockMerchants } from "@/data/mockData";
import { Users, CreditCard, TrendingUp, DollarSign, CheckCircle, XCircle, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { toast } = useToast();

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      completed: "default",
      pending: "secondary", 
      failed: "destructive",
      approved: "default",
      rejected: "destructive",
      requested: "secondary",
      active: "default",
      inactive: "secondary",
      banned: "destructive"
    };
    return <Badge variant={variants[status] || "outline"}>{status}</Badge>;
  };

  const handleMerchantAction = (merchantId: string, action: string) => {
    toast({
      title: "Action completed",
      description: `Merchant ${action} successfully`,
    });
  };

  const handleSettlementAction = (settlementId: string, action: string) => {
    toast({
      title: "Settlement updated",
      description: `Settlement ${action} successfully`,
    });
  };

  const renderDashboard = () => (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <GradientCard variant="primary">
          <GradientCardHeader>
            <GradientCardTitle className="flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Total Merchants
            </GradientCardTitle>
          </GradientCardHeader>
          <GradientCardContent>
            <div className="text-3xl font-bold">{mockMerchants.length}</div>
            <p className="text-sm opacity-90">+2 this month</p>
          </GradientCardContent>
        </GradientCard>

        <GradientCard variant="accent">
          <GradientCardHeader>
            <GradientCardTitle className="flex items-center">
              <CreditCard className="h-5 w-5 mr-2" />
              Total Transactions
            </GradientCardTitle>
          </GradientCardHeader>
          <GradientCardContent>
            <div className="text-3xl font-bold">{mockTransactions.length}</div>
            <p className="text-sm opacity-90">+15 today</p>
          </GradientCardContent>
        </GradientCard>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Platform Volume</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹2.25M</div>
            <p className="text-xs text-muted-foreground">+18% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Platform Fees</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹22.5K</div>
            <p className="text-xs text-muted-foreground">1% platform fee</p>
          </CardContent>
        </Card>
      </div>

      {/* Pending Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Pending KYC Approvals</CardTitle>
            <CardDescription>Merchants waiting for KYC verification</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockMerchants.filter(m => m.kycStatus === 'pending').map((merchant) => (
                <div key={merchant.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">{merchant.name}</div>
                    <div className="text-sm text-muted-foreground">{merchant.email}</div>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" onClick={() => handleMerchantAction(merchant.id, 'approved')}>
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleMerchantAction(merchant.id, 'rejected')}>
                      <XCircle className="h-4 w-4 mr-1" />
                      Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pending Settlements</CardTitle>
            <CardDescription>Settlement requests awaiting approval</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockSettlements.filter(s => s.status === 'requested').map((settlement) => (
                <div key={settlement.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">
                      {settlement.currency === 'INR' ? '₹' : ''}{settlement.amount.toLocaleString()}
                      {settlement.currency === 'USDT' ? ' USDT' : ''}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {settlement.method.replace('_', ' ')} • {settlement.id}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" onClick={() => handleSettlementAction(settlement.id, 'approved')}>
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleSettlementAction(settlement.id, 'rejected')}>
                      <XCircle className="h-4 w-4 mr-1" />
                      Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderMerchants = () => (
    <Card>
      <CardHeader>
        <CardTitle>Merchant Management</CardTitle>
        <CardDescription>Manage all platform merchants</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Merchant</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>KYC Status</TableHead>
              <TableHead>Balance (INR)</TableHead>
              <TableHead>Balance (USDT)</TableHead>
              <TableHead>Total Volume</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockMerchants.map((merchant) => (
              <TableRow key={merchant.id}>
                <TableCell className="font-medium">{merchant.name}</TableCell>
                <TableCell>{merchant.email}</TableCell>
                <TableCell>{getStatusBadge(merchant.status)}</TableCell>
                <TableCell>{getStatusBadge(merchant.kycStatus)}</TableCell>
                <TableCell>₹{merchant.balances.INR.toLocaleString()}</TableCell>
                <TableCell>{merchant.balances.USDT.toFixed(2)} USDT</TableCell>
                <TableCell>₹{merchant.totalVolume.toLocaleString()}</TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Select>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Actions" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="activate">Activate</SelectItem>
                        <SelectItem value="deactivate">Deactivate</SelectItem>
                        <SelectItem value="ban">Ban</SelectItem>
                        <SelectItem value="approve_kyc">Approve KYC</SelectItem>
                        <SelectItem value="reject_kyc">Reject KYC</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  const renderTransactions = () => (
    <Card>
      <CardHeader>
        <CardTitle>All Transactions</CardTitle>
        <CardDescription>Platform-wide transaction monitoring</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transaction ID</TableHead>
              <TableHead>Merchant</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Currency</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Fees</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockTransactions.map((transaction) => {
              const merchant = mockMerchants.find(m => m.id === transaction.merchantId);
              return (
                <TableRow key={transaction.id}>
                  <TableCell className="font-mono text-sm">{transaction.id}</TableCell>
                  <TableCell>{merchant?.name || 'Unknown'}</TableCell>
                  <TableCell className="capitalize">{transaction.type}</TableCell>
                  <TableCell className="font-medium">{transaction.amount.toLocaleString()}</TableCell>
                  <TableCell>{transaction.currency}</TableCell>
                  <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                  <TableCell>₹{transaction.fees}</TableCell>
                  <TableCell>{new Date(transaction.createdAt).toLocaleDateString()}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  const renderSettlements = () => (
    <Card>
      <CardHeader>
        <CardTitle>Settlement Management</CardTitle>
        <CardDescription>Approve and manage all settlement requests</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Settlement ID</TableHead>
              <TableHead>Merchant</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Currency</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Requested</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockSettlements.map((settlement) => {
              const merchant = mockMerchants.find(m => m.id === settlement.merchantId);
              return (
                <TableRow key={settlement.id}>
                  <TableCell className="font-mono text-sm">{settlement.id}</TableCell>
                  <TableCell>{merchant?.name || 'Unknown'}</TableCell>
                  <TableCell className="font-medium">{settlement.amount.toLocaleString()}</TableCell>
                  <TableCell>{settlement.currency}</TableCell>
                  <TableCell className="capitalize">{settlement.method.replace('_', ' ')}</TableCell>
                  <TableCell>{getStatusBadge(settlement.status)}</TableCell>
                  <TableCell>{new Date(settlement.requestedAt).toLocaleDateString()}</TableCell>
                  <TableCell>
                    {settlement.status === 'requested' && (
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          onClick={() => handleSettlementAction(settlement.id, 'approved')}
                        >
                          Approve
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleSettlementAction(settlement.id, 'rejected')}
                        >
                          Reject
                        </Button>
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  const renderAnalytics = () => (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Transaction Success Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">94.2%</div>
            <p className="text-sm text-muted-foreground">+2.1% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Average Transaction Size</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">₹8,450</div>
            <p className="text-sm text-muted-foreground">+5.3% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Settlement Processing Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">2.4 hrs</div>
            <p className="text-sm text-muted-foreground">Average processing time</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Platform Health</CardTitle>
          <CardDescription>Key performance indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">API Uptime</span>
              <span className="text-success font-bold">99.9%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium">Active Merchants</span>
              <span className="font-bold">{mockMerchants.filter(m => m.status === 'active').length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium">Pending KYC</span>
              <span className="font-bold">{mockMerchants.filter(m => m.kycStatus === 'pending').length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium">Pending Settlements</span>
              <span className="font-bold">{mockSettlements.filter(s => s.status === 'requested').length}</span>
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
      case 'merchants':
        return renderMerchants();
      case 'transactions':
        return renderTransactions();
      case 'settlements':
        return renderSettlements();
      case 'analytics':
        return renderAnalytics();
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
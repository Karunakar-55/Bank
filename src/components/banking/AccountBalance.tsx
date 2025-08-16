import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Eye, EyeOff, CreditCard, Calendar, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Account } from './BankingDashboard';

interface AccountBalanceProps {
  account: Account;
}

export const AccountBalance = ({ account }: AccountBalanceProps) => {
  const [showBalance, setShowBalance] = useState(true);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-success text-success-foreground';
      case 'frozen':
        return 'bg-destructive text-destructive-foreground';
      case 'pending':
        return 'bg-warning text-warning-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getAccountTypeDisplay = (type: string) => {
    switch (type) {
      case 'checking':
        return 'Checking Account';
      case 'savings':
        return 'Savings Account';
      case 'business':
        return 'Business Account';
      default:
        return 'Account';
    }
  };

  return (
    <Card className="bg-gradient-card shadow-card border-0">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold flex items-center space-x-2">
            <CreditCard className="h-5 w-5 text-primary" />
            <span>{getAccountTypeDisplay(account.accountType)}</span>
          </CardTitle>
          <Badge className={getStatusColor(account.status)}>
            {account.status.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Account Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <User className="h-4 w-4" />
              <span>Account Holder</span>
            </div>
            <div className="font-medium">{account.accountHolder}</div>
          </div>
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <CreditCard className="h-4 w-4" />
              <span>Account Number</span>
            </div>
            <div className="font-medium font-mono">{account.accountNumber}</div>
          </div>
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Opened</span>
            </div>
            <div className="font-medium">
              {new Date(account.openDate).toLocaleDateString()}
            </div>
          </div>
        </div>

        {/* Balance Display */}
        <div className="bg-gradient-primary rounded-lg p-6 text-primary-foreground">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm opacity-90">Available Balance</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowBalance(!showBalance)}
              className="text-primary-foreground hover:bg-primary-foreground/10 p-1"
            >
              {showBalance ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </Button>
          </div>
          <div className="text-3xl font-bold animate-balance-update">
            {showBalance ? formatCurrency(account.balance) : '••••••'}
          </div>
          <div className="text-sm opacity-75 mt-1">
            Last updated: {new Date().toLocaleString()}
          </div>
        </div>

        {/* Account Actions */}
        <div className="flex space-x-3">
          <Button className="flex-1 bg-gradient-success hover:opacity-90">
            <span>Quick Transfer</span>
          </Button>
          <Button variant="outline" className="flex-1">
            <span>View Statements</span>
          </Button>
          <Button variant="outline" className="flex-1">
            <span>Account Settings</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
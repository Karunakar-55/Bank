import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertTriangle, Shield, TrendingUp, DollarSign, User, Settings } from 'lucide-react';
import { AccountBalance } from './AccountBalance';
import { TransactionForm } from './TransactionForm';
import { TransactionHistory } from './TransactionHistory';
import { AdminPanel } from './AdminPanel';
import { FraudAlert } from './FraudAlert';

export interface Account {
  id: string;
  accountNumber: string;
  accountType: 'checking' | 'savings' | 'business';
  balance: number;
  accountHolder: string;
  status: 'active' | 'frozen' | 'pending';
  openDate: string;
}

export interface Transaction {
  id: string;
  accountId: string;
  type: 'deposit' | 'withdrawal' | 'transfer';
  amount: number;
  description: string;
  timestamp: string;
  status: 'completed' | 'pending' | 'failed' | 'flagged';
  flaggedReason?: string;
}

export const BankingDashboard = () => {
  const [currentAccount, setCurrentAccount] = useState<Account>({
    id: '1',
    accountNumber: '****1234',
    accountType: 'checking',
    balance: 542050,
    accountHolder: 'John Doe',
    status: 'active',
    openDate: '2024-01-15'
  });

  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      accountId: '1',
      type: 'deposit',
      amount: 250000,
      description: 'Direct Deposit - Salary',
      timestamp: '2024-01-15T10:30:00Z',
      status: 'completed'
    },
    {
      id: '2',
      accountId: '1',
      type: 'withdrawal',
      amount: 15000,
      description: 'ATM Withdrawal',
      timestamp: '2024-01-14T14:45:00Z',
      status: 'completed'
    },
    {
      id: '3',
      accountId: '1',
      type: 'withdrawal',
      amount: 850000,
      description: 'Large Cash Withdrawal',
      timestamp: '2024-01-14T09:15:00Z',
      status: 'flagged',
      flaggedReason: 'Unusual transaction amount'
    }
  ]);

  const [isAdmin, setIsAdmin] = useState(false);

  const handleTransaction = (type: 'deposit' | 'withdrawal', amount: number, description: string) => {
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      accountId: currentAccount.id,
      type,
      amount,
      description,
      timestamp: new Date().toISOString(),
      status: amount > 500000 ? 'flagged' : 'completed',
      flaggedReason: amount > 500000 ? 'Large transaction requires approval' : undefined
    };

    setTransactions(prev => [newTransaction, ...prev]);
    
    if (newTransaction.status === 'completed') {
      setCurrentAccount(prev => ({
        ...prev,
        balance: type === 'deposit' ? prev.balance + amount : prev.balance - amount
      }));
    }
  };

  const handleApproveTransaction = (transactionId: string) => {
    setTransactions(prev => prev.map(t => {
      if (t.id === transactionId) {
        const updatedTransaction = { ...t, status: 'completed' as const };
        setCurrentAccount(prevAccount => ({
          ...prevAccount,
          balance: t.type === 'deposit' ? prevAccount.balance + t.amount : prevAccount.balance - t.amount
        }));
        return updatedTransaction;
      }
      return t;
    }));
  };

  const handleRejectTransaction = (transactionId: string) => {
    setTransactions(prev => prev.map(t => 
      t.id === transactionId ? { ...t, status: 'failed' as const } : t
    ));
  };

  const flaggedTransactions = transactions.filter(t => t.status === 'flagged');

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-primary shadow-elevated">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Shield className="h-8 w-8 text-primary-foreground" />
                <h1 className="text-2xl font-bold text-primary-foreground">SecureBank</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                variant={isAdmin ? "secondary" : "outline"}
                onClick={() => setIsAdmin(!isAdmin)}
                className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <Settings className="h-4 w-4 mr-2" />
                {isAdmin ? 'User View' : 'Admin View'}
              </Button>
              <div className="flex items-center space-x-2 text-primary-foreground">
                <User className="h-5 w-5" />
                <span className="font-medium">{currentAccount.accountHolder}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* Fraud Alerts */}
        {flaggedTransactions.length > 0 && (
          <div className="mb-6">
            <FraudAlert transactions={flaggedTransactions} />
          </div>
        )}

        {/* Account Overview */}
        <div className="mb-8">
          <AccountBalance account={currentAccount} />
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="transactions" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            {isAdmin && <TabsTrigger value="admin">Admin Panel</TabsTrigger>}
          </TabsList>

          <TabsContent value="transactions" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <TransactionForm onTransaction={handleTransaction} />
              <Card className="bg-gradient-card shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <span>Quick Stats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-success">{transactions.filter(t => t.type === 'deposit' && t.status === 'completed').length}</div>
                      <div className="text-sm text-muted-foreground">Deposits</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-destructive">{transactions.filter(t => t.type === 'withdrawal' && t.status === 'completed').length}</div>
                      <div className="text-sm text-muted-foreground">Withdrawals</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-warning">{flaggedTransactions.length}</div>
                      <div className="text-sm text-muted-foreground">Flagged</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{transactions.filter(t => t.status === 'pending').length}</div>
                      <div className="text-sm text-muted-foreground">Pending</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="history">
            <TransactionHistory transactions={transactions} />
          </TabsContent>

          {isAdmin && (
            <TabsContent value="admin">
              <AdminPanel 
                transactions={transactions}
                onApprove={handleApproveTransaction}
                onReject={handleRejectTransaction}
              />
            </TabsContent>
          )}
        </Tabs>
      </main>
    </div>
  );
};
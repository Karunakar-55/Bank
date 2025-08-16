import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Shield, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Transaction } from './BankingDashboard';

interface FraudAlertProps {
  transactions: Transaction[];
}

export const FraudAlert = ({ transactions }: FraudAlertProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getSeverityColor = (amount: number) => {
    if (amount > 1000000) return 'bg-destructive text-destructive-foreground';
    if (amount > 500000) return 'bg-warning text-warning-foreground';
    return 'bg-warning text-warning-foreground';
  };

  const getSeverityText = (amount: number) => {
    if (amount > 1000000) return 'HIGH RISK';
    if (amount > 500000) return 'MEDIUM RISK';
    return 'LOW RISK';
  };

  if (transactions.length === 0) return null;

  return (
    <Card className="bg-gradient-card shadow-elevated border-warning/20">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5 text-warning" />
            <span className="text-warning">Fraud Detection Alert</span>
            <Badge className="bg-warning text-warning-foreground">
              {transactions.length}
            </Badge>
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-warning hover:bg-warning/10"
          >
            {isExpanded ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </Button>
        </div>
        <CardDescription>
          {transactions.length} transaction{transactions.length > 1 ? 's' : ''} flagged for manual review
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        {/* Summary Alert */}
        <Alert className="mb-4 border-warning bg-warning/10">
          <AlertTriangle className="h-4 w-4 text-warning" />
          <AlertDescription className="text-warning">
            <strong>Security Notice:</strong> We've detected unusual activity on your account. 
            These transactions have been temporarily held for verification.
          </AlertDescription>
        </Alert>

        {/* Flagged Transactions */}
        {isExpanded && (
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="p-4 bg-card rounded-lg border border-warning/20 shadow-transaction"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      <AlertTriangle className="h-5 w-5 text-warning" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <p className="font-medium">{transaction.description}</p>
                        <Badge className={getSeverityColor(transaction.amount)}>
                          {getSeverityText(transaction.amount)}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(transaction.timestamp)}
                      </p>
                      {transaction.flaggedReason && (
                        <p className="text-sm text-warning mt-1">
                          <strong>Reason:</strong> {transaction.flaggedReason}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-warning">
                      {transaction.type === 'deposit' ? '+' : '-'}
                      {formatCurrency(transaction.amount)}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-end space-x-2 mt-4">
          <Button variant="outline" size="sm">
            <Shield className="h-4 w-4 mr-2" />
            Contact Support
          </Button>
          <Button variant="outline" size="sm">
            <Eye className="h-4 w-4 mr-2" />
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
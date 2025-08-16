import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ArrowDownLeft, ArrowUpRight, IndianRupee, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

interface TransactionFormProps {
  onTransaction: (type: 'deposit' | 'withdrawal', amount: number, description: string) => void;
}

export const TransactionForm = ({ onTransaction }: TransactionFormProps) => {
  const [type, setType] = useState<'deposit' | 'withdrawal'>('deposit');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid positive amount.",
        variant: "destructive",
      });
      return;
    }

    if (numAmount > 1000000) {
      toast({
        title: "Transaction Flagged",
        description: "Large transactions require admin approval.",
        variant: "default",
      });
    }

    setIsLoading(true);
    
    // Simulate processing time
    setTimeout(() => {
      onTransaction(type, numAmount, description || `${type === 'deposit' ? 'Deposit' : 'Withdrawal'} via Banking App`);
      setAmount('');
      setDescription('');
      setIsLoading(false);
      
      toast({
        title: "Transaction Submitted",
        description: `${type === 'deposit' ? 'Deposit' : 'Withdrawal'} of ₹${numAmount.toFixed(2)} has been ${numAmount > 500000 ? 'flagged for review' : 'processed'}.`,
        variant: "default",
      });
    }, 1000);
  };

  return (
    <Card className="bg-gradient-card shadow-transaction">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <IndianRupee className="h-5 w-5 text-primary" />
          <span>New Transaction</span>
        </CardTitle>
        <CardDescription>
          Process deposits and withdrawals securely
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Transaction Type */}
          <div className="space-y-2">
            <Label htmlFor="type">Transaction Type</Label>
            <Select value={type} onValueChange={(value: 'deposit' | 'withdrawal') => setType(value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select transaction type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="deposit">
                  <div className="flex items-center space-x-2">
                    <ArrowDownLeft className="h-4 w-4 text-success" />
                    <span>Deposit</span>
                  </div>
                </SelectItem>
                <SelectItem value="withdrawal">
                  <div className="flex items-center space-x-2">
                    <ArrowUpRight className="h-4 w-4 text-destructive" />
                    <span>Withdrawal</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <Label htmlFor="amount">Amount</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-10"
                min="0"
                step="0.01"
                required
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              placeholder="Enter transaction description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[80px]"
            />
          </div>

          {/* Warning for large amounts */}
          {parseFloat(amount) > 500000 && (
            <Alert className="border-warning bg-warning/10">
              <AlertTriangle className="h-4 w-4 text-warning" />
              <AlertDescription className="text-warning">
                Transactions over ₹5,00,000 require admin approval and may be flagged for review.
              </AlertDescription>
            </Alert>
          )}

          {/* Submit Button */}
          <Button 
            type="submit" 
            className="w-full bg-gradient-primary hover:opacity-90"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full"></div>
                <span>Processing...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                {type === 'deposit' ? (
                  <ArrowDownLeft className="h-4 w-4" />
                ) : (
                  <ArrowUpRight className="h-4 w-4" />
                )}
                <span>Submit {type === 'deposit' ? 'Deposit' : 'Withdrawal'}</span>
              </div>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
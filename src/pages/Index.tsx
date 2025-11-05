import { useState, useEffect } from "react";
import { StatsCard } from "@/components/StatsCard";
import { TransactionForm } from "@/components/TransactionForm";
import { TransactionList } from "@/components/TransactionList";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";

interface Transaction {
  id: string;
  type: "income" | "expense";
  category: string;
  amount: number;
  description: string;
  date: string;
}

const Index = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction: Transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
            Bem vindo Ao Wm<br/>
            Controle Financeiro 
          </h1>
          <p className="text-muted-foreground">
            Gerencie suas finanças de forma simples e eficiente 
            
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <StatsCard
            title="Saldo Total"
            value={formatCurrency(balance)}
            icon={Wallet}
            variant={balance >= 0 ? "success" : "destructive"}
          />
          <StatsCard
            title="Receitas"
            value={formatCurrency(totalIncome)}
            icon={TrendingUp}
            variant="success"
            trend={`${transactions.filter(t => t.type === "income").length} transações`}
          />
          <StatsCard
            title="Despesas"
            value={formatCurrency(totalExpense)}
            icon={TrendingDown}
            variant="destructive"
            trend={`${transactions.filter(t => t.type === "expense").length} transações`}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <TransactionForm onAddTransaction={addTransaction} />
          </div>
          <div className="lg:col-span-2">
            <TransactionList 
              transactions={transactions} 
              onDeleteTransaction={deleteTransaction}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;

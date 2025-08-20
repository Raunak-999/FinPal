import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Onboarding from "@/pages/onboarding";
import Dashboard from "@/pages/dashboard";
import ExpenseTracker from "@/pages/expense-tracker";
import Analytics from "@/pages/analytics";
import GroupFinance from "@/pages/group-finance";
import FinancialLiteracy from "@/pages/financial-literacy";
import NotFound from "@/pages/not-found";
import Navigation from "@/components/common/navigation";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/onboarding" component={Onboarding} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/expenses" component={ExpenseTracker} />
      <Route path="/analytics" component={Analytics} />
      <Route path="/groups" component={GroupFinance} />
      <Route path="/learn" component={FinancialLiteracy} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen finpal-gradient-primary">
          <Navigation />
          <Router />
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

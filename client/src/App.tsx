import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Platform from "./pages/Platform";
import WhatsAppButton from "./components/WhatsAppButton";
import Products from "./pages/Products";
import MetalPrices from "./pages/MetalPrices";
import MarketData from "./pages/MarketData";
import AboutUs from "./pages/AboutUs";
import Careers from "./pages/Careers";
import Gallery from "./pages/Gallery";
import Blog from "./pages/Blog";
import Investors from "./pages/Investors";
import OmniWorks from "./pages/OmniWorks";
import SmartCycle from "./pages/SmartCycle";
import Mantle from "./pages/Mantle";
import PlatformLayout from "./components/PlatformLayout";
import { lazy, Suspense } from "react";
import { Loader2 } from "lucide-react";

// Lazy load platform pages
const PlatformDashboard = lazy(() => import("./pages/platform/Dashboard"));
const PlatformMarketIntelligence = lazy(() => import("./pages/platform/MarketIntelligence"));
const PlatformProcurement = lazy(() => import("./pages/platform/Procurement"));
const PlatformOrders = lazy(() => import("./pages/platform/Orders"));
const PlatformDocuments = lazy(() => import("./pages/platform/Documents"));
const PlatformAiAssistant = lazy(() => import("./pages/platform/AiAssistant"));
const PlatformSuppliers = lazy(() => import("./pages/platform/Suppliers"));
const PlatformInventory = lazy(() => import("./pages/platform/Inventory"));
const PlatformAnalytics = lazy(() => import("./pages/platform/Analytics"));

function PlatformLoader() {
  return (
    <div className="flex items-center justify-center h-64">
      <Loader2 size={32} className="text-[#00e676] animate-spin" />
    </div>
  );
}

function PlatformPage({ children }: { children: React.ReactNode }) {
  return (
    <PlatformLayout>
      <Suspense fallback={<PlatformLoader />}>
        {children}
      </Suspense>
    </PlatformLayout>
  );
}

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      {/* Public website routes */}
      <Route path={"/"} component={Home} />
      <Route path={"/platform"} component={Platform} />
      <Route path={"/products"} component={Products} />
      <Route path={"/prices"} component={MetalPrices} />
      <Route path={"/market-data"} component={MarketData} />
      <Route path={"/about"} component={AboutUs} />
      <Route path={"/gallery"} component={Gallery} />
      <Route path={"/careers"} component={Careers} />
      <Route path={"/insights"} component={Blog} />
      <Route path={"/investors"} component={Investors} />
      <Route path={"/omniworks"} component={OmniWorks} />
      <Route path={"/smartcycle"} component={SmartCycle} />
      <Route path={"/mantle"} component={Mantle} />

      {/* Platform application routes (authenticated) */}
      <Route path="/app">
        {() => <PlatformPage><PlatformDashboard /></PlatformPage>}
      </Route>
      <Route path="/app/dashboard">
        {() => <PlatformPage><PlatformDashboard /></PlatformPage>}
      </Route>
      <Route path="/app/market-intelligence">
        {() => <PlatformPage><PlatformMarketIntelligence /></PlatformPage>}
      </Route>
      <Route path="/app/procurement">
        {() => <PlatformPage><PlatformProcurement /></PlatformPage>}
      </Route>
      <Route path="/app/orders">
        {() => <PlatformPage><PlatformOrders /></PlatformPage>}
      </Route>
      <Route path="/app/documents">
        {() => <PlatformPage><PlatformDocuments /></PlatformPage>}
      </Route>
      <Route path="/app/ai-assistant">
        {() => <PlatformPage><PlatformAiAssistant /></PlatformPage>}
      </Route>
      <Route path="/app/suppliers">
        {() => <PlatformPage><PlatformSuppliers /></PlatformPage>}
      </Route>
      <Route path="/app/inventory">
        {() => <PlatformPage><PlatformInventory /></PlatformPage>}
      </Route>
      <Route path="/app/analytics">
        {() => <PlatformPage><PlatformAnalytics /></PlatformPage>}
      </Route>

      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
          <WhatsAppButton />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

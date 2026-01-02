import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import ITServices from "./pages/IT";
import MigrationServices from "./pages/MigrationServices";
import CountryServices from "./components/CountryServices";
import BPOServices from "./pages/BPOservices";
import Country from "./pages/Country";
import PrivacyPolicy from "./pages/privacypolicy";
import TermsOfService from "./pages/termsOFservices";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout><Index /></Layout>} />
          <Route path="/about" element={<Layout><About /></Layout>} />
          <Route path="/services" element={<Layout><Services /></Layout>} />
          <Route path="/contact" element={<Layout><Contact /></Layout>} />
          <Route path="/country" element={<Layout><Country /></Layout>} />
          <Route path="*" element={<Layout><NotFound /></Layout>} />
          <Route path="/it-services" element={<Layout><ITServices /></Layout>} />
          <Route path="/migration-services" element={<Layout><MigrationServices /></Layout>} />
          <Route path="/bpo-services" element={<Layout><BPOServices /></Layout>} />
          <Route path="/privacypolicy" element={<Layout><PrivacyPolicy /></Layout>} />
          <Route path="/terms-of-service" element={<Layout><TermsOfService /></Layout>} />
          
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

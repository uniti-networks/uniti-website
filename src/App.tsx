import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Analytics } from "@vercel/analytics/react";
import Index from "./pages/Index.tsx";
import Team from "./pages/Team.tsx";
import Careers from "./pages/Careers.tsx";
import LearnWithUniti from "./pages/LearnWithUniti.tsx";
import Licensing from "./pages/Licensing.tsx";
import IpFramework from "./pages/IpFramework.tsx";
import NotFound from "./pages/NotFound.tsx";
import ScrollToTop from "./components/ScrollToTop";
import LegalPage from "./components/LegalPage";
import Legal from "./pages/Legal";
import kenyaPrivacy from "./content/legal/kenya-privacy";
import kenyaTerms from "./content/legal/kenya-terms";
import ghanaPrivacy from "./content/legal/ghana-privacy";
import ghanaTerms from "./content/legal/ghana-terms";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/team" element={<Team />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/:slug" element={<Careers />} />
          <Route path="/learn" element={<LearnWithUniti />} />
          <Route path="/licensing" element={<Licensing />} />
          <Route path="/ip-framework" element={<IpFramework />} />
          <Route path="/privacy/kenya" element={<LegalPage document={kenyaPrivacy} />} />
          <Route path="/privacy/ghana" element={<LegalPage document={ghanaPrivacy} />} />
          <Route path="/terms/ghana" element={<LegalPage document={ghanaTerms} />} />
          <Route path="/terms/kenya" element={<LegalPage document={kenyaTerms} />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <Analytics />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

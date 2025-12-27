import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Desktop pages
import Requests from "./pages/Requests";
import NewRequest from "./pages/NewRequest";
import RequestDetail from "./pages/RequestDetail";
import Departments from "./pages/Departments";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

// Mobile pages
// import MobileHome from "./pages/mobile/MobileHome";
// import MobileRequests from "./pages/mobile/MobileRequests";
// import MobileNewRequest from "./pages/mobile/MobileNewRequest";
// import MobileNotifications from "./pages/mobile/MobileNotifications";
// import MobileProfile from "./pages/mobile/MobileProfile";
// import MobileRequestDetail from "./pages/mobile/MobileRequestDetail";
// import MobileNotificationSettings from "./pages/mobile/MobileNotificationSettings";
// import MobileSecurity from "./pages/mobile/MobileSecurity";
// import MobileHelp from "./pages/mobile/MobileHelp";
import { Toaster } from "./components/common/toaster";
import { Toaster as Sonner } from "./components/common/sonner";
import { TooltipProvider } from "./components/common/tooltip";
import { RequestProvider } from "./context/RequestContext";
import Index from "./pages/Index";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <RequestProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Desktop routes */}
            <Route path="/" element={<Index />} />
            <Route path="/requests" element={<Requests />} />
            <Route path="/requests/new" element={<NewRequest />} />
            <Route path="/requests/:id" element={<RequestDetail />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<Settings />} />
            
            {/* Mobile routes */}
            {/* <Route path="/mobile" element={<MobileHome />} />
            <Route path="/mobile/requests" element={<MobileRequests />} />
            <Route path="/mobile/requests/:id" element={<MobileRequestDetail />} />
            <Route path="/mobile/new" element={<MobileNewRequest />} />
            <Route path="/mobile/new-request" element={<MobileNewRequest />} />
            <Route path="/mobile/notifications" element={<MobileNotifications />} />
            <Route path="/mobile/profile" element={<MobileProfile />} />
            <Route path="/mobile/notification-settings" element={<MobileNotificationSettings />} />
            <Route path="/mobile/security" element={<MobileSecurity />} />
            <Route path="/mobile/help" element={<MobileHelp />} /> */}
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </RequestProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

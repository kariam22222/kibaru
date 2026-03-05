import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import PageLoader from "components/PageLoader";

const Registration = lazy(() => import('./pages/registration'));
const HouseholdDashboard = lazy(() => import('./pages/household-dashboard'));
const ArtisanDashboard = lazy(() => import('./pages/artisan-dashboard'));
const ArtisanProfile = lazy(() => import('./pages/artisan-profile'));
const LandingPage = lazy(() => import('./pages/landing-page'));
const FindFundis = lazy(() => import('./pages/find-fundis'));
const FundiProfile = lazy(() => import('./pages/fundi-profile'));
const Login = lazy(() => import('./pages/login'));
const AdminDashboard = lazy(() => import('./pages/admin-dashboard'));

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <Suspense fallback={<PageLoader />}>
          <RouterRoutes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/login" element={<Login />} />
            <Route path="/household-dashboard" element={<HouseholdDashboard />} />
            <Route path="/my-jobs" element={<HouseholdDashboard />} />
            <Route path="/landing-page" element={<LandingPage />} />
            <Route path="/find-fundis" element={<FindFundis />} />
            <Route path="/fundi/:id" element={<FundiProfile />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/artisan-dashboard" element={<ArtisanDashboard />} />
            <Route path="/artisan-profile" element={<ArtisanProfile />} />
            <Route path="*" element={<NotFound />} />
          </RouterRoutes>
        </Suspense>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;

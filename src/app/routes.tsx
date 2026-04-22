import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { LandingPage } from "./components/landing/LandingPage";
import { LoginPage } from "./components/auth/LoginPage";
import { RegisterPage } from "./components/auth/RegisterPage";
import { DashboardPage } from "./components/dashboard/DashboardPage";
import { PatientView } from "./components/patient/PatientView";
import { RoutinesPage } from "./components/routines/RoutinesPage";
import { FamilyMonitor } from "./components/family/FamilyMonitor";
import { PricingPage } from "./components/pricing/PricingPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: LandingPage },
      { path: "login", Component: LoginPage },
      { path: "register", Component: RegisterPage },
      { path: "pricing", Component: PricingPage },
      { path: "dashboard", Component: DashboardPage },
      { path: "patient", Component: PatientView },
      { path: "routines", Component: RoutinesPage },
      { path: "family", Component: FamilyMonitor },
    ],
  },
]);

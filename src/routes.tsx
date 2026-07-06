import { createBrowserRouter, Navigate } from "react-router";
import { Login } from "./components/Login";
import { OwnerLayout } from "./components/OwnerLayout";
import { AdminLayout } from "./components/AdminLayout";
import { MachineMakerLayout } from "./components/MachineMakerLayout";
import { OwnerMachines } from "./components/OwnerMachines";
import { OwnerAddMachine } from "./components/OwnerAddMachine";
import { OwnerManageProducts } from "./components/OwnerManageProducts";
import { OwnerSettings } from "./components/OwnerSettings";
import { OwnerSettingsPayouts } from "./components/OwnerSettingsPayouts";
import { OwnerSettingsSecurity } from "./components/OwnerSettingsSecurity";
import { AdminOverview } from "./components/AdminOverview";
import { AdminMachines } from "./components/AdminMachines";
import { AdminMachineDetail } from "./components/AdminMachineDetail";
import { AdminUsers } from "./components/AdminUsers";
import { AdminUserDetail } from "./components/AdminUserDetail";
import { AdminManageProducts } from "./components/AdminManageProducts";
import { MachineMakerDashboard } from "./components/MachineMakerDashboard";
import { MachineMakerRegister } from "./components/MachineMakerRegister";
import { NotFound } from "./components/NotFound";
import { ProtectedRoute } from "./components/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/owner",
    element: (
      <ProtectedRoute requiredRole="owner">
        <OwnerLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/owner/machines" replace />,
      },
      {
        path: "machines",
        element: <OwnerMachines />,
      },
      {
        path: "machines/add",
        element: <OwnerAddMachine />,
      },
      {
        path: "machines/:id/manage-products",
        element: <OwnerManageProducts />,
      },
      {
        path: "settings",
        element: <OwnerSettings />,
        children: [
          {
            index: true,
            element: <Navigate to="/owner/settings/payouts" replace />,
          },
          {
            path: "payouts",
            element: <OwnerSettingsPayouts />,
          },
          {
            path: "security",
            element: <OwnerSettingsSecurity />,
          },
        ],
      },
    ],
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute requiredRole="admin">
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/admin/overview" replace />,
      },
      {
        path: "overview",
        element: <AdminOverview />,
      },
      {
        path: "machines",
        element: <AdminMachines />,
      },
      {
        path: "machines/:id",
        element: <AdminMachineDetail />,
      },
      {
        path: "users",
        element: <AdminUsers />,
      },
      {
        path: "users/:id",
        element: <AdminUserDetail />,
      },
      {
        path: "users/:userId/machines/:machineId/manage-products",
        element: <AdminManageProducts />,
      },
    ],
  },
  {
    path: "/machine-maker",
    element: (
      <ProtectedRoute requiredRole="maker">
        <MachineMakerLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/machine-maker/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <MachineMakerDashboard />,
      },
      {
        path: "register",
        element: <MachineMakerRegister />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);
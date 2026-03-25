import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { AppProvider } from "./context/AppContext";
import Admin from "./pages/Admin";
import Create from "./pages/Create";
import Explore from "./pages/Explore";
import Home from "./pages/Home";
import Messages from "./pages/Messages";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";

function AppShell() {
  return (
    <AppProvider>
      <div
        className="min-h-dvh flex justify-center"
        style={{
          background:
            "radial-gradient(ellipse at top center, oklch(0.1 0.01 258) 0%, oklch(0.065 0.004 258) 100%)",
        }}
      >
        <div className="w-full max-w-[470px] relative">
          <Outlet />
        </div>
      </div>
      <Toaster position="top-center" />
    </AppProvider>
  );
}

const rootRoute = createRootRoute({ component: AppShell });
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});
const exploreRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/explore",
  component: Explore,
});
const createRoute_ = createRoute({
  getParentRoute: () => rootRoute,
  path: "/create",
  component: Create,
});
const notificationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notifications",
  component: Notifications,
});
const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: Profile,
});
const messagesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/messages",
  component: Messages,
});
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: Admin,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  exploreRoute,
  createRoute_,
  notificationsRoute,
  profileRoute,
  messagesRoute,
  adminRoute,
]);

const router = createRouter({ routeTree, context: {} });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}

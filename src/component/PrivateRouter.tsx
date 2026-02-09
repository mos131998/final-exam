import type { ReactNode } from "react";
import { useAuthStore } from "../store/use.store";
import { Navigate } from "react-router";

type PrivateRouterProps = {
  children: ReactNode;
};

export default function PrivateRouter({ children }: PrivateRouterProps) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) return <Navigate to="/" />;
  return <div>{children}</div>;
}

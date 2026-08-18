import { Outlet, useLocation } from "react-router";
import { useEffect } from "react";
import { Navbar } from "../components/Navbar";

export function Root() {
  const { pathname } = useLocation();

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div style={{ background: "#080808", minHeight: "100vh", overflowX: "hidden" }}>
      <Navbar />
      <Outlet />
    </div>
  );
}

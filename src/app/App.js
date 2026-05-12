import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  BrowserRouter as Router,
  useLocation,
} from "react-router-dom";
import withRouter from "../hooks/withRouter";
import AppRoutes from "./routes";
import Headermain from "../header";
import AnimatedCursor  from "../hooks/AnimatedCursor";
import "./App.css";

function _ScrollToTop(props) {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return props.children;
}
const ScrollToTop = withRouter(_ScrollToTop);

const canUseCustomCursor = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches;

export default function App() {
  return (
    <Router basename={process.env.PUBLIC_URL}>
      {canUseCustomCursor() && (
        <div className="cursor__dot">
          <AnimatedCursor
            innerSize={10}
            outerSize={10}
            color="224, 82, 70"
            outerAlpha={0.35}
            innerScale={0.6}
            outerScale={4}
          />
        </div>
      )}
      <ScrollToTop>
        <Headermain />
        <AppRoutes />
      </ScrollToTop>
    </Router>
  );
}

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { captureOriginContext } from "@/lib/tracking";

/** Scrolls the window to the top whenever the route changes and captures initial landing context. */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    captureOriginContext(pathname);
    if (hash) return; // let in-page anchors work
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;

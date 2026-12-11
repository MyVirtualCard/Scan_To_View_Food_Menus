import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import { trackPageView } from "../../utils/ga4.js";

const GA4Tracker = ({ measurementId, enabled }) => {
  const location = useLocation();
  const lastPageRef = useRef("");

  useEffect(() => {
    if (!enabled || !measurementId) return;

    const pageKey = [measurementId, location.pathname, location.search].join(
      ":",
    );

    // Prevent duplicate page views, including StrictMode effect replay.
    if (lastPageRef.current === pageKey) return;

    lastPageRef.current = pageKey;

    trackPageView(measurementId, location);
  }, [enabled, measurementId, location.pathname, location.search]);

  return null;
};

export default GA4Tracker;

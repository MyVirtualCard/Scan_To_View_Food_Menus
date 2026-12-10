import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { initializeGA4, trackPageView } from "./utils/ga4";

const GA4Tracker = () => {
  const location = useLocation();

  const measurementId = import.meta.env.VITE_GA4_MEASUREMENT_ID;

  useEffect(() => {
    initializeGA4(measurementId);
  }, [measurementId]);

  useEffect(() => {
    trackPageView(measurementId, location);
  }, [measurementId, location.pathname, location.search]);

  return null;
};

export default GA4Tracker;

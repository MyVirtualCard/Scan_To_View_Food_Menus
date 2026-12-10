let scriptLoaded = false;
const configuredIds = new Set();

export const initializeGA4 = (measurementId) => {
  if (!measurementId || !/^G-[A-Z0-9]+$/i.test(measurementId)) {
    return false;
  }

  window.dataLayer = window.dataLayer || [];

  window.gtag =
    window.gtag ||
    function () {
      window.dataLayer.push(arguments);
    };

  if (!scriptLoaded) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;

    document.head.appendChild(script);

    window.gtag("js", new Date());
    scriptLoaded = true;
  }

  if (!configuredIds.has(measurementId)) {
    window.gtag("config", measurementId, {
      send_page_view: false,
    });

    configuredIds.add(measurementId);
  }

  return true;
};

export const trackPageView = (measurementId, location) => {
  if (!initializeGA4(measurementId)) return;

  window.gtag("event", "page_view", {
    send_to: measurementId,
    page_title: document.title,
    page_location: window.location.origin + location.pathname + location.search,
    page_path: location.pathname + location.search,
  });
};

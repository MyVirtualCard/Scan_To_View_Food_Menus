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

// let scriptLoaded = false;
// const configuredIds = new Set();

// export const initializeGA4 = (measurementId) => {
//   const id = measurementId?.trim();

//   if (!id || !/^G-[A-Z0-9]+$/i.test(id)) {
//     return false;
//   }

//   window.dataLayer = window.dataLayer || [];

//   window.gtag =
//     window.gtag ||
//     function () {
//       window.dataLayer.push(arguments);
//     };

//   if (!scriptLoaded) {
//     const script = document.createElement("script");

//     script.async = true;
//     script.src =
//       `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;

//     document.head.appendChild(script);

//     window.gtag("js", new Date());

//     scriptLoaded = true;
//   }

//   if (!configuredIds.has(id)) {
//     window.gtag("config", id, {
//       send_page_view: false,
//     });

//     configuredIds.add(id);
//   }

//   return true;
// };

// export const trackPageView = (measurementId, location) => {
//   const id = measurementId?.trim();

//   if (!initializeGA4(id)) return;

//   const pagePath = location.pathname + location.search;

//   window.gtag("event", "page_view", {
//     send_to: id,
//     page_title: document.title,
//     page_location: window.location.origin + pagePath,
//     page_path: pagePath,
//   });
// };

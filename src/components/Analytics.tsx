import { useEffect } from "react";

// Google Analytics 4
const GA_MEASUREMENT_ID = "G-XXXXXXXXXX"; // Replace with your GA4 ID

// Microsoft Clarity
const CLARITY_PROJECT_ID = "XXXXXXXXXX"; // Replace with your Clarity ID

const Analytics = () => {
  useEffect(() => {
    // Check if user has consented to analytics cookies
    const consent = localStorage.getItem("cookie-consent");
    if (consent !== "accepted") return;

    // Google Analytics
    if (GA_MEASUREMENT_ID && !window.gtag) {
      const script1 = document.createElement("script");
      script1.async = true;
      script1.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
      document.head.appendChild(script1);

      const script2 = document.createElement("script");
      script2.innerHTML = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${GA_MEASUREMENT_ID}');
      `;
      document.head.appendChild(script2);
    }

    // Microsoft Clarity
    if (CLARITY_PROJECT_ID && !window.clarity) {
      const script = document.createElement("script");
      script.innerHTML = `
        (function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
      `;
      document.head.appendChild(script);
    }
  }, []);

  return null;
};

export default Analytics;
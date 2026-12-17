import { useLocation } from "react-router-dom";

// Pages use the existing URL style "/page?ID" (for example /service-details?2).
// Extra values can follow after "&" (for example /book-professional?3&job=TV%20mounting).
export const useQueryId = () => {
  const { search } = useLocation();
  const raw = search.replace(/^\?/, "");
  const [id = "", ...rest] = raw.split("&");
  const params = new URLSearchParams(rest.join("&"));
  return { id: decodeURIComponent(id), params };
};

export const bookingLink = (serviceId, job) => {
  const base = `/book-professional?${serviceId || ""}`;
  return job ? `${base}&job=${encodeURIComponent(job)}` : base;
};

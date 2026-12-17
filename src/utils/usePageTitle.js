import { useEffect } from "react";
import { contact } from "../Data";

// Sets the browser tab title for the current page.
const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | ${contact.businessName}` : contact.businessName;
  }, [title]);
};

export default usePageTitle;

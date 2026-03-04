import type { GlobalConfig } from "payload";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "siteTitle",
      type: "text",
      defaultValue: "NarniaLab",
    },
    {
      name: "siteDescription",
      type: "textarea",
      defaultValue: "A design laboratory where experiments are crafted by AI with the judgment, taste, and direction of a designer.",
    },
    {
      name: "foxGreeting",
      type: "text",
      defaultValue: "Oh, you're here. We're in the middle of something. Come look.",
      admin: {
        description: "The fox's greeting for first-time visitors",
      },
    },
  ],
};

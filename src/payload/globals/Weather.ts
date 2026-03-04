import type { GlobalConfig } from "payload";

export const Weather: GlobalConfig = {
  slug: "weather",
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "state",
      type: "select",
      required: true,
      defaultValue: "calm",
      options: [
        { label: "Dawn", value: "dawn" },
        { label: "Storm", value: "storm" },
        { label: "Calm", value: "calm" },
        { label: "Night", value: "night" },
      ],
    },
    {
      name: "labNote",
      type: "text",
      admin: {
        description: 'What\'s happening in the lab right now? e.g. "3 dashboard experiments running simultaneously"',
      },
    },
  ],
};

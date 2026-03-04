import type { CollectionConfig } from "payload";

export const CompostItems: CollectionConfig = {
  slug: "compost-items",
  admin: {
    useAsTitle: "title",
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "category",
      type: "select",
      required: true,
      options: [
        { label: "Dead Branch", value: "dead-branch" },
        { label: "Escaped Experiment", value: "escaped-experiment" },
        { label: "Prompt Failure", value: "prompt-failure" },
      ],
    },
    {
      name: "visual",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "embedUrl",
      type: "text",
      admin: {
        description: "URL for interactive embeds (e.g. synth, toys)",
      },
    },
    {
      name: "context",
      type: "text",
      admin: {
        description: "Optional one-sentence context",
      },
    },
    {
      name: "foxComment",
      type: "text",
    },
    {
      name: "originExpedition",
      type: "relationship",
      relationTo: "expeditions",
      admin: {
        description: "Link back to the expedition this came from",
      },
    },
    {
      name: "originNode",
      type: "relationship",
      relationTo: "lineage-nodes",
      admin: {
        description: "The specific dead-end node this came from",
      },
    },
  ],
};

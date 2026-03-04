import type { CollectionConfig } from "payload";

export const LineageNodes: CollectionConfig = {
  slug: "lineage-nodes",
  admin: {
    useAsTitle: "intent",
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "nodeType",
      type: "select",
      required: true,
      options: [
        { label: "Root", value: "root" },
        { label: "Iteration", value: "iteration" },
        { label: "Fork", value: "fork" },
      ],
    },
    {
      name: "design",
      type: "upload",
      relationTo: "media",
      admin: {
        description: "The visual at this stage (not required for root nodes)",
      },
    },
    {
      name: "prompt",
      type: "textarea",
      admin: {
        description: "What was asked of the AI",
      },
    },
    {
      name: "intent",
      type: "text",
      required: true,
      admin: {
        description: "One sentence: why this prompt, in the designer's words",
      },
    },
    {
      name: "verdict",
      type: "textarea",
      admin: {
        description: "Did it work? What broke? What surprised?",
      },
    },
    {
      name: "branchReason",
      type: "text",
      admin: {
        description: "What caused this fork? (only for fork nodes)",
        condition: (_, siblingData) => siblingData?.nodeType === "fork",
      },
    },
    {
      name: "foxComment",
      type: "text",
      admin: {
        description: "Optional fox commentary for this node",
      },
    },
    {
      name: "isDeadEnd",
      type: "checkbox",
      defaultValue: false,
      admin: {
        description: "Mark this branch as a dead end",
      },
    },
    {
      name: "parent",
      type: "relationship",
      relationTo: "lineage-nodes",
      admin: {
        description: "The parent node in the lineage tree",
      },
    },
    {
      name: "expedition",
      type: "relationship",
      relationTo: "expeditions",
      required: true,
      admin: { position: "sidebar" },
    },
    {
      name: "order",
      type: "number",
      defaultValue: 0,
      admin: {
        description: "Sort order among siblings",
        position: "sidebar",
      },
    },
  ],
};

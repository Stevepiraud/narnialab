import type { CollectionConfig } from "payload";

export const Dispatches: CollectionConfig = {
  slug: "dispatches",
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
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      admin: { position: "sidebar" },
    },
    {
      name: "design",
      type: "upload",
      relationTo: "media",
      required: true,
    },
    {
      name: "prompt",
      type: "textarea",
      required: true,
    },
    {
      name: "note",
      type: "text",
      admin: {
        description: "One-line note about this dispatch",
      },
    },
    {
      name: "foxComment",
      type: "text",
      admin: {
        description: "Optional fox commentary",
      },
    },
    {
      name: "status",
      type: "select",
      defaultValue: "draft",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "publishedAt",
      type: "date",
      admin: { position: "sidebar" },
    },
  ],
};

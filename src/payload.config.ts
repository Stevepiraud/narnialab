import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import sharp from "sharp";

import { Expeditions } from "@/payload/collections/Expeditions";
import { Dispatches } from "@/payload/collections/Dispatches";
import { LineageNodes } from "@/payload/collections/LineageNodes";
import { CompostItems } from "@/payload/collections/CompostItems";
import { Media } from "@/payload/collections/Media";
import { Users } from "@/payload/collections/Users";
import { Weather } from "@/payload/globals/Weather";
import { SiteSettings } from "@/payload/globals/SiteSettings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Expeditions, Dispatches, LineageNodes, CompostItems],
  globals: [Weather, SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || "",
    },
  }),
  sharp,
});

import { build } from "esbuild";
import postcss from "postcss";
import tailwind from "@tailwindcss/postcss";
import fs from "node:fs/promises";
await build({
  entryPoints: ["bridge.tsx"],
  bundle: true,
  minify: true,
  jsx: "automatic",
  outfile: "build/grid.js",
  define: { "process.env.NODE_ENV": '"production"' },
  plugins: [
    {
      name: "css",
      setup(b) {
        b.onLoad({ filter: /theme\.css$/ }, async ({ path }) => ({
          loader: "text",
          contents: (
            await postcss([tailwind()]).process(
              await fs.readFile(path, "utf8"),
              { from: path },
            )
          ).css,
        }));
      },
    },
  ],
});

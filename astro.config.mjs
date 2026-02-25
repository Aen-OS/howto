// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { ion } from "starlight-ion-theme";
import starlightThemeObsidian from "starlight-theme-obsidian";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    starlight({
      plugins: [starlightThemeObsidian()],
      //   customCss: ["./src/styles/global.css"],
      title: "How To Do Anything",
      social: [
        {
          icon: "email",
          label: "Email",
          href: "mailto:",
        },
      ],
      sidebar: [
        {
          label: "Home",
          slug: "index",
        },
        { label: "Site Guide", slug: "guide" },
        { label: "General Resources", slug: "general" },
        {
          label: "AI",
          items: [
            // Each item here is one entry in the navigation menu.
            { label: "Resources & Links", slug: "ai/links" },
          ],
        },
        {
          label: "How to Cook",
          items: [
            // Each item here is one entry in the navigation menu.
            { label: "Resources & Links", slug: "cooking/links" },
          ],
        },
        {
          label: "How to Bake",
          items: [
            // Each item here is one entry in the navigation menu.
            { label: "Resources & Links", slug: "baking/links" },
            { label: "Need to Know", slug: "baking/basics" },
          ],
        },
        {
          label: "Guides",
          items: [
            // Each item here is one entry in the navigation menu.
            { label: "Example Guide", slug: "guides/example" },
          ],
        },
        {
          label: "Reference",
          autogenerate: { directory: "reference" },
        },
      ],
    }),
  ],
});

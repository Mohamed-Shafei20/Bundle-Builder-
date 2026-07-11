import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        primary: { value: "#4E2FD2" },

        bg: {
          primary: { value: "#EDF4FF" },
          selected: { value: "#1DF0BB0A" },
          gray: { value: "#F0F4F7" },
        },

        text: {
          primary: { value: "#1F1F1F" },
          heading: { value: "#0B0D10" },
          body: { value: "#575757" },
          price: { value: "#6F7882" },
          section: { value: "#A8B2BD" },
          muted: { value: "#484848" },
        },

        border: {
          primary: { value: "#1F1F1F" },
          DEFAULT: { value: "#E5E7EB" },
          selected: { value: "#0AA288" },
          gray: {
            value: "#E6EBF0",
          },
          divider: {
            value: "#CED6DE",
          },
        },

        success: { value: "#0AA288" },
        danger: { value: "#D8392B" },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);

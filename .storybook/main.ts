import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    "../src/app/components/__stories__/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    "../src/app/views/__stories__/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": ["@storybook/addon-docs", "@storybook/addon-onboarding"],
  "framework": {
    "name": "@storybook/angular",
    "options": {}
  },
  webpackFinal: async (config) => {
    config.devtool = false;
    if (config.plugins) {
      config.plugins = config.plugins.filter((plugin: any) => {
        const name = plugin && plugin.constructor && plugin.constructor.name;
        return name !== 'SourceMapDevToolPlugin' && name !== 'SourceMapDevToolModuleOptionsPlugin';
      });
    }
    config.optimization = { ...(config.optimization || {}), nodeEnv: false };
    return config;
  }
};
export default config;
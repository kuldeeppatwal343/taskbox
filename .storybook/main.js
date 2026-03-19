/** @type{import("@storybook/react-native").StorybookConfig} */
module.exports = {
  stories: ['../src/base/ds/components/**/*.stories.?(ts|tsx|js|jsx)'],
  addons: [
    "@storybook/addon-ondevice-controls",
    "@storybook/addon-ondevice-actions",
  ],
};

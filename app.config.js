export default ({ config }) => ({
  ...config,
  name: "taskBox",
  slug: "taskBox",
  android:{
    package: 'com.kuldeep.taskbox'
  },
  extra: {
    storybookEnabled: process.env.STORYBOOK_ENABLED,
    eas:{
      projectId: "93f719fe-cab1-4d90-9cec-34e6e29ce696"
    },
  },
});

/** @type {import("turbo").Config} */
module.exports = {
  pipeline: {
    dev: { cache: false, persistent: true },
    build: { dependsOn: ["^build"], outputs: ["dist/**", "build/**"] },
    lint: {},
  },
};

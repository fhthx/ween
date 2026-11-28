/** @type {import('@bacons/apple-targets/app.plugin').ConfigFunction} */
module.exports = config => ({
  type: "widget",
  name: "WeenWidget",
  entitlements: {
    "com.apple.security.application-groups": ["group.com.fhthx.ween"],
  },
  deploymentTarget: "17.0",
});
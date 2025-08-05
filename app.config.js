export default {
  expo: {
    name: "NOGA-app",
    slug: "NOGA-app",
    scheme: "nogaapp",
    version: "1.0.0",
    assetBundlePatterns: ["**/*"],
    experiments: {
      newArchEnabled: true,
    },
 plugins: [
  "expo-secure-store"
]

  },
};

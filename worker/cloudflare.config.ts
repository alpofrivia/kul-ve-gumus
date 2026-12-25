export default {
  name: "kul-ve-gumus-sync",
  main: "src/index.js",
  compatibilityDate: "2026-12-25",
  kvNamespaces: [
    {
      binding: "SAVES_KV",
      id: "3a291afa6c144ff89717152a585e6848",
    },
  ],
  observability: {
    enabled: true,
    logs: {
      enabled: true,
      invocationLogs: true,
    },
    traces: {
      enabled: true,
    },
  },
};

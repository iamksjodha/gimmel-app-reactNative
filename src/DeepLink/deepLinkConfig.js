export const createDeepLinkingConfig = () => ({
    prefixes:["https://gimmel.one"],
    config: {
      screens: {
        Watch: ':id', // Matches http://api.gimmel.one/api/shared/{id}
      },
    },
  });
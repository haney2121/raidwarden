export const namespaceMap = {
  "profile-us": "Retail",
  "profile-classic-us": "Progression",
  "profile-classic1x-us": "Classic Era/SOD",
  "profile-classicann-us": "The Burning Crusade",
} as const;

export const NAMESPACES = {
  profile: {
    retail: "profile-us",
    progression: "profile-classic-us",
    era: "profile-classic1x-us",
    anniversary: "profile-classicann-us",
  },
  static: {
    retail: "static-us",
    progression: "static-classic-us",
    era: "static-classic1x-us",
    anniversary: "static-classicann-us",
  },
  dynamic: {
    retail: "dynamic-us",
    progression: "dynamic-classic-us",
    era: "dynamic-classic1x-us",
    anniversary: "dynamic-classicann-us",
  },
} as const;

export const configMap = {
  server: "server",
  channel: "channel",
} as const;

export const RAID_HELPER_BOT_ID = "579155972115660803";

export const MODE_CAPABILITIES = {
  normal: {
    canLookup: true,
    canSignup: false,
    canViewGear: true,
  },
  signup: {
    canLookup: false,
    canSignup: true,
    canViewGear: false,
  },
};

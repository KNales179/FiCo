// Made by the device-demo capture script: the pages each landing-page device walks through, and
// where each tap lands (x as a fraction of the width; y in CSS px from the top of the screen —
// every tap here is on a fixed nav bar).
export const DEMO = {
  "laptop": {
    "cssW": 1440,
    "pages": {
      "home": {
        "h": 2256,
        "top": 87,
        "bot": 0,
        "whole": false
      },
      "analytics": {
        "h": 2700,
        "top": 87,
        "bot": 0,
        "whole": false
      },
      "bills": {
        "h": 1800,
        "top": 87,
        "bot": 0,
        "whole": false
      }
    },
    "steps": [
      {
        "page": "home",
        "tap": {
          "x": 0.628,
          "y": 27,
          "fixed": true
        }
      },
      {
        "page": "analytics",
        "tap": {
          "x": 0.496,
          "y": 27,
          "fixed": true
        }
      },
      {
        "page": "bills",
        "tap": {
          "x": 0.36,
          "y": 27,
          "fixed": true
        }
      }
    ]
  },
  "tablet": {
    "cssW": 820,
    "pages": {
      "analytics": {
        "h": 3540,
        "top": 87,
        "bot": 63,
        "whole": false
      },
      "budget": {
        "h": 2360,
        "top": 87,
        "bot": 63,
        "whole": false
      },
      "shopping": {
        "h": 1402,
        "top": 87,
        "bot": 63,
        "whole": false
      }
    },
    "steps": [
      {
        "page": "analytics",
        "tap": {
          "x": 0.7,
          "y": 1149,
          "fixed": true
        }
      },
      {
        "page": "budget",
        "tap": {
          "x": 0.3,
          "y": 1149,
          "fixed": true
        }
      },
      {
        "page": "shopping",
        "tap": {
          "x": 0.9,
          "y": 1149,
          "fixed": true
        }
      }
    ]
  },
  "phone": {
    "cssW": 390,
    "pages": {
      "home": {
        "h": 2532,
        "top": 87,
        "bot": 63,
        "whole": false
      },
      "shopping": {
        "h": 1688,
        "top": 87,
        "bot": 63,
        "whole": false
      },
      "bills": {
        "h": 1688,
        "top": 87,
        "bot": 63,
        "whole": false
      },
      "analytics": {
        "h": 2532,
        "top": 87,
        "bot": 63,
        "whole": false
      }
    },
    "steps": [
      {
        "page": "home",
        "tap": {
          "x": 0.3,
          "y": 813,
          "fixed": true
        }
      },
      {
        "page": "shopping",
        "tap": {
          "x": 0.5,
          "y": 813,
          "fixed": true
        }
      },
      {
        "page": "bills",
        "tap": {
          "x": 0.9,
          "y": 813,
          "fixed": true
        }
      },
      {
        "page": "analytics",
        "tap": {
          "x": 0.1,
          "y": 813,
          "fixed": true
        }
      }
    ]
  }
} as const

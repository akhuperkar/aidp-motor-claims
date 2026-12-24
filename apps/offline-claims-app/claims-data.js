window.JUNIPER_DEMO_DATA = {
  "asOf": "2026-12-01T00:00:00Z",
  "targetDays": 7,
  "scoreHours": 48,
  "quality": {
    "rawEvents": 2818,
    "acceptedEvents": 2817,
    "duplicateEvents": 1,
    "rawContacts": 1866,
    "acceptedContacts": 1865,
    "orphanContacts": 1,
    "joinedClaims": 727,
    "policyRows": 650
  },
  "kpis": {
    "open": 61,
    "atRisk": 12,
    "overdue": 17,
    "repeatContacts": 41,
    "totalClaims": 727
  },
  "branches": [
    {
      "name": "Ahmedabad",
      "open": 8,
      "atRisk": 1,
      "overdue": 3,
      "repeatContacts": 7
    },
    {
      "name": "Bengaluru",
      "open": 3,
      "atRisk": 0,
      "overdue": 1,
      "repeatContacts": 1
    },
    {
      "name": "Delhi NCR",
      "open": 13,
      "atRisk": 2,
      "overdue": 4,
      "repeatContacts": 9
    },
    {
      "name": "Kolkata",
      "open": 11,
      "atRisk": 0,
      "overdue": 3,
      "repeatContacts": 5
    },
    {
      "name": "Mumbai",
      "open": 10,
      "atRisk": 3,
      "overdue": 3,
      "repeatContacts": 6
    },
    {
      "name": "Pune",
      "open": 16,
      "atRisk": 6,
      "overdue": 3,
      "repeatContacts": 13
    }
  ],
  "eda": {
    "segments": [
      {
        "label": "Estimate pending · 2+ contacts",
        "count": 128,
        "breachCount": 49,
        "rate": 0.3828125
      },
      {
        "label": "Estimate pending · 0–1 contacts",
        "count": 119,
        "breachCount": 12,
        "rate": 0.10084033613445378
      },
      {
        "label": "Estimate on file · 2+ contacts",
        "count": 176,
        "breachCount": 55,
        "rate": 0.3125
      },
      {
        "label": "Estimate on file · 0–1 contacts",
        "count": 157,
        "breachCount": 13,
        "rate": 0.08280254777070063
      }
    ]
  },
  "model": {
    "algorithm": "Logistic regression",
    "trainCount": 373,
    "testCount": 154,
    "testBreachCount": 36,
    "testPeriod": "01 Nov to 23 Nov 2026 UTC",
    "capacity": 0.25,
    "selectedCount": 39,
    "precision": 0.4358974358974359,
    "baselinePrecision": 0.1794871794871795,
    "recall": 0.4722222222222222,
    "baselineRecall": 0.19444444444444445,
    "scoreThreshold": 0.2475484794752806,
    "features": [
      "Repair estimate pending at 48h",
      "Contacts in the first 48h",
      "Status requests in the first 48h"
    ]
  },
  "modelEvidence": {
    "cohorts": {
      "train": {
        "start": "2026-09-01",
        "end": "2026-10-24",
        "count": 373,
        "late": 76
      },
      "maturity_gap": {
        "start": "2026-10-25",
        "end": "2026-10-31",
        "count": 53,
        "late": 17
      },
      "holdout": {
        "start": "2026-11-01",
        "end": "2026-11-23",
        "count": 154,
        "late": 36
      }
    },
    "unscored": 108,
    "awaitingOutcome": 39,
    "heroStatusRequests": 2,
    "features": [
      {
        "name": "Status requests in the first 48h",
        "weight": 0.8507810413941126
      },
      {
        "name": "Contacts in the first 48h",
        "weight": 0.4521233496411385
      },
      {
        "name": "Repair estimate pending at 48h",
        "weight": 0.23411029495702346
      }
    ]
  },
  "heroClaimId": "CLM-1042",
  "claims": [
    {
      "id": "CLM-1042",
      "policyId": "POL-1042",
      "branch": "Pune",
      "product": "Private Car Own Damage",
      "ageDays": 4.62,
      "score": 0.561545430861309,
      "band": "At risk",
      "dueAt": "2026-12-03T09:00:00Z",
      "scoreAt": "2026-11-28T09:00:00Z",
      "docPending": true,
      "docPending48h": true,
      "contacts48h": 3,
      "contactsToDate": 4,
      "evidence": [
        {
          "at": "2026-11-26T09:00:00Z",
          "source": "Fast Track",
          "id": "FT-1042-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-26T10:00:00Z",
          "source": "Fast Track",
          "id": "FT-1042-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-26T16:00:00Z",
          "source": "Genesys",
          "id": "GX-1042-01",
          "description": "Customer confirmed the vehicle is at the repair garage.",
          "after48h": false
        },
        {
          "at": "2026-11-27T16:00:00Z",
          "source": "Genesys",
          "id": "GX-1042-02",
          "description": "Customer asked whether the repair estimate reached the claims desk.",
          "after48h": false
        },
        {
          "at": "2026-11-28T05:00:00Z",
          "source": "Genesys",
          "id": "GX-1042-03",
          "description": "Customer followed up again for the estimate status and a callback time.",
          "after48h": false
        },
        {
          "at": "2026-11-29T09:00:00Z",
          "source": "Genesys",
          "id": "GX-1042-04",
          "description": "Customer reported the garage still had to submit the estimate and requested a callback.",
          "after48h": true
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2151",
      "policyId": "POL-2151",
      "branch": "Pune",
      "product": "Private Car Own Damage",
      "ageDays": 71.56,
      "score": 0.561545430861309,
      "band": "Overdue",
      "dueAt": "2026-09-27T10:30:00Z",
      "scoreAt": "2026-09-22T10:30:00Z",
      "docPending": true,
      "docPending48h": true,
      "contacts48h": 3,
      "contactsToDate": 3,
      "evidence": [
        {
          "at": "2026-09-20T10:30:00Z",
          "source": "Fast Track",
          "id": "FT-2151-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-09-20T14:30:00Z",
          "source": "Fast Track",
          "id": "FT-2151-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-09-20T14:30:00Z",
          "source": "Genesys",
          "id": "GX-2151-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-09-21T04:30:00Z",
          "source": "Genesys",
          "id": "GX-2151-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-09-21T11:30:00Z",
          "source": "Genesys",
          "id": "GX-2151-03",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2173",
      "policyId": "POL-2173",
      "branch": "Delhi NCR",
      "product": "Private Car Own Damage",
      "ageDays": 69.35,
      "score": 0.9292677339039199,
      "band": "Overdue",
      "dueAt": "2026-09-29T15:30:00Z",
      "scoreAt": "2026-09-24T15:30:00Z",
      "docPending": true,
      "docPending48h": true,
      "contacts48h": 4,
      "contactsToDate": 7,
      "evidence": [
        {
          "at": "2026-09-22T15:30:00Z",
          "source": "Fast Track",
          "id": "FT-2173-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-09-22T23:30:00Z",
          "source": "Fast Track",
          "id": "FT-2173-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-09-22T23:30:00Z",
          "source": "Genesys",
          "id": "GX-2173-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-09-23T10:30:00Z",
          "source": "Genesys",
          "id": "GX-2173-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-09-23T21:30:00Z",
          "source": "Genesys",
          "id": "GX-2173-03",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-09-24T07:30:00Z",
          "source": "Genesys",
          "id": "GX-2173-04",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-09-25T06:30:00Z",
          "source": "Genesys",
          "id": "GX-2173-05",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": true
        },
        {
          "at": "2026-09-25T20:30:00Z",
          "source": "Genesys",
          "id": "GX-2173-06",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": true
        },
        {
          "at": "2026-10-01T13:30:00Z",
          "source": "Genesys",
          "id": "GX-2173-07",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2180",
      "policyId": "POL-2096",
      "branch": "Ahmedabad",
      "product": "Private Car Own Damage",
      "ageDays": 68.39,
      "score": 0.4179533393128968,
      "band": "Overdue",
      "dueAt": "2026-09-30T14:45:00Z",
      "scoreAt": "2026-09-25T14:45:00Z",
      "docPending": true,
      "docPending48h": true,
      "contacts48h": 4,
      "contactsToDate": 4,
      "evidence": [
        {
          "at": "2026-09-23T14:45:00Z",
          "source": "Fast Track",
          "id": "FT-2180-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-09-23T19:45:00Z",
          "source": "Fast Track",
          "id": "FT-2180-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-09-23T22:45:00Z",
          "source": "Genesys",
          "id": "GX-2180-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-09-24T08:45:00Z",
          "source": "Genesys",
          "id": "GX-2180-02",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-09-24T10:45:00Z",
          "source": "Genesys",
          "id": "GX-2180-03",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-09-24T13:45:00Z",
          "source": "Genesys",
          "id": "GX-2180-04",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2243",
      "policyId": "POL-2243",
      "branch": "Ahmedabad",
      "product": "Private Car Own Damage",
      "ageDays": 60.21,
      "score": 0.0779237784456492,
      "band": "Overdue",
      "dueAt": "2026-10-08T19:00:00Z",
      "scoreAt": "2026-10-03T19:00:00Z",
      "docPending": true,
      "docPending48h": true,
      "contacts48h": 1,
      "contactsToDate": 4,
      "evidence": [
        {
          "at": "2026-10-01T19:00:00Z",
          "source": "Fast Track",
          "id": "FT-2243-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-10-02T01:00:00Z",
          "source": "Fast Track",
          "id": "FT-2243-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-10-02T06:00:00Z",
          "source": "Genesys",
          "id": "GX-2243-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-10-06T11:00:00Z",
          "source": "Genesys",
          "id": "GX-2243-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        },
        {
          "at": "2026-10-07T17:00:00Z",
          "source": "Genesys",
          "id": "GX-2243-03",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        },
        {
          "at": "2026-10-10T11:00:00Z",
          "source": "Genesys",
          "id": "GX-2243-04",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2445",
      "policyId": "POL-2445",
      "branch": "Bengaluru",
      "product": "Private Car Own Damage",
      "ageDays": 34.29,
      "score": 0.23201796466299107,
      "band": "Overdue",
      "dueAt": "2026-11-03T17:00:00Z",
      "scoreAt": "2026-10-29T17:00:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 3,
      "contactsToDate": 4,
      "evidence": [
        {
          "at": "2026-10-27T17:00:00Z",
          "source": "Fast Track",
          "id": "FT-2445-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-10-28T00:00:00Z",
          "source": "Fast Track",
          "id": "FT-2445-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-10-28T14:00:00Z",
          "source": "Fast Track",
          "id": "FT-2445-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        },
        {
          "at": "2026-10-28T19:00:00Z",
          "source": "Genesys",
          "id": "GX-2445-01",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-10-28T22:00:00Z",
          "source": "Genesys",
          "id": "GX-2445-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-10-29T12:00:00Z",
          "source": "Genesys",
          "id": "GX-2445-03",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-10-31T17:00:00Z",
          "source": "Genesys",
          "id": "GX-2445-04",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        }
      ],
      "recommendedAction": "Confirm the claim owner and next repair milestone, then draft a customer status update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2484",
      "policyId": "POL-2440",
      "branch": "Delhi NCR",
      "product": "Private Car Own Damage",
      "ageDays": 30.32,
      "score": 0.6542358764044345,
      "band": "Overdue",
      "dueAt": "2026-11-07T16:15:00Z",
      "scoreAt": "2026-11-02T16:15:00Z",
      "docPending": true,
      "docPending48h": true,
      "contacts48h": 4,
      "contactsToDate": 4,
      "evidence": [
        {
          "at": "2026-10-31T16:15:00Z",
          "source": "Fast Track",
          "id": "FT-2484-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-10-31T18:15:00Z",
          "source": "Fast Track",
          "id": "FT-2484-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-10-31T20:15:00Z",
          "source": "Genesys",
          "id": "GX-2484-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-01T05:15:00Z",
          "source": "Genesys",
          "id": "GX-2484-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-01T21:15:00Z",
          "source": "Genesys",
          "id": "GX-2484-03",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-02T12:15:00Z",
          "source": "Genesys",
          "id": "GX-2484-04",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2512",
      "policyId": "POL-2512",
      "branch": "Mumbai",
      "product": "Private Car Own Damage",
      "ageDays": 27.56,
      "score": 0.8909030796792119,
      "band": "Overdue",
      "dueAt": "2026-11-10T10:30:00Z",
      "scoreAt": "2026-11-05T10:30:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 4,
      "contactsToDate": 5,
      "evidence": [
        {
          "at": "2026-11-03T10:30:00Z",
          "source": "Fast Track",
          "id": "FT-2512-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-03T17:30:00Z",
          "source": "Fast Track",
          "id": "FT-2512-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-04T01:30:00Z",
          "source": "Fast Track",
          "id": "FT-2512-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        },
        {
          "at": "2026-11-04T12:30:00Z",
          "source": "Genesys",
          "id": "GX-2512-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-04T17:30:00Z",
          "source": "Genesys",
          "id": "GX-2512-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-04T18:30:00Z",
          "source": "Genesys",
          "id": "GX-2512-03",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-05T01:30:00Z",
          "source": "Genesys",
          "id": "GX-2512-04",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-05T21:30:00Z",
          "source": "Genesys",
          "id": "GX-2512-05",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        }
      ],
      "recommendedAction": "Confirm the claim owner and next repair milestone, then draft a customer status update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2618",
      "policyId": "POL-2618",
      "branch": "Pune",
      "product": "Private Car Own Damage",
      "ageDays": 13.27,
      "score": 0.7560431388864968,
      "band": "Overdue",
      "dueAt": "2026-11-24T17:30:00Z",
      "scoreAt": "2026-11-19T17:30:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 4,
      "contactsToDate": 5,
      "evidence": [
        {
          "at": "2026-11-17T17:30:00Z",
          "source": "Fast Track",
          "id": "FT-2618-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-18T00:30:00Z",
          "source": "Fast Track",
          "id": "FT-2618-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-18T01:30:00Z",
          "source": "Genesys",
          "id": "GX-2618-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-18T21:30:00Z",
          "source": "Fast Track",
          "id": "FT-2618-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        },
        {
          "at": "2026-11-18T23:30:00Z",
          "source": "Genesys",
          "id": "GX-2618-02",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-19T08:30:00Z",
          "source": "Genesys",
          "id": "GX-2618-03",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-19T16:30:00Z",
          "source": "Genesys",
          "id": "GX-2618-04",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-20T11:30:00Z",
          "source": "Genesys",
          "id": "GX-2618-05",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": true
        }
      ],
      "recommendedAction": "Confirm the claim owner and next repair milestone, then draft a customer status update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2622",
      "policyId": "POL-2622",
      "branch": "Kolkata",
      "product": "Private Car Own Damage",
      "ageDays": 13.39,
      "score": 0.049907274867403824,
      "band": "Overdue",
      "dueAt": "2026-11-24T14:45:00Z",
      "scoreAt": "2026-11-19T14:45:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 1,
      "contactsToDate": 1,
      "evidence": [
        {
          "at": "2026-11-17T14:45:00Z",
          "source": "Fast Track",
          "id": "FT-2622-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-17T16:45:00Z",
          "source": "Fast Track",
          "id": "FT-2622-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-18T09:45:00Z",
          "source": "Fast Track",
          "id": "FT-2622-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        },
        {
          "at": "2026-11-18T18:45:00Z",
          "source": "Genesys",
          "id": "GX-2622-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        }
      ],
      "recommendedAction": "Confirm the claim owner and next repair milestone, then draft a customer status update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2632",
      "policyId": "POL-2632",
      "branch": "Mumbai",
      "product": "Private Car Own Damage",
      "ageDays": 11.47,
      "score": 0.4432309430037084,
      "band": "Overdue",
      "dueAt": "2026-11-26T12:45:00Z",
      "scoreAt": "2026-11-21T12:45:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 3,
      "contactsToDate": 5,
      "evidence": [
        {
          "at": "2026-11-19T12:45:00Z",
          "source": "Fast Track",
          "id": "FT-2632-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-19T14:45:00Z",
          "source": "Fast Track",
          "id": "FT-2632-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-20T06:45:00Z",
          "source": "Genesys",
          "id": "GX-2632-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-20T13:45:00Z",
          "source": "Fast Track",
          "id": "FT-2632-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        },
        {
          "at": "2026-11-20T23:45:00Z",
          "source": "Genesys",
          "id": "GX-2632-02",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-21T00:45:00Z",
          "source": "Genesys",
          "id": "GX-2632-03",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-24T15:45:00Z",
          "source": "Genesys",
          "id": "GX-2632-04",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        },
        {
          "at": "2026-11-26T05:45:00Z",
          "source": "Genesys",
          "id": "GX-2632-05",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        }
      ],
      "recommendedAction": "Confirm the claim owner and next repair milestone, then draft a customer status update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2646",
      "policyId": "POL-2646",
      "branch": "Kolkata",
      "product": "Private Car Own Damage",
      "ageDays": 9.48,
      "score": 0.3270725579516001,
      "band": "Overdue",
      "dueAt": "2026-11-28T12:30:00Z",
      "scoreAt": "2026-11-23T12:30:00Z",
      "docPending": true,
      "docPending48h": true,
      "contacts48h": 3,
      "contactsToDate": 3,
      "evidence": [
        {
          "at": "2026-11-21T12:30:00Z",
          "source": "Fast Track",
          "id": "FT-2646-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-21T14:30:00Z",
          "source": "Fast Track",
          "id": "FT-2646-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-21T19:30:00Z",
          "source": "Genesys",
          "id": "GX-2646-01",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-22T11:30:00Z",
          "source": "Genesys",
          "id": "GX-2646-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-22T14:30:00Z",
          "source": "Genesys",
          "id": "GX-2646-03",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2647",
      "policyId": "POL-2063",
      "branch": "Pune",
      "product": "Private Car Own Damage",
      "ageDays": 9.23,
      "score": 0.11099456775704439,
      "band": "Overdue",
      "dueAt": "2026-11-28T18:30:00Z",
      "scoreAt": "2026-11-23T18:30:00Z",
      "docPending": false,
      "docPending48h": true,
      "contacts48h": 2,
      "contactsToDate": 3,
      "evidence": [
        {
          "at": "2026-11-21T18:30:00Z",
          "source": "Fast Track",
          "id": "FT-2647-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-22T01:30:00Z",
          "source": "Fast Track",
          "id": "FT-2647-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-22T13:30:00Z",
          "source": "Genesys",
          "id": "GX-2647-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-23T12:30:00Z",
          "source": "Genesys",
          "id": "GX-2647-02",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-23T20:30:00Z",
          "source": "Fast Track",
          "id": "FT-2647-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": true
        },
        {
          "at": "2026-11-24T17:30:00Z",
          "source": "Genesys",
          "id": "GX-2647-03",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        }
      ],
      "recommendedAction": "Confirm the claim owner and next repair milestone, then draft a customer status update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2651",
      "policyId": "POL-2651",
      "branch": "Delhi NCR",
      "product": "Private Car Own Damage",
      "ageDays": 9.7,
      "score": 0.46435104677674194,
      "band": "Overdue",
      "dueAt": "2026-11-28T07:15:00Z",
      "scoreAt": "2026-11-23T07:15:00Z",
      "docPending": false,
      "docPending48h": true,
      "contacts48h": 2,
      "contactsToDate": 3,
      "evidence": [
        {
          "at": "2026-11-21T07:15:00Z",
          "source": "Fast Track",
          "id": "FT-2651-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-21T12:15:00Z",
          "source": "Fast Track",
          "id": "FT-2651-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-22T17:15:00Z",
          "source": "Genesys",
          "id": "GX-2651-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-22T19:15:00Z",
          "source": "Genesys",
          "id": "GX-2651-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-23T22:15:00Z",
          "source": "Genesys",
          "id": "GX-2651-03",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        },
        {
          "at": "2026-11-28T03:15:00Z",
          "source": "Fast Track",
          "id": "FT-2651-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": true
        }
      ],
      "recommendedAction": "Confirm the claim owner and next repair milestone, then draft a customer status update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2654",
      "policyId": "POL-2654",
      "branch": "Ahmedabad",
      "product": "Private Car Own Damage",
      "ageDays": 8.62,
      "score": 0.7560431388864968,
      "band": "Overdue",
      "dueAt": "2026-11-29T09:00:00Z",
      "scoreAt": "2026-11-24T09:00:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 4,
      "contactsToDate": 5,
      "evidence": [
        {
          "at": "2026-11-22T09:00:00Z",
          "source": "Fast Track",
          "id": "FT-2654-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-22T12:00:00Z",
          "source": "Fast Track",
          "id": "FT-2654-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-23T16:00:00Z",
          "source": "Genesys",
          "id": "GX-2654-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-23T17:00:00Z",
          "source": "Genesys",
          "id": "GX-2654-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-23T18:00:00Z",
          "source": "Genesys",
          "id": "GX-2654-03",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-23T20:00:00Z",
          "source": "Fast Track",
          "id": "FT-2654-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        },
        {
          "at": "2026-11-23T23:00:00Z",
          "source": "Genesys",
          "id": "GX-2654-04",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-29T06:00:00Z",
          "source": "Genesys",
          "id": "GX-2654-05",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": true
        }
      ],
      "recommendedAction": "Confirm the claim owner and next repair milestone, then draft a customer status update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2658",
      "policyId": "POL-2658",
      "branch": "Kolkata",
      "product": "Private Car Own Damage",
      "ageDays": 8.66,
      "score": 0.3270725579516001,
      "band": "Overdue",
      "dueAt": "2026-11-29T08:15:00Z",
      "scoreAt": "2026-11-24T08:15:00Z",
      "docPending": false,
      "docPending48h": true,
      "contacts48h": 3,
      "contactsToDate": 4,
      "evidence": [
        {
          "at": "2026-11-22T08:15:00Z",
          "source": "Fast Track",
          "id": "FT-2658-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-22T12:15:00Z",
          "source": "Fast Track",
          "id": "FT-2658-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-23T10:15:00Z",
          "source": "Genesys",
          "id": "GX-2658-01",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-23T11:15:00Z",
          "source": "Genesys",
          "id": "GX-2658-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-23T13:15:00Z",
          "source": "Genesys",
          "id": "GX-2658-03",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-27T09:15:00Z",
          "source": "Genesys",
          "id": "GX-2658-04",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        },
        {
          "at": "2026-11-28T20:15:00Z",
          "source": "Fast Track",
          "id": "FT-2658-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": true
        }
      ],
      "recommendedAction": "Confirm the claim owner and next repair milestone, then draft a customer status update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2660",
      "policyId": "POL-2660",
      "branch": "Delhi NCR",
      "product": "Private Car Own Damage",
      "ageDays": 7.65,
      "score": 0.9292677339039199,
      "band": "Overdue",
      "dueAt": "2026-11-30T08:30:00Z",
      "scoreAt": "2026-11-25T08:30:00Z",
      "docPending": false,
      "docPending48h": true,
      "contacts48h": 4,
      "contactsToDate": 4,
      "evidence": [
        {
          "at": "2026-11-23T08:30:00Z",
          "source": "Fast Track",
          "id": "FT-2660-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-23T11:30:00Z",
          "source": "Fast Track",
          "id": "FT-2660-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-23T23:30:00Z",
          "source": "Genesys",
          "id": "GX-2660-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-24T07:30:00Z",
          "source": "Genesys",
          "id": "GX-2660-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-24T10:30:00Z",
          "source": "Genesys",
          "id": "GX-2660-03",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-25T02:30:00Z",
          "source": "Genesys",
          "id": "GX-2660-04",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-28T01:30:00Z",
          "source": "Fast Track",
          "id": "FT-2660-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": true
        }
      ],
      "recommendedAction": "Confirm the claim owner and next repair milestone, then draft a customer status update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2662",
      "policyId": "POL-2662",
      "branch": "Mumbai",
      "product": "Private Car Own Damage",
      "ageDays": 7.44,
      "score": 0.4432309430037084,
      "band": "Overdue",
      "dueAt": "2026-11-30T13:30:00Z",
      "scoreAt": "2026-11-25T13:30:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 3,
      "contactsToDate": 5,
      "evidence": [
        {
          "at": "2026-11-23T13:30:00Z",
          "source": "Fast Track",
          "id": "FT-2662-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-23T15:30:00Z",
          "source": "Fast Track",
          "id": "FT-2662-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-23T21:30:00Z",
          "source": "Genesys",
          "id": "GX-2662-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-24T04:30:00Z",
          "source": "Genesys",
          "id": "GX-2662-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-24T18:30:00Z",
          "source": "Genesys",
          "id": "GX-2662-03",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-24T19:30:00Z",
          "source": "Fast Track",
          "id": "FT-2662-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        },
        {
          "at": "2026-11-26T13:30:00Z",
          "source": "Genesys",
          "id": "GX-2662-04",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        },
        {
          "at": "2026-11-27T02:30:00Z",
          "source": "Genesys",
          "id": "GX-2662-05",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        }
      ],
      "recommendedAction": "Confirm the claim owner and next repair milestone, then draft a customer status update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2667",
      "policyId": "POL-2667",
      "branch": "Pune",
      "product": "Private Car Own Damage",
      "ageDays": 6.28,
      "score": 0.561545430861309,
      "band": "At risk",
      "dueAt": "2026-12-01T17:15:00Z",
      "scoreAt": "2026-11-26T17:15:00Z",
      "docPending": true,
      "docPending48h": true,
      "contacts48h": 3,
      "contactsToDate": 3,
      "evidence": [
        {
          "at": "2026-11-24T17:15:00Z",
          "source": "Fast Track",
          "id": "FT-2667-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-24T23:15:00Z",
          "source": "Fast Track",
          "id": "FT-2667-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-26T02:15:00Z",
          "source": "Genesys",
          "id": "GX-2667-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-26T09:15:00Z",
          "source": "Genesys",
          "id": "GX-2667-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-26T16:15:00Z",
          "source": "Genesys",
          "id": "GX-2667-03",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2670",
      "policyId": "POL-2670",
      "branch": "Pune",
      "product": "Private Car Own Damage",
      "ageDays": 6.34,
      "score": 0.049907274867403824,
      "band": "Standard",
      "dueAt": "2026-12-01T15:45:00Z",
      "scoreAt": "2026-11-26T15:45:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 1,
      "contactsToDate": 2,
      "evidence": [
        {
          "at": "2026-11-24T15:45:00Z",
          "source": "Fast Track",
          "id": "FT-2670-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-24T22:45:00Z",
          "source": "Fast Track",
          "id": "FT-2670-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-25T08:45:00Z",
          "source": "Genesys",
          "id": "GX-2670-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-26T02:45:00Z",
          "source": "Fast Track",
          "id": "FT-2670-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        },
        {
          "at": "2026-11-29T20:45:00Z",
          "source": "Genesys",
          "id": "GX-2670-02",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": true
        }
      ],
      "recommendedAction": "Continue the standard own-damage review and confirm the next service milestone.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2672",
      "policyId": "POL-2672",
      "branch": "Kolkata",
      "product": "Private Car Own Damage",
      "ageDays": 6.43,
      "score": 0.12158550098708466,
      "band": "Standard",
      "dueAt": "2026-12-01T13:45:00Z",
      "scoreAt": "2026-11-26T13:45:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 1,
      "contactsToDate": 1,
      "evidence": [
        {
          "at": "2026-11-24T13:45:00Z",
          "source": "Fast Track",
          "id": "FT-2672-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-24T17:45:00Z",
          "source": "Fast Track",
          "id": "FT-2672-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-26T09:45:00Z",
          "source": "Fast Track",
          "id": "FT-2672-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        },
        {
          "at": "2026-11-26T12:45:00Z",
          "source": "Genesys",
          "id": "GX-2672-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        }
      ],
      "recommendedAction": "Continue the standard own-damage review and confirm the next service milestone.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2675",
      "policyId": "POL-2675",
      "branch": "Mumbai",
      "product": "Private Car Own Damage",
      "ageDays": 5.61,
      "score": 0.05410671807771894,
      "band": "Standard",
      "dueAt": "2026-12-02T09:15:00Z",
      "scoreAt": "2026-11-27T09:15:00Z",
      "docPending": true,
      "docPending48h": true,
      "contacts48h": 0,
      "contactsToDate": 0,
      "evidence": [
        {
          "at": "2026-11-25T09:15:00Z",
          "source": "Fast Track",
          "id": "FT-2675-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-25T15:15:00Z",
          "source": "Fast Track",
          "id": "FT-2675-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2676",
      "policyId": "POL-2107",
      "branch": "Pune",
      "product": "Private Car Own Damage",
      "ageDays": 5.41,
      "score": 0.16977450993321916,
      "band": "Standard",
      "dueAt": "2026-12-02T14:15:00Z",
      "scoreAt": "2026-11-27T14:15:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 2,
      "contactsToDate": 3,
      "evidence": [
        {
          "at": "2026-11-25T14:15:00Z",
          "source": "Fast Track",
          "id": "FT-2676-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-25T19:15:00Z",
          "source": "Genesys",
          "id": "GX-2676-01",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-25T22:15:00Z",
          "source": "Fast Track",
          "id": "FT-2676-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-26T19:15:00Z",
          "source": "Fast Track",
          "id": "FT-2676-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        },
        {
          "at": "2026-11-27T13:15:00Z",
          "source": "Genesys",
          "id": "GX-2676-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-30T05:15:00Z",
          "source": "Genesys",
          "id": "GX-2676-03",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        }
      ],
      "recommendedAction": "Continue the standard own-damage review and confirm the next service milestone.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2679",
      "policyId": "POL-2679",
      "branch": "Ahmedabad",
      "product": "Private Car Own Damage",
      "ageDays": 5.55,
      "score": 0.0779237784456492,
      "band": "Standard",
      "dueAt": "2026-12-02T10:45:00Z",
      "scoreAt": "2026-11-27T10:45:00Z",
      "docPending": false,
      "docPending48h": true,
      "contacts48h": 1,
      "contactsToDate": 3,
      "evidence": [
        {
          "at": "2026-11-25T10:45:00Z",
          "source": "Fast Track",
          "id": "FT-2679-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-25T13:45:00Z",
          "source": "Fast Track",
          "id": "FT-2679-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-26T11:45:00Z",
          "source": "Genesys",
          "id": "GX-2679-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-28T06:45:00Z",
          "source": "Genesys",
          "id": "GX-2679-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        },
        {
          "at": "2026-11-28T08:45:00Z",
          "source": "Fast Track",
          "id": "FT-2679-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": true
        },
        {
          "at": "2026-11-30T21:45:00Z",
          "source": "Genesys",
          "id": "GX-2679-03",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        }
      ],
      "recommendedAction": "Continue the standard own-damage review and confirm the next service milestone.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2680",
      "policyId": "POL-2680",
      "branch": "Delhi NCR",
      "product": "Private Car Own Damage",
      "ageDays": 5.66,
      "score": 0.03433447883981244,
      "band": "Standard",
      "dueAt": "2026-12-02T08:15:00Z",
      "scoreAt": "2026-11-27T08:15:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 0,
      "contactsToDate": 0,
      "evidence": [
        {
          "at": "2026-11-25T08:15:00Z",
          "source": "Fast Track",
          "id": "FT-2680-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-25T12:15:00Z",
          "source": "Fast Track",
          "id": "FT-2680-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-26T14:15:00Z",
          "source": "Fast Track",
          "id": "FT-2680-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        }
      ],
      "recommendedAction": "Continue the standard own-damage review and confirm the next service milestone.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2685",
      "policyId": "POL-2685",
      "branch": "Pune",
      "product": "Private Car Own Damage",
      "ageDays": 4.18,
      "score": 0.2475484794752806,
      "band": "At risk",
      "dueAt": "2026-12-03T19:45:00Z",
      "scoreAt": "2026-11-28T19:45:00Z",
      "docPending": false,
      "docPending48h": true,
      "contacts48h": 2,
      "contactsToDate": 3,
      "evidence": [
        {
          "at": "2026-11-26T19:45:00Z",
          "source": "Fast Track",
          "id": "FT-2685-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-27T03:45:00Z",
          "source": "Fast Track",
          "id": "FT-2685-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-27T10:45:00Z",
          "source": "Genesys",
          "id": "GX-2685-01",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-27T12:45:00Z",
          "source": "Genesys",
          "id": "GX-2685-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-29T05:45:00Z",
          "source": "Fast Track",
          "id": "FT-2685-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": true
        },
        {
          "at": "2026-11-29T17:45:00Z",
          "source": "Genesys",
          "id": "GX-2685-03",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        }
      ],
      "recommendedAction": "Confirm the claim owner and next repair milestone, then draft a customer status update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2686",
      "policyId": "POL-2686",
      "branch": "Mumbai",
      "product": "Private Car Own Damage",
      "ageDays": 4.44,
      "score": 0.30859908341260905,
      "band": "At risk",
      "dueAt": "2026-12-03T13:30:00Z",
      "scoreAt": "2026-11-28T13:30:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 4,
      "contactsToDate": 6,
      "evidence": [
        {
          "at": "2026-11-26T13:30:00Z",
          "source": "Fast Track",
          "id": "FT-2686-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-26T15:30:00Z",
          "source": "Fast Track",
          "id": "FT-2686-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-27T01:30:00Z",
          "source": "Fast Track",
          "id": "FT-2686-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        },
        {
          "at": "2026-11-28T04:30:00Z",
          "source": "Genesys",
          "id": "GX-2686-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-28T07:30:00Z",
          "source": "Genesys",
          "id": "GX-2686-02",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-28T12:30:00Z",
          "source": "Genesys",
          "id": "GX-2686-03",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-28T13:30:00Z",
          "source": "Genesys",
          "id": "GX-2686-04",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-29T00:30:00Z",
          "source": "Genesys",
          "id": "GX-2686-05",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        },
        {
          "at": "2026-11-29T13:30:00Z",
          "source": "Genesys",
          "id": "GX-2686-06",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        }
      ],
      "recommendedAction": "Confirm the claim owner and next repair milestone, then draft a customer status update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2687",
      "policyId": "POL-2687",
      "branch": "Delhi NCR",
      "product": "Private Car Own Damage",
      "ageDays": 4.46,
      "score": 0.4432309430037084,
      "band": "At risk",
      "dueAt": "2026-12-03T13:00:00Z",
      "scoreAt": "2026-11-28T13:00:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 3,
      "contactsToDate": 5,
      "evidence": [
        {
          "at": "2026-11-26T13:00:00Z",
          "source": "Fast Track",
          "id": "FT-2687-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-26T21:00:00Z",
          "source": "Fast Track",
          "id": "FT-2687-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-27T08:00:00Z",
          "source": "Genesys",
          "id": "GX-2687-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-27T12:00:00Z",
          "source": "Genesys",
          "id": "GX-2687-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-27T22:00:00Z",
          "source": "Genesys",
          "id": "GX-2687-03",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-28T04:00:00Z",
          "source": "Fast Track",
          "id": "FT-2687-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        },
        {
          "at": "2026-11-28T14:00:00Z",
          "source": "Genesys",
          "id": "GX-2687-04",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": true
        },
        {
          "at": "2026-11-28T16:00:00Z",
          "source": "Genesys",
          "id": "GX-2687-05",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        }
      ],
      "recommendedAction": "Confirm the claim owner and next repair milestone, then draft a customer status update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2688",
      "policyId": "POL-2688",
      "branch": "Kolkata",
      "product": "Private Car Own Damage",
      "ageDays": 4.58,
      "score": 0.12158550098708466,
      "band": "Standard",
      "dueAt": "2026-12-03T10:00:00Z",
      "scoreAt": "2026-11-28T10:00:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 1,
      "contactsToDate": 1,
      "evidence": [
        {
          "at": "2026-11-26T10:00:00Z",
          "source": "Fast Track",
          "id": "FT-2688-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-26T15:00:00Z",
          "source": "Fast Track",
          "id": "FT-2688-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-27T20:00:00Z",
          "source": "Fast Track",
          "id": "FT-2688-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        },
        {
          "at": "2026-11-28T08:00:00Z",
          "source": "Genesys",
          "id": "GX-2688-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        }
      ],
      "recommendedAction": "Continue the standard own-damage review and confirm the next service milestone.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2690",
      "policyId": "POL-2690",
      "branch": "Pune",
      "product": "Private Car Own Damage",
      "ageDays": 4.41,
      "score": 0.3270725579516001,
      "band": "At risk",
      "dueAt": "2026-12-03T14:15:00Z",
      "scoreAt": "2026-11-28T14:15:00Z",
      "docPending": true,
      "docPending48h": true,
      "contacts48h": 3,
      "contactsToDate": 3,
      "evidence": [
        {
          "at": "2026-11-26T14:15:00Z",
          "source": "Fast Track",
          "id": "FT-2690-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-26T21:15:00Z",
          "source": "Fast Track",
          "id": "FT-2690-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-27T12:15:00Z",
          "source": "Genesys",
          "id": "GX-2690-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-28T01:15:00Z",
          "source": "Genesys",
          "id": "GX-2690-02",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-28T13:15:00Z",
          "source": "Genesys",
          "id": "GX-2690-03",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2691",
      "policyId": "POL-2691",
      "branch": "Delhi NCR",
      "product": "Private Car Own Damage",
      "ageDays": 4.33,
      "score": 0.561545430861309,
      "band": "At risk",
      "dueAt": "2026-12-03T16:00:00Z",
      "scoreAt": "2026-11-28T16:00:00Z",
      "docPending": false,
      "docPending48h": true,
      "contacts48h": 3,
      "contactsToDate": 5,
      "evidence": [
        {
          "at": "2026-11-26T16:00:00Z",
          "source": "Fast Track",
          "id": "FT-2691-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-26T19:00:00Z",
          "source": "Fast Track",
          "id": "FT-2691-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-27T02:00:00Z",
          "source": "Genesys",
          "id": "GX-2691-01",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-27T10:00:00Z",
          "source": "Genesys",
          "id": "GX-2691-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-27T15:00:00Z",
          "source": "Genesys",
          "id": "GX-2691-03",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-28T19:00:00Z",
          "source": "Genesys",
          "id": "GX-2691-04",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        },
        {
          "at": "2026-11-29T16:00:00Z",
          "source": "Fast Track",
          "id": "FT-2691-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": true
        },
        {
          "at": "2026-11-30T01:00:00Z",
          "source": "Genesys",
          "id": "GX-2691-05",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        }
      ],
      "recommendedAction": "Confirm the claim owner and next repair milestone, then draft a customer status update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2693",
      "policyId": "POL-2693",
      "branch": "Kolkata",
      "product": "Private Car Own Damage",
      "ageDays": 3.2,
      "score": 0.12158550098708466,
      "band": "Standard",
      "dueAt": "2026-12-04T19:15:00Z",
      "scoreAt": "2026-11-29T19:15:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 1,
      "contactsToDate": 1,
      "evidence": [
        {
          "at": "2026-11-27T19:15:00Z",
          "source": "Fast Track",
          "id": "FT-2693-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-28T00:15:00Z",
          "source": "Fast Track",
          "id": "FT-2693-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-28T06:15:00Z",
          "source": "Genesys",
          "id": "GX-2693-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-29T12:15:00Z",
          "source": "Fast Track",
          "id": "FT-2693-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        }
      ],
      "recommendedAction": "Continue the standard own-damage review and confirm the next service milestone.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2695",
      "policyId": "POL-2695",
      "branch": "Ahmedabad",
      "product": "Private Car Own Damage",
      "ageDays": 3.59,
      "score": 0.05410671807771894,
      "band": "Standard",
      "dueAt": "2026-12-04T09:45:00Z",
      "scoreAt": "2026-11-29T09:45:00Z",
      "docPending": true,
      "docPending48h": true,
      "contacts48h": 0,
      "contactsToDate": 0,
      "evidence": [
        {
          "at": "2026-11-27T09:45:00Z",
          "source": "Fast Track",
          "id": "FT-2695-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-27T15:45:00Z",
          "source": "Fast Track",
          "id": "FT-2695-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2696",
      "policyId": "POL-2696",
      "branch": "Kolkata",
      "product": "Private Car Own Damage",
      "ageDays": 3.64,
      "score": 0.16977450993321916,
      "band": "Standard",
      "dueAt": "2026-12-04T08:45:00Z",
      "scoreAt": "2026-11-29T08:45:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 2,
      "contactsToDate": 5,
      "evidence": [
        {
          "at": "2026-11-27T08:45:00Z",
          "source": "Fast Track",
          "id": "FT-2696-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-27T16:45:00Z",
          "source": "Fast Track",
          "id": "FT-2696-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-28T14:45:00Z",
          "source": "Genesys",
          "id": "GX-2696-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-28T17:45:00Z",
          "source": "Fast Track",
          "id": "FT-2696-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        },
        {
          "at": "2026-11-29T00:45:00Z",
          "source": "Genesys",
          "id": "GX-2696-02",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-29T13:45:00Z",
          "source": "Genesys",
          "id": "GX-2696-03",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": true
        },
        {
          "at": "2026-11-30T08:45:00Z",
          "source": "Genesys",
          "id": "GX-2696-04",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": true
        },
        {
          "at": "2026-11-30T22:45:00Z",
          "source": "Genesys",
          "id": "GX-2696-05",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": true
        }
      ],
      "recommendedAction": "Continue the standard own-damage review and confirm the next service milestone.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2697",
      "policyId": "POL-2697",
      "branch": "Pune",
      "product": "Private Car Own Damage",
      "ageDays": 3.71,
      "score": 0.2475484794752806,
      "band": "At risk",
      "dueAt": "2026-12-04T07:00:00Z",
      "scoreAt": "2026-11-29T07:00:00Z",
      "docPending": true,
      "docPending48h": true,
      "contacts48h": 2,
      "contactsToDate": 2,
      "evidence": [
        {
          "at": "2026-11-27T07:00:00Z",
          "source": "Fast Track",
          "id": "FT-2697-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-27T10:00:00Z",
          "source": "Genesys",
          "id": "GX-2697-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-27T12:00:00Z",
          "source": "Fast Track",
          "id": "FT-2697-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-27T15:00:00Z",
          "source": "Genesys",
          "id": "GX-2697-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2698",
      "policyId": "POL-2698",
      "branch": "Mumbai",
      "product": "Private Car Own Damage",
      "ageDays": 3.58,
      "score": 0.05410671807771894,
      "band": "Standard",
      "dueAt": "2026-12-04T10:00:00Z",
      "scoreAt": "2026-11-29T10:00:00Z",
      "docPending": false,
      "docPending48h": true,
      "contacts48h": 0,
      "contactsToDate": 0,
      "evidence": [
        {
          "at": "2026-11-27T10:00:00Z",
          "source": "Fast Track",
          "id": "FT-2698-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-27T12:00:00Z",
          "source": "Fast Track",
          "id": "FT-2698-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-30T10:00:00Z",
          "source": "Fast Track",
          "id": "FT-2698-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": true
        }
      ],
      "recommendedAction": "Continue the standard own-damage review and confirm the next service milestone.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2699",
      "policyId": "POL-2699",
      "branch": "Pune",
      "product": "Private Car Own Damage",
      "ageDays": 3.66,
      "score": 0.049907274867403824,
      "band": "Standard",
      "dueAt": "2026-12-04T08:15:00Z",
      "scoreAt": "2026-11-29T08:15:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 1,
      "contactsToDate": 1,
      "evidence": [
        {
          "at": "2026-11-27T08:15:00Z",
          "source": "Fast Track",
          "id": "FT-2699-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-27T11:15:00Z",
          "source": "Fast Track",
          "id": "FT-2699-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-28T04:15:00Z",
          "source": "Genesys",
          "id": "GX-2699-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-29T02:15:00Z",
          "source": "Fast Track",
          "id": "FT-2699-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        }
      ],
      "recommendedAction": "Continue the standard own-damage review and confirm the next service milestone.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2700",
      "policyId": "POL-2700",
      "branch": "Ahmedabad",
      "product": "Private Car Own Damage",
      "ageDays": 2.23,
      "score": 0.3270725579516001,
      "band": "At risk",
      "dueAt": "2026-12-05T18:30:00Z",
      "scoreAt": "2026-11-30T18:30:00Z",
      "docPending": true,
      "docPending48h": true,
      "contacts48h": 3,
      "contactsToDate": 3,
      "evidence": [
        {
          "at": "2026-11-28T18:30:00Z",
          "source": "Fast Track",
          "id": "FT-2700-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-29T02:30:00Z",
          "source": "Fast Track",
          "id": "FT-2700-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-29T13:30:00Z",
          "source": "Genesys",
          "id": "GX-2700-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-30T11:30:00Z",
          "source": "Genesys",
          "id": "GX-2700-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-30T17:30:00Z",
          "source": "Genesys",
          "id": "GX-2700-03",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2701",
      "policyId": "POL-2317",
      "branch": "Pune",
      "product": "Private Car Own Damage",
      "ageDays": 2.28,
      "score": 0.049907274867403824,
      "band": "Standard",
      "dueAt": "2026-12-05T17:15:00Z",
      "scoreAt": "2026-11-30T17:15:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 1,
      "contactsToDate": 2,
      "evidence": [
        {
          "at": "2026-11-28T17:15:00Z",
          "source": "Fast Track",
          "id": "FT-2701-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-29T01:15:00Z",
          "source": "Fast Track",
          "id": "FT-2701-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-29T19:15:00Z",
          "source": "Genesys",
          "id": "GX-2701-01",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-30T00:15:00Z",
          "source": "Fast Track",
          "id": "FT-2701-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        },
        {
          "at": "2026-11-30T23:15:00Z",
          "source": "Genesys",
          "id": "GX-2701-02",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": true
        }
      ],
      "recommendedAction": "Continue the standard own-damage review and confirm the next service milestone.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2702",
      "policyId": "POL-2150",
      "branch": "Ahmedabad",
      "product": "Private Car Own Damage",
      "ageDays": 2.61,
      "score": 0.07201653637357584,
      "band": "Standard",
      "dueAt": "2026-12-05T09:15:00Z",
      "scoreAt": "2026-11-30T09:15:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 2,
      "contactsToDate": 2,
      "evidence": [
        {
          "at": "2026-11-28T09:15:00Z",
          "source": "Fast Track",
          "id": "FT-2702-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-28T11:15:00Z",
          "source": "Fast Track",
          "id": "FT-2702-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-28T16:15:00Z",
          "source": "Genesys",
          "id": "GX-2702-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-29T07:15:00Z",
          "source": "Genesys",
          "id": "GX-2702-02",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-30T06:15:00Z",
          "source": "Fast Track",
          "id": "FT-2702-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        }
      ],
      "recommendedAction": "Continue the standard own-damage review and confirm the next service milestone.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2703",
      "policyId": "POL-2674",
      "branch": "Mumbai",
      "product": "Private Car Own Damage",
      "ageDays": 2.69,
      "score": 0.4179533393128968,
      "band": "At risk",
      "dueAt": "2026-12-05T07:30:00Z",
      "scoreAt": "2026-11-30T07:30:00Z",
      "docPending": true,
      "docPending48h": true,
      "contacts48h": 4,
      "contactsToDate": 4,
      "evidence": [
        {
          "at": "2026-11-28T07:30:00Z",
          "source": "Fast Track",
          "id": "FT-2703-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-28T11:30:00Z",
          "source": "Fast Track",
          "id": "FT-2703-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-28T15:30:00Z",
          "source": "Genesys",
          "id": "GX-2703-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-28T16:30:00Z",
          "source": "Genesys",
          "id": "GX-2703-02",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-29T06:30:00Z",
          "source": "Genesys",
          "id": "GX-2703-03",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-29T15:30:00Z",
          "source": "Genesys",
          "id": "GX-2703-04",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2704",
      "policyId": "POL-2704",
      "branch": "Mumbai",
      "product": "Private Car Own Damage",
      "ageDays": 2.46,
      "score": 0.46435104677674194,
      "band": "At risk",
      "dueAt": "2026-12-05T13:00:00Z",
      "scoreAt": "2026-11-30T13:00:00Z",
      "docPending": true,
      "docPending48h": true,
      "contacts48h": 2,
      "contactsToDate": 2,
      "evidence": [
        {
          "at": "2026-11-28T13:00:00Z",
          "source": "Fast Track",
          "id": "FT-2704-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-28T18:00:00Z",
          "source": "Fast Track",
          "id": "FT-2704-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-29T06:00:00Z",
          "source": "Genesys",
          "id": "GX-2704-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-29T23:00:00Z",
          "source": "Genesys",
          "id": "GX-2704-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2705",
      "policyId": "POL-2705",
      "branch": "Kolkata",
      "product": "Private Car Own Damage",
      "ageDays": 2.44,
      "score": 0.03433447883981244,
      "band": "Standard",
      "dueAt": "2026-12-05T13:30:00Z",
      "scoreAt": "2026-11-30T13:30:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 0,
      "contactsToDate": 0,
      "evidence": [
        {
          "at": "2026-11-28T13:30:00Z",
          "source": "Fast Track",
          "id": "FT-2705-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-28T18:30:00Z",
          "source": "Fast Track",
          "id": "FT-2705-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-30T04:30:00Z",
          "source": "Fast Track",
          "id": "FT-2705-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        }
      ],
      "recommendedAction": "Continue the standard own-damage review and confirm the next service milestone.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2707",
      "policyId": "POL-2707",
      "branch": "Kolkata",
      "product": "Private Car Own Damage",
      "ageDays": 2.64,
      "score": 0.03433447883981244,
      "band": "Standard",
      "dueAt": "2026-12-05T08:45:00Z",
      "scoreAt": "2026-11-30T08:45:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 0,
      "contactsToDate": 0,
      "evidence": [
        {
          "at": "2026-11-28T08:45:00Z",
          "source": "Fast Track",
          "id": "FT-2707-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-28T16:45:00Z",
          "source": "Fast Track",
          "id": "FT-2707-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-29T03:45:00Z",
          "source": "Fast Track",
          "id": "FT-2707-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        }
      ],
      "recommendedAction": "Continue the standard own-damage review and confirm the next service milestone.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2708",
      "policyId": "POL-2708",
      "branch": "Delhi NCR",
      "product": "Private Car Own Damage",
      "ageDays": 2.43,
      "score": 0.16977450993321916,
      "band": "Standard",
      "dueAt": "2026-12-05T13:45:00Z",
      "scoreAt": "2026-11-30T13:45:00Z",
      "docPending": false,
      "docPending48h": false,
      "contacts48h": 2,
      "contactsToDate": 2,
      "evidence": [
        {
          "at": "2026-11-28T13:45:00Z",
          "source": "Fast Track",
          "id": "FT-2708-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-28T16:45:00Z",
          "source": "Fast Track",
          "id": "FT-2708-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-29T00:45:00Z",
          "source": "Genesys",
          "id": "GX-2708-01",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-29T09:45:00Z",
          "source": "Fast Track",
          "id": "FT-2708-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        },
        {
          "at": "2026-11-30T00:45:00Z",
          "source": "Genesys",
          "id": "GX-2708-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        }
      ],
      "recommendedAction": "Continue the standard own-damage review and confirm the next service milestone.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2709",
      "policyId": "POL-2709",
      "branch": "Pune",
      "product": "Private Car Own Damage",
      "ageDays": 2.23,
      "score": 0.2475484794752806,
      "band": "At risk",
      "dueAt": "2026-12-05T18:30:00Z",
      "scoreAt": "2026-11-30T18:30:00Z",
      "docPending": true,
      "docPending48h": true,
      "contacts48h": 2,
      "contactsToDate": 2,
      "evidence": [
        {
          "at": "2026-11-28T18:30:00Z",
          "source": "Fast Track",
          "id": "FT-2709-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-28T21:30:00Z",
          "source": "Fast Track",
          "id": "FT-2709-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-30T04:30:00Z",
          "source": "Genesys",
          "id": "GX-2709-01",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-30T09:30:00Z",
          "source": "Genesys",
          "id": "GX-2709-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2710",
      "policyId": "POL-2233",
      "branch": "Ahmedabad",
      "product": "Private Car Own Damage",
      "ageDays": 1.6,
      "score": null,
      "band": "Pending score",
      "dueAt": "2026-12-06T09:30:00Z",
      "scoreAt": "2026-12-01T09:30:00Z",
      "docPending": true,
      "docPending48h": null,
      "contacts48h": null,
      "contactsToDate": 2,
      "evidence": [
        {
          "at": "2026-11-29T09:30:00Z",
          "source": "Fast Track",
          "id": "FT-2710-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-29T14:30:00Z",
          "source": "Fast Track",
          "id": "FT-2710-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-29T14:30:00Z",
          "source": "Genesys",
          "id": "GX-2710-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-29T23:30:00Z",
          "source": "Genesys",
          "id": "GX-2710-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2711",
      "policyId": "POL-2711",
      "branch": "Kolkata",
      "product": "Private Car Own Damage",
      "ageDays": 1.27,
      "score": null,
      "band": "Pending score",
      "dueAt": "2026-12-06T17:30:00Z",
      "scoreAt": "2026-12-01T17:30:00Z",
      "docPending": false,
      "docPending48h": null,
      "contacts48h": null,
      "contactsToDate": 2,
      "evidence": [
        {
          "at": "2026-11-29T17:30:00Z",
          "source": "Fast Track",
          "id": "FT-2711-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-29T23:30:00Z",
          "source": "Fast Track",
          "id": "FT-2711-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-30T02:30:00Z",
          "source": "Fast Track",
          "id": "FT-2711-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        },
        {
          "at": "2026-11-30T05:30:00Z",
          "source": "Genesys",
          "id": "GX-2711-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-30T08:30:00Z",
          "source": "Genesys",
          "id": "GX-2711-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        }
      ],
      "recommendedAction": "Complete the intake checklist before the 48-hour scoring checkpoint.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2712",
      "policyId": "POL-2712",
      "branch": "Pune",
      "product": "Private Car Own Damage",
      "ageDays": 1.31,
      "score": null,
      "band": "Pending score",
      "dueAt": "2026-12-06T16:30:00Z",
      "scoreAt": "2026-12-01T16:30:00Z",
      "docPending": true,
      "docPending48h": null,
      "contacts48h": null,
      "contactsToDate": 2,
      "evidence": [
        {
          "at": "2026-11-29T16:30:00Z",
          "source": "Fast Track",
          "id": "FT-2712-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-29T18:30:00Z",
          "source": "Fast Track",
          "id": "FT-2712-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-30T07:30:00Z",
          "source": "Genesys",
          "id": "GX-2712-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        },
        {
          "at": "2026-11-30T14:30:00Z",
          "source": "Genesys",
          "id": "GX-2712-02",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2713",
      "policyId": "POL-2498",
      "branch": "Pune",
      "product": "Private Car Own Damage",
      "ageDays": 1.25,
      "score": null,
      "band": "Pending score",
      "dueAt": "2026-12-06T18:00:00Z",
      "scoreAt": "2026-12-01T18:00:00Z",
      "docPending": true,
      "docPending48h": null,
      "contacts48h": null,
      "contactsToDate": 1,
      "evidence": [
        {
          "at": "2026-11-29T18:00:00Z",
          "source": "Fast Track",
          "id": "FT-2713-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-30T01:00:00Z",
          "source": "Fast Track",
          "id": "FT-2713-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-30T11:00:00Z",
          "source": "Genesys",
          "id": "GX-2713-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2714",
      "policyId": "POL-2714",
      "branch": "Pune",
      "product": "Private Car Own Damage",
      "ageDays": 1.56,
      "score": null,
      "band": "Pending score",
      "dueAt": "2026-12-06T10:30:00Z",
      "scoreAt": "2026-12-01T10:30:00Z",
      "docPending": true,
      "docPending48h": null,
      "contacts48h": null,
      "contactsToDate": 0,
      "evidence": [
        {
          "at": "2026-11-29T10:30:00Z",
          "source": "Fast Track",
          "id": "FT-2714-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-29T15:30:00Z",
          "source": "Fast Track",
          "id": "FT-2714-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2717",
      "policyId": "POL-2496",
      "branch": "Kolkata",
      "product": "Private Car Own Damage",
      "ageDays": 1.33,
      "score": null,
      "band": "Pending score",
      "dueAt": "2026-12-06T16:00:00Z",
      "scoreAt": "2026-12-01T16:00:00Z",
      "docPending": false,
      "docPending48h": null,
      "contacts48h": null,
      "contactsToDate": 2,
      "evidence": [
        {
          "at": "2026-11-29T16:00:00Z",
          "source": "Fast Track",
          "id": "FT-2717-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-29T22:00:00Z",
          "source": "Fast Track",
          "id": "FT-2717-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-30T10:00:00Z",
          "source": "Genesys",
          "id": "GX-2717-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-30T13:00:00Z",
          "source": "Genesys",
          "id": "GX-2717-02",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-30T18:00:00Z",
          "source": "Fast Track",
          "id": "FT-2717-03",
          "description": "Garage repair estimate recorded as received.",
          "after48h": false
        }
      ],
      "recommendedAction": "Complete the intake checklist before the 48-hour scoring checkpoint.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2718",
      "policyId": "POL-2718",
      "branch": "Mumbai",
      "product": "Private Car Own Damage",
      "ageDays": 0.64,
      "score": null,
      "band": "Pending score",
      "dueAt": "2026-12-07T08:45:00Z",
      "scoreAt": "2026-12-02T08:45:00Z",
      "docPending": true,
      "docPending48h": null,
      "contacts48h": null,
      "contactsToDate": 1,
      "evidence": [
        {
          "at": "2026-11-30T08:45:00Z",
          "source": "Fast Track",
          "id": "FT-2718-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-30T16:45:00Z",
          "source": "Fast Track",
          "id": "FT-2718-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-30T20:45:00Z",
          "source": "Genesys",
          "id": "GX-2718-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2719",
      "policyId": "POL-2719",
      "branch": "Delhi NCR",
      "product": "Private Car Own Damage",
      "ageDays": 0.4,
      "score": null,
      "band": "Pending score",
      "dueAt": "2026-12-07T14:30:00Z",
      "scoreAt": "2026-12-02T14:30:00Z",
      "docPending": true,
      "docPending48h": null,
      "contacts48h": null,
      "contactsToDate": 0,
      "evidence": [
        {
          "at": "2026-11-30T14:30:00Z",
          "source": "Fast Track",
          "id": "FT-2719-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-30T16:30:00Z",
          "source": "Fast Track",
          "id": "FT-2719-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2720",
      "policyId": "POL-2720",
      "branch": "Delhi NCR",
      "product": "Private Car Own Damage",
      "ageDays": 0.32,
      "score": null,
      "band": "Pending score",
      "dueAt": "2026-12-07T16:15:00Z",
      "scoreAt": "2026-12-02T16:15:00Z",
      "docPending": true,
      "docPending48h": null,
      "contacts48h": null,
      "contactsToDate": 1,
      "evidence": [
        {
          "at": "2026-11-30T16:15:00Z",
          "source": "Fast Track",
          "id": "FT-2720-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-30T20:15:00Z",
          "source": "Genesys",
          "id": "GX-2720-01",
          "description": "Customer asked how to share the garage repair estimate.",
          "after48h": false
        },
        {
          "at": "2026-11-30T22:15:00Z",
          "source": "Fast Track",
          "id": "FT-2720-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2721",
      "policyId": "POL-2721",
      "branch": "Bengaluru",
      "product": "Private Car Own Damage",
      "ageDays": 0.22,
      "score": null,
      "band": "Pending score",
      "dueAt": "2026-12-07T18:45:00Z",
      "scoreAt": "2026-12-02T18:45:00Z",
      "docPending": true,
      "docPending48h": null,
      "contacts48h": null,
      "contactsToDate": 1,
      "evidence": [
        {
          "at": "2026-11-30T18:45:00Z",
          "source": "Fast Track",
          "id": "FT-2721-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-30T21:45:00Z",
          "source": "Genesys",
          "id": "GX-2721-01",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-30T23:45:00Z",
          "source": "Fast Track",
          "id": "FT-2721-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2722",
      "policyId": "POL-2722",
      "branch": "Delhi NCR",
      "product": "Private Car Own Damage",
      "ageDays": 0.26,
      "score": null,
      "band": "Pending score",
      "dueAt": "2026-12-07T17:45:00Z",
      "scoreAt": "2026-12-02T17:45:00Z",
      "docPending": false,
      "docPending48h": null,
      "contacts48h": null,
      "contactsToDate": 2,
      "evidence": [
        {
          "at": "2026-11-30T17:45:00Z",
          "source": "Fast Track",
          "id": "FT-2722-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-30T22:45:00Z",
          "source": "Genesys",
          "id": "GX-2722-01",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-30T23:45:00Z",
          "source": "Genesys",
          "id": "GX-2722-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        }
      ],
      "recommendedAction": "Complete the intake checklist before the 48-hour scoring checkpoint.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2723",
      "policyId": "POL-2723",
      "branch": "Delhi NCR",
      "product": "Private Car Own Damage",
      "ageDays": 0.26,
      "score": null,
      "band": "Pending score",
      "dueAt": "2026-12-07T17:45:00Z",
      "scoreAt": "2026-12-02T17:45:00Z",
      "docPending": true,
      "docPending48h": null,
      "contacts48h": null,
      "contactsToDate": 0,
      "evidence": [
        {
          "at": "2026-11-30T17:45:00Z",
          "source": "Fast Track",
          "id": "FT-2723-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-30T20:45:00Z",
          "source": "Fast Track",
          "id": "FT-2723-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2724",
      "policyId": "POL-2724",
      "branch": "Mumbai",
      "product": "Private Car Own Damage",
      "ageDays": 0.66,
      "score": null,
      "band": "Pending score",
      "dueAt": "2026-12-07T08:15:00Z",
      "scoreAt": "2026-12-02T08:15:00Z",
      "docPending": true,
      "docPending48h": null,
      "contacts48h": null,
      "contactsToDate": 1,
      "evidence": [
        {
          "at": "2026-11-30T08:15:00Z",
          "source": "Fast Track",
          "id": "FT-2724-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-30T11:15:00Z",
          "source": "Fast Track",
          "id": "FT-2724-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-30T15:15:00Z",
          "source": "Genesys",
          "id": "GX-2724-01",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2725",
      "policyId": "POL-2062",
      "branch": "Delhi NCR",
      "product": "Private Car Own Damage",
      "ageDays": 0.62,
      "score": null,
      "band": "Pending score",
      "dueAt": "2026-12-07T09:00:00Z",
      "scoreAt": "2026-12-02T09:00:00Z",
      "docPending": true,
      "docPending48h": null,
      "contacts48h": null,
      "contactsToDate": 2,
      "evidence": [
        {
          "at": "2026-11-30T09:00:00Z",
          "source": "Fast Track",
          "id": "FT-2725-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-30T14:00:00Z",
          "source": "Fast Track",
          "id": "FT-2725-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        },
        {
          "at": "2026-11-30T18:00:00Z",
          "source": "Genesys",
          "id": "GX-2725-01",
          "description": "Customer confirmed intake details during a follow-up interaction.",
          "after48h": false
        },
        {
          "at": "2026-11-30T23:00:00Z",
          "source": "Genesys",
          "id": "GX-2725-02",
          "description": "Customer asked for the current claim status and the next update.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    },
    {
      "id": "CLM-2726",
      "policyId": "POL-2726",
      "branch": "Bengaluru",
      "product": "Private Car Own Damage",
      "ageDays": 0.66,
      "score": null,
      "band": "Pending score",
      "dueAt": "2026-12-07T08:15:00Z",
      "scoreAt": "2026-12-02T08:15:00Z",
      "docPending": true,
      "docPending48h": null,
      "contacts48h": null,
      "contactsToDate": 0,
      "evidence": [
        {
          "at": "2026-11-30T08:15:00Z",
          "source": "Fast Track",
          "id": "FT-2726-01",
          "description": "Motor own-damage claim registered in Fast Track.",
          "after48h": false
        },
        {
          "at": "2026-11-30T15:15:00Z",
          "source": "Fast Track",
          "id": "FT-2726-02",
          "description": "Garage repair estimate recorded as outstanding.",
          "after48h": false
        }
      ],
      "recommendedAction": "Assign a claim handler to request the garage repair estimate and draft a customer callback update for review.",
      "processStatus": "OPEN"
    }
  ]
};

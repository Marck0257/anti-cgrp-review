/* Outcome data transcribed from RevMan and checked against the manuscript and GRADE tables. */
window.evidenceContent = {
  "outcomes": [
    {
      "id": "mmd-change",
      "title": "Monthly migraine days",
      "category": "Efficacy",
      "time": "12 weeks",
      "description": "Change in monthly migraine days from baseline.",
      "grade": {
        "rating": "High",
        "note": "High certainty. The confidence interval lies entirely beyond the minimally important reduction of 1.0–1.5 monthly migraine days. The two low-risk trials contributed 82.3% of the weight before rounding.",
        "domains": [
          [
            "Risk of bias",
            "No downgrade"
          ],
          [
            "Inconsistency",
            "No downgrade"
          ],
          [
            "Indirectness",
            "No downgrade"
          ],
          [
            "Imprecision",
            "No downgrade"
          ],
          [
            "Reporting bias",
            "No downgrade"
          ]
        ]
      },
      "population": "Chronic migraine, ≥3 prior preventive failures",
      "measure": "MD",
      "unit": "days/month",
      "analysis": {
        "effect": {
          "value": -3.56,
          "low": -4.72,
          "high": -2.41
        },
        "n": 489,
        "i2": 0,
        "model": "Fixed effect, inverse variance",
        "studies": [
          {
            "name": "FOCUS 2019",
            "effect": {
              "value": -3.05,
              "low": -4.44,
              "high": -1.66
            },
            "active": 196,
            "control": 97,
            "activeEvents": null,
            "controlEvents": null,
            "weight": 69.1,
            "risk": "Low risk"
          },
          {
            "name": "CONQUER 2020",
            "effect": {
              "value": -5.14,
              "low": -8.33,
              "high": -1.95
            },
            "active": 43,
            "control": 43,
            "activeEvents": null,
            "controlEvents": null,
            "weight": 13.1,
            "risk": "Low risk"
          },
          {
            "name": "DELIVER 2023",
            "effect": {
              "value": -4.4,
              "low": -7.15,
              "high": -1.65
            },
            "active": 55,
            "control": 55,
            "activeEvents": null,
            "controlEvents": null,
            "weight": 17.7,
            "risk": "Some concerns"
          }
        ]
      }
    },
    {
      "id": "response-50",
      "title": "≥50% migraine-day response",
      "category": "Efficacy",
      "time": "12 weeks",
      "description": "Proportion with a reduction of at least 50% in monthly migraine days from baseline.",
      "grade": {
        "rating": "Moderate",
        "note": "Moderate certainty. The evidence was downgraded for suspected selective reporting because eligible DELIVER subgroup responder data were unavailable. The pooled estimate uses FOCUS and CONQUER.",
        "domains": [
          [
            "Risk of bias",
            "No downgrade"
          ],
          [
            "Inconsistency",
            "No downgrade"
          ],
          [
            "Indirectness",
            "No downgrade"
          ],
          [
            "Imprecision",
            "No downgrade"
          ],
          [
            "Reporting bias",
            "Downgraded one level"
          ]
        ]
      },
      "population": "Chronic migraine, ≥3 prior preventive failures",
      "measure": "RR",
      "unit": "",
      "absolute": {
        "control": "64 per 1,000",
        "intervention": "287 per 1,000 (147 to 563)",
        "difference": "223 more per 1,000 (83 to 498 more)"
      },
      "analysis": {
        "effect": {
          "value": 4.47,
          "low": 2.29,
          "high": 8.75
        },
        "n": 379,
        "i2": 0,
        "model": "Fixed effect, Mantel–Haenszel",
        "studies": [
          {
            "name": "FOCUS 2019",
            "effect": {
              "value": 4.45,
              "low": 1.83,
              "high": 10.86
            },
            "active": 196,
            "control": 97,
            "activeEvents": 45,
            "controlEvents": 5,
            "weight": 62.6,
            "risk": "Some concerns"
          },
          {
            "name": "CONQUER 2020",
            "effect": {
              "value": 4.5,
              "low": 1.66,
              "high": 12.2
            },
            "active": 43,
            "control": 43,
            "activeEvents": 18,
            "controlEvents": 4,
            "weight": 37.4,
            "risk": "Low risk"
          }
        ]
      }
    },
    {
      "id": "response-30",
      "title": "≥30% migraine-day response",
      "category": "Efficacy",
      "time": "12 weeks",
      "description": "Proportion with a reduction of at least 30% in monthly migraine days from baseline. This threshold is additional to the registered ≥50% outcome.",
      "grade": {
        "rating": "Moderate",
        "note": "Moderate certainty. The evidence was downgraded because eligible DELIVER data were unavailable and the FOCUS estimate came from a post hoc conference abstract.",
        "domains": [
          [
            "Risk of bias",
            "No downgrade"
          ],
          [
            "Inconsistency",
            "No downgrade"
          ],
          [
            "Indirectness",
            "No downgrade"
          ],
          [
            "Imprecision",
            "No downgrade"
          ],
          [
            "Reporting bias",
            "Downgraded one level"
          ]
        ]
      },
      "population": "Chronic migraine, ≥3 prior preventive failures",
      "measure": "RR",
      "unit": "",
      "absolute": {
        "control": "186 per 1,000",
        "intervention": "487 per 1,000 (336 to 708)",
        "difference": "301 more per 1,000 (150 to 522 more)"
      },
      "analysis": {
        "effect": {
          "value": 2.62,
          "low": 1.81,
          "high": 3.81
        },
        "n": 379,
        "i2": 0,
        "model": "Fixed effect, Mantel–Haenszel",
        "studies": [
          {
            "name": "FOCUS 2019",
            "effect": {
              "value": 2.56,
              "low": 1.62,
              "high": 4.05
            },
            "active": 196,
            "control": 97,
            "activeEvents": 88,
            "controlEvents": 17,
            "weight": 71.6,
            "risk": "Some concerns"
          },
          {
            "name": "CONQUER 2020",
            "effect": {
              "value": 2.78,
              "low": 1.47,
              "high": 5.24
            },
            "active": 43,
            "control": 43,
            "activeEvents": 25,
            "controlEvents": 9,
            "weight": 28.4,
            "risk": "Low risk"
          }
        ]
      }
    },
    {
      "id": "hit-6",
      "title": "Headache impact (HIT-6)",
      "category": "Disability",
      "time": "12 weeks",
      "description": "Change on the six-item Headache Impact Test.",
      "grade": {
        "rating": "Moderate",
        "note": "Moderate certainty. The evidence was downgraded for risk of bias from post hoc or incompletely reported data. The confidence interval includes improvements smaller than the 2.3-point threshold.",
        "domains": [
          [
            "Risk of bias",
            "Downgraded one level"
          ],
          [
            "Inconsistency",
            "No downgrade"
          ],
          [
            "Indirectness",
            "No downgrade"
          ],
          [
            "Imprecision",
            "No downgrade"
          ],
          [
            "Reporting bias",
            "No downgrade"
          ]
        ]
      },
      "population": "Chronic migraine, ≥3 prior preventive failures",
      "measure": "MD",
      "unit": "points",
      "analysis": {
        "effect": {
          "value": -2.93,
          "low": -4.38,
          "high": -1.47
        },
        "n": 405,
        "i2": 0,
        "model": "Fixed effect, inverse variance",
        "studies": [
          {
            "name": "FOCUS 2019",
            "effect": {
              "value": -2.65,
              "low": -4.42,
              "high": -0.88
            },
            "active": 196,
            "control": 97,
            "activeEvents": null,
            "controlEvents": null,
            "weight": 67.6,
            "risk": "Some concerns"
          },
          {
            "name": "DELIVER 2023",
            "effect": {
              "value": -3.5,
              "low": -6.05,
              "high": -0.95
            },
            "active": 56,
            "control": 56,
            "activeEvents": null,
            "controlEvents": null,
            "weight": 32.4,
            "risk": "Some concerns"
          }
        ]
      }
    },
    {
      "id": "rescue-days",
      "title": "Acute rescue medication days",
      "category": "Efficacy",
      "time": "12 weeks",
      "description": "Change in days of acute rescue medication use. The analysis includes a mixed episodic and chronic migraine cohort from FOCUS.",
      "grade": {
        "rating": "Moderate",
        "note": "Moderate certainty. The evidence was downgraded for indirectness. FOCUS contributed 418 of 502 participants from a mixed episodic and chronic migraine cohort with ≥3 prior preventive failures.",
        "domains": [
          [
            "Risk of bias",
            "No downgrade"
          ],
          [
            "Inconsistency",
            "No downgrade"
          ],
          [
            "Indirectness",
            "Downgraded one level"
          ],
          [
            "Imprecision",
            "No downgrade"
          ],
          [
            "Reporting bias",
            "No downgrade"
          ]
        ]
      },
      "population": "Mixed episodic/chronic cohort included",
      "measure": "MD",
      "unit": "days/month",
      "analysis": {
        "effect": {
          "value": -4.64,
          "low": -6.74,
          "high": -2.54
        },
        "n": 502,
        "i2": 51.8,
        "model": "Random effects, inverse variance (REML)",
        "studies": [
          {
            "name": "FOCUS 2019",
            "effect": {
              "value": -3.91,
              "low": -5.03,
              "high": -2.78
            },
            "active": 282,
            "control": 136,
            "activeEvents": null,
            "controlEvents": null,
            "weight": 67.9,
            "risk": "Some concerns"
          },
          {
            "name": "CONQUER 2020",
            "effect": {
              "value": -6.2,
              "low": -9.11,
              "high": -3.29
            },
            "active": 42,
            "control": 42,
            "activeEvents": null,
            "controlEvents": null,
            "weight": 32.1,
            "risk": "Low risk"
          }
        ]
      }
    },
    {
      "id": "midas",
      "title": "Migraine disability (MIDAS)",
      "category": "Disability",
      "time": "12 weeks",
      "description": "Change on the Migraine Disability Assessment. The analysis includes a mixed episodic and chronic migraine cohort from FOCUS.",
      "grade": {
        "rating": "Moderate",
        "note": "Moderate certainty. The evidence was downgraded for indirectness. FOCUS contributed 418 of 500 participants from a mixed episodic and chronic migraine cohort with ≥3 prior preventive failures.",
        "domains": [
          [
            "Risk of bias",
            "No downgrade"
          ],
          [
            "Inconsistency",
            "No downgrade"
          ],
          [
            "Indirectness",
            "Downgraded one level"
          ],
          [
            "Imprecision",
            "No downgrade"
          ],
          [
            "Reporting bias",
            "No downgrade"
          ]
        ]
      },
      "population": "Mixed episodic/chronic cohort included",
      "measure": "MD",
      "unit": "points",
      "analysis": {
        "effect": {
          "value": -22.89,
          "low": -34.48,
          "high": -11.3
        },
        "n": 500,
        "i2": 25.9,
        "model": "Fixed effect, inverse variance",
        "studies": [
          {
            "name": "FOCUS 2019",
            "effect": {
              "value": -20.12,
              "low": -32.62,
              "high": -7.61
            },
            "active": 282,
            "control": 136,
            "activeEvents": null,
            "controlEvents": null,
            "weight": 86,
            "risk": "Some concerns"
          },
          {
            "name": "CONQUER 2020",
            "effect": {
              "value": -39.9,
              "low": -70.86,
              "high": -8.94
            },
            "active": 40,
            "control": 42,
            "activeEvents": null,
            "controlEvents": null,
            "weight": 14,
            "risk": "Low risk"
          }
        ]
      },
      "sensitivity": {
        "effect": {
          "value": -24.73,
          "low": -41.13,
          "high": -8.33
        },
        "n": 500,
        "i2": 25.9,
        "model": "Random effects, inverse variance (REML)",
        "studies": [
          {
            "name": "FOCUS 2019",
            "effect": {
              "value": -20.12,
              "low": -32.62,
              "high": -7.61
            },
            "active": 282,
            "control": 136,
            "activeEvents": null,
            "controlEvents": null,
            "weight": 76.7,
            "risk": "Some concerns"
          },
          {
            "name": "CONQUER 2020",
            "effect": {
              "value": -39.9,
              "low": -70.86,
              "high": -8.94
            },
            "active": 40,
            "control": 42,
            "activeEvents": null,
            "controlEvents": null,
            "weight": 23.3,
            "risk": "Low risk"
          }
        ]
      }
    },
    {
      "id": "teae",
      "title": "Treatment-emergent adverse events",
      "category": "Safety",
      "time": "12 weeks",
      "description": "Occurrence of treatment-emergent adverse events.",
      "grade": {
        "rating": null,
        "note": "The GRADE tables report one trial in a mixed episodic and chronic migraine subgroup. No certainty rating was assigned. The confidence interval leaves clinically important differences in harms possible."
      },
      "population": "Mixed episodic/chronic cohort, ≥3 prior preventive failures (as treated)",
      "measure": "RR",
      "analysis": {
        "effect": {
          "value": 0.99,
          "low": 0.82,
          "high": 1.2
        },
        "n": 418,
        "singleTrial": true,
        "model": "Single-trial estimate",
        "studies": [
          {
            "name": "FOCUS 2019",
            "effect": {
              "value": 0.99,
              "low": 0.82,
              "high": 1.2
            },
            "active": 283,
            "control": 135,
            "activeEvents": 152,
            "controlEvents": 73,
            "risk": "Some concerns"
          }
        ]
      }
    },
    {
      "id": "sae",
      "title": "Serious adverse events",
      "category": "Safety",
      "time": "12 weeks",
      "description": "Occurrence of serious adverse events.",
      "grade": {
        "rating": null,
        "note": "The GRADE tables report one trial in a mixed episodic and chronic migraine subgroup. No certainty rating was assigned. The confidence interval leaves clinically important differences in harms possible."
      },
      "population": "Mixed episodic/chronic cohort, ≥3 prior preventive failures (as treated)",
      "measure": "RR",
      "analysis": {
        "effect": {
          "value": 3.35,
          "low": 0.17,
          "high": 64.44
        },
        "n": 418,
        "singleTrial": true,
        "model": "Single-trial estimate",
        "studies": [
          {
            "name": "FOCUS 2019",
            "effect": {
              "value": 3.35,
              "low": 0.17,
              "high": 64.44
            },
            "active": 283,
            "control": 135,
            "activeEvents": 3,
            "controlEvents": 0,
            "risk": "Some concerns"
          }
        ]
      }
    }
  ],
  "trials": [
    {
      "name": "FOCUS",
      "drug": "Fremanezumab",
      "design": "Phase 3b, randomized, double-blind, placebo-controlled",
      "period": "12-week double-blind period",
      "registry": "NCT03308968",
      "doi": "10.1016/S0140-6736(19)31946-4",
      "targetN": 293,
      "regimen": "Combined monthly and quarterly subcutaneous regimens",
      "population": "18–70 years; 2–4 prior preventive failures"
    },
    {
      "name": "CONQUER",
      "drug": "Galcanezumab",
      "design": "Phase 3b, randomized, double-blind, placebo-controlled",
      "period": "3-month double-blind period",
      "registry": "NCT03559257",
      "doi": "10.1016/S1474-4422(20)30279-9",
      "targetN": 86,
      "regimen": "120 mg subcutaneous monthly after a 240 mg loading dose",
      "population": "18–75 years; 2–4 prior preventive failures"
    },
    {
      "name": "DELIVER",
      "drug": "Eptinezumab",
      "design": "Phase 3b, randomized, double-blind, placebo-controlled",
      "period": "24-week placebo-controlled period; target subgroup data at 12 weeks",
      "registry": "NCT04418765",
      "doi": "10.1016/S1474-4422(22)00185-5",
      "targetN": 166,
      "regimen": "100 mg or 300 mg intravenous every 12 weeks; subgroup data were available for 100 mg",
      "population": "18–75 years; 2–4 prior preventive failures"
    }
  ],
  "availability": [
    "No eligible placebo-controlled subgroup results were available beyond 12 weeks or for attack duration and pain intensity.",
    "No erenumab trial reported an eligible disaggregated subgroup.",
    "FOCUS included episodic and chronic migraine for acute rescue medication days, MIDAS and harms. The chronic migraine subgroup was used for the other outcomes.",
    "DELIVER contributed MMD and HIT-6 data for eptinezumab 100 mg. Subgroup records for 300 mg were redacted and subgroup responder and harms data were unavailable."
  ],
  "subgroups": {
    "molecule": {
      "rows": [
        [
          "Fremanezumab",
          {
            "name": "FOCUS 2019",
            "effect": {
              "value": -3.05,
              "low": -4.44,
              "high": -1.66
            },
            "active": 196,
            "control": 97,
            "activeEvents": null,
            "controlEvents": null,
            "weight": 69.1,
            "risk": "Low risk"
          },
          293
        ],
        [
          "Galcanezumab",
          {
            "name": "CONQUER 2020",
            "effect": {
              "value": -5.14,
              "low": -8.33,
              "high": -1.95
            },
            "active": 43,
            "control": 43,
            "activeEvents": null,
            "controlEvents": null,
            "weight": 13.1,
            "risk": "Low risk"
          },
          86
        ],
        [
          "Eptinezumab 100 mg",
          {
            "name": "DELIVER 2023",
            "effect": {
              "value": -4.4,
              "low": -7.15,
              "high": -1.65
            },
            "active": 55,
            "control": 55,
            "activeEvents": null,
            "controlEvents": null,
            "weight": 17.7,
            "risk": "Some concerns"
          },
          110
        ]
      ],
      "note": "Test for subgroup differences: P = 0.40. Each molecule was represented by one trial. These comparisons cannot establish relative efficacy."
    },
    "route": {
      "rows": [
        [
          "Subcutaneous",
          {
            "name": "FOCUS and CONQUER",
            "effect": {
              "value": -3.38,
              "low": -4.66,
              "high": -2.11
            }
          },
          379
        ],
        [
          "Intravenous",
          {
            "name": "DELIVER",
            "effect": {
              "value": -4.4,
              "low": -7.15,
              "high": -1.65
            }
          },
          110
        ]
      ],
      "note": "Exploratory analysis. I² was 28% in the subcutaneous subgroup. A formal between-route comparison was unavailable."
    }
  }
}

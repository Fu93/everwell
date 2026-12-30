// Fictional examples shared by the four roles in this page.
const WS_FSE_ID = 'grossi';
// Benchmark Patient Streams for Giuseppe Rossi
const patientStreams = {
  green: {
    historicalRhr: [67, 68, 69, 67, 66, 68, 70, 68, 67, 69, 68, 67, 68, 69, 66, 68, 67, 69, 70, 68, 67, 68, 69, 67, 68, 68, 69, 68],
    recent3DaysRhr: [68, 67, 68],
    glucose: [112, 118, 124, 108, 115, 130, 110, 118, 122, 105, 119, 128],
    trendBars: [67, 68, 67, 69, 68, 67, 68],
    sleepText: '7h 24m',
    contactLoss: false
  },
  yellow: {
    historicalRhr: [67, 68, 69, 67, 66, 68, 70, 68, 67, 69, 68, 67, 68, 69, 66, 68, 67, 69, 70, 68, 67, 68, 69, 67, 68, 68, 69, 68],
    recent3DaysRhr: [74, 75, 75],
    glucose: [135, 142, 148, 130, 155, 138, 140, 132],
    trendBars: [68, 69, 71, 73, 74, 75, 75],
    sleepText: '5h 40m',
    contactLoss: false
  },
  blue: {
    historicalRhr: [67, 68, 69, 67, 66, 68, 70, 68, 67, 69, 68, 67, 68, 69, 66, 68, 67, 69, 70, 68, 67, 68, 69, 67, 68, 68, 69, 68],
    recent3DaysRhr: [68, null, 68],
    glucose: [118, 120],
    trendBars: [67, 68, 68, 69, 0, 68, 0],
    sleepText: 'Partial',
    contactLoss: true
  }
};

const coordCohort = [
  {
    "id": "maria",
    "name": "Maria Rossi",
    "first": "Maria",
    "age": 82,
    "device": "Apple Watch SE",
    "sync": "07:40",
    "status": "high",
    "reason": "Mobility ~45% below usual for 10 days, more night-time waking",
    "note": "Mobility has been about 45% below Maria's usual level for 10 days, with more night-time waking. Consider a wellness visit.",
    "method": "Method: 4-week personal baseline, z-score −2.6, EWMA sustained drift",
    "base": {
      "steps": [
        4800,
        350
      ],
      "sleep": [
        7,
        0.35
      ],
      "rhr": [
        66,
        1.6
      ],
      "hrv": [
        28,
        2.5
      ],
      "wake": [
        1,
        0.5
      ]
    },
    "effects": [
      {
        "m": "steps",
        "start": 30,
        "end": 34,
        "to": 2600
      },
      {
        "m": "wake",
        "start": 32,
        "end": 36,
        "to": 4
      }
    ]
  },
  {
    "id": "giuseppe",
    "name": "Giuseppe Ferri",
    "first": "Giuseppe",
    "age": 78,
    "device": "Garmin Vivosmart 5",
    "sync": "06:55",
    "status": "high",
    "reason": "Sudden drop in activity 3 days ago, resting HR above usual",
    "note": "Giuseppe's activity dropped suddenly 3 days ago, from about 6,200 to 1,900 steps a day, and his resting heart rate has been above his usual level since (around 71 bpm against 62). Consider a wellness visit today.",
    "method": "Method: 4-week personal baseline, z-score −3.4 (steps) / +2.8 (resting HR), change-point detected 26 Oct",
    "base": {
      "steps": [
        6200,
        420
      ],
      "sleep": [
        7.1,
        0.3
      ],
      "rhr": [
        62,
        1.5
      ],
      "hrv": [
        34,
        3
      ],
      "wake": [
        1,
        0.5
      ]
    },
    "effects": [
      {
        "m": "steps",
        "start": 40,
        "end": 40,
        "to": 1900
      },
      {
        "m": "rhr",
        "start": 40,
        "end": 40,
        "to": 71
      }
    ]
  },
  {
    "id": "anna",
    "name": "Anna Colombo",
    "first": "Anna",
    "age": 74,
    "device": "Fitbit Inspire 3",
    "sync": "07:10",
    "status": "watch",
    "reason": "Sleep down from 7.2 h to 5.6 h for 5 nights",
    "note": "Anna has slept about 5.6 hours a night for the last 5 nights, against her usual 7.2 hours. Other measures are in her usual range. Worth asking about at the next contact.",
    "method": "Method: 4-week personal baseline, z-score −2.1 (sleep), EWMA sustained drift over 5 days",
    "base": {
      "steps": [
        5400,
        380
      ],
      "sleep": [
        7.2,
        0.3
      ],
      "rhr": [
        64,
        1.5
      ],
      "hrv": [
        31,
        2.6
      ],
      "wake": [
        1,
        0.5
      ]
    },
    "effects": [
      {
        "m": "sleep",
        "start": 39,
        "end": 39,
        "to": 5.6
      }
    ]
  },
  {
    "id": "luigi",
    "name": "Luigi Esposito",
    "first": "Luigi",
    "age": 85,
    "device": "Garmin Lily 2",
    "sync": "05:30",
    "status": "watch",
    "reason": "HRV trending down ~20% over 2 weeks",
    "note": "Luigi's heart rate variability has drifted down about 20% over the last two weeks. Activity and sleep are steady. Keep an eye on it; no visit needed yet.",
    "method": "Method: 4-week personal baseline, EWMA slope −20% over 14 days, z-score −1.8",
    "base": {
      "steps": [
        3900,
        320
      ],
      "sleep": [
        6.9,
        0.35
      ],
      "rhr": [
        67,
        1.7
      ],
      "hrv": [
        30,
        2.2
      ],
      "wake": [
        2,
        0.6
      ]
    },
    "effects": [
      {
        "m": "hrv",
        "start": 30,
        "end": 43,
        "to": 24
      }
    ]
  },
  {
    "id": "francesca",
    "name": "Francesca Greco",
    "first": "Francesca",
    "age": 80,
    "device": "Apple Watch Series 9",
    "sync": "07:05",
    "status": "watch",
    "reason": "Steps ~25% below usual for 4 days",
    "note": "Francesca has been about 25% less active than usual for the last 4 days. Sleep and heart measures are in her usual range. A quick call could explain it.",
    "method": "Method: 4-week personal baseline, z-score −1.9 (steps), 4 consecutive days below band",
    "base": {
      "steps": [
        4200,
        300
      ],
      "sleep": [
        7,
        0.3
      ],
      "rhr": [
        65,
        1.5
      ],
      "hrv": [
        29,
        2.4
      ],
      "wake": [
        1,
        0.5
      ]
    },
    "effects": [
      {
        "m": "steps",
        "start": 40,
        "end": 40,
        "to": 3150
      }
    ]
  },
  {
    "id": "carlo",
    "name": "Carlo Romano",
    "first": "Carlo",
    "age": 88,
    "device": "Fitbit Charge 6",
    "sync": "3 days ago",
    "syncSub": "26 Oct",
    "status": "gap",
    "gap": 3,
    "reason": "No sync for 3 days — check device or charging",
    "note": "No data has arrived from Carlo's Fitbit since Monday 26 October. The watch may be uncharged or unpaired. Consider a phone call to check the device.",
    "method": "Method: data completeness check, no records since 26 Oct",
    "base": {
      "steps": [
        3300,
        300
      ],
      "sleep": [
        6.8,
        0.35
      ],
      "rhr": [
        69,
        1.6
      ],
      "hrv": [
        25,
        2.2
      ],
      "wake": [
        2,
        0.6
      ]
    },
    "effects": []
  },
  {
    "id": "rosa",
    "name": "Rosa Marino",
    "first": "Rosa",
    "age": 79,
    "device": "Apple Watch SE",
    "sync": "2 days ago",
    "syncSub": "27 Oct",
    "status": "gap",
    "gap": 2,
    "reason": "No sync for 2 days — check device or charging",
    "note": "No data has arrived from Rosa's Apple Watch since Tuesday 27 October. The watch may be uncharged or left off. Consider a phone call to check the device.",
    "method": "Method: data completeness check, no records since 27 Oct",
    "base": {
      "steps": [
        4500,
        330
      ],
      "sleep": [
        7.1,
        0.3
      ],
      "rhr": [
        66,
        1.5
      ],
      "hrv": [
        29,
        3
      ],
      "wake": [
        1,
        0.5
      ]
    },
    "effects": []
  },
  {
    "id": "paolo",
    "name": "Paolo Ricci",
    "first": "Paolo",
    "age": 76,
    "device": "Garmin",
    "sync": "07:22",
    "status": "stable",
    "reason": "Within usual range",
    "base": {
      "steps": [
        6800,
        450
      ],
      "sleep": [
        7.3,
        0.3
      ],
      "rhr": [
        60,
        1.4
      ],
      "hrv": [
        38,
        3
      ],
      "wake": [
        1,
        0.5
      ]
    },
    "effects": []
  },
  {
    "id": "lucia",
    "name": "Lucia Bruno",
    "first": "Lucia",
    "age": 81,
    "device": "Fitbit",
    "sync": "06:48",
    "status": "stable",
    "reason": "Within usual range",
    "base": {
      "steps": [
        4600,
        340
      ],
      "sleep": [
        7,
        0.3
      ],
      "rhr": [
        65,
        1.5
      ],
      "hrv": [
        30,
        2.4
      ],
      "wake": [
        1,
        0.5
      ]
    },
    "effects": []
  },
  {
    "id": "antonio",
    "name": "Antonio Gallo",
    "first": "Antonio",
    "age": 73,
    "device": "Apple Watch",
    "sync": "07:35",
    "status": "stable",
    "reason": "Within usual range",
    "base": {
      "steps": [
        7400,
        480
      ],
      "sleep": [
        7.2,
        0.3
      ],
      "rhr": [
        59,
        1.4
      ],
      "hrv": [
        41,
        3
      ],
      "wake": [
        1,
        0.4
      ]
    },
    "effects": []
  },
  {
    "id": "teresa",
    "name": "Teresa Conti",
    "first": "Teresa",
    "age": 84,
    "device": "Garmin",
    "sync": "06:15",
    "status": "stable",
    "reason": "Within usual range",
    "base": {
      "steps": [
        3700,
        300
      ],
      "sleep": [
        6.9,
        0.35
      ],
      "rhr": [
        68,
        1.6
      ],
      "hrv": [
        26,
        2.2
      ],
      "wake": [
        2,
        0.5
      ]
    },
    "effects": []
  },
  {
    "id": "marco",
    "name": "Marco De Luca",
    "first": "Marco",
    "age": 77,
    "device": "Fitbit",
    "sync": "07:02",
    "status": "stable",
    "reason": "Within usual range",
    "base": {
      "steps": [
        6000,
        420
      ],
      "sleep": [
        7.1,
        0.3
      ],
      "rhr": [
        63,
        1.5
      ],
      "hrv": [
        35,
        2.8
      ],
      "wake": [
        1,
        0.5
      ]
    },
    "effects": []
  }
];

// Demo contact book (fictional numbers) + Giuseppe Rossi (A-side senior) on the shared roster
const WS_CONTACTS = {
  maria:     { phone: '+39 000 000 0004', family: { name: 'Luca Rossi',       rel: 'son',      phone: '+39 000 000 0005' } },
  giuseppe:  { phone: '+39 000 000 0006', family: { name: 'Chiara Ferri',     rel: 'daughter', phone: '+39 000 000 0007' } },
  anna:      { phone: '+39 000 000 0008', family: { name: 'Stefano Colombo',  rel: 'son',      phone: '+39 000 000 0009' } },
  luigi:     { phone: '+39 000 000 0010', family: { name: 'Carla Esposito',   rel: 'wife',     phone: '+39 000 000 0011' } },
  francesca: { phone: '+39 000 000 0012', family: { name: 'Valentina Greco',  rel: 'daughter', phone: '+39 000 000 0013' } },
  carlo:     { phone: '+39 000 000 0014', family: { name: 'Davide Romano',    rel: 'son',      phone: '+39 000 000 0015' } },
  rosa:      { phone: '+39 000 000 0016', family: { name: 'Federica Marino',  rel: 'daughter', phone: '+39 000 000 0017' } },
  paolo:     { phone: '+39 000 000 0018', family: { name: 'Giovanna Ricci',   rel: 'wife',     phone: '+39 000 000 0019' } },
  lucia:     { phone: '+39 000 000 0020', family: { name: 'Andrea Bruno',     rel: 'son',      phone: '+39 000 000 0021' } },
  antonio:   { phone: '+39 000 000 0022', family: { name: 'Silvia Gallo',     rel: 'daughter', phone: '+39 000 000 0023' } },
  teresa:    { phone: '+39 000 000 0024', family: { name: 'Matteo Conti',     rel: 'son',      phone: '+39 000 000 0025' } },
  marco:     { phone: '+39 000 000 0026', family: { name: 'Laura De Luca',    rel: 'wife',     phone: '+39 000 000 0027' } }
};
coordCohort.forEach(c => {
  const k = WS_CONTACTS[c.id];
  if (k) { c.phone = k.phone; c.family = k.family; }
});
coordCohort.push({
  id: WS_FSE_ID, name: 'Giuseppe Rossi', first: 'Giuseppe', age: 72, device: 'Apple Watch SE · Libre 2', sync: '09:38',
  status: 'stable', reason: 'Within usual range · Consultation report ready',
  base: { steps: [5200, 380], sleep: [7.4, 0.3], rhr: [68, 1.1], hrv: [30, 2.4], wake: [1, 0.5] }, effects: [],
  phone: '+39 000 000 0001', family: { name: 'Elena Rossi', rel: 'daughter', phone: '+39 000 000 0002' }
});

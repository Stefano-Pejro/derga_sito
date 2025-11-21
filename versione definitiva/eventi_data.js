// eventi_data.js

// Dati iniziali per il caricamento automatico, usati se localStorage è vuoto.
const INITIAL_CALENDAR_EVENTS = [
  // Lunedì 24/11/2025
  { "id": "IMG_2411_LUNCH", "title": "LUNCH", "date": "2025-11-24", "start_time": "13:00", "end_time": "14:00", "description": "Pausa pranzo" },
  { "id": "IMG_2411_01", "title": "Onboarding", "date": "2025-11-24", "start_time": "09:30", "end_time": "10:00", "description": "" },
  { "id": "IMG_2411_02", "title": "Differenza tra Fornitore e Cliente", "date": "2025-11-24", "start_time": "10:30", "end_time": "11:00", "description": "" },
  { "id": "IMG_2411_03", "title": "Comportamento in azienda + esempi", "date": "2025-11-24", "start_time": "11:00", "end_time": "11:30", "description": "" },
  { "id": "IMG_2411_04", "title": "Comportamento presso cliente + esempi", "date": "2025-11-24", "start_time": "12:00", "end_time": "12:30", "description": "" },
  { "id": "IMG_2411_05", "title": "Come scrivere una mail", "date": "2025-11-24", "start_time": "14:30", "end_time": "15:00", "description": "" },
  { "id": "IMG_2411_06", "title": "Come scrivere una mail - esercizio", "date": "2025-11-24", "start_time": "15:00", "end_time": "15:30", "description": "" },
  { "id": "IMG_2411_07", "title": "Come organizzare una riunione", "date": "2025-11-24", "start_time": "16:30", "end_time": "17:00", "description": "" },
  { "id": "IMG_2411_08", "title": "Come organizzare una riunione - esercizio", "date": "2025-11-24", "start_time": "17:00", "end_time": "17:30", "description": "" },

  // Martedì 25/11/2025
  { "id": "IMG_2511_LUNCH", "title": "LUNCH", "date": "2025-11-25", "start_time": "13:00", "end_time": "14:00", "description": "Pausa pranzo" },
  { "id": "IMG_2511_01", "title": "Come inviare una MoM", "date": "2025-11-25", "start_time": "09:00", "end_time": "10:00", "description": "" },
  { "id": "IMG_2511_02", "title": "Chi sono gli attori", "date": "2025-11-25", "start_time": "10:30", "end_time": "11:30", "description": "" },
  { "id": "IMG_2511_03", "title": "Certificazioni/Acronimi e sigle", "date": "2025-11-25", "start_time": "14:00", "end_time": "14:30", "description": "" },
  { "id": "IMG_2511_04", "title": "Cosa è la Governance?", "date": "2025-11-25", "start_time": "14:30", "end_time": "15:30", "description": "" },
  { "id": "IMG_2511_05", "title": "Cosa è la Governance? - esercizi", "date": "2025-11-25", "start_time": "15:30", "end_time": "17:00", "description": "" },

  // Mercoledì 26/11/2025
  { "id": "IMG_2611_LUNCH", "title": "LUNCH", "date": "2025-11-26", "start_time": "13:00", "end_time": "14:00", "description": "Pausa pranzo" },
  { "id": "IMG_2611_01", "title": "Cos'è un processo?", "date": "2025-11-26", "start_time": "09:00", "end_time": "11:00", "description": "" },
  { "id": "IMG_2611_02", "title": "Invio Manuale", "date": "2025-11-26", "start_time": "11:00", "end_time": "11:30", "description": "" },
  { "id": "IMG_2611_03", "title": "Cos'è un processo? - esercizio", "date": "2025-11-26", "start_time": "11:30", "end_time": "12:30", "description": "" },
  { "id": "IMG_2611_04", "title": "Cos'è un processo? - revisione esercizio", "date": "2025-11-26", "start_time": "14:00", "end_time": "15:00", "description": "" },
  { "id": "IMG_2611_05", "title": "Cos'è un progetto? 'Metodologie progettuali'", "date": "2025-11-26", "start_time": "15:00", "end_time": "17:30", "description": "" },

  // Giovedì 27/11/2025
  { "id": "IMG_2711_LUNCH", "title": "LUNCH", "date": "2025-11-27", "start_time": "13:00", "end_time": "14:00", "description": "Pausa pranzo" },
  { "id": "IMG_2711_01", "title": "ITIL", "date": "2025-11-27", "start_time": "09:30", "end_time": "10:30", "description": "" },
  { "id": "IMG_2711_02", "title": "Esercizio Slide", "date": "2025-11-27", "start_time": "10:30", "end_time": "11:00", "description": "" },
  { "id": "IMG_2711_03", "title": "AI", "date": "2025-11-27", "start_time": "11:30", "end_time": "12:00", "description": "" },
  { "id": "IMG_2711_04", "title": "Tech e architetture", "date": "2025-11-27", "start_time": "12:00", "end_time": "12:30", "description": "" },
  { "id": "IMG_2711_05", "title": "Agile", "date": "2025-11-27", "start_time": "14:30", "end_time": "16:00", "description": "" },

  // Venerdì 28/11/2025
  { "id": "IMG_2811_LUNCH", "title": "LUNCH", "date": "2025-11-28", "start_time": "13:00", "end_time": "14:00", "description": "Pausa pranzo" },
  { "id": "IMG_2811_01", "title": "Modello a cascata", "date": "2025-11-28", "start_time": "09:30", "end_time": "10:30", "description": "" },
  { "id": "IMG_2811_02", "title": "Modello a cascata - esercizio", "date": "2025-11-28", "start_time": "11:00", "end_time": "12:00", "description": "" },
  { "id": "IMG_2811_03", "title": "Modello a cascata - revisione esercizi", "date": "2025-11-28", "start_time": "12:00", "end_time": "12:30", "description": "" },
  { "id": "IMG_2811_04", "title": "Preparazione slide di progetto", "date": "2025-11-28", "start_time": "14:00", "end_time": "15:00", "description": "" },
  { "id": "IMG_2811_05", "title": "Preparazione slide di progetto - esercizio", "date": "2025-11-28", "start_time": "15:00", "end_time": "15:30", "description": "" },
  { "id": "IMG_2811_06", "title": "Excel", "date": "2025-11-28", "start_time": "16:00", "end_time": "16:30", "description": "" },
  { "id": "IMG_2811_07", "title": "Excel esercizio", "date": "2025-11-28", "start_time": "16:30", "end_time": "17:00", "description": "" }
];
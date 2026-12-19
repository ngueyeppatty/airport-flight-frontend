export const airports = [
  { id: 1, name: "Douala International Airport", iata: "DLA", icao: "FKKD", country: "Cameroon", city: "Douala", flights: 245, status: "Active" },
  { id: 2, name: "Yaoundé Nsimalen Airport", iata: "NSI", icao: "FKYS", country: "Cameroon", city: "Yaoundé", flights: 210, status: "Active" },
  { id: 3, name: "Garoua Airport", iata: "GOU", icao: "FKKR", country: "Cameroon", city: "Garoua", flights: 98, status: "Active" },
  { id: 4, name: "Maroua Salak Airport", iata: "MVR", icao: "FKKL", country: "Cameroon", city: "Maroua", flights: 87, status: "Active" },
  { id: 5, name: "Bafoussam Airport", iata: "BFX", icao: "FKKU", country: "Cameroon", city: "Bafoussam", flights: 72, status: "Active" },
  { id: 6, name: "Bamenda Airport", iata: "BPC", icao: "FKKV", country: "Cameroon", city: "Bamenda", flights: 65, status: "Active" },
  { id: 7, name: "Ngaoundéré Airport", iata: "NGE", icao: "FKKN", country: "Cameroon", city: "Ngaoundéré", flights: 60, status: "Inactive" },
  { id: 8, name: "Charles de Gaulle Airport", iata: "CDG", icao: "LFPG", country: "France", city: "Paris", flights: 54, status: "Active" },
];

export const airlines = [
  { id: 1, name: "SkyBridge Airways", code: "SBA", country: "USA", email: "contact@skybridge.com", status: "Active" },
  { id: 2, name: "Atlantic Wings", code: "ATW", country: "UK", email: "info@atlanticwings.com", status: "Active" },
  { id: 3, name: "Horizon Air", code: "HZA", country: "France", email: "support@horizonair.fr", status: "Inactive" },
  { id: 4, name: "BluePeak Airlines", code: "BPA", country: "Canada", email: "hello@bluepeak.ca", status: "Active" },
  { id: 5, name: "Emirates", code: "UAE", country: "UAE", email: "contact@emirates.com", status: "Active" },
  { id: 6, name: "Qatar Airways", code: "QTR", country: "Qatar", email: "info@qatarairways.com", status: "Active" },
  { id: 7, name: "Lufthansa", code: "DLH", country: "Germany", email: "service@lufthansa.com", status: "Active" },
  { id: 8, name: "Turkish Airlines", code: "THY", country: "Turkey", email: "info@thy.com", status: "Active" },
];

export const aircraft = [
  { id: 1, registration: "TJ-AAB", model: "Airbus A320", airline: "SkyBridge Airways", capacity: 180, status: "Available" },
  { id: 2, registration: "TJ-BAC", model: "Boeing 737-800", airline: "Atlantic Wings", capacity: 189, status: "In Service" },
  { id: 3, registration: "TJ-CCD", model: "Embraer E190", airline: "Emzear Air", capacity: 100, status: "Maintenance" },
  { id: 4, registration: "TJ-DAE", model: "Airbus A321", airline: "BluePeak Airlines", capacity: 220, status: "Available" },
  { id: 5, registration: "TJ-EEF", model: "Boeing 777-300", airline: "SkyVista Air", capacity: 396, status: "In Service" },
  { id: 6, registration: "TJ-FGH", model: "Airbus A330", airline: "Atlantic Wings", capacity: 277, status: "Available" },
  { id: 7, registration: "TJ-GHI", model: "Boeing 787-9", airline: "Horizon Air", capacity: 290, status: "Maintenance" },
  { id: 8, registration: "TJ-JKL", model: "Airbus A350", airline: "SkyBridge Airways", capacity: 350, status: "Available" },
];

export const flights = [
  { id: 1, number: "SV101", airline: "SkyVista Air", from: "Douala (DLA)", to: "Yaoundé (NSI)", departure: "10:00", arrival: "10:45", status: "On Time" },
  { id: 2, number: "AF203", airline: "Air France", from: "Yaoundé (NSI)", to: "Paris (CDG)", departure: "11:30", arrival: "17:20", status: "Delayed" },
  { id: 3, number: "EK245", airline: "Emirates", from: "Douala (DLA)", to: "Dubai (DXB)", departure: "12:15", arrival: "20:00", status: "Scheduled" },
  { id: 4, number: "BA310", airline: "British Airways", from: "Yaoundé (NSI)", to: "London (LHR)", departure: "13:00", arrival: "18:40", status: "Boarding" },
  { id: 5, number: "LH721", airline: "Lufthansa", from: "Douala (DLA)", to: "Frankfurt (FRA)", departure: "14:20", arrival: "19:10", status: "Scheduled" },
  { id: 6, number: "TK802", airline: "Turkish Airlines", from: "Yaoundé (NSI)", to: "Istanbul (IST)", departure: "15:00", arrival: "20:30", status: "Cancelled" },
  { id: 7, number: "SN615", airline: "Brussels Airlines", from: "Douala (DLA)", to: "Brussels (BRU)", departure: "16:10", arrival: "22:15", status: "On Time" },
  { id: 8, number: "QR704", airline: "Qatar Airways", from: "Yaoundé (NSI)", to: "Doha (DOH)", departure: "17:45", arrival: "23:30", status: "Scheduled" },
];

export const activityOverview = [
  { day: "Mon", departures: 110, arrivals: 85 },
  { day: "Tue", departures: 138, arrivals: 110 },
  { day: "Wed", departures: 162, arrivals: 130 },
  { day: "Thu", departures: 166, arrivals: 136 },
  { day: "Fri", departures: 152, arrivals: 120 },
  { day: "Sat", departures: 138, arrivals: 108 },
  { day: "Sun", departures: 112, arrivals: 82 },
];

export const flightsByAirport = [
  { name: "Douala", value: 32, color: "#1d4ed8" },
  { name: "Yaoundé", value: 28, color: "#60a5fa" },
  { name: "Garoua", value: 18, color: "#8b5cf6" },
  { name: "Bamenda", value: 12, color: "#10b981" },
  { name: "Others", value: 10, color: "#cbd5e1" },
];

export const recentActivities = [
  { text: "Flight AF123 status updated to Departed", time: "2 min ago" },
  { text: "New user john.doe registered", time: "5 min ago" },
  { text: "Airport Yaoundé updated", time: "10 min ago" },
  { text: "Flight BA567 cancelled", time: "15 min ago" },
  { text: "System settings changed", time: "20 min ago" },
];
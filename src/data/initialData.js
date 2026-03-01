export const INITIAL_RESIDENTS = [
  { id: 1, name: "Karim Benali", apt: "A101", phone: "06 12 34 56 78", email: "karim@email.com", status: "paid", avatar: "KB", color: "avatar-blue" },
  { id: 2, name: "Fatima Zahra", apt: "A102", phone: "06 23 45 67 89", email: "fatima@email.com", status: "paid", avatar: "FZ", color: "" },
  { id: 3, name: "Hassan Ouali", apt: "B201", phone: "06 34 56 78 90", email: "hassan@email.com", status: "unpaid", avatar: "HO", color: "avatar-red" },
  { id: 4, name: "Nadia Tazi", apt: "B202", phone: "06 45 67 89 01", email: "nadia@email.com", status: "paid", avatar: "NT", color: "avatar-green" },
  { id: 5, name: "Youssef Idrissi", apt: "C301", phone: "06 56 78 90 12", email: "youssef@email.com", status: "unpaid", avatar: "YI", color: "avatar-purple" },
  { id: 6, name: "Amina Chraibi", apt: "C302", phone: "06 67 89 01 23", email: "amina@email.com", status: "paid", avatar: "AC", color: "avatar-blue" },
  { id: 7, name: "Omar Bousetta", apt: "D401", phone: "06 78 90 12 34", email: "omar@email.com", status: "late", avatar: "OB", color: "" },
  { id: 8, name: "Laila Moussaoui", apt: "D402", phone: "06 89 01 23 45", email: "laila@email.com", status: "paid", avatar: "LM", color: "avatar-green" },
];

export const INITIAL_EXPENSES = [
  { id: 1, desc: "Réparation ascenseur", amount: 1800, date: "2025-06-02", cat: "Maintenance", receipt: true },
  { id: 2, desc: "Nettoyage parties communes", amount: 450, date: "2025-06-05", cat: "Nettoyage", receipt: false },
  { id: 3, desc: "Ampoules + électricité", amount: 230, date: "2025-06-10", cat: "Électricité", receipt: true },
  { id: 4, desc: "Peinture hall entrée", amount: 750, date: "2025-05-28", cat: "Rénovation", receipt: true },
  { id: 5, desc: "Gardien — salaire juin", amount: 2000, date: "2025-06-01", cat: "Personnel", receipt: false },
];

export const INITIAL_COMPLAINTS = [
  { id: 1, from: "Karim Benali", apt: "A101", subject: "Bruit de voisin", desc: "Bruit excessif la nuit au 3ème étage.", date: "2025-06-11", status: "open", priority: "high" },
  { id: 2, from: "Hassan Ouali", apt: "B201", subject: "Fuite d'eau", desc: "Fuite dans le plafond de ma salle de bain.", date: "2025-06-09", status: "in-progress", priority: "high" },
  { id: 3, from: "Nadia Tazi", apt: "B202", subject: "Ascenseur en panne", desc: "L'ascenseur est en panne depuis 2 jours.", date: "2025-06-08", status: "resolved", priority: "medium" },
  { id: 4, from: "Amina Chraibi", apt: "C302", subject: "Parking bloqué", desc: "Une voiture inconnue bloque ma place.", date: "2025-06-12", status: "open", priority: "low" },
];

export const CHAT_CONTACTS = [
  {
    id: 1,
    name: "Karim Benali",
    apt: "A101",
    avatar: "KB",
    color: "avatar-blue",
    preview: "Bonjour, merci pour…",
    time: "10:32",
    unread: 0,
    messages: [
      { id: 1, text: "Bonjour Monsieur le syndic, je voulais vous confirmer que j'ai effectué mon paiement.", sent: false, time: "10:28" },
      { id: 2, text: "Bonjour Karim, merci pour la confirmation. Tout est bien enregistré.", sent: true, time: "10:30" },
      { id: 3, text: "Parfait, merci pour votre réactivité!", sent: false, time: "10:32" },
    ],
  },
  {
    id: 2,
    name: "Hassan Ouali",
    apt: "B201",
    avatar: "HO",
    color: "avatar-red",
    preview: "La fuite est toujours…",
    time: "09:15",
    unread: 2,
    messages: [
      { id: 1, text: "Bonjour, la fuite dans ma salle de bain empire. Quand est-ce que le plombier va intervenir?", sent: false, time: "09:10" },
      { id: 2, text: "Bonjour Hassan, le plombier est prévu pour demain matin entre 9h et 11h.", sent: true, time: "09:13" },
      { id: 3, text: "La fuite est toujours là et ça coule beaucoup. C'est urgent!", sent: false, time: "09:15" },
    ],
  },
  {
    id: 3,
    name: "Youssef Idrissi",
    apt: "C301",
    avatar: "YI",
    color: "avatar-purple",
    preview: "Je vais payer cette…",
    time: "Hier",
    unread: 0,
    messages: [
      { id: 1, text: "Monsieur le syndic, excusez le retard de paiement. Je vais payer cette semaine.", sent: false, time: "Hier" },
      { id: 2, text: "Bonjour Youssef, merci pour l'information. La cotisation est de 300 MAD.", sent: true, time: "Hier" },
    ],
  },
  {
    id: 4,
    name: "Nadia Tazi",
    apt: "B202",
    avatar: "NT",
    color: "avatar-green",
    preview: "Merci d'avoir réglé…",
    time: "Hier",
    unread: 0,
    messages: [
      { id: 1, text: "Bonjour, l'ascenseur fonctionne de nouveau, merci d'avoir réglé le problème rapidement.", sent: false, time: "Hier" },
      { id: 2, text: "Avec plaisir Nadia, n'hésitez pas à nous contacter si besoin.", sent: true, time: "Hier" },
    ],
  },
];

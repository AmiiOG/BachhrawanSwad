// Dukaan ki settings ek hi jagah. Number/UPI badalna ho to sirf yahan badlo.
export const BUSINESS = {
  name: "Bachhrawan Swad",
  whatsapp: "919140743445",          // country code ke saath, + ke bina
  upiId: "ogami1201@okhdfcbank",
  upiName: "Bachhrawan Swad",
  walletBonusPercent: 5,             // recharge par bonus %
  rechargeOptions: [10, 20, 50, 100, 200, 500],
  tokenOptions: [10, 20, 50, 100, 200],
  maxAmount: 5000                    // firestore.rules ke 5000 se match rakhna
};

// Live Menu ("आज क्या मिलेगा?") ke liye published Google Sheet CSV link yahan paste karein
export const SHEET_URL = "";

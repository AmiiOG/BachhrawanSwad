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
export const SHEET_URL = "https://docs.google.com/spreadsheets/d/1C1ll2gHyGXHzTD2wd9CGXss7p9jHwoGtM0YWDtSknYo/export?format=csv";

// BS Daily Menu page (daily-menu.html) ke liye Google Sheet CSV link
export const DAILY_MENU_SHEET_URL = "https://docs.google.com/spreadsheets/d/1c_vMjVzWcmbfUDJFbGWBZ_LR3PnRwYma6uSPgo2XkVw/export?format=csv";

// Shop Timings & Live Status Banner ke liye Google Sheet CSV link
export const SHOP_TIMINGS_SHEET_URL = "https://docs.google.com/spreadsheets/d/1f6dDVHnPu4UDgXzFX-NZOl_fx1qJeHbRKdC0ZC59uZ4/export?format=csv";

// Bachhrawan Wish Board (wishes.html) ke liye Google Sheet CSV link
export const WISH_BOARD_SHEET_URL = "https://docs.google.com/spreadsheets/d/1xMzq1CQty1-yhL1VF9sLYruIWpLIrCiB01FOnzwY59Y/export?format=csv";

/* KaamHetu settings.
   Replace each Cashfree URL with the exact hosted form URL from your Cashfree account.
   Do not put API secrets, secret keys, or private credentials in this file. */
window.KAAMHETU_CONFIG = {
  whatsappNumber: "918210779362",
  cashfreeForms: {
    tier1: { labour: "https://payments.cashfree.com/forms?code=50-HKF", househelp: "https://payments.cashfree.com/forms?code=60-HK" },
    tier2: { labour: "https://payments.cashfree.com/forms?code=40-HK", househelp: "https://payments.cashfree.com/forms?code=70-HK" },
    tier3: { labour: "https://payments.cashfree.com/forms?code=30-HK", househelp: "https://payments.cashfree.com/forms?code=80-HK" },
    tier4: { labour: "https://payments.cashfree.com/forms?code=1LD-hK", househelp: "https://payments.cashfree.com/forms?code=hK-HK" }
  }
};

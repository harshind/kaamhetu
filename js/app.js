(() => {
  const config = window.KAAMHETU_CONFIG;
  const cities = window.KAAMHETU_CITIES || [];
  const select = document.getElementById("city-select");
  const tierNote = document.getElementById("tier-note");
  const hint = document.getElementById("booking-hint");
  const serviceButtons = [...document.querySelectorAll("[data-service]")];
  const waNumber = config.whatsappNumber;

  if (select) {
    [...cities].sort((a,b) => a.name.localeCompare(b.name)).forEach(city => {
      const option = document.createElement("option");
      option.value = city.name;
      option.textContent = city.name;
      option.dataset.tier = city.tier;
      select.appendChild(option);
    });
  }

  let chosenCity = null;
  select?.addEventListener("change", () => {
    chosenCity = cities.find(c => c.name === select.value) || null;
    serviceButtons.forEach(button => button.disabled = !chosenCity);
    if (chosenCity) {
      tierNote.textContent = `${chosenCity.name} is currently mapped to Tier ${chosenCity.tier}. यह शहर अभी टियर ${chosenCity.tier} में रखा गया है।`;
      hint.textContent = "Now choose Labour or House Help. Hourly or daily options are selected in the Cashfree form. अब मज़दूर या घरेलू सहायिका चुनें। घंटे या दिन का विकल्प Cashfree फ़ॉर्म में चुनें।";
    } else {
      tierNote.textContent = "Your location helps us direct you to the correct service booking form. आपका शहर हमें आपको सही बुकिंग फ़ॉर्म तक पहुँचाने में मदद करता है।";
      hint.textContent = "Select a city to continue. आगे बढ़ने के लिए अपना शहर चुनें।";
    }
  });

  serviceButtons.forEach(button => button.addEventListener("click", () => {
    if (!chosenCity) return;
    const service = button.dataset.service;
    const tierKey = `tier${chosenCity.tier}`;
    const formUrl = config.cashfreeForms?.[tierKey]?.[service];
    if (!formUrl || formUrl.includes("REPLACE-WITH-CASHFREE")) {
      hint.textContent = `The Tier ${chosenCity.tier} ${service === "labour" ? "Labour" : "House Help"} Cashfree form has not been configured yet. Please contact us on WhatsApp. टियर ${chosenCity.tier} का ${service === "labour" ? "मज़दूर" : "घरेलू सहायिका"} Cashfree फ़ॉर्म अभी सेट नहीं हुआ है। कृपया WhatsApp पर संपर्क करें।`;
      const message = `Hello KaamHetu! I would like to book ${service === "labour" ? "Labour" : "House Help"} in ${chosenCity.name} (Tier ${chosenCity.tier}). Please help me with hourly and daily booking options.`;
      window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
      return;
    }
    if (!/^https:\/\/(www\.)?cashfree\.com\//i.test(formUrl) && !/^https:\/\//i.test(formUrl)) {
      hint.textContent = "The configured payment form URL is not a valid secure HTTPS link. सेट किया गया भुगतान फ़ॉर्म लिंक सुरक्षित HTTPS लिंक नहीं है।";
      return;
    }
    window.location.href = formUrl;
  }));

  const genericMessage = "Hello KaamHetu, I would like to enquire about booking a service. नमस्ते KaamHetu, मैं सेवा बुकिंग के बारे में जानकारी चाहता/चाहती हूँ।";
  ["floating-wa", "whatsapp-main"].forEach(id => {
    const link = document.getElementById(id);
    if (link) link.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(genericMessage)}`;
  });
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();

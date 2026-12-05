// Set to the public site subdomain issued by GoatCounter, without ".goatcounter.com".
const goatCounterSite = "";

if (goatCounterSite && location.hostname === "rhmanginsay.github.io") {
  const origin = `https://${goatCounterSite}.goatcounter.com`;
  const tracker = document.createElement("script");
  tracker.async = true;
  tracker.dataset.goatcounter = `${origin}/count`;
  tracker.src = "https://gc.zgo.at/count.js";
  document.head.append(tracker);

  const snapshot = document.querySelector("#traffic-status");
  if (snapshot) {
    const counterUrl = `${origin}/counter/${encodeURIComponent("/")}.json`;
    fetch(counterUrl)
      .then((response) => {
        if (!response.ok) throw new Error("Traffic counter unavailable");
        return response.json();
      })
      .then(({ count }) => {
        if (typeof count !== "string" || !count.trim()) return;
        snapshot.textContent = `${count} homepage visits since tracking began.`;
        snapshot.closest("#traffic").hidden = false;
        document.querySelector('a[href="#traffic"]').hidden = false;
      })
      .catch(() => {});
  }
}

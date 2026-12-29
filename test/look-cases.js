// The cards of this repository, tried by test/look.html.
const st = (id, state, a = {}) => ({ entity_id: id, state, attributes: { friendly_name: id.split(".")[1], ...a }, last_changed: new Date().toISOString(), last_updated: new Date().toISOString(), context: {} });
const of = (l) => Object.fromEntries(l.map((s) => [s.entity_id, s]));
const LOOK = { file: "sf-horizon.js", states: of([st("sensor.fc", "5", { watts: Object.fromEntries([...Array(24)].map((_, i) => [new Date(Date.now() + i * 3600000).toISOString(), i * 100])) })]), cards: [["sf-horizon-card", { forecast: "sensor.fc", offpeak: ["01:00-07:00"], peak_price: 0.2, offpeak_price: 0.1 }]] };

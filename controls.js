let CURRENT_KEY = null;

const CONTROLLABLES = [];

function makeControllable(object) {
  CONTROLLABLES.push(object);
}

window.addEventListener("keydown", (event) => {
  CURRENT_KEY = event.key;
  CONTROLLABLES.forEach((c) => c.control(CURRENT_KEY));
});

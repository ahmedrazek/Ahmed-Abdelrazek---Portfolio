// Runs before first paint: a saved choice wins, else follow the device.
export const themeScript = `(function(){var t=null;try{t=localStorage.getItem("theme")}catch(e){}var light=t?t==="light":matchMedia("(prefers-color-scheme: light)").matches;document.documentElement.classList.toggle("dark",!light)})()`;

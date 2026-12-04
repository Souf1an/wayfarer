export const THEME_KEY = "wayfarer-theme";

/** Runs in <head> before first paint. Without a saved choice, CSS follows the system. */
export const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

// Oude adressen (van voor de seizoensedities) sturen door naar dezelfde pagina in de editie van het lopende seizoen.
import { loadSite, seasonNow } from "./site.js";
const me = document.querySelector("script[data-page]");
const season = me.dataset.fixed || seasonNow(await loadSite());
location.replace(`${season}/${me.dataset.page}${location.search}${location.hash}`);

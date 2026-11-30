import * as pretext from "@chenglou/pretext";
import { initializeBoundedText } from "../../../packages/pps-resources/assets/ui/bounded-text.mjs";
import { initializeTheme } from "../../../packages/pps-resources/assets/ui/theme.mjs";

initializeTheme();
initializeBoundedText(document.querySelector(".hosted-page-nav"), pretext);

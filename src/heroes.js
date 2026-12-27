import { OpticBlastPower } from "./powers/optic-blast.js";
import { SteelMaskPower } from "./powers/steel-mask.js";
import { SorcererPortalPower } from "./powers/sorcerer-portal.js";
import { TelepathFadePower } from "./powers/telepath.js";
import { ClawSlashesPower } from "./powers/claws.js";
import { BifrostPower } from "./powers/bifrost.js";
import { SnapToAshPower } from "./powers/snap-ash.js";
import { GoldRingsPower } from "./powers/gold-rings.js";

export function createHeroes() {
  return {
    optic: new OpticBlastPower(),
    "steel-mask": new SteelMaskPower(),
    portal: new SorcererPortalPower(),
    telepath: new TelepathFadePower(),
    claws: new ClawSlashesPower(),
    bifrost: new BifrostPower(),
    snap: new SnapToAshPower(),
    "gold-rings": new GoldRingsPower(),
  };
}

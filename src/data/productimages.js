import shirt1 from "../assets/shirt 1.jpg";
import shirt2 from "../assets/shirt2.jpg";
import shirt4 from "../assets/shirt4.jpg";
import ashhoodie from "../assets/ashhoodie.jpg";
import twopiece2 from "../assets/ashtwopiece2.jpg";
import ashcamo from "../assets/ashcamojean.jpg";
import whitejersey from "../assets/whitejersey.jpg";
import greenjersey from "../assets/greenjersey.jpg";
import collarneck from "../assets/collarneck1.jpg";
import camobaggy from "../assets/camobaggy.jpg";
import blackshort from "../assets/blackclotheshort.jpg";
import whitehoodie from "../assets/essentialhoodie.jpg";
import blackhoodie from "../assets/blackhoodie.jpg";
import ashjeans from "../assets/ashjeanshort.jpg";
import bluejeans from "../assets/bluejeanshort.jpg";
import redhoodie from "../assets/redhoodie.jpg";
import stonejeans from "../assets/stonebaggyjean.jpg";
import twopiece1 from "../assets/ashtwopiece.jpg";
import stoneshirt from "../assets/stoneshirt.jpg";
import offhandshirt from "../assets/offhandshirt1.jpg";
import offhandshirt2 from "../assets/offhandshirt2.jpg";
import bluebaggy from "../assets/bluebaggy.jpg";
import blackjoggers from "../assets/blackjoggers.jpg";

const catalogImages = {
  blackdesignshirt: shirt1,
  stonebaggyjeans: stonejeans,
  twopieceset: twopiece1,
  "ash-hoodie": ashhoodie,
  "black-hoodie": blackhoodie,
  "ash-jean-shorts": ashjeans,
  "blue-jean-shorts": bluejeans,
  "red-hoodie": redhoodie,
  patternedshirt: shirt2,
  whiteoutside: shirt4,
  blackjoggers,
  plainblue: bluebaggy,
  offhandhopeshirt: offhandshirt2,
  stoneshirt,
  "ash-two-piece": twopiece2,
  "ash-camo-top": ashcamo,
  "white-jersey": whitejersey,
  "green-jersey": greenjersey,
  "collar-neck-top": collarneck,
  "camo-baggy-pants": camobaggy,
  "black-shorts": blackshort,
  "essential-white-hoodie": whitehoodie,
  offhandshirt1: offhandshirt,
};

export function getCatalogImage(productId) {
  return catalogImages[productId] || "";
}

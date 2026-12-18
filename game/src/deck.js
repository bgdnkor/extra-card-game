import {createCardCatalog} from './cards.js';
import {seededShuffle} from './config.js';
export function buildDeck(seed=42){return seededShuffle(createCardCatalog().flatMap((c,i)=>[ {...c,id:`${c.id}-a`},{...c,id:`${c.id}-b`} ]),seed);}
export function drawCards(deck,discard,count=1){const drawn=[];for(let i=0;i<count;i++){if(!deck.length&&discard.length)deck.push(...seededShuffle(discard.splice(0),deck.length+drawn.length+73));if(!deck.length)break;drawn.push(deck.pop());}return drawn;}
export function createPile(seed=42,opening=5){const deck=buildDeck(seed),discard=[];const hand=drawCards(deck,discard,opening);return {deck,discard,hand};}
export function discardCards(pile,cards){for(const c of cards){const i=pile.hand.findIndex(x=>x.id===c.id);if(i>=0)pile.discard.push(...pile.hand.splice(i,1));}}
export function replaceCard(pile,index){if(index<0||index>=pile.hand.length||!pile.deck.length)return null;const [old]=pile.hand.splice(index,1);pile.discard.push(old);const [fresh]=drawCards(pile.deck,pile.discard,1);if(fresh)pile.hand.splice(index,0,fresh);return fresh||null;}
export function guaranteeOpeningPlays(pile){
 const cheap=pile.hand.filter(c=>c.cost<=2).length;if(cheap>=2)return pile;
 const all=[...pile.deck];const selected=[];for(let i=all.length-1;i>=0&&selected.length<2-cheap;i--){if(all[i].cost<=2){selected.push(all.splice(i,1)[0]);}}
 for(const c of selected){const costly=pile.hand.findIndex(x=>x.cost>2);if(costly>=0){all.push(pile.hand.splice(costly,1)[0]);pile.hand.push(c);}}
 pile.deck=all;return pile;
}

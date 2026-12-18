import {CARD_LIST,makeCard,SUITS,SUIT_COLORS,SUIT_RULES} from './config.js';
export const createCardCatalog=()=>CARD_LIST.map((row,i)=>makeCard(row,`sg-${i}`));
export function cardById(id){return createCardCatalog().find(card=>card.id===id);}
export function getSuitProfile(suit){return {name:suit,color:SUIT_COLORS[suit],resonance:SUIT_RULES[suit],shape:{Solar:'sunburst',Tide:'droplet',Gale:'wing',Ember:'flame'}[suit]};}
export function applySuitResonance(state,suit){
 if(!SUITS.includes(suit))return {damage:0,shield:0,burn:0,draw:0,mana:0};
 state.stats.resonances++;
 const bonus={damage:0,shield:0,burn:0,draw:0,mana:0,pierce:0};
 if(suit==='Solar'){bonus.damage=3;bonus.pierce=3;}
 if(suit==='Tide')bonus.shield=4;
 if(suit==='Gale'){bonus.draw=1;bonus.mana=1;}
 if(suit==='Ember')bonus.burn=2;
 return bonus;
}
export function describeCard(card){return `${card.name} · ${card.cost} mana · ${card.suit} · ${card.damage} damage / ${card.shield} shield${card.burn?` / ${card.burn} burn`:''} · ${card.keyword}`;}

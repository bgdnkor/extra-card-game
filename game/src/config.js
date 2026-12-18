export const W = 1280, H = 720;
export const COLORS = {
  ink:'#071719', deep:'#0b2222', panel:'#102a29', panel2:'#173634', gold:'#f3c96c', ivory:'#f8efd6', muted:'#9eb9ad',
  solar:'#f2b84d', tide:'#4abed0', gale:'#5ed39a', ember:'#ef695b', green:'#67d995', red:'#ef6470'
};
export const SUITS = ['Solar','Tide','Gale','Ember'];
export const SUIT_COLORS = {Solar:COLORS.solar,Tide:COLORS.tide,Gale:COLORS.gale,Ember:COLORS.ember};
export const DIFFICULTIES = {
  apprentice:{label:'APPRENTICE',hp:54,aiScale:.72,aiCards:2},
  tactician:{label:'TACTICIAN',hp:50,aiScale:1,aiCards:3},
  archon:{label:'ARCHON',hp:46,aiScale:1.2,aiCards:4}
};
export const TURN_CAP = 30;
export const clamp = (n,a,b)=>Math.max(a,Math.min(b,n));
export function makeRng(seed=42){let s=(Number(seed)>>>0)||1;return ()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};}
export function seededShuffle(items,seed=42){const a=[...items],r=makeRng(seed);for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export const SUIT_RULES={Solar:'+3 pierce damage',Tide:'+4 shield',Gale:'Draw 1 and gain 1 mana',Ember:'+2 burn'};
export const CARD_ART={Sunlance:'lance',Aegis:'ward',Daybreak:'ray',Undertow:'wave',Pearlguard:'shell',Stillwater:'well',Skydart:'wing',Updraft:'kite',Tempest:'storm',Kindle:'spark',Cinderfox:'fox',Pyre:'pyre', 'Eclipse Needle':'needle',Moonwell:'moonwell','Zephyr Note':'note','Coal Sprite':'sprite','Solar Flare':'flare','Tidal Crown':'crown',Skybreak:'skybreak','Ashen Comet':'comet','Golden Meridian':'meridian','Abyssal Bell':'bell','Horizon Kite':'horizon','Last Cinder':'cinder'};
export const CARD_LIST=[
 ['Sunlance','Solar',1,5,0,0,1,'Pierce'],['Aegis','Solar',2,1,5,0,2,'Reflect'],['Daybreak','Solar',3,8,0,0,2,'Pierce'],
 ['Undertow','Tide',1,2,2,0,1,'Weaken'],['Pearlguard','Tide',2,0,7,0,2,'Cleanse'],['Stillwater','Tide',3,2,6,0,2,'Mend'],
 ['Skydart','Gale',1,3,0,0,1,'Draw'],['Updraft','Gale',2,4,1,0,2,'Surge'],['Tempest','Gale',3,7,0,0,2,'Combo'],
 ['Kindle','Ember',1,2,0,2,1,'Burn'],['Cinderfox','Ember',2,4,0,3,2,'Drain'],['Pyre','Ember',3,7,0,4,2,'Detonate'],
 ['Eclipse Needle','Solar',0,2,0,0,1,'Pierce'],['Moonwell','Tide',0,0,3,0,1,'Cleanse'],['Zephyr Note','Gale',0,1,0,0,1,'Draw'],['Coal Sprite','Ember',0,1,0,1,1,'Burn'],
 ['Solar Flare','Solar',4,11,0,0,3,'Pierce'],['Tidal Crown','Tide',4,1,10,0,3,'Mend'],['Skybreak','Gale',4,9,0,0,3,'Combo'],['Ashen Comet','Ember',4,9,0,5,3,'Detonate'],
 ['Golden Meridian','Solar',5,14,2,0,4,'Pierce'],['Abyssal Bell','Tide',5,3,12,0,4,'Weaken'],['Horizon Kite','Gale',5,10,0,1,4,'Draw'],['Last Cinder','Ember',5,11,0,6,4,'Detonate']
];
export const makeCard=(row,id)=>({id,name:row[0],suit:row[1],cost:row[2],damage:row[3],shield:row[4],burn:row[5],glory:row[6],keyword:row[7],art:CARD_ART[row[0]]||row[1].toLowerCase()});

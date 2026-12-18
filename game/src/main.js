import {createGameState,playCard,endPlayerTurn,beginPlayerTurn,checkEnd} from './rules.js';
import {createPile,guaranteeOpeningPlays,replaceCard} from './deck.js';
import {telegraphOpponentIntent,resolveOpponentTurn} from './ai.js';
import {renderTableScene} from './renderer.js';
import {attachInput} from './input.js';
import {createSoundEngine} from './audio.js';
import {readShotQuery,createScreenshotState} from './shots.js';
import {DIFFICULTIES} from './config.js';
import {TweenBank,triggerVictoryFlourish} from './animations.js';
const canvas=document.querySelector('#table'),ctx=canvas.getContext('2d');const sound=createSoundEngine(),tweens=new TweenBank();let state;let particles=[];let busy=false;
function setup(seed=42,difficulty='tactician'){state=createGameState(seed,difficulty);const p=guaranteeOpeningPlays(createPile(seed,5)),o=createPile(seed+901,5);state.playerDeck=p.deck;state.playerHand=p.hand;state.playerDiscard=p.discard;state.player.pile=p;state.opponentDeck=o.deck;state.opponentHand=o.hand;state.opponentDiscard=o.discard;state.opponent.pile=o;state.intent=telegraphOpponentIntent(state);state.screen='title';state.selected=0;state.hovered=-1;busy=false;draw();}
function draw(){renderTableScene(ctx,state);for(const p of particles){ctx.globalAlpha=p.life;ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,4,4);}ctx.globalAlpha=1;}
function start(){if(state.screen!=='title')return;state.screen='play';state.playerMana=3;state.maxMana=3;state.turn=1;state.intent=telegraphOpponentIntent(state);sound.play();draw();}
function play(index){if(busy||!playCard(state,index))return;sound.play();state.intent=telegraphOpponentIntent(state);if(state.screen==='victory'){sound.win();triggerVictoryFlourish(tweens,particles,draw);}draw();}
function end(){if(busy||state.screen!=='play'||state.modal)return;endPlayerTurn(state);if(state.screen==='victory'){sound.win();triggerVictoryFlourish(tweens,particles,draw);draw();return;}busy=true;state.intent=telegraphOpponentIntent(state);draw();resolveOpponentTurn(state,()=>{busy=false;state.intent=telegraphOpponentIntent(state);if(state.screen==='victory')sound.win();if(state.screen==='defeat'||state.screen==='victory')triggerVictoryFlourish(tweens,particles,draw);draw();});}
function rematch(){setup(state.seed,state.difficulty);start();}function title(){state.screen='title';state.modal=false;draw();}function difficulty(v){state.difficulty=v;draw();}function shiftDifficulty(n){const keys=Object.keys(DIFFICULTIES),i=keys.indexOf(state.difficulty);difficulty(keys[(i+n+keys.length)%keys.length]);}function cycle(){if(state.playerMana<1||!state.playerHand.length||busy)return;state.playerMana--;replaceCard({hand:state.playerHand,deck:state.playerDeck,discard:state.playerDiscard},state.selected);state.selected=Math.min(state.selected,state.playerHand.length-1);sound.play();draw();}
const actions={start,play,end,rematch,title,difficulty,shiftDifficulty,cycle,toggleHelp(){state.modal=!state.modal;draw();},mute(){sound.toggle();draw();},redraw:draw};
const shot=readShotQuery();if(shot){state=createScreenshotState(shot.shot,shot.seed);draw();}else setup();attachInput(canvas,()=>state,actions,{W:1280,H:720});
window.__SOLSTICE_GAMBIT__={getState:()=>({screen:state.screen,turn:state.turn,playerHandCount:state.playerHand.length,opponentHandCount:state.opponentHand.length,playerMana:state.playerMana,score:state.score,playerShield:state.player.shield,playerHp:state.player.hp,opponentHp:state.opponent.hp})};
function frame(now){if(tweens.tick(now))draw();requestAnimationFrame(frame);}requestAnimationFrame(frame);

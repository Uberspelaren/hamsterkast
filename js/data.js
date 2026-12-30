// All content tables. No DOM or canvas here: the balance simulator in tools/ imports this file too.
// x = game-world position, km = real straight-line distance from Kullavik. Real distance grows roughly exponentially with x.
import * as GAL from './galaxy.js';
const EARTH_MARKS = [
 {id:'singan',x:0,km:0,name:'Singan, Kullavik',sub:'Where it all starts',say:'Hampus has read one travel magazine at the checkout. He is going to Africa.'},
 {id:'hamn',x:135,km:.9,name:'Kullaviks hamn',sub:'Boats, ice cream, wind',say:'The harbour! Hampus has now been further than his cage.'},
 {id:'saro',x:235,km:3,name:'Särö',sub:'Old seaside resort',say:'Kings used to holiday here. Now, a hamster.'},
 {id:'sarogk',x:335,km:4.2,name:'Särö GK',sub:'Mind the greens',say:'Fore! The members are furious. The greenkeeper is impressed.'},
 {id:'vallda',x:480,km:6.5,name:'Vallda Sandö',sub:'Sand in your cheeks',say:'Beach day. Sand stored in cheek pouches for later.'},
 {id:'kungsmassan',x:650,km:10,name:'Kungsmässan',sub:'Kungsbacka',say:'The mall! Free parking for airborne rodents.'},
 {id:'tjoloholm',x:880,km:18,name:'Tjolöholms slott',sub:'A castle, casually',say:'An English castle in Halland. Hampus asks no questions.'},
 {id:'asa',x:1060,km:24,name:'Åsa',sub:'Camping and sunsets',say:'Someone at the campsite is grilling. Stay focused, Hampus.'},
 {id:'ringhals',x:1230,km:33,name:'Ringhals',sub:'Glowing reviews',say:'Hampus feels tingly. Probably nothing.'},
 {id:'varberg',x:1420,km:52,name:'Varberg',sub:'Fortress and cold baths',say:'The fortress has repelled many. It was not ready for this.'},
 {id:'falkenberg',x:1610,km:78,name:'Falkenberg',sub:'Skrea strand',say:'Falcon mountain. Hampus keeps a low profile.'},
 {id:'halmstad',x:1800,km:111,name:'Halmstad',sub:'Tylösand after-beach',say:'The DJ plays a song about a flying hamster. Weirdly specific.'},
 {id:'kullen',x:2000,km:141,name:'Kullens fyr',sub:'The brightest lighthouse',say:'From Kullavik to Kullen. Same first four letters. Big day.'},
 {id:'helsingborg',x:2200,km:172,name:'Helsingborg',sub:'Kärnan',say:'You can see Denmark from here. Hampus waves.'},
 {id:'kopenhamn',x:2390,km:210,name:'Köpenhamn',sub:'First foreign soil',say:'Abroad! Hampus understands nobody. Nobody understands Danish.'},
 {id:'oresund',x:2580,km:225,name:'Öresundsbron',sub:'Malmö on the side',say:'Skipped the bridge toll. That is 700 kr saved.'},
 {id:'berlin',x:2760,km:560,name:'Berlin',sub:'Did not get into Berghain',say:'The bouncer looked at Hampus and shook his head.'},
 {id:'prag',x:2930,km:838,name:'Prag',sub:'Bridges and spires',say:'A hundred spires and he missed every single one.'},
 {id:'alperna',x:3110,km:1238,name:'Alperna',sub:'Pull up. Pull up!',say:'The Alps. Cow bells. Thin air. Thick fur.'},
 {id:'venedig',x:3290,km:1339,name:'Venedig',sub:'Streets full of water',say:'Someone should call a plumber, thinks Hampus.'},
 {id:'pisa',x:3450,km:1540,name:'Pisa',sub:'It was like that already',say:'It was leaning before he got here. He has witnesses.'},
 {id:'rom',x:3620,km:1733,name:'Rom',sub:'All throws lead here',say:'Are you not entertained?'},
 {id:'vesuvius',x:3790,km:1858,name:'Vesuvius',sub:'Do not wake it',say:'Pizza below, lava above. Italy has range.'},
 {id:'etna',x:3960,km:2205,name:'Etna',sub:'The last European bump',say:'One more sea. Hampus can smell the savannah.'},
 {id:'medelhavet',x:4110,km:2263,name:'Medelhavet',sub:'Do not look down',say:'Four hundred cruise passengers film him in portrait mode.'},
 {id:'tunis',x:4350,km:2307,name:'Tunis',sub:'AFRICA!',say:'AFRICA! He made it! ...and then he saw how big it was.',big:true},
 {id:'eljem',x:4560,km:2473,name:'El Jem',sub:'A colosseum, again',say:'Rome had one of these too. Hampus suspects copying.'},
 {id:'sahara',x:4820,km:3570,name:'Sahara',sub:'The world’s largest sandbox',say:'Vallda Sandö, but a bit more.'},
 {id:'timbuktu',x:5080,km:4690,name:'Timbuktu',sub:'It is a real place',say:'He has been thrown from here to Timbuktu. Literally.'},
 {id:'tchad',x:5330,km:4956,name:'Tchadsjön',sub:'Hippos at dusk',say:'The hippos look like large hamsters. A nod is exchanged.'},
 {id:'kongo',x:5600,km:6366,name:'Kongo',sub:'Green in every direction',say:'He crossed the equator. He is now a southern hamster.'},
 {id:'kilimanjaro',x:5880,km:7120,name:'Kilimanjaro',sub:'Snow. In Africa. Rude.',say:'He left Sweden to get away from snow.'},
 {id:'victoria',x:6170,km:8500,name:'Victoriafallen',sub:'The smoke that thunders',say:'The biggest shower on earth. He needed one.'},
 {id:'namib',x:6480,km:9150,name:'Namib',sub:'Red dunes',say:'Dune. Dune. Dune. Dune. Oryx. Dune.'},
 {id:'kapstaden',x:6950,km:10190,name:'Kapstaden',sub:'Table Mountain',say:'So close now. He can hear the penguins.'},
 {id:'godahopp',x:7400,km:10240,name:'Godahoppsudden',sub:'The end of the throw',say:'The Cape of Good Hope. From Singan, by air.',big:true},
];

const EARTH_LAUNCHERS = [
 {id:'hand',name:'Bare hand',v:12.5,txt:'An arm, a dream and a hamster who signed the form.',up:'Push-ups'},
 {id:'sling',name:'Slingshot',v:20,txt:'Birch fork, bicycle tube. Banned at Kullavik school.',up:'Tighter rubber'},
 {id:'trolley',name:'Shopping trolley ramp',v:34,txt:'Borrowed from Singan. One wheel wobbles.',up:'Oil the wheel'},
 {id:'catapult',name:'Midsummer catapult',v:47,txt:'Used to be a maypole. The village has moved on.',up:'More frog dances'},
 {id:'golf',name:'The Long Driver',v:60,txt:'Särö GK would like it noted that this is not a legal club.',up:'Swing lessons'},
 {id:'trebuchet',name:'Trebuchet',v:72,txt:'The superior siege engine. Counterweight: one freezer.',up:'Heavier freezer'},
 {id:'cannon',name:'Circus cannon',v:84,txt:'Bought at a mall clearance sale. No returns.',up:'More powder'},
 {id:'herring',name:'Surströmming cannon',v:95,txt:'One bulging tin. The pressure is real. So is the smell.',up:'Riper herring'},
 {id:'volvo',name:'Volvo 240 Turbo sling',v:104,txt:'A tow rope, a quarry and 1.4 million kilometres on the clock.',up:'More boost'},
 {id:'jet',name:'Carrier jet catapult',v:113,txt:'Steam, steel and someone waving two small paddles.',up:'More steam'},
 {id:'coil',name:'Coilgun',v:120,txt:'Eleven kilometres of copper wire. Hampus wears a tin hat.',up:'Extra coil'},
 {id:'railgun',name:'Railgun',v:126,txt:'Two rails, one hamster, all of the electricity in Malmö.',up:'Bigger capacitors'},
 {id:'srailgun',name:'Supersonic railgun',v:131,txt:'You will hear him land before you hear him leave.',up:'Vacuum barrel'},
 {id:'fusion',name:'Fusion launcher',v:135,txt:'A small sun, held in place with gaffer tape.',up:'Hotter plasma'},
 {id:'orbital',name:'Orbital sling',v:139,txt:'A cable to space, spun like a lasso.',up:'Longer cable'},
 {id:'antimatter',name:'Antimatter cannon',v:143,txt:'Do not let the hamster touch the anti-hamster.',up:'More anti'},
 {id:'wormhole',name:'Wormhole gun',v:147,txt:'Shortens the distance by being rude to geometry.',up:'Wider hole'},
 {id:'bighand',name:'The Hand, Ascended',v:155,txt:'All that technology, and it comes back to a really good arm.',up:'Cosmic push-ups'},
];
export const LEVELS = 5; // power levels per launcher

// gliders: ld = glide ratio, vs = stall speed
const EARTH_GLIDERS = [
 {id:'none',name:'Nothing',txt:'Fur only.'},
 {id:'bag',name:'Plastic bag',ld:2.15,vs:13,txt:'From Singan, 7 kr, reusable.'},
 {id:'umbrella',name:'Umbrella',ld:2.3,vs:13,txt:'Inside out within seconds, as is tradition on the west coast.'},
 {id:'kite',name:'Kite',ld:2.4,vs:13,txt:'Nobody is holding the other end.'},
 {id:'paper',name:'Giant paper plane',ld:2.6,vs:13,txt:'Folded from one unread municipal newsletter.'},
 {id:'wingsuit',name:'Wingsuit',ld:2.8,vs:13,txt:'Technically he is now a flying squirrel.'},
 {id:'hang',name:'Hang glider',ld:3,vs:13,txt:'With a cup holder.'},
 {id:'jetwing',name:'Carbon jet wing',ld:3.3,vs:13,txt:'Swiss. Precise. Itchy.'},
 {id:'solar',name:'Solar sail',ld:3.6,vs:13,txt:'Pushed along by sunshine and optimism.'},
 {id:'aurora',name:'Aurora wings',ld:3.9,vs:13,txt:'Captured northern lights. They miss Kiruna.'},
];
// boosters: a = thrust, T = seconds of fuel at tank level 0
const EARTH_BOOSTERS = [
 {id:'none',name:'Tiny legs',a:14,T:.35,txt:'Vigorous leg movements.'},
 {id:'soda',name:'Shaken soda bottle',a:30,T:0.6,txt:'Do not open towards face.'},
 {id:'firework',name:'New Year’s rocket',a:32,T:0.65,txt:'Left over from Särö. Slightly damp.'},
 {id:'leaf',name:'Leaf blower',a:34,T:0.7,txt:'Every neighbour’s favourite Sunday sound.'},
 {id:'jetpack',name:'Jetpack',a:36,T:0.75,txt:'One size fits none.'},
 {id:'epa',name:'EPA tractor engine',a:38,T:0.8,txt:'Legally limited to 30 km/h. Legally.'},
 {id:'ion',name:'Ion drive',a:40,T:0.85,txt:'Blue and smug.'},
 {id:'nuclear',name:'Pocket reactor',a:42,T:0.9,txt:'Ringhals says they are missing one.'},
 {id:'warp',name:'Warp drive',a:45,T:1,txt:'Space folds. Hampus does not.'},
];
// multi-level gear. fx is applied in economy.js
const EARTH_GEAR = [
 {id:'ball',name:'Hamster ball',max:10,txt:'Bouncier landings, longer rolls.'},
 {id:'aero',name:'Fur wax',max:10,txt:'Less drag. Smells of coconut.'},
 {id:'fuel',name:'Cheek tanks',max:10,txt:'More booster fuel, stored in the cheeks.'},
 {id:'sponsor',name:'Sponsor stickers',max:15,txt:'More kronor for every throw.'},
 {id:'magnet',name:'Coin magnet',max:6,txt:'Pulls coins and seeds from further away.'},
 {id:'luck',name:'Lucky four-leaf',max:6,txt:'More helpful things along the route.'},
 {id:'slam',name:'Belly flop',max:6,txt:'Let go and drop hard onto bouncers for an even bigger kick.'},
];
// bought with golden sunflower seeds
export const PERKS = [
 {id:'aim',name:'Steady paws',max:4,cost:[3,8,18,35],txt:'Wider perfect zone on the power meter.'},
 {id:'wind',name:'Second wind',max:3,cost:[6,22,55],txt:'Hop again after stopping, once per level.'},
 {id:'tail',name:'Tailwind',max:5,cost:[4,9,18,32,50],txt:'Every throw leaves 1.5% faster.'},
 {id:'cards',name:'Stamp collector',max:4,cost:[5,14,30,55],txt:'Each postcard adds 0.5% more income.'},
 {id:'coins',name:'Coin fever',max:4,cost:[4,12,26,48],txt:'Coins in the air are worth 25% more.'},
 {id:'refuel',name:'Snack break',max:3,cost:[8,24,50],txt:'Bouncers refill 10% of your fuel.'},
];

const EARTH_MISSIONS = [
 // t = run stat or lifetime stat, n = target, s = seed reward
 {t:'dist',n:40,s:1,txt:'Land past 40 m'},{t:'perfect',n:1,s:1,txt:'Hit a perfect throw'},{t:'coins',n:5,s:1,txt:'Grab 5 coins in one throw'},
 {t:'bounces',n:4,s:1,txt:'Bounce 4 times in one throw'},{t:'height',n:40,s:1,txt:'Climb to 100 m'},{t:'helpers',n:2,s:1,txt:'Use 2 bouncers in one throw'},
 {t:'air',n:15,s:2,txt:'Stay off the ground for 15 seconds'},{t:'L_throws',n:25,s:2,txt:'Throw Hampus 25 times'},{t:'coins',n:15,s:2,txt:'Grab 15 coins in one throw'},
 {t:'slams',n:1,s:2,txt:'Belly-flop onto a bouncer'},{t:'L_golfers',n:3,s:2,txt:'Get hit by 3 golfers'},{t:'height',n:90,s:2,txt:'Climb to 700 m'},
 {t:'helpers',n:4,s:2,txt:'Use 4 bouncers in one throw'},{t:'L_perfect',n:20,s:2,txt:'Hit 20 perfect throws'},{t:'air',n:30,s:2,txt:'Stay off the ground for 30 seconds'},
 {t:'L_moose',n:5,s:3,txt:'Bounce on 5 moose'},{t:'rings',n:3,s:2,txt:'Fly through 3 wind rings in one throw'},{t:'coins',n:35,s:3,txt:'Grab 35 coins in one throw'},
 {t:'slams',n:3,s:3,txt:'3 belly flops in one throw'},{t:'L_throws',n:100,s:3,txt:'Throw Hampus 100 times'},{t:'height',n:180,s:3,txt:'Climb to 11 km'},
 {t:'L_gulls',n:15,s:3,txt:'Bump into 15 seagulls'},{t:'air',n:50,s:3,txt:'Stay off the ground for 50 seconds'},{t:'streak',n:4,s:4,txt:'4 perfect throws in a row'},
 {t:'helpers',n:7,s:4,txt:'Use 7 bouncers in one throw'},{t:'rings',n:7,s:4,txt:'Fly through 7 wind rings in one throw'},{t:'height',n:330,s:4,txt:'Climb to 600 km, past the space station'},
 {t:'coins',n:70,s:4,txt:'Grab 70 coins in one throw'},{t:'L_perfect',n:100,s:5,txt:'Hit 100 perfect throws'},{t:'L_throws',n:250,s:5,txt:'Throw Hampus 250 times'},
 {t:'air',n:80,s:5,txt:'Stay off the ground for 80 seconds'},{t:'slams',n:6,s:5,txt:'6 belly flops in one throw'},{t:'L_camels',n:10,s:5,txt:'Bounce on 10 camels'},
 {t:'height',n:449,s:6,txt:'Climb to 13 000 km'},{t:'coins',n:120,s:6,txt:'Grab 120 coins in one throw'},{t:'L_elephants',n:10,s:6,txt:'Get thrown by 10 elephants'},
 {t:'helpers',n:12,s:6,txt:'Use 12 bouncers in one throw'},{t:'streak',n:8,s:8,txt:'8 perfect throws in a row'},
];
// things. where: g = ground, s = sky. zone = [xmin,xmax]
export const THINGS = {
 trampoline:{g:1,w:4,h:1.4,zone:[8,1100],up:1.1,fw:.35,spring:1.25}, mega:{g:1,w:10,h:2.6,zone:[1e9,1e9],up:1.4,fw:.8,spring:1.5}, trolley:{g:1,w:3,h:2.4,zone:[15,1100],up:.55,fw:.35},
 golfer:{g:1,w:2.4,h:3,zone:[260,560],up:.75,fw:.6,stat:'golfers'}, moose:{g:1,w:5,h:4.4,zone:[900,2300],up:.95,fw:.2,stat:'moose'},
 epa:{g:1,w:5,h:2.6,zone:[850,2350],up:.5,fw:.65}, parasol:{g:1,w:4,h:3.2,zone:[600,1950],up:.95,fw:.1},
 vespa:{g:1,w:3.4,h:2.4,zone:[3200,4080],up:.5,fw:.65}, bratwurst:{g:1,w:4.6,h:2.6,zone:[2400,3200],up:1.0,fw:.15},
 dolphin:{g:1,w:4.4,h:3,zone:[4030,4310],up:1.1,fw:.35}, camel:{g:1,w:4.8,h:4.4,zone:[4400,5560],up:1.0,fw:.25,stat:'camels'},
 elephant:{g:1,w:6.5,h:5.2,zone:[5300,7000],up:1.0,fw:.6,stat:'elephants'}, ostrich:{g:1,w:3,h:4.2,zone:[5700,1e9],up:.5,fw:.75}, penguin:{g:1,w:2,h:2.4,zone:[6900,1e9],up:.8,fw:.3},
 mud:{g:1,w:6,h:.4,zone:[60,4000],bad:1}, cactus:{g:1,w:2.4,h:4,zone:[4420,5450],bad:1}, lion:{g:1,w:4.6,h:3,zone:[5450,7000],bad:1},
 coin:{r:.8}, seed:{r:1}, fuel:{r:1.1}, ring:{r:3}, balloon:{r:1.8}, gull:{r:1.3,bad:1}, storm:{r:3.4,bad:1}, plane:{r:3.2}, satellite:{r:2.6,up:.7,fw:.35}, ufo:{r:2.8,up:.9,fw:.35,pay:6},
 // up/fw = kick, pay = worth this many coins, big = drawn at true size
 stork:{r:1.9,up:.35,pay:8}, hotair:{r:2.9,up:.85}, zeppelin:{r:3.8,up:.95,fw:.3,pay:6}, weather:{r:1.9,up:.85},
 star:{r:1}, cheese:{r:1.5,pay:12}, astronaut:{r:2.1,up:.5,fw:.5,pay:6}, cow:{r:2.3,up:.9,fw:.3,stat:'cows'}, comet:{r:2.2,up:.4,fw:.8,stat:'comets'}, teapot:{r:2,up:.4,pay:40,stat:'teapots'}, blackhole:{r:3,up:.8,fw:.7,stat:'holes'},
 asteroid:{r:1.9,bad:1}, rocket:{g:1,w:7,h:9,zone:[1e9,1e9]},
 // galaxy: the same kind of helpers, other species
 seal:{g:1,gal:1,w:4.4,h:2.4,zone:[12,420],up:1.05,fw:.2,stat:'seals'}, gpenguin:{g:1,gal:1,w:2,h:2.4,zone:[12,330],up:.8,fw:.3},
 moonbed:{g:1,gal:1,w:4.4,h:1.5,zone:[200,3300],up:1.15,fw:.35,spring:1.25}, rover:{g:1,gal:1,w:4.6,h:3,zone:[420,1700],up:.5,fw:.65}, alien:{g:1,gal:1,w:2.6,h:3.2,zone:[600,1e9],up:.95,fw:.3,stat:'aliens'},
 smoose:{g:1,gal:1,w:5,h:4.6,zone:[950,1e9],up:.95,fw:.3,stat:'smoose'}, robot:{g:1,gal:1,w:3.4,h:2.4,zone:[1500,4800],up:.6,fw:.6,stat:'robots'}, jelly:{g:1,gal:1,w:4,h:3,zone:[1800,1e9],up:1.1,fw:.1}, whale:{g:1,gal:1,w:7,h:3.6,zone:[2900,1e9],up:1.05,fw:.55,stat:'whales'},
 goo:{g:1,gal:1,w:5.4,h:.5,zone:[330,1e9],bad:1}, spikes:{g:1,gal:1,w:3,h:3.4,zone:[1050,1e9],bad:1},
 iss:{r:6.5,big:1}, orbitshop:{r:5.5,big:1,pay:25}, moon:{r:8,big:1}, venus:{r:8,big:1}, mars:{r:7.4,big:1}, jupiter:{r:11,big:1}, saturn:{r:9,big:1}, pluto:{r:6,big:1}, wheel:{r:11,big:1,pay:100},
};
// little signs on the first stretch, before the landmarks get dense
const EARTH_SIGNS=[[35,'Singan parking'],[70,'The roundabout'],[105,'Football pitch'],[185,'Sheep field'],[283,'Särö station (closed 1965)']];

// Stops on the way up. Real distances in km; economy.js turns them into height. Every first visit gives golden seeds.
const EARTH_SPACE=[
 {id:'space',km:100,name:'Space',sub:'Officially, since 100 km',say:'The sky ran out. Hampus holds his breath and gravity lets go a little.'},
 {id:'iss',km:408,name:'The space station',sub:'Please wipe your feet',say:'Six astronauts drop their toothbrushes.'},
 {id:'orbitshop',km:35786,name:'Singan Orbit',sub:'Open 24 hours, no gravity',say:'The highest Singan in the world. The milk is still at the back.'},
 {id:'moon',km:384400,name:'The Moon',sub:'Not cheese. Checked.',say:'One small hop for a hamster.'},
 {id:'venus',km:41e6,name:'Venus',sub:'Like a sauna, but rude',say:'460 degrees. Swedes ask for more steam.'},
 {id:'mars',km:78e6,name:'Mars',sub:'Red, dusty, one careful rover',say:'The rover takes a photo. Nobody at home believes it.'},
 {id:'jupiter',km:628e6,name:'Jupiter',sub:'Big',say:'The big red spot turns out to be ketchup.'},
 {id:'saturn',km:1.28e9,name:'Saturn',sub:'A planet with an exercise wheel',say:'Those rings. Hampus has seen one just like it.'},
 {id:'pluto',km:5.9e9,name:'Pluto',sub:'We still count it',say:'Pluto is happy that somebody came.'},
 {id:'wheel',km:2.45e10,name:'The Great Wheel',sub:'Further out than Voyager 1',say:'So this is what makes the galaxy go round. A hamster wheel.'},
];
// one at a time, next to the ordinary goals. t as in MISSIONS
const EARTH_SPACE_GOALS=[
 {t:'height',n:102,s:1,txt:'Climb to 1 km'},{t:'L_rockets',n:1,s:3,txt:'Find a rocket and ride it to space'},{t:'L_stars',n:20,s:2,txt:'Catch 20 stars in space'},
 {t:'height',n:260,s:3,txt:'Reach space, 100 km up'},{t:'L_cows',n:1,s:2,txt:'Bounce on the space cow'},{t:'L_asteroids',n:3,s:3,txt:'Smash 3 asteroids with the boost'},
 {t:'L_planets',n:1,s:3,txt:'Bounce on something enormous in space'},{t:'height',n:586,s:4,txt:'Fly as high as the Moon'},{t:'L_comets',n:5,s:4,txt:'Hitch a ride on 5 comets'},
 {t:'L_stars',n:200,s:4,txt:'Catch 200 stars'},{t:'L_holes',n:3,s:5,txt:'Get flung by 3 black holes'},{t:'height',n:804,s:5,txt:'Fly as high as Mars'},
 {t:'L_planets',n:10,s:6,txt:'Bounce on 10 enormous things'},{t:'L_teapots',n:1,s:6,txt:'Find the teapot between Earth and Mars'},{t:'height',n:985,s:8,txt:'Fly as high as Pluto'},
 {t:'height',n:1041,s:15,txt:'Reach the Great Wheel beyond the solar system'},
];

// ---------- two worlds ----------
// Every table below is swapped when Hampus moves between Earth (0) and the galaxy (1). Importing modules always see the current one.
export let WORLD=0,LANDMARKS=EARTH_MARKS,LAUNCHERS=EARTH_LAUNCHERS,GLIDERS=EARTH_GLIDERS,BOOSTERS=EARTH_BOOSTERS,GEAR=EARTH_GEAR,MISSIONS=EARTH_MISSIONS,SIGNS=EARTH_SIGNS,SPACE=EARTH_SPACE,SPACE_GOALS=EARTH_SPACE_GOALS,UNIT='kr',TIER0=0;
const GAL_GEAR=EARTH_GEAR.map(g=>({...g,txt:GAL.GEAR_TXT[g.id]}));
export function setTables(w){ WORLD=w?1:0;
  [LANDMARKS,LAUNCHERS,GLIDERS,BOOSTERS,GEAR,MISSIONS,SIGNS,SPACE,SPACE_GOALS,UNIT,TIER0]=w?[GAL.LANDMARKS,GAL.LAUNCHERS,GAL.GLIDERS,GAL.BOOSTERS,GAL_GEAR,GAL.MISSIONS,GAL.SIGNS,[],[],'dust',5]:[EARTH_MARKS,EARTH_LAUNCHERS,EARTH_GLIDERS,EARTH_BOOSTERS,EARTH_GEAR,EARTH_MISSIONS,EARTH_SIGNS,EARTH_SPACE,EARTH_SPACE_GOALS,'kr',0]; }

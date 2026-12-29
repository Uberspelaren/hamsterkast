// All content tables. No DOM or canvas here: the balance simulator in tools/ imports this file too.
// x = game-world position, km = real straight-line distance from Kullavik. Real distance grows roughly exponentially with x.
export const LANDMARKS = [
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
export const FINISH_X = 7400, AFRICA_X = 4350;

// need = landmark that must have been passed before it can be bought
export const LAUNCHERS = [
 {id:'hand',name:'Bare hand',v:16,need:null,txt:'An arm, a dream and a hamster who signed the form.',up:'Push-ups'},
 {id:'sling',name:'Slingshot',v:23,need:null,txt:'Birch fork, bicycle tube. Banned at Kullavik school.',up:'Tighter rubber'},
 {id:'trolley',name:'Shopping trolley ramp',v:34,need:null,txt:'Borrowed from Singan. One wheel wobbles.',up:'Oil the wheel'},
 {id:'catapult',name:'Midsummer catapult',v:47,need:'hamn',txt:'Used to be a maypole. The village has moved on.',up:'More frog dances'},
 {id:'golf',name:'The Long Driver',v:60,need:'saro',txt:'Särö GK would like it noted that this is not a legal club.',up:'Swing lessons'},
 {id:'trebuchet',name:'Trebuchet',v:72,need:'vallda',txt:'The superior siege engine. Counterweight: one freezer.',up:'Heavier freezer'},
 {id:'cannon',name:'Circus cannon',v:84,need:'kungsmassan',txt:'Bought at a mall clearance sale. No returns.',up:'More powder'},
 {id:'herring',name:'Surströmming cannon',v:95,need:'tjoloholm',txt:'One bulging tin. The pressure is real. So is the smell.',up:'Riper herring'},
 {id:'volvo',name:'Volvo 240 Turbo sling',v:106,need:'ringhals',txt:'A tow rope, a quarry and 1.4 million kilometres on the clock.',up:'More boost'},
 {id:'jet',name:'Carrier jet catapult',v:117,need:'varberg',txt:'Steam, steel and someone waving two small paddles.',up:'More steam'},
 {id:'coil',name:'Coilgun',v:127,need:'halmstad',txt:'Eleven kilometres of copper wire. Hampus wears a tin hat.',up:'Extra coil'},
 {id:'railgun',name:'Railgun',v:136,need:'helsingborg',txt:'Two rails, one hamster, all of the electricity in Malmö.',up:'Bigger capacitors'},
 {id:'srailgun',name:'Supersonic railgun',v:142,need:'berlin',txt:'You will hear him land before you hear him leave.',up:'Vacuum barrel'},
 {id:'fusion',name:'Fusion launcher',v:148,need:'venedig',txt:'A small sun, held in place with gaffer tape.',up:'Hotter plasma'},
 {id:'orbital',name:'Orbital sling',v:154,need:'vesuvius',txt:'A cable to space, spun like a lasso.',up:'Longer cable'},
 {id:'antimatter',name:'Antimatter cannon',v:160,need:'tunis',txt:'Do not let the hamster touch the anti-hamster.',up:'More anti'},
 {id:'wormhole',name:'Wormhole gun',v:166,need:'timbuktu',txt:'Shortens the distance by being rude to geometry.',up:'Wider hole'},
 {id:'bighand',name:'The Hand, Ascended',v:178,need:'kongo',txt:'All that technology, and it comes back to a really good arm.',up:'Cosmic push-ups'},
];
export const LEVELS = 5; // power levels per launcher

// gliders: ld = glide ratio, vs = stall speed
export const GLIDERS = [
 {id:'none',name:'Nothing',txt:'Fur only.'},
 {id:'bag',name:'Plastic bag',ld:1.6,vs:13,need:null,txt:'From Singan, 7 kr, reusable.'},
 {id:'umbrella',name:'Umbrella',ld:1.8,vs:16,need:'hamn',txt:'Inside out within seconds, as is tradition on the west coast.'},
 {id:'kite',name:'Kite',ld:2.1,vs:19,need:'saro',txt:'Nobody is holding the other end.'},
 {id:'paper',name:'Giant paper plane',ld:2.4,vs:23,need:'kungsmassan',txt:'Folded from one unread municipal newsletter.'},
 {id:'wingsuit',name:'Wingsuit',ld:2.7,vs:27,need:'ringhals',txt:'Technically he is now a flying squirrel.'},
 {id:'hang',name:'Hang glider',ld:3,vs:32,need:'halmstad',txt:'With a cup holder.'},
 {id:'jetwing',name:'Carbon jet wing',ld:3.3,vs:37,need:'berlin',txt:'Swiss. Precise. Itchy.'},
 {id:'solar',name:'Solar sail',ld:3.6,vs:43,need:'rom',txt:'Pushed along by sunshine and optimism.'},
 {id:'aurora',name:'Aurora wings',ld:3.8,vs:50,need:'sahara',txt:'Captured northern lights. They miss Kiruna.'},
];
// boosters: a = thrust, T = seconds of fuel at tank level 0
export const BOOSTERS = [
 {id:'none',name:'Nothing',txt:'Vigorous leg movements.'},
 {id:'soda',name:'Shaken soda bottle',a:22,T:0.5,need:null,txt:'Do not open towards face.'},
 {id:'firework',name:'New Year’s rocket',a:27,T:0.55,need:'saro',txt:'Left over from Särö. Slightly damp.'},
 {id:'leaf',name:'Leaf blower',a:32,T:0.65,need:'kungsmassan',txt:'Every neighbour’s favourite Sunday sound.'},
 {id:'jetpack',name:'Jetpack',a:37,T:0.75,need:'asa',txt:'One size fits none.'},
 {id:'epa',name:'EPA tractor engine',a:42,T:0.85,need:'halmstad',txt:'Legally limited to 30 km/h. Legally.'},
 {id:'ion',name:'Ion drive',a:48,T:0.95,need:'oresund',txt:'Blue and smug.'},
 {id:'nuclear',name:'Pocket reactor',a:54,T:1.05,need:'rom',txt:'Ringhals says they are missing one.'},
 {id:'warp',name:'Warp drive',a:60,T:1.15,need:'eljem',txt:'Space folds. Hampus does not.'},
];
// multi-level gear. fx is applied in economy.js
export const GEAR = [
 {id:'ball',name:'Hamster ball',max:10,txt:'Bouncier landings, longer rolls.'},
 {id:'aero',name:'Fur wax',max:10,txt:'Less drag. Smells of coconut.'},
 {id:'fuel',name:'Cheek tanks',max:10,txt:'More booster fuel, stored in the cheeks.'},
 {id:'sponsor',name:'Sponsor stickers',max:15,txt:'More kronor for every throw.'},
 {id:'magnet',name:'Coin magnet',max:6,txt:'Pulls coins and seeds from further away.'},
 {id:'luck',name:'Lucky four-leaf',max:6,txt:'More helpful things along the route.'},
 {id:'slam',name:'Belly flop',max:6,txt:'Dive onto bouncers for an even bigger kick.'},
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

export const MISSIONS = [
 // t = run stat or lifetime stat, n = target, s = seed reward
 {t:'dist',n:40,s:1,txt:'Land past 40 m'},{t:'perfect',n:1,s:1,txt:'Hit a perfect throw'},{t:'coins',n:5,s:1,txt:'Grab 5 coins in one throw'},
 {t:'bounces',n:4,s:1,txt:'Bounce 4 times in one throw'},{t:'height',n:40,s:1,txt:'Climb to 80 m'},{t:'helpers',n:2,s:1,txt:'Use 2 bouncers in one throw'},
 {t:'air',n:15,s:2,txt:'Stay off the ground for 15 seconds'},{t:'L_throws',n:25,s:2,txt:'Throw Hampus 25 times'},{t:'coins',n:15,s:2,txt:'Grab 15 coins in one throw'},
 {t:'slams',n:1,s:2,txt:'Belly-flop onto a bouncer'},{t:'L_golfers',n:3,s:2,txt:'Get hit by 3 golfers'},{t:'height',n:90,s:2,txt:'Climb to 420 m'},
 {t:'helpers',n:4,s:2,txt:'Use 4 bouncers in one throw'},{t:'L_perfect',n:20,s:2,txt:'Hit 20 perfect throws'},{t:'air',n:30,s:2,txt:'Stay off the ground for 30 seconds'},
 {t:'L_moose',n:5,s:3,txt:'Bounce on 5 moose'},{t:'rings',n:3,s:2,txt:'Fly through 3 wind rings in one throw'},{t:'coins',n:35,s:3,txt:'Grab 35 coins in one throw'},
 {t:'slams',n:3,s:3,txt:'3 belly flops in one throw'},{t:'L_throws',n:100,s:3,txt:'Throw Hampus 100 times'},{t:'height',n:180,s:3,txt:'Climb to 4 km'},
 {t:'L_gulls',n:15,s:3,txt:'Bump into 15 seagulls'},{t:'air',n:50,s:3,txt:'Stay off the ground for 50 seconds'},{t:'streak',n:4,s:4,txt:'4 perfect throws in a row'},
 {t:'helpers',n:7,s:4,txt:'Use 7 bouncers in one throw'},{t:'rings',n:7,s:4,txt:'Fly through 7 wind rings in one throw'},{t:'height',n:330,s:4,txt:'Touch space, 100 km up'},
 {t:'coins',n:70,s:4,txt:'Grab 70 coins in one throw'},{t:'L_perfect',n:100,s:5,txt:'Hit 100 perfect throws'},{t:'L_throws',n:250,s:5,txt:'Throw Hampus 250 times'},
 {t:'air',n:80,s:5,txt:'Stay off the ground for 80 seconds'},{t:'slams',n:6,s:5,txt:'6 belly flops in one throw'},{t:'L_camels',n:10,s:5,txt:'Bounce on 10 camels'},
 {t:'height',n:449,s:6,txt:'Climb to 1 000 km'},{t:'coins',n:120,s:6,txt:'Grab 120 coins in one throw'},{t:'L_elephants',n:10,s:6,txt:'Get thrown by 10 elephants'},
 {t:'helpers',n:12,s:6,txt:'Use 12 bouncers in one throw'},{t:'streak',n:8,s:8,txt:'8 perfect throws in a row'},
];
// things. where: g = ground, s = sky. zone = [xmin,xmax]
export const THINGS = {
 trampoline:{g:1,w:4,h:1.4,zone:[8,1100],up:1.0,fw:.05}, trolley:{g:1,w:3,h:2.4,zone:[15,1100],up:.55,fw:.35},
 golfer:{g:1,w:2.4,h:3,zone:[260,560],up:.75,fw:.6,stat:'golfers'}, moose:{g:1,w:5,h:4.4,zone:[900,2300],up:.95,fw:.2,stat:'moose'},
 epa:{g:1,w:5,h:2.6,zone:[850,2350],up:.5,fw:.65}, parasol:{g:1,w:4,h:3.2,zone:[600,1950],up:.95,fw:.1},
 vespa:{g:1,w:3.4,h:2.4,zone:[3200,4080],up:.5,fw:.65}, bratwurst:{g:1,w:4.6,h:2.6,zone:[2400,3200],up:1.0,fw:.15},
 dolphin:{g:1,w:4.4,h:3,zone:[4030,4310],up:1.1,fw:.35}, camel:{g:1,w:4.8,h:4.4,zone:[4400,5560],up:1.0,fw:.25,stat:'camels'},
 elephant:{g:1,w:6.5,h:5.2,zone:[5300,7000],up:1.0,fw:.6,stat:'elephants'}, ostrich:{g:1,w:3,h:4.2,zone:[5700,1e9],up:.5,fw:.75}, penguin:{g:1,w:2,h:2.4,zone:[6900,1e9],up:.8,fw:.3},
 mud:{g:1,w:6,h:.4,zone:[60,4000],bad:1}, cactus:{g:1,w:2.4,h:4,zone:[4420,5450],bad:1}, lion:{g:1,w:4.6,h:3,zone:[5450,7000],bad:1},
 coin:{r:.8}, seed:{r:1}, fuel:{r:1.1}, ring:{r:3}, balloon:{r:1.8}, gull:{r:1.3,bad:1}, storm:{r:3.4,bad:1}, plane:{r:3.2}, satellite:{r:2.6}, ufo:{r:2.8},
};
// little signs on the first stretch, before the landmarks get dense
export const SIGNS=[[35,'Singan parking'],[70,'The roundabout'],[105,'Football pitch'],[185,'Sheep field'],[283,'Särö station (closed 1965)']];

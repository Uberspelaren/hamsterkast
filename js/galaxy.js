// The second half of the game: from the South Pole along the Milky Way to the middle of the galaxy.
// Same tables as in data.js. Distances are real, counted from Earth.
const LY=9.4607e12;
export const LANDMARKS=[
 {id:'southpole',x:0,km:0,name:'The South Pole',sub:'Every direction is up',say:'The bottom of the world. From here the only way is out.'},
 {id:'g_iss',x:125,km:408,name:'The space station',sub:'Mind the solar panels',say:'Six astronauts wave. One of them drops a sandwich, slowly.'},
 {id:'g_orbitshop',x:255,km:35786,name:'Singan Orbit',sub:'Open 24 hours, no gravity',say:'Milk, bread, batteries. Hampus does not stop. He has no pockets.'},
 {id:'g_moon',x:390,km:384400,name:'The Moon',sub:'Quiet. Good parking.',say:'Twelve people have walked here. Zero hamsters, until today.'},
 {id:'g_venus',x:540,km:41e6,name:'Venus',sub:'A sauna nobody can turn off',say:'460 degrees and acid rain. Still nicer than Kullavik in November.'},
 {id:'g_mars',x:700,km:78e6,name:'Mars',sub:'Red, dusty, one careful rover',say:'The rover writes home: saw a hamster. Home asks it to restart.'},
 {id:'belt',x:875,km:2.5e8,name:'The asteroid belt',sub:'Rocks in every size',say:'Somebody has opened a mine. It is mostly gravel.'},
 {id:'g_jupiter',x:1060,km:6.28e8,name:'Jupiter',sub:'No floor. Please float.',say:'The storm is bigger than Earth. Hampus holds on to his hat. He has no hat.'},
 {id:'g_saturn',x:1255,km:1.28e9,name:'Saturn',sub:'A planet with an exercise wheel',say:'Rings made of ice. Hampus runs one lap, for the statistics.'},
 {id:'uranus',x:1460,km:2.72e9,name:'Uranus',sub:'Lying down on the job',say:'It rolls on its side around the sun. Hampus respects that.'},
 {id:'neptune',x:1670,km:4.35e9,name:'Neptune',sub:'Windier than Vallda Sandö',say:'Winds of 2 000 km/h. On the west coast they call that a breeze.'},
 {id:'g_pluto',x:1890,km:5.9e9,name:'Pluto',sub:'We still count it',say:'Pluto has a heart. Literally, on the front.'},
 {id:'voyager',x:2110,km:2.55e10,name:'Voyager 1',sub:'Left home in 1977',say:'It carries a golden record. Side B is now a hamster squeaking.'},
 {id:'oort',x:2350,km:7.5e11,name:'The Oort cloud',sub:'Snowballs, all the way round',say:'A trillion snowballs and nobody to throw them. Until now.'},
 {id:'proxima',x:2630,km:4.24*LY,name:'Proxima Centauri',sub:'The neighbours',say:'The closest star. He rings the doorbell and runs.'},
 {id:'sirius',x:2885,km:8.6*LY,name:'Sirius',sub:'The Dog Star',say:'The Dog Star. Hampus passes very, very quietly.'},
 {id:'trappist',x:3160,km:40.7*LY,name:'TRAPPIST-1',sub:'Seven planets, one lift',say:'Seven worlds, stacked close. Somebody down there has a barbecue.'},
 {id:'pleiades',x:3450,km:444*LY,name:'The Pleiades',sub:'Seven sisters in the bath',say:'Seven sisters. All of them look at him. None of them look away.'},
 {id:'betelgeuse',x:3735,km:548*LY,name:'Betelgeuse',sub:'May blow up. No hurry.',say:'It will explode some time in the next 100 000 years. Hampus speeds up a bit.'},
 {id:'orion',x:4030,km:1344*LY,name:'The Orion Nebula',sub:'Maternity ward for stars',say:'Stars are born here. Shhh. They have only just fallen asleep.'},
 {id:'pillars',x:4350,km:5700*LY,name:'The Pillars of Creation',sub:'Four light years of dust',say:'Pillars four light years tall. Whoever does the hoovering has given up.'},
 {id:'crab',x:4685,km:6500*LY,name:'The Crab Nebula',sub:'Exploded in 1054',say:'A star blew up here. No crabs. Hampus has checked, he likes crab.'},
 {id:'omega',x:5060,km:17000*LY,name:'Omega Centauri',sub:'Ten million suns',say:'Ten million suns in one ball. He should have packed sunscreen.'},
 {id:'lastsingan',x:5465,km:24000*LY,name:'Singan, Milky Way 1',sub:'Last shop before the black hole',say:'A Singan. Of course there is a Singan. The trolley here has a wobbly wheel too.'},
 {id:'centre',x:5900,km:26700*LY,name:'The Middle',sub:'Somebody has to keep it turning',say:'So that is who has been running all this time.',big:true},
];
const v=[19,29,41,55,70,86,102,118,135,152,168,184];
export const LAUNCHERS=[
 {id:'g_seesaw',name:'Penguin seesaw',txt:'One hamster, one plank, one penguin who skipped no meals.',up:'Bigger penguin'},
 {id:'g_rod',name:'Emperor’s fishing rod',txt:'He has fished here for 40 years. This is his best cast.',up:'Stronger line'},
 {id:'g_dish',name:'Satellite dish',txt:'Sends hamsters instead of television. Few complaints.',up:'Better signal'},
 {id:'g_rover',name:'Moon buggy spring',txt:'Found on the Moon with the keys still in it.',up:'Longer spring'},
 {id:'g_rings',name:'Saturn turntable',txt:'33 rpm is a stroll. 78 rpm is a launch.',up:'Faster record'},
 {id:'g_bow',name:'Solar bow',txt:'String made of sunlight. Do not pluck it indoors.',up:'Tighter sunlight'},
 {id:'g_dwarf',name:'Red dwarf cannon',txt:'A small star in a tube. The star is not happy about it.',up:'Angrier star'},
 {id:'g_pulsar',name:'Pulsar pinwheel',txt:'Spins 30 times a second and never apologises.',up:'More spin'},
 {id:'g_dyson',name:'Dyson ball',txt:'All the power of a sun, for one hamster. Fair.',up:'More panels'},
 {id:'g_hole',name:'Black hole slingshot',txt:'Go round once. Do not go round twice.',up:'Heavier hole'},
 {id:'g_nova',name:'Supernova in a jar',txt:'Singan jam jar, 400 g. Keep the lid on until ready.',up:'Bigger jar'},
 {id:'g_bang',name:'The Little Bang',txt:'Like the big one, but with a safety leaflet.',up:'Less leaflet'},
].map((l,i)=>({...l,v:v[i]}));
export const GLIDERS=[
 {id:'none',name:'Nothing',txt:'Fur only. The old wings melted on the way up.'},
 {id:'foil',name:'Emergency blanket',ld:2.2,vs:13,txt:'Shiny, crinkly, very dramatic.'},
 {id:'panels',name:'Borrowed solar panels',ld:2.4,vs:13,txt:'The space station has not noticed yet.'},
 {id:'ringboard',name:'Saturn ring board',ld:2.65,vs:13,txt:'Cut from the outermost ring. Nobody will miss it.'},
 {id:'cape',name:'Nebula cape',ld:2.9,vs:13,txt:'Made of gas. Looks fantastic from behind.'},
 {id:'moth',name:'Star moth wings',ld:3.2,vs:13,txt:'The moth is fine. She wanted a holiday.'},
 {id:'dark',name:'Dark matter wings',ld:3.55,vs:13,txt:'Nobody can see them. Hampus insists they are there.'},
 {id:'galaxy',name:'Galaxy wings',ld:3.9,vs:13,txt:'Two small galaxies. Dry clean only.'},
];
export const BOOSTERS=[
 {id:'none',name:'Tiny legs',a:14,T:.35,txt:'Works just as badly in space.'},
 {id:'extinguisher',name:'Fire extinguisher',a:31,T:.62,txt:'Point it the wrong way to go the right way.'},
 {id:'meatball',name:'Meatball thruster',a:34,T:.72,txt:'Fires meatballs. Cream sauce sold separately.'},
 {id:'comettail',name:'Comet tail',a:37,T:.8,txt:'Tied on with a double knot.'},
 {id:'antiburp',name:'Antimatter burp',a:41,T:.9,txt:'Excuse him.'},
 {id:'zero',name:'Zero-point engine',a:45,T:1,txt:'Runs on nothing at all. There is a lot of it out here.'},
];
export const GEAR_TXT={ball:'Bouncier landings on the Milky Way.',aero:'Less drag from all that dust.',fuel:'More booster fuel, stored in the cheeks.',sponsor:'More stardust for every throw.',magnet:'Pulls coins and seeds from further away.',luck:'More helpful things along the route.',slam:'Let go and drop hard onto bouncers for an even bigger kick.'};
export const MISSIONS=[
 {t:'dist',n:125,s:2,txt:'Reach the space station'},{t:'L_seals',n:3,s:2,txt:'Bounce on 3 seals'},{t:'coins',n:15,s:2,txt:'Grab 15 coins in one throw'},
 {t:'helpers',n:4,s:2,txt:'Use 4 bouncers in one throw'},{t:'L_aliens',n:3,s:3,txt:'Bounce on 3 aliens'},{t:'height',n:120,s:3,txt:'Climb to 2 km above the Milky Way'},
 {t:'L_smoose',n:3,s:3,txt:'Meet 3 moose in space suits'},{t:'air',n:35,s:3,txt:'Stay off the ground for 35 seconds'},{t:'slams',n:3,s:3,txt:'3 belly flops in one throw'},
 {t:'L_robots',n:5,s:4,txt:'Get hoovered up by 5 robots'},{t:'coins',n:40,s:4,txt:'Grab 40 coins in one throw'},{t:'L_whales',n:3,s:4,txt:'Ride 3 star whales'},
 {t:'streak',n:4,s:5,txt:'4 perfect throws in a row'},{t:'height',n:220,s:5,txt:'Climb to 34 km above the Milky Way'},{t:'helpers',n:9,s:5,txt:'Use 9 bouncers in one throw'},
 {t:'L_aliens',n:30,s:6,txt:'Bounce on 30 aliens'},{t:'air',n:70,s:6,txt:'Stay off the ground for 70 seconds'},{t:'coins',n:90,s:7,txt:'Grab 90 coins in one throw'},
 {t:'L_whales',n:20,s:8,txt:'Ride 20 star whales'},{t:'helpers',n:13,s:8,txt:'Use 13 bouncers in one throw'},{t:'streak',n:8,s:10,txt:'8 perfect throws in a row'},
];
export const SIGNS=[[38,'Penguin crossing'],[72,'End of planet'],[100,'Last toilet before Mars'],[185,'Keep left of the Sun'],[325,'No loud barking']];
// colours of the sky, the road and the dust hills
const b=(to,name,top,bot,far,mid,gr,gd,dirt,hill,sharp,props,kind='star')=>({to,name,top,bot,far,mid,gr,gd,dirt,hill,sharp,props,kind});
export const BIOMES=[
 b(160,'pole','#0d1a4a','#3f8fb0','#6f9fd0','#a9cfe8','#eaf6ff','#b4d4ee','#6d92c4',[1.1,.7],.5,['iceberg','igloo','iceshard','iceshard'],'sand'),
 b(470,'orbit','#070a2c','#2a4aa0','#2f4a9a','#3f63b8','#7fb4ff','#4a6fe0','#2a3a8c',[.5,.35],0,['beacon','moonrock','antenna','starflower']),
 b(790,'inner','#1a0830','#a04a3a','#7a3040','#a84a3a','#ff9a5c','#d8572e','#7a2c34',[1.2,.8],.3,['moonrock','dome','antenna','beacon']),
 b(970,'belt','#0c0a24','#5a4a78','#4a3f68','#6a5a88','#b8a8d0','#8472a6','#4a3c66',[1.8,1.2],.8,['moonrock','moonrock','beacon','crystal']),
 b(1355,'giants','#1c0a34','#c07a4a','#7a4a5a','#b0704a','#ffcf7a','#d8963c','#7a4a30',[.8,.6],0,['dome','lamp','starflower','antenna']),
 b(2000,'ice','#04142e','#2f9ab0','#2a5f8a','#3f9ab8','#9ff0ff','#4fb8d8','#1f5a86',[1.4,1],.5,['iceshard','crystal','iceberg','lamp']),
 b(2485,'void','#02020e','#2a1f5c','#1f1a48','#332a70','#9a8cff','#5f4fd0','#2a2068',[.5,.4],0,['beacon','starflower','crystal']),
 b(3025,'neighbours','#1c0418','#b03a5a','#6a1f48','#a03a58','#ff8a9a','#d84a6a','#6a1c40',[1,.8],0,['spacepalm','mushroom','dome','lamp','mushroom']),
 b(3590,'sisters','#030a30','#3f7ae0','#2a4aa8','#4a7ad8','#bfe0ff','#6fa4ff','#2a4a9c',[.9,.6],0,['starflower','crystal','lamp','spacepalm']),
 b(4180,'orion','#1a0430','#d84a9a','#6f2a80','#b04a98','#ff9ad8','#d85ab0','#6a2470',[1.3,1],0,['mushroom','starflower','spacepalm','crystal']),
 b(4520,'pillars','#04202c','#c89a4a','#2f5a5a','#6f7a4a','#ffe08a','#d0a040','#5a4a2c',[2.4,1.4],.4,['crystal','lamp','mushroom']),
 b(4875,'crab','#0a0830','#3fb088','#2a4a7a','#2f8a88','#8affc4','#3fc89a','#1f5a5c',[1.5,1.1],.6,['crystal','spacepalm','starflower','beacon']),
 b(5650,'core','#2a0c10','#ffb84a','#a0503a','#d8803a','#fff0a0','#ffb83c','#8a4a24',[.8,.7],0,['lamp','starflower','mushroom','dome']),
 b(1e9,'middle','#0a0220','#b04ad8','#4a1f7a','#8a3fc0','#ffd8ff','#d07aff','#4a1c78',[1.2,.9],.3,['crystal','lamp','starflower']),
];
export const LAYERS=[[-1e9,['satellite','astronaut','cheese','cow'],['asteroid']],[60,['ufo','comet','astronaut','cow'],['asteroid']],[150,['comet','ufo','blackhole','teapot','cow','cheese'],['asteroid']]];

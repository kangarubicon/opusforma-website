/* Opus Forma · ADU 60 anatomy viewer · 199 parts · 39 assemblies.
   Built 2026-12-24 by opus-forma-renders/anatomy/object/build-canvas.mjs.
   Anatomy kit (MIT). Draws onto a <canvas>; the SVG tree below is parsed detached and never attached. */
(function () {
"use strict";
if (window.OpusAnatomyViewer) return;
const DATA = {"turn":{"P":{"origin":[320,300],"scale":0.0196,"azimuth":45,"elevation":30},"groups":[{"name":"root","parent":-1,"kind":"free","origin":[0,0,2300],"range":null,"upright":false,"loose":true},{"name":"core","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,0,1],"travel":0,"range":[0,0],"upright":false,"loose":true},{"name":"porch.post","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[-1,0,0],"travel":900,"range":[0,900],"upright":false,"loose":true},{"name":"beams","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,0,1],"travel":1500,"range":[0,1500],"upright":false,"loose":true},{"name":"wall.S","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,1,0],"travel":2600,"range":[0,2600],"upright":false,"loose":true},{"name":"wall.P","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,1,0],"travel":2600,"range":[0,2600],"upright":false,"loose":true},{"name":"wall.N","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,-1,0],"travel":2600,"range":[0,2600],"upright":false,"loose":true},{"name":"wall.W","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[1,0,0],"travel":2600,"range":[0,2600],"upright":false,"loose":true},{"name":"wall.E","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[-1,0,0],"travel":2600,"range":[0,2600],"upright":false,"loose":true},{"name":"glaze.S","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,1,0],"travel":3300,"range":[0,3300],"upright":false,"loose":true},{"name":"glaze.P","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,1,0],"travel":3300,"range":[0,3300],"upright":false,"loose":true},{"name":"glaze.N","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,-1,0],"travel":3300,"range":[0,3300],"upright":false,"loose":true},{"name":"glaze.W","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[1,0,0],"travel":3300,"range":[0,3300],"upright":false,"loose":true},{"name":"glaze.E","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[-1,0,0],"travel":3300,"range":[0,3300],"upright":false,"loose":true},{"name":"door","parent":10,"kind":"hinge","origin":[-440,3755,0],"point":[-440,3755,0],"axis":[0,0,1],"range":[-90,0],"upright":false,"loose":true},{"name":"pod.roof","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,0,1],"travel":1300,"range":[0,1300],"upright":false,"loose":true},{"name":"pod.fit","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,0,1],"travel":900,"range":[0,900],"upright":false,"loose":true},{"name":"kit.upper","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,0,1],"travel":1400,"range":[0,1400],"upright":false,"loose":true},{"name":"kit.fridge","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,1,0],"travel":800,"range":[0,800],"upright":false,"loose":true},{"name":"kit.oven","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,-1,0],"travel":550,"range":[0,550],"upright":false,"loose":true},{"name":"kit.island","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,0,1],"travel":500,"range":[0,500],"upright":false,"loose":true},{"name":"kit.bench","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,0,1],"travel":700,"range":[0,700],"upright":false,"loose":true},{"name":"kit.cooktop","parent":21,"kind":"slide","origin":[0,0,2300],"direction":[0,0,1],"travel":300,"range":[0,300],"upright":false,"loose":true},{"name":"kit.tap","parent":21,"kind":"slide","origin":[0,0,2300],"direction":[0,0,1],"travel":400,"range":[0,400],"upright":false,"loose":true},{"name":"svc.void","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,0,1],"travel":2600,"range":[0,2600],"upright":false,"loose":true},{"name":"svc.board","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[1,0,0],"travel":350,"range":[0,350],"upright":false,"loose":true},{"name":"svc.ac.bed","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[-1,0,0],"travel":450,"range":[0,450],"upright":false,"loose":true},{"name":"svc.ac.floor","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,0,1],"travel":900,"range":[0,900],"upright":false,"loose":true},{"name":"svc.outdoor","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[1,0,0],"travel":3500,"range":[0,3500],"upright":false,"loose":true},{"name":"svc.outdoor.E","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[-1,0,0],"travel":3500,"range":[0,3500],"upright":false,"loose":true},{"name":"gutter.W","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0.9701,0,0.2425],"travel":1800,"range":[0,1800],"upright":false,"loose":true},{"name":"gutter.E","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[-0.9701,0,0.2425],"travel":1800,"range":[0,1800],"upright":false,"loose":true},{"name":"downpipe.SW","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0.7071,0.7071,0],"travel":1500,"range":[0,1500],"upright":false,"loose":true},{"name":"downpipe.NE","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[-0.7071,-0.7071,0],"travel":1500,"range":[0,1500],"upright":false,"loose":true},{"name":"trusses","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,0,1],"travel":3800,"range":[0,3800],"upright":false,"loose":true},{"name":"gable.S","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,1,0],"travel":2200,"range":[0,2200],"upright":false,"loose":true},{"name":"gable.N","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,-1,0],"travel":2200,"range":[0,2200],"upright":false,"loose":true},{"name":"roof.W","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,0,1],"travel":5800,"range":[0,5800],"upright":false,"loose":true},{"name":"roof.E","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,0,1],"travel":5800,"range":[0,5800],"upright":false,"loose":true},{"name":"ridge","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,0,1],"travel":6200,"range":[0,6200],"upright":false,"loose":true},{"name":"solar","parent":0,"kind":"slide","origin":[0,0,2300],"direction":[0,0,1],"travel":6600,"range":[0,6600],"upright":false,"loose":true}],"layers":[{"name":"live","parts":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198],"rest":[151,0,2,159,10,133,39,53,102,37,58,61,38,36,122,9,107,109,114,113,106,103,104,105,136,138,139,110,137,108,52,51,14,50,48,112,111,101,121,117,35,135,60,118,120,132,119,127,116,115,134,129,130,123,128,131,65,49,126,124,4,33,57,125,69,47,34,32,157,185,180,182,183,13,181,67,46,145,148,70,72,77,83,74,81,30,73,79,78,97,86,5,15,62,63,100,85,99,98,87,88,89,92,64,68,71,66,76,90,91,96,93,95,31,29,94,80,55,82,75,84,54,3,1,8,17,19,24,150,147,45,12,23,20,22,44,155,154,153,152,42,59,7,43,41,21,141,140,142,176,178,179,172,174,177,175,143,168,170,173,171,164,166,169,144,167,28,11,26,56,160,162,165,149,163,27,25,146,40,6,18,16,184,187,193,198,192,197,191,196,190,195,189,194,161,158,156,186,188]}],"parts":[{"name":"slab.raft","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"concrete","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3355,-4880,3355,-4880,3355,4880,-3355,4880],"s0":-200,"s1":0,"bevel":0}},{"name":"slab.top.W","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"concrete","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2905,-4880,3355,-4880,3355,4880,2905,4880],"s0":0,"s1":100,"bevel":0}},{"name":"slab.top.E","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"concrete","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3355,-4880,905,-4880,905,4880,-3355,4880],"s0":0,"s1":100,"bevel":0}},{"name":"slab.top.S","kind":"prism","group":1,"layer":0,"tone":"mid","crease":"lo","mat":"concrete","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[905,1950,2905,1950,2905,4880,905,4880],"s0":0,"s1":100,"bevel":0}},{"name":"slab.top.N","kind":"prism","group":1,"layer":0,"tone":"mid","crease":"lo","mat":"concrete","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[905,-4880,2905,-4880,2905,-2490,905,-2490],"s0":0,"s1":100,"bevel":0}},{"name":"porch.tile","kind":"prism","group":1,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3355,3745,-215,3745,-215,4880,-3355,4880],"s0":100,"s1":108,"bevel":0},"planes":[{"o":[-1785,4312.5,-2191.4],"u":[-1,0,0],"v":[0,1,0],"n":[0,0,1],"fade":[0.04,0.3]}]},{"name":"col.SW","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2815,4415,3055,4415,3055,4655,2815,4655],"s0":100,"s1":2800,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"col.S","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-215,4505,25,4505,25,4655,-215,4655],"s0":100,"s1":2800,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"col.NW","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2815,-4655,3055,-4655,3055,-4415,2815,-4415],"s0":100,"s1":2800,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"col.N","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-215,-4655,25,-4655,25,-4505,-215,-4505],"s0":100,"s1":2800,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"col.NE","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3055,-4655,-2815,-4655,-2815,-4415,-3055,-4415],"s0":100,"s1":2800,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"col.W1","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2905,1980,3055,1980,3055,2220,2905,2220],"s0":100,"s1":2800,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"col.W2","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2905,-2760,3055,-2760,3055,-2520,2905,-2520],"s0":100,"s1":2800,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"col.E1","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3055,1245,-2905,1245,-2905,1485,-3055,1485],"s0":100,"s1":2800,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"col.E2","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3055,-2025,-2905,-2025,-2905,-1785,-3055,-1785],"s0":100,"s1":2800,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"porch.post","kind":"prism","group":2,"layer":0,"crease":"lo","mat":"timber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3055,4395,-2795,4395,-2795,4655,-3055,4655],"s0":108,"s1":2800,"bevel":3,"slots":{"bevel":3,"ribs":0}},"planes":[{"o":[-2925,4655.6,-846],"u":[-1,0,0],"v":[0,0,-1],"n":[0,1,0],"fade":[0.04,0.3]},{"o":[-3055.6,4525,-846],"u":[0,-1,0],"v":[0,0,-1],"n":[-1,0,0],"fade":[0.04,0.3]}]},{"name":"beam.S","kind":"prism","group":3,"layer":0,"crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3055,4455,3055,4455,3055,4655,-3055,4655],"s0":2800,"s1":3100,"bevel":4,"slots":{"bevel":3,"ribs":0}},"planes":[{"o":[0,4655.6,650],"u":[-1,0,0],"v":[0,0,-1],"n":[0,1,0],"fade":[0.04,0.3]}]},{"name":"beam.N","kind":"prism","group":3,"layer":0,"crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3055,-4655,3055,-4655,3055,-4455,-3055,-4455],"s0":2800,"s1":3100,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"beam.W","kind":"prism","group":3,"layer":0,"crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2855,-4455,3055,-4455,3055,4455,2855,4455],"s0":2800,"s1":3100,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"beam.E","kind":"prism","group":3,"layer":0,"crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3055,-4455,-2855,-4455,-2855,4455,-3055,4455],"s0":2800,"s1":3100,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"beam.G2","kind":"prism","group":3,"layer":0,"tone":"mid","crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-170,-4455,-20,-4455,-20,4455,-170,4455],"s0":2800,"s1":3100,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"beam.B","kind":"prism","group":3,"layer":0,"crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-20,2025,2855,2025,2855,2175,-20,2175],"s0":2800,"s1":3100,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"beam.E1","kind":"prism","group":3,"layer":0,"tone":"mid","crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-20,-2715,2855,-2715,2855,-2565,-20,-2565],"s0":2800,"s1":3100,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"beam.C","kind":"prism","group":3,"layer":0,"crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2855,1290,-170,1290,-170,1440,-2855,1440],"s0":2800,"s1":3100,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"beam.D","kind":"prism","group":3,"layer":0,"crease":"lo","mat":"uhpc","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2855,-1980,-170,-1980,-170,-1830,-2855,-1830],"s0":2800,"s1":3100,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"wall.S0","kind":"prism","group":4,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2475,4505,2815,4505,2815,4655,2475,4655],"s0":100,"s1":2800,"bevel":0}},{"name":"wall.S1","kind":"prism","group":4,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[675,4505,2475,4505,2475,4655,675,4655],"s0":100,"s1":200,"bevel":0}},{"name":"wall.S2","kind":"prism","group":4,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[675,4505,2475,4505,2475,4655,675,4655],"s0":2200,"s1":2800,"bevel":0}},{"name":"wall.S3","kind":"prism","group":4,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[25,4505,675,4505,675,4655,25,4655],"s0":100,"s1":2800,"bevel":0}},{"name":"wall.P0","kind":"prism","group":5,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-435,3595,-217,3595,-217,3745,-435,3745],"s0":108,"s1":2800,"bevel":0}},{"name":"wall.P1","kind":"prism","group":5,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2905,3595,-2535,3595,-2535,3745,-2905,3745],"s0":108,"s1":2800,"bevel":0}},{"name":"wall.P2","kind":"prism","group":5,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2535,3595,-435,3595,-435,3745,-2535,3745],"s0":2700,"s1":2800,"bevel":0}},{"name":"wall.N0","kind":"prism","group":6,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2475,-4655,2815,-4655,2815,-4505,2475,-4505],"s0":100,"s1":2800,"bevel":0}},{"name":"wall.N1","kind":"prism","group":6,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[675,-4655,2475,-4655,2475,-4505,675,-4505],"s0":100,"s1":200,"bevel":0}},{"name":"wall.N2","kind":"prism","group":6,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[675,-4655,2475,-4655,2475,-4505,675,-4505],"s0":2200,"s1":2800,"bevel":0}},{"name":"wall.N3","kind":"prism","group":6,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[25,-4655,675,-4655,675,-4505,25,-4505],"s0":100,"s1":2800,"bevel":0}},{"name":"wall.N4","kind":"prism","group":6,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-805,-4655,-215,-4655,-215,-4505,-805,-4505],"s0":100,"s1":2800,"bevel":0}},{"name":"wall.N5","kind":"prism","group":6,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2005,-4655,-805,-4655,-805,-4505,-2005,-4505],"s0":100,"s1":1200,"bevel":0}},{"name":"wall.N6","kind":"prism","group":6,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2005,-4655,-805,-4655,-805,-4505,-2005,-4505],"s0":1800,"s1":2800,"bevel":0}},{"name":"wall.N7","kind":"prism","group":6,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2815,-4655,-2005,-4655,-2005,-4505,-2815,-4505],"s0":100,"s1":2800,"bevel":0}},{"name":"wall.W0","kind":"prism","group":7,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2905,2220,3055,2220,3055,4415,2905,4415],"s0":100,"s1":2800,"bevel":0}},{"name":"wall.W1","kind":"prism","group":7,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2905,1105,3055,1105,3055,1980,2905,1980],"s0":100,"s1":2800,"bevel":0}},{"name":"wall.W2","kind":"prism","group":7,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2905,505,3055,505,3055,1105,2905,1105],"s0":100,"s1":1600,"bevel":0}},{"name":"wall.W3","kind":"prism","group":7,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2905,505,3055,505,3055,1105,2905,1105],"s0":2000,"s1":2800,"bevel":0}},{"name":"wall.W4","kind":"prism","group":7,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2905,-2520,3055,-2520,3055,505,2905,505],"s0":100,"s1":2800,"bevel":0}},{"name":"wall.W5","kind":"prism","group":7,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2905,-4415,3055,-4415,3055,-2760,2905,-2760],"s0":100,"s1":2800,"bevel":0}},{"name":"wall.E0","kind":"prism","group":8,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3055,1485,-2905,1485,-2905,3745,-3055,3745],"s0":100,"s1":2800,"bevel":0}},{"name":"wall.E1","kind":"prism","group":8,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3055,45,-2905,45,-2905,1245,-3055,1245],"s0":100,"s1":2800,"bevel":0}},{"name":"wall.E2","kind":"prism","group":8,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3055,-1755,-2905,-1755,-2905,45,-3055,45],"s0":100,"s1":800,"bevel":0}},{"name":"wall.E3","kind":"prism","group":8,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3055,-1755,-2905,-1755,-2905,45,-3055,45],"s0":2000,"s1":2800,"bevel":0}},{"name":"wall.E4","kind":"prism","group":8,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3055,-1785,-2905,-1785,-2905,-1755,-3055,-1755],"s0":100,"s1":2800,"bevel":0}},{"name":"wall.E5","kind":"prism","group":8,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3055,-2055,-2905,-2055,-2905,-2025,-3055,-2025],"s0":100,"s1":2800,"bevel":0}},{"name":"wall.E6","kind":"prism","group":8,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3055,-2975,-2905,-2975,-2905,-2055,-3055,-2055],"s0":2200,"s1":2800,"bevel":0}},{"name":"wall.E7","kind":"prism","group":8,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3055,-4415,-2905,-4415,-2905,-2975,-3055,-2975],"s0":100,"s1":2800,"bevel":0}},{"name":"wall.return","kind":"prism","group":1,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-170,3595,-20,3595,-20,4505,-170,4505],"s0":100,"s1":2800,"bevel":0}},{"name":"wall.return.jamb","kind":"prism","group":1,"layer":0,"mat":"render","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-216,3595,-170,3595,-170,3745,-216,3745],"s0":108,"s1":2800,"bevel":0}},{"name":"win.W1s","kind":"prism","group":9,"layer":0,"mat":"glass","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[675,4555,2475,4555,2475,4605,675,4605],"s0":200,"s1":2200,"bevel":0},"planes":[{"o":[1575,4605.6,-1100],"u":[-1,0,0],"v":[0,0,-1],"n":[0,1,0],"fade":[0.04,0.3]}]},{"name":"win.W1n","kind":"prism","group":11,"layer":0,"mat":"glass","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[675,-4605,2475,-4605,2475,-4555,675,-4555],"s0":200,"s1":2200,"bevel":0},"planes":[{"o":[1575,-4605.6,-1100],"u":[1,0,0],"v":[0,0,-1],"n":[0,-1,0],"fade":[0.04,0.3]}]},{"name":"win.W3","kind":"prism","group":11,"layer":0,"mat":"glass","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2005,-4605,-805,-4605,-805,-4555,-2005,-4555],"s0":1200,"s1":1800,"bevel":0},"planes":[{"o":[-1405,-4605.6,-800],"u":[1,0,0],"v":[0,0,-1],"n":[0,-1,0],"fade":[0.04,0.3]}]},{"name":"win.W4","kind":"prism","group":12,"layer":0,"mat":"glass","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2955,505,3005,505,3005,1105,2955,1105],"s0":1600,"s1":2000,"bevel":0},"planes":[{"o":[3005.6,805,-500],"u":[0,1,0],"v":[0,0,-1],"n":[1,0,0],"fade":[0.04,0.3]}]},{"name":"win.W2","kind":"prism","group":13,"layer":0,"mat":"glass","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3005,-1755,-2955,-1755,-2955,45,-3005,45],"s0":800,"s1":2000,"bevel":0},"planes":[{"o":[-3005.6,-855,-900],"u":[0,-1,0],"v":[0,0,-1],"n":[-1,0,0],"fade":[0.04,0.3]}]},{"name":"door.D1","kind":"prism","group":13,"layer":0,"crease":"lo","mat":"gunmetal","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3005,-2975,-2955,-2975,-2955,-2055,-3005,-2055],"s0":100,"s1":2200,"bevel":0},"planes":[{"o":[-3005.6,-2515,-1150],"u":[0,-1,0],"v":[0,0,-1],"n":[-1,0,0],"fade":[0.04,0.3]}]},{"name":"door.D4.fixed","kind":"prism","group":10,"layer":0,"mat":"glass","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2535,3670,-1335,3670,-1335,3700,-2535,3700],"s0":108,"s1":2700,"bevel":0},"planes":[{"o":[-1935,3700.6,-896],"u":[-1,0,0],"v":[0,0,-1],"n":[0,1,0],"fade":[0.04,0.3]}]},{"name":"door.D4.leaf","kind":"prism","group":14,"layer":0,"mat":"glass","spec":{"up":0,"F":{"o":[440,-3755,0],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-1330,3715,-440,3715,-440,3755,-1330,3755],"s0":112,"s1":2695,"bevel":0},"planes":[{"o":[-445,0.6,1403.5],"u":[-1,0,0],"v":[0,0,-1],"n":[0,1,0],"fade":[0.04,0.3]},{"o":[-445,-40.6,1403.5],"u":[1,0,0],"v":[0,0,-1],"n":[0,-1,0],"fade":[0.04,0.3]}]},{"name":"part.spine.S","kind":"prism","group":1,"layer":0,"tone":"mid","mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-110,1275,-20,1275,-20,3595,-110,3595],"s0":100,"s1":2800,"bevel":0}},{"name":"part.spine.N","kind":"prism","group":1,"layer":0,"tone":"mid","mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-110,-4505,-20,-4505,-20,-1825,-110,-1825],"s0":100,"s1":2800,"bevel":0}},{"name":"part.head.B1","kind":"prism","group":1,"layer":0,"tone":"mid","mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-20,1240,925,1240,925,1330,-20,1330],"s0":2140,"s1":2800,"bevel":0}},{"name":"part.head.B2","kind":"prism","group":1,"layer":0,"tone":"mid","mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-20,-1870,925,-1870,925,-1780,-20,-1780],"s0":2140,"s1":2800,"bevel":0}},{"name":"door.D2.B1","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"timber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-15,1335,25,1335,25,2215,-15,2215],"s0":105,"s1":2130,"bevel":0},"planes":[{"o":[25.6,1775,-1182.5],"u":[0,1,0],"v":[0,0,-1],"n":[1,0,0],"fade":[0.04,0.3]}]},{"name":"door.D2.B2","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"timber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-15,-2755,25,-2755,25,-1875,-15,-1875],"s0":105,"s1":2130,"bevel":0},"planes":[{"o":[25.6,-2315,-1182.5],"u":[0,1,0],"v":[0,0,-1],"n":[1,0,0],"fade":[0.04,0.3]}]},{"name":"pod.base","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"gunmetal","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[925,-2470,2885,-2470,2885,1930,925,1930],"s0":0,"s1":75,"bevel":0}},{"name":"pod.floor.robe.S","kind":"prism","group":1,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[975,1330,2835,1330,2835,1910,975,1910],"s0":75,"s1":100,"bevel":0}},{"name":"pod.floor.robe.N","kind":"prism","group":1,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[975,-2450,2835,-2450,2835,-1870,975,-1870],"s0":75,"s1":100,"bevel":0}},{"name":"pod.floor","kind":"prism","group":1,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[975,-880,2835,-880,2835,1240,975,1240],"s0":75,"s1":100,"bevel":0},"planes":[{"o":[1905,180,-2199.4],"u":[-1,0,0],"v":[0,1,0],"n":[0,0,1],"fade":[0.04,0.3]}]},{"name":"pod.shower.base","kind":"prism","group":1,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[975,-1780,2835,-1780,2835,-880,975,-880],"s0":75,"s1":90,"bevel":0},"planes":[{"o":[1905,-1330,-2209.4],"u":[-1,0,0],"v":[0,1,0],"n":[0,0,1],"fade":[0.04,0.3]}]},{"name":"pod.wall.W","kind":"prism","group":1,"layer":0,"mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2835,-2470,2885,-2470,2885,1930,2835,1930],"s0":100,"s1":2700,"bevel":0},"planes":[{"o":[2834.4,-270,-900],"u":[0,-1,0],"v":[0,0,-1],"n":[-1,0,0],"fade":[0.04,0.3]}]},{"name":"pod.wall.Ea","kind":"prism","group":1,"layer":0,"mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[925,10,975,10,975,1930,925,1930],"s0":100,"s1":2700,"bevel":0}},{"name":"pod.wall.Eb","kind":"prism","group":1,"layer":0,"mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[925,-2470,975,-2470,975,-785,925,-785],"s0":100,"s1":2700,"bevel":0}},{"name":"pod.wall.Eh","kind":"prism","group":1,"layer":0,"mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[925,-785,975,-785,975,10,925,10],"s0":2140,"s1":2700,"bevel":0}},{"name":"pod.door.D3","kind":"prism","group":1,"layer":0,"mat":"glass","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[980,-780,1760,-780,1760,-740,980,-740],"s0":105,"s1":2130,"bevel":0},"planes":[{"o":[1370,-739.4,-1182.5],"u":[-1,0,0],"v":[0,0,-1],"n":[0,1,0],"fade":[0.04,0.3]}]},{"name":"pod.wall.Si","kind":"prism","group":1,"layer":0,"mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[975,1240,2835,1240,2835,1330,975,1330],"s0":100,"s1":2700,"bevel":0}},{"name":"pod.wall.Ni","kind":"prism","group":1,"layer":0,"mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[975,-1870,2835,-1870,2835,-1780,975,-1780],"s0":100,"s1":2700,"bevel":0}},{"name":"pod.robe.S","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"timber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[975,1910,2835,1910,2835,1930,975,1930],"s0":100,"s1":2700,"bevel":0},"planes":[{"o":[1905,1930.6,-900],"u":[-1,0,0],"v":[0,0,-1],"n":[0,1,0],"fade":[0.04,0.3]}]},{"name":"pod.robe.N","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"timber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[975,-2470,2835,-2470,2835,-2450,975,-2450],"s0":100,"s1":2700,"bevel":0},"planes":[{"o":[1905,-2470.6,-900],"u":[1,0,0],"v":[0,0,-1],"n":[0,-1,0],"fade":[0.04,0.3]}]},{"name":"pod.roof","kind":"prism","group":15,"layer":0,"crease":"lo","mat":"gunmetal","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[925,-2470,2885,-2470,2885,1930,925,1930],"s0":2700,"s1":2750,"bevel":0},"planes":[{"o":[1905,-270,450.6],"u":[-1,0,0],"v":[0,1,0],"n":[0,0,1],"fade":[0.04,0.3]}]},{"name":"pod.washer","kind":"prism","group":16,"layer":0,"crease":"lo","mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2265,-290,2835,-290,2835,310,2265,310],"s0":110,"s1":950,"bevel":8,"slots":{"bevel":3,"ribs":0}},"planes":[{"o":[2264.4,10,-1770],"u":[0,-1,0],"v":[0,0,-1],"n":[-1,0,0],"fade":[0.04,0.3]}]},{"name":"pod.vanity","kind":"prism","group":16,"layer":0,"crease":"lo","mat":"timber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2285,-860,2835,-860,2835,-310,2285,-310],"s0":350,"s1":955,"bevel":0},"planes":[{"o":[2284.4,-585,-1647.5],"u":[0,-1,0],"v":[0,0,-1],"n":[-1,0,0],"fade":[0.04,0.3]}]},{"name":"pod.vanity.side","kind":"prism","group":16,"layer":0,"crease":"lo","mat":"timber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2265,312,2835,312,2835,330,2265,330],"s0":100,"s1":955,"bevel":0}},{"name":"pod.vanity.top","kind":"prism","group":16,"layer":0,"crease":"lo","mat":"bench","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2255,-860,2835,-860,2835,330,2255,330],"s0":955,"s1":995,"bevel":0}},{"name":"pod.basin","kind":"prism","group":16,"layer":0,"crease":"lo","mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2395,-795,2735,-795,2735,-375,2395,-375],"s0":995,"s1":1100,"bevel":20,"slots":{"bevel":3,"ribs":0}}},{"name":"pod.mirror","kind":"prism","group":16,"layer":0,"crease":"lo","mat":"timber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2685,-860,2835,-860,2835,310,2685,310],"s0":1300,"s1":2000,"bevel":0},"planes":[{"o":[2684.4,-275,-650],"u":[0,-1,0],"v":[0,0,-1],"n":[-1,0,0],"fade":[0.04,0.3]}]},{"name":"pod.wc.cistern","kind":"prism","group":16,"layer":0,"crease":"lo","mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2665,595,2835,595,2835,975,2665,975],"s0":100,"s1":920,"bevel":15,"slots":{"bevel":3,"ribs":0}}},{"name":"pod.wc.pan","kind":"prism","group":16,"layer":0,"crease":"lo","mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2230,605,2665,605,2665,965,2230,965],"s0":100,"s1":520,"bevel":40,"slots":{"bevel":3,"ribs":0}}},{"name":"pod.rail","kind":"round","group":16,"layer":0,"mat":"rubber","spec":{"F":{"o":[0,1185,-1380],"a":[1,0,0],"u":[0,0,1],"v":[0,-1,0]},"s0":2135,"s1":2735,"r0":16,"r1":16,"ends":["flat","flat"]}},{"name":"pod.rail.fix0","kind":"prism","group":16,"layer":0,"crease":"lo","mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2675,1202,2695,1202,2695,1240,2675,1240],"s0":910,"s1":930,"bevel":0}},{"name":"pod.rail.fix1","kind":"prism","group":16,"layer":0,"crease":"lo","mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2175,1202,2195,1202,2195,1240,2175,1240],"s0":910,"s1":930,"bevel":0}},{"name":"pod.tissue","kind":"prism","group":16,"layer":0,"crease":"lo","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2385,1125,2505,1125,2505,1240,2385,1240],"s0":700,"s1":820,"bevel":6,"slots":{"bevel":3,"ribs":0}}},{"name":"pod.shower.screen","kind":"prism","group":16,"layer":0,"tone":"mid","mat":"glass","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2235,-876,2835,-876,2835,-866,2235,-866],"s0":100,"s1":2100,"bevel":0}},{"name":"pod.shower.riser","kind":"round","group":16,"layer":0,"crease":"lo","mat":"chrome","spec":{"F":{"o":[2795,-1330,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"s0":1100,"s1":2160,"r0":11,"r1":11,"ends":["flat","flat"]}},{"name":"pod.shower.arm","kind":"prism","group":16,"layer":0,"crease":"lo","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2519,-1340,2780,-1340,2780,-1320,2519,-1320],"s0":2140,"s1":2160,"bevel":0}},{"name":"pod.shower.rose","kind":"round","group":16,"layer":0,"crease":"lo","mat":"chrome","spec":{"F":{"o":[2519,-1330,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"s0":2110,"s1":2135,"r0":110,"r1":110,"ends":["flat","flat"]}},{"name":"kit.side.L","kind":"prism","group":1,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-143,-4505,-125,-4505,-125,-3867,-143,-3867],"s0":100,"s1":1950,"bevel":0}},{"name":"kit.side.R","kind":"prism","group":1,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2901,-4405,-2883,-4405,-2883,-3867,-2901,-3867],"s0":100,"s1":1950,"bevel":0}},{"name":"kit.kick","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2195,-4505,-143,-4505,-143,-3925,-2195,-3925],"s0":100,"s1":200,"bevel":0}},{"name":"kit.carcass","kind":"prism","group":1,"layer":0,"tone":"mid","mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2195,-4505,-143,-4505,-143,-3885,-2195,-3885],"s0":200,"s1":960,"bevel":0}},{"name":"kit.doors","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"timber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2195,-3885,-143,-3885,-143,-3867,-2195,-3867],"s0":203,"s1":957,"bevel":0},"planes":[{"o":[-1169,-3866.4,-1720],"u":[-1,0,0],"v":[0,0,-1],"n":[0,1,0],"fade":[0.04,0.3]}]},{"name":"kit.endpanel","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"timber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2215,-4505,-2195,-4505,-2195,-3867,-2215,-3867],"s0":100,"s1":960,"bevel":0}},{"name":"kit.splash","kind":"prism","group":1,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2215,-4505,-143,-4505,-143,-4493,-2215,-4493],"s0":1000,"s1":1200,"bevel":0},"planes":[{"o":[-1179,-4492.4,-1200],"u":[-1,0,0],"v":[0,0,-1],"n":[0,1,0],"fade":[0.04,0.3]}]},{"name":"kit.panel.L","kind":"prism","group":1,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-805,-4505,-143,-4505,-143,-4493,-805,-4493],"s0":1200,"s1":1950,"bevel":0}},{"name":"kit.panel.R","kind":"prism","group":1,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2810,-4505,-2005,-4505,-2005,-4493,-2810,-4493],"s0":1200,"s1":1950,"bevel":0}},{"name":"kit.panel.T","kind":"prism","group":1,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2005,-4505,-805,-4505,-805,-4493,-2005,-4493],"s0":1800,"s1":1950,"bevel":0}},{"name":"kit.uppers","kind":"prism","group":17,"layer":0,"crease":"lo","mat":"timber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2810,-4505,-143,-4505,-143,-4155,-2810,-4155],"s0":1950,"s1":2650,"bevel":0},"planes":[{"o":[-1476.5,-4154.4,0],"u":[-1,0,0],"v":[0,0,-1],"n":[0,1,0],"fade":[0.04,0.3]}]},{"name":"kit.hood","kind":"prism","group":17,"layer":0,"crease":"lo","mat":"gunmetal","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[1,0,0],"u":[0,1,0],"v":[0,0,1]},"ring":[-4105,1670,-4285,1950,-4493,1950,-4493,1670],"s0":-869,"s1":-269,"bevel":0}},{"name":"kit.fridge","kind":"prism","group":18,"layer":0,"crease":"lo","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2875,-4153,-2230,-4153,-2230,-3815,-2875,-3815],"s0":110,"s1":1880,"bevel":6,"slots":{"bevel":3,"ribs":0}},"planes":[{"o":[-2552.5,-3814.4,-1305],"u":[-1,0,0],"v":[0,0,-1],"n":[0,1,0],"fade":[0.04,0.3]}]},{"name":"kit.fridge.back","kind":"prism","group":18,"layer":0,"crease":"lo","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2813,-4405,-2230,-4405,-2230,-4153,-2813,-4153],"s0":110,"s1":1880,"bevel":0}},{"name":"kit.island.back","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"timber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-1845,-2125,-125,-2125,-125,-2105,-1845,-2105],"s0":180,"s1":960,"bevel":0}},{"name":"kit.island.fill","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"timber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-245,-2545,-125,-2545,-125,-2125,-245,-2125],"s0":180,"s1":960,"bevel":0}},{"name":"kit.island.base","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"timber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-1845,-2545,-845,-2545,-845,-2125,-1845,-2125],"s0":180,"s1":960,"bevel":0},"planes":[{"o":[-1345,-2545.6,-1730],"u":[1,0,0],"v":[0,0,-1],"n":[0,-1,0],"fade":[0.04,0.3]}]},{"name":"kit.island.plinth","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"timber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-845,-2545,-245,-2545,-245,-2125,-845,-2125],"s0":180,"s1":350,"bevel":0}},{"name":"kit.oven.body","kind":"prism","group":19,"layer":0,"crease":"lo","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-830,-2545,-260,-2545,-260,-2135,-830,-2135],"s0":355,"s1":950,"bevel":0}},{"name":"kit.oven.door","kind":"prism","group":19,"layer":0,"crease":"lo","mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-842,-2565,-248,-2565,-248,-2545,-842,-2545],"s0":355,"s1":950,"bevel":3,"slots":{"bevel":3,"ribs":0}},"planes":[{"o":[-545,-2565.6,-1647.5],"u":[1,0,0],"v":[0,0,-1],"n":[0,-1,0],"fade":[0.04,0.3]}]},{"name":"kit.island.kick","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-1845,-2505,-125,-2505,-125,-2145,-1845,-2145],"s0":100,"s1":180,"bevel":0}},{"name":"kit.island.end","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"bench","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-1885,-2565,-1845,-2565,-1845,-1825,-1885,-1825],"s0":100,"s1":960,"bevel":0}},{"name":"kit.island.top","kind":"prism","group":20,"layer":0,"crease":"lo","mat":"bench","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-1885,-2565,-125,-2565,-125,-1825,-1885,-1825],"s0":960,"s1":1000,"bevel":3,"slots":{"bevel":3,"ribs":0}}},{"name":"kit.stool0.seat","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-1095,-1765,-695,-1765,-695,-1365,-1095,-1365],"s0":720,"s1":770,"bevel":8,"slots":{"bevel":3,"ribs":0}}},{"name":"kit.stool0.back","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-1085,-1365,-705,-1365,-705,-1335,-1085,-1335],"s0":720,"s1":1020,"bevel":6,"slots":{"bevel":3,"ribs":0}}},{"name":"kit.stool0.leg0","kind":"prism","group":1,"layer":0,"mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-737,-1407,-713,-1407,-713,-1383,-737,-1383],"s0":100,"s1":720,"bevel":0}},{"name":"kit.stool0.leg1","kind":"prism","group":1,"layer":0,"mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-1077,-1407,-1053,-1407,-1053,-1383,-1077,-1383],"s0":100,"s1":720,"bevel":0}},{"name":"kit.stool0.leg2","kind":"prism","group":1,"layer":0,"mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-737,-1747,-713,-1747,-713,-1723,-737,-1723],"s0":100,"s1":720,"bevel":0}},{"name":"kit.stool0.leg3","kind":"prism","group":1,"layer":0,"mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-1077,-1747,-1053,-1747,-1053,-1723,-1077,-1723],"s0":100,"s1":720,"bevel":0}},{"name":"kit.stool1.seat","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-1675,-1765,-1275,-1765,-1275,-1365,-1675,-1365],"s0":720,"s1":770,"bevel":8,"slots":{"bevel":3,"ribs":0}}},{"name":"kit.stool1.back","kind":"prism","group":1,"layer":0,"crease":"lo","mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-1665,-1365,-1285,-1365,-1285,-1335,-1665,-1335],"s0":720,"s1":1020,"bevel":6,"slots":{"bevel":3,"ribs":0}}},{"name":"kit.stool1.leg0","kind":"prism","group":1,"layer":0,"mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-1317,-1407,-1293,-1407,-1293,-1383,-1317,-1383],"s0":100,"s1":720,"bevel":0}},{"name":"kit.stool1.leg1","kind":"prism","group":1,"layer":0,"mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-1657,-1407,-1633,-1407,-1633,-1383,-1657,-1383],"s0":100,"s1":720,"bevel":0}},{"name":"kit.stool1.leg2","kind":"prism","group":1,"layer":0,"mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-1317,-1747,-1293,-1747,-1293,-1723,-1317,-1723],"s0":100,"s1":720,"bevel":0}},{"name":"kit.stool1.leg3","kind":"prism","group":1,"layer":0,"mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-1657,-1747,-1633,-1747,-1633,-1723,-1657,-1723],"s0":100,"s1":720,"bevel":0}},{"name":"kit.bench","kind":"prism","group":21,"layer":0,"crease":"lo","mat":"bench","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2215,-4493,-143,-4493,-143,-3855,-2215,-3855],"s0":960,"s1":1000,"bevel":3,"slots":{"bevel":3,"ribs":0}},"planes":[{"o":[-1179,-4174,-1299.4],"u":[-1,0,0],"v":[0,1,0],"n":[0,0,1],"fade":[0.04,0.3]},{"o":[-1179,-3854.4,-1320],"u":[-1,0,0],"v":[0,0,-1],"n":[0,1,0],"fade":[0.04,0.3]}]},{"name":"kit.cooktop","kind":"prism","group":22,"layer":0,"crease":"lo","mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-713,-4440,-425,-4440,-425,-3920,-713,-3920],"s0":1000,"s1":1006,"bevel":2,"slots":{"bevel":3,"ribs":0}},"planes":[{"o":[-569,-4180,-1293.4],"u":[-1,0,0],"v":[0,1,0],"n":[0,0,1],"fade":[0.04,0.3]}]},{"name":"kit.tap.post","kind":"round","group":23,"layer":0,"crease":"lo","mat":"rubber","spec":{"F":{"o":[-1405,-4435,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"s0":1000,"s1":1295,"r0":17,"r1":17,"ends":["flat","flat"]}},{"name":"kit.tap.spout","kind":"prism","group":23,"layer":0,"crease":"lo","mat":"rubber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-1418,-4465,-1392,-4465,-1392,-4205,-1418,-4205],"s0":1295,"s1":1322,"bevel":5,"slots":{"bevel":3,"ribs":0}}},{"name":"svc.cold","kind":"round","group":24,"layer":0,"mat":"copper","spec":{"F":{"o":[855,0,835],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"s0":-4255,"s1":4255,"r0":16,"r1":16,"ends":["flat","flat"]}},{"name":"svc.hot","kind":"round","group":24,"layer":0,"mat":"copper","spec":{"F":{"o":[755,0,835],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"s0":-4255,"s1":4255,"r0":16,"r1":16,"ends":["flat","flat"]}},{"name":"svc.refrig","kind":"round","group":24,"layer":0,"mat":"steel","spec":{"F":{"o":[2155,0,835],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"s0":-4055,"s1":4055,"r0":12,"r1":12,"ends":["flat","flat"]}},{"name":"svc.conduit","kind":"round","group":24,"layer":0,"mat":"signal","spec":{"F":{"o":[0,-145,876],"a":[1,0,0],"u":[0,0,1],"v":[0,-1,0]},"s0":-2755,"s1":2755,"r0":11,"r1":11,"ends":["flat","flat"]}},{"name":"svc.conduit2","kind":"round","group":24,"layer":0,"mat":"signal","spec":{"F":{"o":[0,3055,876],"a":[1,0,0],"u":[0,0,1],"v":[0,-1,0]},"s0":-2755,"s1":2755,"r0":11,"r1":11,"ends":["flat","flat"]}},{"name":"svc.board","kind":"prism","group":25,"layer":0,"crease":"lo","mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-2905,2355,-2805,2355,-2805,2955,-2905,2955],"s0":1300,"s1":2000,"bevel":6,"slots":{"bevel":3,"ribs":0}},"planes":[{"o":[-2804.4,2655,-650],"u":[0,1,0],"v":[0,0,-1],"n":[1,0,0],"fade":[0.04,0.3]}]},{"name":"svc.ac.B1","kind":"prism","group":26,"layer":0,"crease":"lo","mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2685,3435,2905,3435,2905,4235,2685,4235],"s0":2220,"s1":2520,"bevel":25,"slots":{"bevel":3,"ribs":0}},"planes":[{"o":[2684.4,3835,70],"u":[0,-1,0],"v":[0,0,-1],"n":[-1,0,0],"fade":[0.04,0.3]}]},{"name":"svc.ac.B2","kind":"prism","group":26,"layer":0,"crease":"lo","mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[2685,-4405,2905,-4405,2905,-3605,2685,-3605],"s0":2220,"s1":2520,"bevel":25,"slots":{"bevel":3,"ribs":0}},"planes":[{"o":[2684.4,-4005,70],"u":[0,-1,0],"v":[0,0,-1],"n":[-1,0,0],"fade":[0.04,0.3]}]},{"name":"svc.ac.floor","kind":"round","group":27,"layer":0,"crease":"lo","mat":"porcelain","spec":{"F":{"o":[-2645,3355,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"s0":100,"s1":1880,"r0":190,"r1":190,"ends":["flat","flat"]},"details":{"seams":[180,1500,1640]}},{"name":"svc.odu.B1","kind":"prism","group":28,"layer":0,"crease":"lo","mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[3475,3435,3805,3435,3805,4235,3475,4235],"s0":-200,"s1":420,"bevel":12,"slots":{"bevel":3,"ribs":0}},"planes":[{"o":[3805.6,3835,-2190],"u":[0,1,0],"v":[0,0,-1],"n":[1,0,0],"fade":[0.04,0.3]}]},{"name":"svc.odu.B2","kind":"prism","group":28,"layer":0,"crease":"lo","mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[3475,-4445,3805,-4445,3805,-3645,3475,-3645],"s0":-200,"s1":420,"bevel":12,"slots":{"bevel":3,"ribs":0}},"planes":[{"o":[3805.6,-4045,-2190],"u":[0,1,0],"v":[0,0,-1],"n":[1,0,0],"fade":[0.04,0.3]}]},{"name":"svc.odu.L","kind":"prism","group":29,"layer":0,"crease":"lo","mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3805,2655,-3475,2655,-3475,3455,-3805,3455],"s0":-200,"s1":420,"bevel":12,"slots":{"bevel":3,"ribs":0}},"planes":[{"o":[-3805.6,3055,-2190],"u":[0,-1,0],"v":[0,0,-1],"n":[-1,0,0],"fade":[0.04,0.3]}]},{"name":"svc.hws","kind":"prism","group":28,"layer":0,"crease":"lo","mat":"porcelain","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[3067,-840,3317,-840,3317,-490,3067,-490],"s0":800,"s1":1450,"bevel":12,"slots":{"bevel":3,"ribs":0}},"planes":[{"o":[3317.6,-665,-1175],"u":[0,1,0],"v":[0,0,-1],"n":[1,0,0],"fade":[0.04,0.3]}]},{"name":"svc.hws.pipe0","kind":"round","group":28,"layer":0,"crease":"lo","mat":"copper","spec":{"F":{"o":[3185,-565,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"s0":100,"s1":800,"r0":13,"r1":13,"ends":["flat","flat"]}},{"name":"svc.hws.pipe1","kind":"round","group":28,"layer":0,"crease":"lo","mat":"steel","spec":{"F":{"o":[3185,-665,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"s0":100,"s1":800,"r0":13,"r1":13,"ends":["flat","flat"]}},{"name":"svc.hws.pipe2","kind":"round","group":28,"layer":0,"crease":"lo","mat":"copper","spec":{"F":{"o":[3185,-765,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"s0":100,"s1":800,"r0":13,"r1":13,"ends":["flat","flat"]}},{"name":"gutter.W","kind":"prism","group":30,"layer":0,"crease":"lo","mat":"gunmetal","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[3055,-4905,3305,-4905,3305,4905,3055,4905],"s0":2950,"s1":3090,"bevel":0}},{"name":"gutter.E","kind":"prism","group":31,"layer":0,"crease":"lo","mat":"gunmetal","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3305,-4905,-3055,-4905,-3055,4905,-3305,4905],"s0":2950,"s1":3090,"bevel":0}},{"name":"downpipe.SW","kind":"prism","group":32,"layer":0,"crease":"lo","mat":"gunmetal","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[3115,4695,3295,4695,3295,4875,3115,4875],"s0":100,"s1":2950,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"downpipe.NE","kind":"prism","group":33,"layer":0,"crease":"lo","mat":"gunmetal","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-3295,-4875,-3115,-4875,-3115,-4695,-3295,-4695],"s0":100,"s1":2950,"bevel":4,"slots":{"bevel":3,"ribs":0}}},{"name":"truss0.bottom","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3200,2905,3200,-2905,3250,-2905,3250,2905],"s0":4530,"s1":4580,"bevel":0}},{"name":"truss0.topW","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3262.3,2755,4615,0,4695,0,3342.3,2755],"s0":4530,"s1":4580,"bevel":0}},{"name":"truss0.topE","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[4615,0,3262.3,-2755,3342.3,-2755,4695,0],"s0":4530,"s1":4580,"bevel":0}},{"name":"truss0.king","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3250,20,3250,-20,4590.18,-20,4590.18,20],"s0":4530,"s1":4580,"bevel":0}},{"name":"truss1.bottom","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3200,2905,3200,-2905,3250,-2905,3250,2905],"s0":2710,"s1":2760,"bevel":0}},{"name":"truss1.topW","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3262.3,2755,4615,0,4695,0,3342.3,2755],"s0":2710,"s1":2760,"bevel":0}},{"name":"truss1.topE","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[4615,0,3262.3,-2755,3342.3,-2755,4695,0],"s0":2710,"s1":2760,"bevel":0}},{"name":"truss1.king","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3250,20,3250,-20,4590.18,-20,4590.18,20],"s0":2710,"s1":2760,"bevel":0}},{"name":"truss2.bottom","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3200,2905,3200,-2905,3250,-2905,3250,2905],"s0":890,"s1":940,"bevel":0}},{"name":"truss2.topW","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3262.3,2755,4615,0,4695,0,3342.3,2755],"s0":890,"s1":940,"bevel":0}},{"name":"truss2.topE","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[4615,0,3262.3,-2755,3342.3,-2755,4695,0],"s0":890,"s1":940,"bevel":0}},{"name":"truss2.king","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3250,20,3250,-20,4590.18,-20,4590.18,20],"s0":890,"s1":940,"bevel":0}},{"name":"truss3.bottom","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3200,2905,3200,-2905,3250,-2905,3250,2905],"s0":-940,"s1":-890,"bevel":0}},{"name":"truss3.topW","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3262.3,2755,4615,0,4695,0,3342.3,2755],"s0":-940,"s1":-890,"bevel":0}},{"name":"truss3.topE","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[4615,0,3262.3,-2755,3342.3,-2755,4695,0],"s0":-940,"s1":-890,"bevel":0}},{"name":"truss3.king","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3250,20,3250,-20,4590.18,-20,4590.18,20],"s0":-940,"s1":-890,"bevel":0}},{"name":"truss4.bottom","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3200,2905,3200,-2905,3250,-2905,3250,2905],"s0":-2760,"s1":-2710,"bevel":0}},{"name":"truss4.topW","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3262.3,2755,4615,0,4695,0,3342.3,2755],"s0":-2760,"s1":-2710,"bevel":0}},{"name":"truss4.topE","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[4615,0,3262.3,-2755,3342.3,-2755,4695,0],"s0":-2760,"s1":-2710,"bevel":0}},{"name":"truss4.king","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3250,20,3250,-20,4590.18,-20,4590.18,20],"s0":-2760,"s1":-2710,"bevel":0}},{"name":"truss5.bottom","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3200,2905,3200,-2905,3250,-2905,3250,2905],"s0":-4580,"s1":-4530,"bevel":0}},{"name":"truss5.topW","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3262.3,2755,4615,0,4695,0,3342.3,2755],"s0":-4580,"s1":-4530,"bevel":0}},{"name":"truss5.topE","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[4615,0,3262.3,-2755,3342.3,-2755,4695,0],"s0":-4580,"s1":-4530,"bevel":0}},{"name":"truss5.king","kind":"prism","group":34,"layer":0,"tone":"mid","mat":"steel","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3250,20,3250,-20,4590.18,-20,4590.18,20],"s0":-4580,"s1":-4530,"bevel":0}},{"name":"gable.S","kind":"prism","group":35,"layer":0,"crease":"lo","mat":"timber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3100,3055,3100,-3055,3200,-3055,4700,0,3200,3055],"s0":4655,"s1":4695,"bevel":0},"planes":[{"o":[0,4695.6,800],"u":[-1,0,0],"v":[0,0,-1],"n":[0,1,0],"fade":[0.04,0.3]}]},{"name":"gable.N","kind":"prism","group":36,"layer":0,"crease":"lo","mat":"timber","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3100,3055,3100,-3055,3200,-3055,4700,0,3200,3055],"s0":-4695,"s1":-4655,"bevel":0},"planes":[{"o":[0,-4695.6,800],"u":[1,0,0],"v":[0,0,-1],"n":[0,-1,0],"fade":[0.04,0.3]}]},{"name":"roof.W","kind":"prism","group":37,"layer":0,"mat":"gunmetal","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3101.8,3255,4700,0,4772.412,0,3174.213,3255],"s0":-4905,"s1":4905,"bevel":0},"planes":[{"o":[1627.764,0,1673.851],"u":[0,-1,0],"v":[0.898,0,-0.441],"n":[0.441,0,0.898],"fade":[0.04,0.3]}]},{"name":"roof.E","kind":"prism","group":38,"layer":0,"mat":"gunmetal","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[4700,0,3101.8,-3255,3174.213,-3255,4772.412,0],"s0":-4905,"s1":4905,"bevel":0},"planes":[{"o":[-1627.764,0,1673.851],"u":[0,1,0],"v":[-0.898,0,-0.441],"n":[-0.441,0,0.898],"fade":[0.04,0.3]}]},{"name":"ridge.cap","kind":"prism","group":39,"layer":0,"crease":"lo","mat":"gunmetal","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,0,1],"u":[1,0,0],"v":[0,1,0]},"ring":[-80,-4905,80,-4905,80,4905,-80,4905],"s0":4784.412,"s1":4842.412,"bevel":6,"slots":{"bevel":3,"ribs":0}}},{"name":"pv.00","kind":"prism","group":40,"layer":0,"mat":"solar","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3457.82,-2892.934,3957.617,-1875.015,3926.2,-1859.589,3426.403,-2877.508],"s0":2623,"s1":4345,"bevel":0},"planes":[{"o":[-2384.239,3484,1408.257],"u":[0,-1,0],"v":[-0.898,0,-0.441],"n":[-0.441,0,0.898],"fade":[0.04,0.3]}]},{"name":"pv.01","kind":"prism","group":40,"layer":0,"mat":"solar","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3457.82,-2892.934,3957.617,-1875.015,3926.2,-1859.589,3426.403,-2877.508],"s0":881,"s1":2603,"bevel":0},"planes":[{"o":[-2384.239,1742,1408.257],"u":[0,-1,0],"v":[-0.898,0,-0.441],"n":[-0.441,0,0.898],"fade":[0.04,0.3]}]},{"name":"pv.02","kind":"prism","group":40,"layer":0,"mat":"solar","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3457.82,-2892.934,3957.617,-1875.015,3926.2,-1859.589,3426.403,-2877.508],"s0":-861,"s1":861,"bevel":0},"planes":[{"o":[-2384.239,0,1408.257],"u":[0,-1,0],"v":[-0.898,0,-0.441],"n":[-0.441,0,0.898],"fade":[0.04,0.3]}]},{"name":"pv.03","kind":"prism","group":40,"layer":0,"mat":"solar","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3457.82,-2892.934,3957.617,-1875.015,3926.2,-1859.589,3426.403,-2877.508],"s0":-2603,"s1":-881,"bevel":0},"planes":[{"o":[-2384.239,-1742,1408.257],"u":[0,-1,0],"v":[-0.898,0,-0.441],"n":[-0.441,0,0.898],"fade":[0.04,0.3]}]},{"name":"pv.04","kind":"prism","group":40,"layer":0,"mat":"solar","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3457.82,-2892.934,3957.617,-1875.015,3926.2,-1859.589,3426.403,-2877.508],"s0":-4345,"s1":-2623,"bevel":0},"planes":[{"o":[-2384.239,-3484,1408.257],"u":[0,-1,0],"v":[-0.898,0,-0.441],"n":[-0.441,0,0.898],"fade":[0.04,0.3]}]},{"name":"pv.10","kind":"prism","group":40,"layer":0,"mat":"solar","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3966.432,-1857.062,4466.228,-839.143,4434.811,-823.717,3935.014,-1841.636],"s0":2623,"s1":4345,"bevel":0},"planes":[{"o":[-1348.367,3484,1916.868],"u":[0,-1,0],"v":[-0.898,0,-0.441],"n":[-0.441,0,0.898],"fade":[0.04,0.3]}]},{"name":"pv.11","kind":"prism","group":40,"layer":0,"mat":"solar","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3966.432,-1857.062,4466.228,-839.143,4434.811,-823.717,3935.014,-1841.636],"s0":881,"s1":2603,"bevel":0},"planes":[{"o":[-1348.367,1742,1916.868],"u":[0,-1,0],"v":[-0.898,0,-0.441],"n":[-0.441,0,0.898],"fade":[0.04,0.3]}]},{"name":"pv.12","kind":"prism","group":40,"layer":0,"mat":"solar","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3966.432,-1857.062,4466.228,-839.143,4434.811,-823.717,3935.014,-1841.636],"s0":-861,"s1":861,"bevel":0},"planes":[{"o":[-1348.367,0,1916.868],"u":[0,-1,0],"v":[-0.898,0,-0.441],"n":[-0.441,0,0.898],"fade":[0.04,0.3]}]},{"name":"pv.13","kind":"prism","group":40,"layer":0,"mat":"solar","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3966.432,-1857.062,4466.228,-839.143,4434.811,-823.717,3935.014,-1841.636],"s0":-2603,"s1":-881,"bevel":0},"planes":[{"o":[-1348.367,-1742,1916.868],"u":[0,-1,0],"v":[-0.898,0,-0.441],"n":[-0.441,0,0.898],"fade":[0.04,0.3]}]},{"name":"pv.14","kind":"prism","group":40,"layer":0,"mat":"solar","spec":{"up":0,"F":{"o":[0,0,-2300],"a":[0,1,0],"u":[0,0,1],"v":[1,0,0]},"ring":[3966.432,-1857.062,4466.228,-839.143,4434.811,-823.717,3935.014,-1841.636],"s0":-4345,"s1":-2623,"bevel":0},"planes":[{"o":[-1348.367,-3484,1916.868],"u":[0,-1,0],"v":[-0.898,0,-0.441],"n":[-0.441,0,0.898],"fade":[0.04,0.3]}]}],"routes":[],"planes":{"live":"AAAAAYAAgAAAAAACgACAAAAAAAOAAIAAAAAABIAAgAAAAAAFgACAAAAAAAaAAIAAAAAAB4AAgAAAAAAIgACAAAAAAAmAAIAAAAAACoAAgAAAAAALgACAAAAAAAyAAIAAAAAADYAAgAAAAAAOgACAAAAAADaAAIAAAAAAN4AAgAAAAABAgACAAAAAAEGAAIAAAAAAQoAAgAAAAABDgACAAAAAAESAAIAAAAAARYAAgAAAAABGgACAAAAAAEeAAIAAAAAASIAAgAAAAABJgACAAAAAAEqAAIAAAAAAS4AAgAAAAABMgACAAAAAAE2AAIAAAAAAToAAgAAAAABPgACAAAAAAFCAAIAAAAAAUYAAgAAAAABSgACAAAAAAFOAAIAAAAAAZYAAgAAAAABmgACAAAAAAGeAAIAAAAAAaIAAgAAAAABpgACAAAAAAGqAAIAAAAAAa4AAgAAAAABsgACAAAAAAG2AAIAAAAAAboAAgAAAAABzgACAAAAAAHSAAIAAAAAAdYAAgAAAAAB2gACAAAAAAHmAAIAAAAAAeoAAgAAAAAB8gACAAAAAAH2AAIAAAAAAfoAAgAAAAAB/gACAAAAAAICAAIAAAAAAgYAAgAAAAACCgACAAAAAAIOAAIAAAAAAhIAAgAAAAACFgACAAAAAAIaAAIAAAAAAh4AAgAAAAQACAACAAAABAAMAAIAAAAEABAAAgAAAAQAFAACAAAABAAaAAIAAAAEABwAAgAAAAQAIgACAAAABAAkAAIAAAAEAC4AAgAAAAQAMgACAAAABADYAAIAAAAEANwBigAAAAQBAAACAAAABAEEAAIAAAAEAQkEGgAkAAQBDQQOABAABAEQAQYAAAAEARQBBgAAAAQBGAACAAAABAEcAAIAAAAEASAAAgAAAAQBJAACAAAABAEoAAIAAAAEASwAAgAAAAQBMAACAAAABAE0AAIAAAAEATkHXf/sAAQBPAIOAAAABAFAAAIAAAAEAUQAAgAAAAQBSAACAAAABAFMAAIAAAAEAZQAAgAAAAQBpBC+AAAABAHMDPoAAAAEAdAM+gAAAAQB1AqKAAAABAHYDH4AAAAEAeQAAgAAAAQB8Et+ABgABAH0S0n/5AAEAfgAAgAAAAQB/AACAAAABAIAAAIAAAAEAgQAAgAAAAQCCEJ1/8gABAIMQhIACAAEAhAAAgAAAAQCFAACAAAABAIYAAIAAAAEAhwAAgAAAAgAD//+AAAACAAT//4AAAAIABYAAgAAAAgAG//+AAAACAAeAAIAAAAIACP//gAAAAgAJgACAAAACAAqAAIAAAAIAC///gAAAAgAM//+AAAACAA2AAIAAAAIADoAAgAAAAgA2gACAAAACADeAAIAAAAIAQIAAgAAAAgBBgACAAAACAEKAAIAAAAIAQ4AAgAAAAgBEgACAAAACAEWAAIAAAAIARv//gAAAAgBH//+AAAACAEj//4AAAAIASf//gAAAAgBK//+AAAACAEv//4AAAAIATP//gAAAAgBN//+AAAACAE6BRIAAAAIAT/f8gAAAAgBQ//+AAAACAFH//4AAAAIAUv//gAAAAgBT//+AAAACAGWAAIAAAAIAZoAAgAAAAgBngACAAAACAGiAAIAAAAIAaYAAgAAAAgBqgACAAAACAGuAAIAAAAIAbIAAgAAAAgBtgACAAAACAG6AAIAAAAIAc4AAgAAAAgB0gACAAAACAHWAAIAAAAIAdoAAgAAAAgB5gACAAAACAHqAAIAAAAIAfIAAgAAAAgB9gACAAAACAH6AAIAAAAIAf4AAgAAAAgCAgACAAAACAIGAAIAAAAIAgoAAgAAAAgCDgACAAAACAISAAIAAAAIAhYAAgAAAAgCGgACAAAACAIeAAIAAAAMABoAAgAAAAwAHAACAAAADAAuAAIAAAAMANgAAgAAAAwA3AOSAAAADAEAAAIAAAAMARADDgAAAAwBGgAAAAAADAEeAAAAAAAMAS4AAAAAAAwBMgAAAAAADAFCAAAAAAAMAUoAAAAAABAAIgACAAAAEAAkAAIAAAAQADIAAgAAABABBAACAAAAEAEUAw4AAAAQARoAA//8ABABIgAD//wAEAEqAAP//AAQAS4AA//8ABABNgAD//wAEAFGAAP//AAQAU4AA//8ABABlAACAAAAFAAf//4AAAAUANv//gAAABQA3gACAAAAFAEC0tDS1AAYAC4AAAAAABgBSgAAAAAAHADZ//wAAAAcAN4AAAAAABwBAgAAAAAAIAAyAAP//AAgAUYAA//8ACABTgAD//wAJAEGAAP//AAkARYAA//8ACQBTqLzXQgAJAGWAAP//AAkAZ4AA//8ACQBogAD//wAJAGmAAP//AAkAa4AA//8ACQBsgAD//wAJAG4AAIAAAAoADoAA//8ACgBB//+AAAAKAGaAAP//AAoAZ///gAAACgBo//+AAAAKAGnFArr6AAoAav//gAAACgBr//+AAAAKAG3//4AAAAoAbv//gAAACwBAAACAAAALAEZDXhryAAsAR0AAQAAACwBJdPALEAALAEtbbSSSAAsATAM7fMQACwBQc44McgALAFI1VUqqAAwAQQAAgAAADABGQ17lDQAMAEhAAL//AAwASnOD9RIADABLW23bbQAMAE0DO4M7AAwAUXOO840ADABTNVW1VQANAED//4AAAA4AQf//gAAADgBmgEcARwAOAHP2+nb6AA4AdfUBdQIADgB6//+AAAAQABKAAAAAABAAE4AAAAAAEAAUgAAAAAAQABWAAAAAABAAF4AAAAAAEQASgAD//wARABOAAP//ABEAFIAA//8AEQAWgAD//wARABiAAP//ABIAEwAAgAAAEgAUAACAAAASABUAAIAAABIAFgAAgAAAEgAXAACAAAASABgAAIAAABMAFP//gAAAEwAV//+AAAATABb//4AAABMAF///gAAAEwAY//+AAAAUABX//4AAABQAFv//gAAAFAAXAACAAAAUABgAAIAAABkAGgAAgAAAGQAbAACAAAAZABwAAIAAABoAHAAAgAAAGwAcAACAAAAdAB4AAIAAAB0AHwAAgAAAHgAf//+AAAAgACEAAIAAACAAIgAAgAAAIAAjAACAAAAhACMAAIAAACIAIwAAgAAAIgAkAACAAAAjACQAAIAAACMAJQAAgAAAIwAmAACAAAAjACcAAIAAACQAJQAAgAAAJAAmAACAAAAkACcAAIAAACUAJwAAgAAAJgAnAACAAAAoACmAAAAAACkAKoAAAAAAKQArgAAAAAApACyAAAAAACoALIAAAAAAKwAsgAAAAAAsAC2AAAAAAC4AL4AAAAAALwAwgAAAAAAvADGAAAAAAC8AMoAAAAAALwAzgAAAAAAwADGAAIAAADAAMoAAAAAAMAAzgAAAAAAxADKAAAAAADEAM4AAAAAAMgAzgAAAAAAyADSAAAAAADIANYAAAAAAMwA0gAAAAAAzADWAAAAAADQANYAAAAAANgA3AACAAAA2AECAAAAAADYARICCAIMANgBSr+Ev4QA3AED//4AAADcARIzpDO4ANwBMss8yyQA3AFK0JjQrADwAPYAAAAAAQABC//+AAABAAET//4AAAEAARv/wfJgAQABH//+AAABAAEv//4AAAEAATP//gAAAQABQ//+AAABAAFL//4AAAEEAQ///gAAAQQBF//+AAABBAEb/8INNAEEASP//gAAAQQBL//+AAABBAE3//4AAAEEAT76VwWgAQQBR//+AAABBAFP//4AAAEEAZQAAgAAAQQBnAACAAABBAGgAAIAAAEEAaQAAgAAAQQBrAACAAABBAGwAAIAAAEEAbgAAgAAAQQBzAACAAABBAHQAAIAAAEEAdQAAgAAAQQB2AACAAABBAHkAAIAAAEEAegAAgAAAQQB8C/WL9ABBAH03z7fSAEEAfjRntGcAQQCADqmOqQBBAIEJx4nHAEEAhgfrh+oAQgBE1Vz//wBCAEv//4AAAEIATP//gAAAQgBQ//+AAABCAFKKNvXTAEMARdVcAAAAQwBL//+AAABDAE3//4AAAEMAUf//gAAAQwBTiiQKHQBEAEb/8XvXAEQAS///gAAARABM//+AAABEAFD/XH9cAEQAUv//gAAARQBG/+2ENwBFAEv//4AAAEUATf//gAAARQBPu6DEXgBFAFH/XICjAEUAU///gAAARQBldHgLhwBFAGlyyw04AEUAcwAAgAAARQB0AACAAABFAHUAAIAAAEUAdgAAgAAARQB5AACAAABFAHwR2JHZAEUAfTZutmgARQB+M2CzXwBFAIAT2pPVAEUAgQ4IjgwARgBHgACAAABGAEiAAIAAAEYASYAAgAAARgBKgACAAABGAEuAAIAAAEYATIAAgAAARgBNgACAAABGAE6AAIAAAEYAT4AAgAAARgBQgACAAABGAFGAAIAAAEYAUoAAgAAARgBTgACAAABHAEmAAAAAAEcAS4AAgAAARwBMgACAAABHAFCAAGX5AEcAUoAAl9AASABJgAD//wBIAEqAAP//AEgAS4AAgAAASABNgACAAABIAE+AAP9cAEgAUYAAmgYASABTgABoLwBJAEqAAAAAAEkAS4AAgAAASQBMgACAAABJAE2AAIAAAEkAT4AAgAAASQBQgAC6gQBJAFGAAAAAAEkAUoAA//8ASQBTgAAAAABKAEuAAIAAAEoATYAAgAAASgBPgADvTwBKAFGAAIAAAEoAU4AAAeQASwBMAACAAABLAE0AAIAAAEsATgAAgAAASwBPAACAAABLAFAAAIAAAEsAUQAAgAAASwBSAACAAABLAFMAAIAAAEwATYAAAAAATABOgAAAAABMAE+A4wDkAEwAUP//gAAATABRgAAAAABMAFL//4AAAE0AToAA//8ATQBPwAS/+gBNAFCAAP//AE0AUf//gAAATQBT//+AAABNAHMAAIAAAE0AdAAAgAAATQB5AACAAABOAE///9VcAE4AUYAAAAAATwBQgAD//wBPAFGAAAAAAE8AU4AAAAAAUABRgAAAAABQAFKAAP//AFEAU4AAAAAAVQBWgAAAAABVAFeAAP//AFUAWIAAgAAAVQBZgAMsWgBVAFqAAIAAAFUAW4AA//8AVQBcgAD//wBVAGGAAAAAAFYAV4AA//8AVgBYgACAAABWAFmAAIAAAFYAWoAAgAAAVgBhgAAAAABXAFiAAIAAAFcAW4AA//8AVwBcgAD//wBXAGGAAAAAAFgAWYAAgAAAWABagACAAABYAGGAAAAAAFkAWoAAgAAAWQBhgAAAAABaAGGAAAAAAFoAYoAAAAAAWwBcAACAAABbAF2AAP//AFsAYD3qveQAXQBegAD//wBdAF+AAP//AF0AYP////8AYQBigAAAAABhAGN/+QqYAGEAZIAAA5sAYgBjAACAAABiAGQABIAAAGMAZP////8AZQBnAACAAABlAGgAAIAAAGUAaQAAgAAAZQBrAACAAABlAGwAAIAAAGUAbgAAgAAAZgBn//+AAABmAGj//4AAAGYAaf//gAAAZgBq//+AAABmAGvxHnEWAGYAbboMOhcAZwBogACAAABnAGmAAPcWAGcAagAAgAAAZwBrgACAAABnAHmAAP//AGgAaYAA//8AaABqAACAAABoAGuAAIAAAGgAbIAAgAAAaABtf/+AAABoAG6AAIAAAGgAeYHE//8AaQBqAACAAABpAGuAAAh2AGkAbH/7JIwAaQBugABKWwBpAHOAAP//AGkAdYAA//8AaQB5giP//wBqAGuAAIAAAGsAbIAAgAAAawBtgACAAABrAG6AAIAAAGwAbgAAgAAAbQBu//+AAABvAHD/////AHEAcoAAAAAAcwB0gAAAAABzAHWAAAAAAHMAdoAAAAAAcwB5gAAAAABzAHoAAIAAAHMAfIAA//8AcwB9gAD//wBzAH6AAP//AHMAf4AA//8AcwCAgAD//wBzAIGAAP//AHMAgoAA//8AcwCDgAD//wBzAISAAP//AHMAhYAA//8AcwCGgAD//wBzAIeAAP//AHQAdgAAgAAAdAB5/////wB1AHb//4AAAHUAef////8AdQB6AACAAAB1AHyAAP//AHUAgJxp45QAdQCBgAD//wB1AIKAAP//AHUAhIAA//8AdQCGgAD//wB1AIeAAP//AHYAef////8AdgCAgAD//wB3AHiAAAAAAHkAegAAgAAAeQB8gAi00AB5AH6AAP//AHkAf4AA//8AeQCAgAD//wB5AIGAAP//AHkAgoADtNUAeQCEgAD//wB5AIWAAP//AHkAhoAA//8AeQCHgAD//wB6AILenaFfAHoAhae12EoAegCG74WQeQB6AIfadqWIAHwAfYAA//8AfAB+/////wB8AH//////AHwAgP////8AfACB/////wB8AIQAAIAAAHwAhgAAgAAAfQB+gAAAAAB9AH+AAAAAAH4AfwAAgAAAfgCAgAAAAAB+AIFAAEAAAH4AhAAAgAAAfwCAv/9AAAB/AIGAAAAAAH8AggAAgAAAfwCEAACAAAB/AIUAAIAAAH8AhkwHM/gAgACBAACAAACAAIYAAIAAAIEAggAAgAAAgQCETAfMBwCBAIYAAIAAAIEAhwAAgAAAggCDgAD//wCCAIT/////AIIAhf////8AggCG/////wCCAIf/////AIMAhIAAAAAAgwCFgAAAAACEAIUAAIAAAIQAhoAAAAAAhACHQABAAACFAIa//0AAAIUAh4AAAAAAhgCHAACAAACKAIuAAIAAAIwAjQAAgAAAjACO//9//wCMAI+AAIAAAIwAkIAAgAAAjQCO//9//wCNAI+AAIAAAI0AkIAAgAAAjgCPgACAAACOAJCAAIAAAI8AkIAA//8AmACZ/////wCYAJr/////AJgAm/////8AmQCagAAAAACZAJuAAAAAAJoAm4AAAAAAoAChgACAAACgAKKAAIAAAKAAo4AAgAAAoACkgAAAAACgAKWAAADiAKAApn//ANgAoACngAAAAACgAKiAAAAAAKAAqYAAAHAAoACqgAAAcACgAKyAAAAAAKEAogAAgAAAoQCjAADV2AChAKSA4gAAAKEApYAAAAAAoQCogG8AAACiAKP//9XYAKIApIDYAAAAogCmgAAAAACiAKiAbwAAAKMApIAAAAAApAClgACAAACkAKaAAIAAAKQAp4AAgAAApACogAAAAACkAKmAAADiAKQAqn//ANgApACrgAAAAACkAKyAAAAAAKQArYAAAHAApACugAAAcACkALCAAAAAAKUApgAAgAAApQCnAADV2AClAKiA4gAAAKUAqYAAAAAApQCsgG8AAACmAKf//9XYAKYAqIDYAAAApgCqgAAAAACmAKyAbwAAAKcAqIAAAAAAqACpgACAAACoAKqAAIAAAKgAq4AAgAAAqACsgAAAAACoAK2AAADhAKgArn//ANcAqACvgAAAAACoALCAAAAAAKgAsYAAAHAAqACygAAAcACoALSAAAAAAKkAqgAAgAAAqQCrAADV2ACpAKyA4AAAAKkArYAAAAAAqQCwgG8AAACqAKv//9XYAKoArIDWAAAAqgCugAAAAACqALCAbwAAAKsArIAAAAAArACtgACAAACsAK6AAIAAAKwAr4AAgAAArACwgAAAAACsALGAAADiAKwAsn//ANgArACzgAAAAACsALSAAAAAAKwAtYAAAHAArAC2gAAAcACtAK4AAIAAAK0ArwAA1dgArQCwgOIAAACtALGAAAAAAK0AtIBvAAAArgCv///V2ACuALCA2AAAAK4AsoAAAAAArgC0gG8AAACvALCAAAAAALAAsYAAgAAAsACygACAAACwALOAAIAAALAAtIAAAAAAsAC1gAAA4gCwALZ//wDYALAAt4AAAAAAsQCyAACAAACxALMAANXYALEAtIDiAAAAsQC1gAAAAACyALP//9XYALIAtIDYAAAAsgC2gAAAAACzALSAAAAAALQAtYAAgAAAtAC2gACAAAC0ALeAAIAAALUAtgAAgAAAtQC3AADV2AC2ALf//9XYAL0AvoAAAAAAvQDC1diAAAC+AL+AAAAAAL4Aw9XYgAAAvwDAgAAAAAC/AMTV2IAAAMAAwYAAAAAAwADF1diAAADBAMbV2IAAAMIAw4AAAAAAwwDEgAAAAADEAMWAAAAAAMUAxoAAAAA="},"framed":{"live":""},"groupPairs":{"live":[]},"dynamic":{"live":[]},"free":{"live":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198]},"skip":{"live":[]},"values":{"root":null,"core":0,"porch.post":0,"beams":0,"wall.S":0,"wall.P":0,"wall.N":0,"wall.W":0,"wall.E":0,"glaze.S":0,"glaze.P":0,"glaze.N":0,"glaze.W":0,"glaze.E":0,"door":0,"pod.roof":0,"pod.fit":0,"kit.upper":0,"kit.fridge":0,"kit.oven":0,"kit.island":0,"kit.bench":0,"kit.cooktop":0,"kit.tap":0,"svc.void":0,"svc.board":0,"svc.ac.bed":0,"svc.ac.floor":0,"svc.outdoor":0,"svc.outdoor.E":0,"gutter.W":0,"gutter.E":0,"downpipe.SW":0,"downpipe.NE":0,"trusses":0,"gable.S":0,"gable.N":0,"roof.W":0,"roof.E":0,"ridge":0,"solar":0}},"explode":[{"name":"core","travel":0,"delay":0},{"name":"porch.post","travel":900,"delay":0.1},{"name":"beams","travel":1500,"delay":0.16},{"name":"wall.S","travel":2600,"delay":0.2},{"name":"wall.P","travel":2600,"delay":0.2},{"name":"wall.N","travel":2600,"delay":0.2},{"name":"wall.W","travel":2600,"delay":0.2},{"name":"wall.E","travel":2600,"delay":0.2},{"name":"glaze.S","travel":3300,"delay":0.17},{"name":"glaze.P","travel":3300,"delay":0.17},{"name":"glaze.N","travel":3300,"delay":0.17},{"name":"glaze.W","travel":3300,"delay":0.17},{"name":"glaze.E","travel":3300,"delay":0.17},{"name":"pod.roof","travel":1300,"delay":0.26},{"name":"pod.fit","travel":900,"delay":0.34},{"name":"kit.upper","travel":1400,"delay":0.3},{"name":"kit.fridge","travel":800,"delay":0.38},{"name":"kit.oven","travel":550,"delay":0.38},{"name":"kit.island","travel":500,"delay":0.38},{"name":"kit.bench","travel":700,"delay":0.38},{"name":"kit.cooktop","travel":300,"delay":0.42},{"name":"kit.tap","travel":400,"delay":0.42},{"name":"svc.void","travel":2600,"delay":0.12},{"name":"svc.board","travel":350,"delay":0.3},{"name":"svc.ac.bed","travel":450,"delay":0.3},{"name":"svc.ac.floor","travel":900,"delay":0.34},{"name":"svc.outdoor","travel":3500,"delay":0.08},{"name":"svc.outdoor.E","travel":3500,"delay":0.08},{"name":"gutter.W","travel":1800,"delay":0.04},{"name":"gutter.E","travel":1800,"delay":0.04},{"name":"downpipe.SW","travel":1500,"delay":0.06},{"name":"downpipe.NE","travel":1500,"delay":0.06},{"name":"trusses","travel":3800,"delay":0.08},{"name":"gable.S","travel":2200,"delay":0.08},{"name":"gable.N","travel":2200,"delay":0.08},{"name":"roof.W","travel":5800,"delay":0.03},{"name":"roof.E","travel":5800,"delay":0.03},{"name":"ridge","travel":6200,"delay":0.01},{"name":"solar","travel":6600,"delay":0}],"basis":{"R":[0.7071067811865475,-0.7071067811865476,0],"D":[0.35355339059327373,0.3535533905932737,-0.8660254037844387],"V":[0.6123724356957946,0.6123724356957945,0.49999999999999994],"k":0.024757848573145145,"origin":[320,300]},"parts":199,"assemblies":39};
const SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"iso-svg iso-live iso-layer\" data-live=\"live\" viewBox=\"0 0 640 600\" aria-hidden=\"true\"><g class=\"iso-parts\" data-layer=\"live\"><g class=\"iso-solid\" data-p=\"151\" data-name=\"svc.odu.L\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M212.54 297.11L198.51 304.12L192.73 301.23L192.73 287.91L206.75 280.9L212.54 283.79Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M212.54 283.79L198.51 290.81L198.51 304.12L212.54 297.11Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M198.51 290.81L192.73 287.91L192.73 301.23L198.51 304.12Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M206.75 280.9L212.54 283.79L198.51 290.81L192.73 287.91Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M198.51 304.12L198.51 290.81M212.54 283.79L198.51 290.81L192.73 287.91\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M212.24 283.79L198.51 290.66M212.24 283.79L212.54 283.79M198.51 290.66L193.02 287.91M193.02 287.91L192.73 287.91\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 0 0.02147 199.73 291.06)\" opacity=\"0\"><path class=\"iso-line\" data-tone=\"lo\" d=\"M-50.0 0.0L-50.7 9.4L-52.9 18.5L-56.5 27.2L-61.5 35.3L-67.6 42.4L-74.7 48.5L-82.8 53.5L-91.5 57.1L-100.6 59.3L-110.0 60.0L-119.4 59.3L-128.5 57.1L-137.2 53.5L-145.3 48.5L-152.4 42.4L-158.5 35.3L-163.5 27.2L-167.1 18.5L-169.3 9.4L-170.0 0.0L-169.3 -9.4L-167.1 -18.5L-163.5 -27.2L-158.5 -35.3L-152.4 -42.4L-145.3 -48.5L-137.2 -53.5L-128.5 -57.1L-119.4 -59.3L-110.0 -60.0L-100.6 -59.3L-91.5 -57.1L-82.8 -53.5L-74.7 -48.5L-67.6 -42.4L-61.5 -35.3L-56.5 -27.2L-52.9 -18.5L-50.7 -9.4ZM-16.0 0.0L-17.2 14.7L-20.6 29.0L-26.2 42.7L-34.0 55.3L-43.5 66.5L-54.7 76.0L-67.3 83.8L-81.0 89.4L-95.3 92.8L-110.0 94.0L-124.7 92.8L-139.0 89.4L-152.7 83.8L-165.3 76.0L-176.5 66.5L-186.0 55.3L-193.8 42.7L-199.4 29.0L-202.8 14.7L-204.0 0.0L-202.8 -14.7L-199.4 -29.0L-193.8 -42.7L-186.0 -55.3L-176.5 -66.5L-165.3 -76.0L-152.7 -83.8L-139.0 -89.4L-124.7 -92.8L-110.0 -94.0L-95.3 -92.8L-81.0 -89.4L-67.3 -83.8L-54.7 -76.0L-43.5 -66.5L-34.0 -55.3L-26.2 -42.7L-20.6 -29.0L-17.2 -14.7ZM18.0 0.0L16.4 20.0L11.7 39.6L4.0 58.1L-6.4 75.2L-19.5 90.5L-34.8 103.6L-51.9 114.0L-70.4 121.7L-90.0 126.4L-110.0 128.0L-130.0 126.4L-149.6 121.7L-168.1 114.0L-185.2 103.6L-200.5 90.5L-213.6 75.2L-224.0 58.1L-231.7 39.6L-236.4 20.0L-238.0 0.0L-236.4 -20.0L-231.7 -39.6L-224.0 -58.1L-213.6 -75.2L-200.5 -90.5L-185.2 -103.6L-168.1 -114.0L-149.6 -121.7L-130.0 -126.4L-110.0 -128.0L-90.0 -126.4L-70.4 -121.7L-51.9 -114.0L-34.8 -103.6L-19.5 -90.5L-6.4 -75.2L4.0 -58.1L11.7 -39.6L16.4 -20.0ZM52.0 0.0L50.0 25.3L44.1 50.1L34.3 73.5L21.1 95.2L4.6 114.6L-14.8 131.1L-36.5 144.3L-59.9 154.1L-84.7 160.0L-110.0 162.0L-135.3 160.0L-160.1 154.1L-183.5 144.3L-205.2 131.1L-224.6 114.6L-241.1 95.2L-254.3 73.5L-264.1 50.1L-270.0 25.3L-272.0 0.0L-270.0 -25.3L-264.1 -50.1L-254.3 -73.5L-241.1 -95.2L-224.6 -114.6L-205.2 -131.1L-183.5 -144.3L-160.1 -154.1L-135.3 -160.0L-110.0 -162.0L-84.7 -160.0L-59.9 -154.1L-36.5 -144.3L-14.8 -131.1L4.6 -114.6L21.1 -95.2L34.3 -73.5L44.1 -50.1L50.0 -25.3ZM86.0 0.0L83.6 30.7L76.4 60.6L64.6 89.0L48.6 115.2L28.6 138.6L5.2 158.6L-21.0 174.6L-49.4 186.4L-79.3 193.6L-110.0 196.0L-140.7 193.6L-170.6 186.4L-199.0 174.6L-225.2 158.6L-248.6 138.6L-268.6 115.2L-284.6 89.0L-296.4 60.6L-303.6 30.7L-306.0 0.0L-303.6 -30.7L-296.4 -60.6L-284.6 -89.0L-268.6 -115.2L-248.6 -138.6L-225.2 -158.6L-199.0 -174.6L-170.6 -186.4L-140.7 -193.6L-110.0 -196.0L-79.3 -193.6L-49.4 -186.4L-21.0 -174.6L5.2 -158.6L28.6 -138.6L48.6 -115.2L64.6 -89.0L76.4 -60.6L83.6 -30.7ZM120.0 0.0L117.2 36.0L108.7 71.1L94.9 104.4L76.1 135.2L52.6 162.6L25.2 186.1L-5.6 204.9L-38.9 218.7L-74.0 227.2L-110.0 230.0L-146.0 227.2L-181.1 218.7L-214.4 204.9L-245.2 186.1L-272.6 162.6L-296.1 135.2L-314.9 104.4L-328.7 71.1L-337.2 36.0L-340.0 0.0L-337.2 -36.0L-328.7 -71.1L-314.9 -104.4L-296.1 -135.2L-272.6 -162.6L-245.2 -186.1L-214.4 -204.9L-181.1 -218.7L-146.0 -227.2L-110.0 -230.0L-74.0 -227.2L-38.9 -218.7L-5.6 -204.9L25.2 -186.1L52.6 -162.6L76.1 -135.2L94.9 -104.4L108.7 -71.1L117.2 -36.0Z\"/><path class=\"iso-line\" data-tone=\"faint\" d=\"M190 -250V250M212 -250V250M234 -250V250M256 -250V250M278 -250V250M300 -250V250M322 -250V250M344 -250V250\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M212.54 297.11L198.51 304.12L192.73 301.23L192.73 287.91L206.75 280.9L212.54 283.79Z\"/></g><g class=\"iso-solid\" data-p=\"0\" data-name=\"slab.raft\" data-mat=\"concrete\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M464.37 290.93L293.27 376.48L175.63 317.66L175.63 313.37L346.73 227.82L464.37 286.63Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M464.37 286.63L293.27 372.18L293.27 376.48L464.37 290.93Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M293.27 372.18L175.63 313.37L175.63 317.66L293.27 376.48Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M346.73 227.82L464.37 286.63L293.27 372.18L175.63 313.37Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M293.27 376.48L293.27 372.18M464.37 286.63L293.27 372.18L175.63 313.37\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M464.37 290.93L293.27 376.48L175.63 317.66L175.63 313.37L346.73 227.82L464.37 286.63Z\"/></g><g class=\"iso-solid\" data-p=\"2\" data-name=\"slab.top.E\" data-mat=\"concrete\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M421.42 265.16L250.32 350.71L175.63 313.37L175.63 311.22L346.73 225.67L421.42 263.01Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M421.42 263.01L250.32 348.56L250.32 350.71L421.42 265.16Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M250.32 348.56L175.63 311.22L175.63 313.37L250.32 350.71Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M346.73 225.67L421.42 263.01L250.32 348.56L175.63 311.22Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M250.32 350.71L250.32 348.56M421.42 263.01L250.32 348.56L175.63 311.22\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M421.42 265.16L250.32 350.71L175.63 313.37L175.63 311.22L346.73 225.67L421.42 263.01Z\"/></g><g class=\"iso-solid\" data-p=\"159\" data-name=\"downpipe.NE\" data-mat=\"gunmetal\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M350.85 227.82L347.7 229.4L344.54 227.82L344.54 166.63L347.7 165.05L350.85 166.63Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M350.85 166.63L347.7 168.2L347.7 229.4L350.85 227.82Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M347.7 168.2L344.54 166.63L344.54 227.82L347.7 229.4Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M347.7 165.05L350.85 166.63L347.7 168.2L344.54 166.63Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M347.7 229.4L347.7 168.2M350.85 166.63L347.7 168.2L344.54 166.63\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M350.75 166.63L347.7 168.15M350.75 166.63L350.85 166.63M347.7 168.15L344.64 166.63M344.64 166.63L344.54 166.63\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M350.85 227.82L347.7 229.4L344.54 227.82L344.54 166.63L347.7 165.05L350.85 166.63Z\"/></g><g class=\"iso-solid\" data-p=\"10\" data-name=\"col.NE\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M352.26 232.38L348.05 234.48L343.84 232.38L343.84 174.4L348.05 172.3L352.26 174.4Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M352.26 174.4L348.05 176.51L348.05 234.48L352.26 232.38Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M348.05 176.51L343.84 174.4L343.84 232.38L348.05 234.48Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M348.05 172.3L352.26 174.4L348.05 176.51L343.84 174.4Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M348.05 234.48L348.05 176.51M352.26 174.4L348.05 176.51L343.84 174.4\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M352.16 174.4L348.05 176.46M352.16 174.4L352.26 174.4M348.05 176.46L343.94 174.4M343.94 174.4L343.84 174.4\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M352.26 232.38L348.05 234.48L343.84 232.38L343.84 174.4L348.05 172.3L352.26 174.4Z\"/></g><g class=\"iso-solid\" data-p=\"133\" data-name=\"kit.stool1.leg1\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M316.04 271.21L315.62 271.42L315.2 271.21L315.2 257.89L315.62 257.68L316.04 257.89Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M316.04 257.89L315.62 258.1L315.62 271.42L316.04 271.21Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M315.62 258.1L315.2 257.89L315.2 271.21L315.62 271.42Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.38\" d=\"M315.62 257.68L316.04 257.89L315.62 258.1L315.2 257.89Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M315.62 271.42L315.62 258.1M316.04 257.89L315.62 258.1L315.2 257.89\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M316.04 271.21L315.62 271.42L315.2 271.21L315.2 257.89L315.62 257.68L316.04 257.89Z\"/></g><g class=\"iso-solid\" data-p=\"39\" data-name=\"wall.N7\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M366.46 239.48L363.83 240.79L349.63 233.69L349.63 175.72L352.26 174.4L366.46 181.5Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M366.46 181.5L363.83 182.82L363.83 240.79L366.46 239.48Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M363.83 182.82L349.63 175.72L349.63 233.69L363.83 240.79Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M352.26 174.4L366.46 181.5L363.83 182.82L349.63 175.72Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M363.83 240.79L363.83 182.82M366.46 181.5L363.83 182.82L349.63 175.72\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M366.46 239.48L363.83 240.79L349.63 233.69L349.63 175.72L352.26 174.4L366.46 181.5Z\"/></g><g class=\"iso-solid\" data-p=\"53\" data-name=\"wall.E7\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M346.47 233.69L321.23 246.31L318.6 245L318.6 187.03L343.84 174.4L346.47 175.72Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M346.47 175.72L321.23 188.34L321.23 246.31L346.47 233.69Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M321.23 188.34L318.6 187.03L318.6 245L321.23 246.31Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M343.84 174.4L346.47 175.72L321.23 188.34L318.6 187.03Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M321.23 246.31L321.23 188.34M346.47 175.72L321.23 188.34L318.6 187.03\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M346.47 233.69L321.23 246.31L318.6 245L318.6 187.03L343.84 174.4L346.47 175.72Z\"/></g><g class=\"iso-solid\" data-p=\"102\" data-name=\"kit.side.R\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M346.68 233.97L337.25 238.69L336.93 238.53L336.93 198.81L346.37 194.09L346.68 194.25Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M346.68 194.25L337.25 198.97L337.25 238.69L346.68 233.97Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"stroke-width:0.32\" d=\"M337.25 198.97L336.93 198.81L336.93 238.53L337.25 238.69Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.28\" d=\"M346.37 194.09L346.68 194.25L337.25 198.97L336.93 198.81Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M337.25 238.69L337.25 198.97M346.68 194.25L337.25 198.97L336.93 198.81\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M346.68 233.97L337.25 238.69L336.93 238.53L336.93 198.81L346.37 194.09L346.68 194.25Z\"/></g><g class=\"iso-solid\" data-p=\"37\" data-name=\"wall.N5\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M387.49 249.99L384.86 251.31L363.83 240.79L363.83 217.17L366.46 215.86L387.49 226.38Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M387.49 226.38L384.86 227.69L384.86 251.31L387.49 249.99Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M384.86 227.69L363.83 217.17L363.83 240.79L384.86 251.31Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M366.46 215.86L387.49 226.38L384.86 227.69L363.83 217.17Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M384.86 251.31L384.86 227.69M387.49 226.38L384.86 227.69L363.83 217.17\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M387.49 249.99L384.86 251.31L363.83 240.79L363.83 217.17L366.46 215.86L387.49 226.38Z\"/></g><g class=\"iso-solid\" data-p=\"58\" data-name=\"win.W3\" data-mat=\"glass\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M386.62 226.81L385.74 227.25L364.7 216.73L364.7 203.85L365.58 203.41L386.62 213.93Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M386.62 213.93L385.74 214.37L385.74 227.25L386.62 226.81Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M385.74 214.37L364.7 203.85L364.7 216.73L385.74 227.25Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M365.58 203.41L386.62 213.93L385.74 214.37L364.7 203.85Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M385.74 227.25L385.74 214.37M386.62 213.93L385.74 214.37L364.7 203.85\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 0.00877 0 0.02147 376.11 215.11)\" opacity=\"0\"><path d=\"M-600.0 -300.0H600.0V300.0H-600.0ZM-550.0 -250.0H550.0V250.0H-550.0Z\" style=\"fill:#33373b;fill-rule:evenodd\"/><path d=\"M-25.0 -250.0H25.0V250.0H-25.0Z\" style=\"fill:#33373b;\"/><path class=\"iso-line\" data-tone=\"faint\" d=\"M-384.0 150.0L-96.0 -132.0M-264.0 180.0L-24.0 -48.0\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M386.62 226.81L385.74 227.25L364.7 216.73L364.7 203.85L365.58 203.41L386.62 213.93Z\"/></g><g class=\"iso-solid\" data-p=\"61\" data-name=\"door.D1\" data-mat=\"gunmetal\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M320.35 245.87L304.22 253.94L303.35 253.5L303.35 208.41L319.47 200.35L320.35 200.79Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M320.35 200.79L304.22 208.85L304.22 253.94L320.35 245.87Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M304.22 208.85L303.35 208.41L303.35 253.5L304.22 253.94Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M319.47 200.35L320.35 200.79L304.22 208.85L303.35 208.41Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M304.22 253.94L304.22 208.85M320.35 200.79L304.22 208.85L303.35 208.41\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 0 0.02147 311.4 226.92)\" opacity=\"0\"><path d=\"M-460.0 -1050.0H460.0V1050.0H-460.0ZM-410.0 -1000.0H410.0V1000.0H-410.0Z\" style=\"fill:#33373b;fill-rule:evenodd\"/><path d=\"M-410.0 80.0H410.0V130.0H-410.0Z\" style=\"fill:#33373b;\"/><path class=\"iso-line\" data-tone=\"faint\" d=\"M-294.4 525.0L-73.6 -462.0M-202.4 630.0L-18.4 -168.0\"/><path d=\"M-370.0 20.0H-350.0V170.0H-370.0Z\" style=\"fill:#c9ccd0;\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M320.35 245.87L304.22 253.94L303.35 253.5L303.35 208.41L319.47 200.35L320.35 200.79Z\"/></g><g class=\"iso-solid\" data-p=\"38\" data-name=\"wall.N6\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M387.49 213.49L384.86 214.81L363.83 204.29L363.83 182.82L366.46 181.5L387.49 192.02Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M387.49 192.02L384.86 193.34L384.86 214.81L387.49 213.49Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M384.86 193.34L363.83 182.82L363.83 204.29L384.86 214.81Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M366.46 181.5L387.49 192.02L384.86 193.34L363.83 182.82Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M384.86 214.81L384.86 193.34M387.49 192.02L384.86 193.34L363.83 182.82\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M387.49 213.49L384.86 214.81L363.83 204.29L363.83 182.82L366.46 181.5L387.49 192.02Z\"/></g><g class=\"iso-solid\" data-p=\"36\" data-name=\"wall.N4\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M397.84 255.17L395.21 256.48L384.86 251.31L384.86 193.34L387.49 192.02L397.84 197.19Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M397.84 197.19L395.21 198.51L395.21 256.48L397.84 255.17Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M395.21 198.51L384.86 193.34L384.86 251.31L395.21 256.48Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M387.49 192.02L397.84 197.19L395.21 198.51L384.86 193.34Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M395.21 256.48L395.21 198.51M397.84 197.19L395.21 198.51L384.86 193.34\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M397.84 255.17L395.21 256.48L384.86 251.31L384.86 193.34L387.49 192.02L397.84 197.19Z\"/></g><g class=\"iso-solid\" data-p=\"122\" data-name=\"kit.island.end\" data-mat=\"bench\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M332.62 259.2L319.65 265.68L318.95 265.33L318.95 246.87L331.92 240.38L332.62 240.73Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M332.62 240.73L319.65 247.22L319.65 265.68L332.62 259.2Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M319.65 247.22L318.95 246.87L318.95 265.33L319.65 265.68Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M331.92 240.38L332.62 240.73L319.65 247.22L318.95 246.87Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M319.65 265.68L319.65 247.22M332.62 240.73L319.65 247.22L318.95 246.87\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M332.62 259.2L319.65 265.68L318.95 265.33L318.95 246.87L331.92 240.38L332.62 240.73Z\"/></g><g class=\"iso-solid\" data-p=\"9\" data-name=\"col.N\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M402.04 257.27L399.41 258.58L395.21 256.48L395.21 198.51L397.84 197.19L402.04 199.3Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M402.04 199.3L399.41 200.61L399.41 258.58L402.04 257.27Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M399.41 200.61L395.21 198.51L395.21 256.48L399.41 258.58Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M397.84 197.19L402.04 199.3L399.41 200.61L395.21 198.51Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M399.41 258.58L399.41 200.61M402.04 199.3L399.41 200.61L395.21 198.51\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M401.94 199.3L399.41 200.56M401.94 199.3L402.04 199.3M399.41 200.56L395.31 198.51M395.31 198.51L395.21 198.51\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M402.04 257.27L399.41 258.58L395.21 256.48L395.21 198.51L397.84 197.19L402.04 199.3Z\"/></g><g class=\"iso-solid\" data-p=\"107\" data-name=\"kit.splash\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M396.47 237.79L396.26 237.89L359.94 219.73L359.94 215.44L360.15 215.33L396.47 233.49Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" style=\"stroke-width:0.21\" d=\"M396.47 233.49L396.26 233.6L396.26 237.89L396.47 237.79Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M396.26 233.6L359.94 215.44L359.94 219.73L396.26 237.89Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.19\" d=\"M360.15 215.33L396.47 233.49L396.26 233.6L359.94 215.44Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M396.26 237.89L396.26 233.6M396.47 233.49L396.26 233.6L359.94 215.44\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 0 0.02147 378.09 226.67)\" opacity=\"1\"><path d=\"M-976.0 -30.0H-836.0V40.0H-976.0Z\" style=\"fill:#f4f2ee;\"/><path class=\"iso-line\" data-tone=\"lo\" d=\"M-976.0 -30.0H-836.0V40.0H-976.0Z\"/><path d=\"M-946.0 -8.0H-934.0V14.0H-946.0ZM-878.0 -8.0H-866.0V14.0H-878.0Z\" style=\"fill:#2a2c2e;\"/><path d=\"M836.0 -30.0H976.0V40.0H836.0Z\" style=\"fill:#f4f2ee;\"/><path class=\"iso-line\" data-tone=\"lo\" d=\"M836.0 -30.0H976.0V40.0H836.0Z\"/><path d=\"M866.0 -8.0H878.0V14.0H866.0ZM934.0 -8.0H946.0V14.0H934.0Z\" style=\"fill:#2a2c2e;\"/></g><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M396.47 237.79L396.26 237.89L359.94 219.73L359.94 215.44L360.15 215.33L396.47 233.49Z\"/></g><g class=\"iso-solid\" data-p=\"109\" data-name=\"kit.panel.R\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M363.83 217.17L363.62 217.28L349.5 210.22L349.5 194.12L349.71 194.01L363.83 201.07Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" style=\"stroke-width:0.21\" d=\"M363.83 201.07L363.62 201.17L363.62 217.28L363.83 217.17Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M363.62 201.17L349.5 194.12L349.5 210.22L363.62 217.28Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.19\" d=\"M349.71 194.01L363.83 201.07L363.62 201.17L349.5 194.12Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M363.62 217.28L363.62 201.17M363.83 201.07L363.62 201.17L349.5 194.12\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M363.83 217.17L363.62 217.28L349.5 210.22L349.5 194.12L349.71 194.01L363.83 201.07Z\"/></g><g class=\"iso-solid\" data-p=\"114\" data-name=\"kit.fridge.back\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M358.13 239.48L353.71 241.69L343.49 236.58L343.49 198.58L347.91 196.37L358.13 201.48Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M358.13 201.48L353.71 203.69L353.71 241.69L358.13 239.48Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M353.71 203.69L343.49 198.58L343.49 236.58L353.71 241.69Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M347.91 196.37L358.13 201.48L353.71 203.69L343.49 198.58Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M353.71 241.69L353.71 203.69M358.13 201.48L353.71 203.69L343.49 198.58\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M358.13 239.48L353.71 241.69L343.49 236.58L343.49 198.58L347.91 196.37L358.13 201.48Z\"/></g><g class=\"iso-solid\" data-p=\"113\" data-name=\"kit.fridge\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M353.71 241.69L347.79 244.65L336.48 239L336.48 200.99L342.4 198.03L353.71 203.69Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M353.71 203.69L347.79 206.65L347.79 244.65L353.71 241.69Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M347.79 206.65L336.48 200.99L336.48 239L347.79 244.65Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M342.4 198.03L353.71 203.69L347.79 206.65L336.48 200.99Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M347.79 244.65L347.79 206.65M353.71 203.69L347.79 206.65L336.48 200.99\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M353.56 203.69L347.79 206.57M353.56 203.69L353.71 203.69M347.79 206.57L336.63 200.99M336.63 200.99L336.48 200.99\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 0 0.02147 342.12 222.83)\" opacity=\"1\"><path class=\"iso-line\" data-tone=\"lo\" d=\"M0 -885V177M-322.4999999999998 177H322.4999999999998M-322.4999999999998 531H322.4999999999998\"/><path d=\"M-16.0 -495.6H-8.0V70.8H-16.0ZM8.0 -495.6H16.0V70.8H8.0ZM-282.5 191.0H282.5V201.0H-282.5ZM-282.5 545.0H282.5V555.0H-282.5Z\" style=\"fill:#3a3d40;\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M353.71 241.69L347.79 244.65L336.48 239L336.48 200.99L342.4 198.03L353.71 203.69Z\"/></g><g class=\"iso-solid\" data-p=\"106\" data-name=\"kit.endpanel\" data-mat=\"timber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M360.5 239.12L349.31 244.72L348.96 244.54L348.96 226.08L360.15 220.48L360.5 220.66Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M360.5 220.66L349.31 226.25L349.31 244.72L360.5 239.12Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"stroke-width:0.35\" d=\"M349.31 226.25L348.96 226.08L348.96 244.54L349.31 244.72Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.31\" d=\"M360.15 220.48L360.5 220.66L349.31 226.25L348.96 226.08Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M349.31 244.72L349.31 226.25M360.5 220.66L349.31 226.25L348.96 226.08\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M360.5 239.12L349.31 244.72L348.96 244.54L348.96 226.08L360.15 220.48L360.5 220.66Z\"/></g><g class=\"iso-solid\" data-p=\"103\" data-name=\"kit.kick\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M396.47 257.11L386.3 262.2L350.33 244.21L350.33 242.06L360.5 236.98L396.47 254.96Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M396.47 254.96L386.3 260.05L386.3 262.2L396.47 257.11Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M386.3 260.05L350.33 242.06L350.33 244.21L386.3 262.2Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M360.5 236.98L396.47 254.96L386.3 260.05L350.33 242.06Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M386.3 262.2L386.3 260.05M396.47 254.96L386.3 260.05L350.33 242.06\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M396.47 257.11L386.3 262.2L350.33 244.21L350.33 242.06L360.5 236.98L396.47 254.96Z\"/></g><g class=\"iso-solid\" data-p=\"104\" data-name=\"kit.carcass\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M396.47 254.96L385.6 260.4L349.63 242.41L349.63 226.09L360.5 220.66L396.47 238.65Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M396.47 238.65L385.6 244.08L385.6 260.4L396.47 254.96Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M385.6 244.08L349.63 226.09L349.63 242.41L385.6 260.4Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M360.5 220.66L396.47 238.65L385.6 244.08L349.63 226.09Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M385.6 260.4L385.6 244.08M396.47 238.65L385.6 244.08L349.63 226.09\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M396.47 254.96L385.6 260.4L349.63 242.41L349.63 226.09L360.5 220.66L396.47 238.65Z\"/></g><g class=\"iso-solid\" data-p=\"105\" data-name=\"kit.doors\" data-mat=\"timber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M385.6 260.33L385.28 260.49L349.31 242.51L349.31 226.32L349.63 226.16L385.6 244.15Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" style=\"stroke-width:0.32\" d=\"M385.6 244.15L385.28 244.3L385.28 260.49L385.6 260.33Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M385.28 244.3L349.31 226.32L349.31 242.51L385.28 260.49Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.28\" d=\"M349.63 226.16L385.6 244.15L385.28 244.3L349.31 226.32Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M385.28 260.49L385.28 244.3M385.6 244.15L385.28 244.3L349.31 226.32\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 0 0.02147 367.29 243.41)\" opacity=\"1\"><path class=\"iso-line\" data-tone=\"lo\" d=\"M-513.0 -345V377M0.0 -345V377M513.0 -345V377\"/><path d=\"M-1026.0 -377.0H1026.0V-345.0H-1026.0Z\" style=\"fill:#2a2c2e;\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M385.6 260.33L385.28 260.49L349.31 242.51L349.31 226.32L349.63 226.16L385.6 244.15Z\"/></g><g class=\"iso-solid\" data-p=\"136\" data-name=\"kit.bench\" data-mat=\"bench\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M396.26 238.75L385.07 244.34L348.75 226.18L348.75 225.32L359.94 219.73L396.26 237.89Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M396.26 237.89L385.07 243.49L385.07 244.34L396.26 238.75Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M385.07 243.49L348.75 225.32L348.75 226.18L385.07 244.34Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M359.94 219.73L396.26 237.89L385.07 243.49L348.75 225.32Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M385.07 244.34L385.07 243.49M396.26 237.89L385.07 243.49L348.75 225.32\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M396.18 237.89L385.07 243.45M396.18 237.89L396.26 237.89M385.07 243.45L348.82 225.32M348.82 225.32L348.75 225.32\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 -0.01753 0.00877 372.5 231.6)\" opacity=\"1\"><path d=\"M-104.0 -211.0H556.0V209.0H-104.0Z\" style=\"fill:#1f2123;\"/><path class=\"iso-line\" data-tone=\"faint\" d=\"M-86.0 -193.0H538.0V191.0H-86.0Z\"/><path d=\"M261.0 -1.0L260.7 3.6L259.8 8.1L258.3 12.4L256.3 16.5L253.8 20.3L250.7 23.7L247.3 26.8L243.5 29.3L239.4 31.3L235.1 32.8L230.6 33.7L226.0 34.0L221.4 33.7L216.9 32.8L212.6 31.3L208.5 29.3L204.7 26.8L201.3 23.7L198.2 20.3L195.7 16.5L193.7 12.4L192.2 8.1L191.3 3.6L191.0 -1.0L191.3 -5.6L192.2 -10.1L193.7 -14.4L195.7 -18.5L198.2 -22.3L201.3 -25.7L204.7 -28.8L208.5 -31.3L212.6 -33.3L216.9 -34.8L221.4 -35.7L226.0 -36.0L230.6 -35.7L235.1 -34.8L239.4 -33.3L243.5 -31.3L247.3 -28.8L250.7 -25.7L253.8 -22.3L256.3 -18.5L258.3 -14.4L259.8 -10.1L260.7 -5.6Z\" style=\"fill:#8d9297;\"/><path class=\"iso-line\" data-tone=\"faint\" d=\"M-766 -143h6M-840 211h6M-429 157h6M314 -236h6M-645 -251h6M875 262h6M-755 -31h6M908 -173h6M-161 28h6M-657 271h6M-690 152h6M-295 -84h6M-837 238h6M-521 214h6M-725 -154h6M-901 -49h6M907 -98h6M-470 -147h6M-457 149h6M714 261h6M850 201h6M109 -266h6M-351 -80h6M-567 -59h6M-465 255h6M-982 -78h6M-818 274h6M-747 164h6M789 -131h6M-947 -193h6M-538 184h6M-660 -258h6M-833 -267h6M684 -198h6M-12 -250h6M-439 -7h6M-868 -81h6M-537 -114h6M579 -203h6M-668 -278h6M-192 -218h6M-979 143h6\"/></g><g data-r=\"plane1\" transform=\"matrix(-0.01753 -0.00877 0 0.02147 366.9 234.84)\" opacity=\"1\"><path class=\"iso-line\" data-tone=\"faint\" d=\"M-1035.9999999999998 14.000000000000018H1035.9999999999998\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M396.26 238.75L385.07 244.34L348.75 226.18L348.75 225.32L359.94 219.73L396.26 237.89Z\"/></g><g class=\"iso-solid\" data-p=\"138\" data-name=\"kit.tap.post\" data-mat=\"rubber\" data-seamless=\"\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M373.54 227.34L373.54 227.37L373.53 227.39L373.51 227.42L373.48 227.44L373.45 227.47L373.42 227.49L373.37 227.51L373.33 227.52L373.28 227.53L373.23 227.54L373.17 227.55L373.12 227.55L373.06 227.55L373.01 227.54L372.96 227.53L372.91 227.52L372.86 227.51L372.82 227.49L372.78 227.47L372.75 227.44L372.73 227.42L372.71 227.39L372.7 227.37L372.7 227.34L372.7 221.01L372.7 220.98L372.71 220.95L372.73 220.92L372.75 220.9L372.78 220.88L372.82 220.86L372.86 220.84L372.91 220.82L372.96 220.81L373.01 220.8L373.06 220.8L373.12 220.79L373.17 220.8L373.23 220.8L373.28 220.81L373.33 220.82L373.37 220.84L373.42 220.86L373.45 220.88L373.48 220.9L373.51 220.92L373.53 220.95L373.54 220.98L373.54 221.01Z\"/><path class=\"iso-shade\" data-shade=\"0\" data-r=\"s0\" d=\"M373.54 227.34L373.51 227.42L373.42 227.49L373.28 227.53L373.12 227.55L373.12 221.22L373.28 221.2L373.42 221.15L373.51 221.09L373.54 221.01Z\"/><path class=\"iso-shade\" data-shade=\"1\" data-r=\"s1\" d=\"M373.12 227.55L372.99 227.54L372.99 221.21L373.12 221.22Z\"/><path class=\"iso-shade\" data-shade=\"2\" data-r=\"s2\" d=\"M372.99 227.54L372.91 227.52L372.84 227.5L372.84 221.16L372.91 221.19L372.99 221.21Z\"/><path class=\"iso-shade\" data-shade=\"3\" data-r=\"s3\" d=\"M372.84 227.5L372.76 227.45L372.71 227.39L372.71 221.06L372.76 221.12L372.84 221.16Z\"/><path class=\"iso-top\" data-r=\"s4\" d=\"M372.71 227.39L372.7 227.34L372.7 221.01L372.71 221.06Z\"/><path class=\"iso-tn\" data-r=\"k0\" d=\"\"/><path class=\"iso-tn\" data-r=\"k1\" data-b=\"3\" style=\"--f:1\" d=\"M373.42 221.15L373.28 221.2L373.12 221.22L372.96 221.2L372.82 221.15L372.73 221.09L372.7 221.01L372.73 220.92L372.82 220.86L372.96 220.81L373.12 220.79L373.28 220.81L373.42 220.86L373.51 220.92L373.54 221.01L373.51 221.09Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M373.54 221.01L373.42 221.15L373.12 221.22L372.82 221.15L372.7 221.01\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M373.54 227.34L373.54 227.37L373.53 227.39L373.51 227.42L373.48 227.44L373.45 227.47L373.42 227.49L373.37 227.51L373.33 227.52L373.28 227.53L373.23 227.54L373.17 227.55L373.12 227.55L373.06 227.55L373.01 227.54L372.96 227.53L372.91 227.52L372.86 227.51L372.82 227.49L372.78 227.47L372.75 227.44L372.73 227.42L372.71 227.39L372.7 227.37L372.7 227.34L372.7 221.01L372.7 220.98L372.71 220.95L372.73 220.92L372.75 220.9L372.78 220.88L372.82 220.86L372.86 220.84L372.91 220.82L372.96 220.81L373.01 220.8L373.06 220.8L373.12 220.79L373.17 220.8L373.23 220.8L373.28 220.81L373.33 220.82L373.37 220.84L373.42 220.86L373.45 220.88L373.48 220.9L373.51 220.92L373.53 220.95L373.54 220.98L373.54 221.01Z\"/></g><g class=\"iso-solid\" data-p=\"139\" data-name=\"kit.tap.spout\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M373.87 220.86L369.31 223.14L368.86 222.91L368.86 222.33L373.42 220.05L373.87 220.28Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M373.87 220.28L369.31 222.56L369.31 223.14L373.87 220.86Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M369.31 222.56L368.86 222.33L368.86 222.91L369.31 223.14Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M373.42 220.05L373.87 220.28L369.31 222.56L368.86 222.33Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M369.31 223.14L369.31 222.56M373.87 220.28L369.31 222.56L368.86 222.33\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M373.75 220.28L369.31 222.49M373.75 220.28L373.87 220.28M369.31 222.49L368.98 222.33M368.98 222.33L368.86 222.33\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M373.87 220.86L369.31 223.14L368.86 222.91L368.86 222.33L373.42 220.05L373.87 220.28Z\"/></g><g class=\"iso-solid\" data-p=\"110\" data-name=\"kit.panel.T\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M384.86 214.81L384.65 214.91L363.62 204.4L363.62 201.17L363.83 201.07L384.86 211.59Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" style=\"stroke-width:0.21\" d=\"M384.86 211.59L384.65 211.69L384.65 214.91L384.86 214.81Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M384.65 211.69L363.62 201.17L363.62 204.4L384.65 214.91Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.19\" d=\"M363.83 201.07L384.86 211.59L384.65 211.69L363.62 201.17Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M384.65 214.91L384.65 211.69M384.86 211.59L384.65 211.69L363.62 201.17\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M384.86 214.81L384.65 214.91L363.62 204.4L363.62 201.17L363.83 201.07L384.86 211.59Z\"/></g><g class=\"iso-solid\" data-p=\"137\" data-name=\"kit.cooktop\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M390.39 235.89L381.27 240.44L376.22 237.92L376.22 237.79L385.34 233.23L390.39 235.76Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" style=\"stroke-width:0.12\" d=\"M390.39 235.76L381.27 240.31L381.27 240.44L390.39 235.89Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"stroke-width:0.12\" d=\"M381.27 240.31L376.22 237.79L376.22 237.92L381.27 240.44Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M385.34 233.23L390.39 235.76L381.27 240.31L376.22 237.79Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M381.27 240.44L381.27 240.31M390.39 235.76L381.27 240.31L376.22 237.79\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M390.34 235.76L381.27 240.29M390.34 235.76L390.39 235.76M381.27 240.29L376.27 237.79M376.27 237.79L376.22 237.79\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 -0.01753 0.00877 383.3 236.76)\" opacity=\"1\"><path d=\"M90.0 -130.0L89.2 -118.3L86.9 -106.7L83.1 -95.6L77.9 -85.0L71.4 -75.2L63.6 -66.4L54.8 -58.6L45.0 -52.1L34.4 -46.9L23.3 -43.1L11.7 -40.8L0.0 -40.0L-11.7 -40.8L-23.3 -43.1L-34.4 -46.9L-45.0 -52.1L-54.8 -58.6L-63.6 -66.4L-71.4 -75.2L-77.9 -85.0L-83.1 -95.6L-86.9 -106.7L-89.2 -118.3L-90.0 -130.0L-89.2 -141.7L-86.9 -153.3L-83.1 -164.4L-77.9 -175.0L-71.4 -184.8L-63.6 -193.6L-54.8 -201.4L-45.0 -207.9L-34.4 -213.1L-23.3 -216.9L-11.7 -219.2L-0.0 -220.0L11.7 -219.2L23.3 -216.9L34.4 -213.1L45.0 -207.9L54.8 -201.4L63.6 -193.6L71.4 -184.8L77.9 -175.0L83.1 -164.4L86.9 -153.3L89.2 -141.7Z\" style=\"fill:none;stroke:#9aa0a6;stroke-width:3\"/><path d=\"M90.0 130.0L89.2 141.7L86.9 153.3L83.1 164.4L77.9 175.0L71.4 184.8L63.6 193.6L54.8 201.4L45.0 207.9L34.4 213.1L23.3 216.9L11.7 219.2L0.0 220.0L-11.7 219.2L-23.3 216.9L-34.4 213.1L-45.0 207.9L-54.8 201.4L-63.6 193.6L-71.4 184.8L-77.9 175.0L-83.1 164.4L-86.9 153.3L-89.2 141.7L-90.0 130.0L-89.2 118.3L-86.9 106.7L-83.1 95.6L-77.9 85.0L-71.4 75.2L-63.6 66.4L-54.8 58.6L-45.0 52.1L-34.4 46.9L-23.3 43.1L-11.7 40.8L-0.0 40.0L11.7 40.8L23.3 43.1L34.4 46.9L45.0 52.1L54.8 58.6L63.6 66.4L71.4 75.2L77.9 85.0L83.1 95.6L86.9 106.7L89.2 118.3Z\" style=\"fill:none;stroke:#9aa0a6;stroke-width:3\"/><path d=\"M-100.0 230.0H100.0V245.0H-100.0Z\" style=\"fill:#9aa0a6;\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M390.39 235.89L381.27 240.44L376.22 237.92L376.22 237.79L385.34 233.23L390.39 235.76Z\"/></g><g class=\"iso-solid\" data-p=\"108\" data-name=\"kit.panel.L\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M396.47 233.49L396.26 233.6L384.65 227.8L384.65 211.69L384.86 211.59L396.47 217.39Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" style=\"stroke-width:0.21\" d=\"M396.47 217.39L396.26 217.5L396.26 233.6L396.47 233.49Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M396.26 217.5L384.65 211.69L384.65 227.8L396.26 233.6Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.19\" d=\"M384.86 211.59L396.47 217.39L396.26 217.5L384.65 211.69Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M396.26 233.6L396.26 217.5M396.47 217.39L396.26 217.5L384.65 211.69\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M396.47 233.49L396.26 233.6L384.65 227.8L384.65 211.69L384.86 211.59L396.47 217.39Z\"/></g><g class=\"iso-solid\" data-p=\"52\" data-name=\"wall.E6\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M321.23 201.22L305.1 209.29L302.47 207.97L302.47 195.09L318.6 187.03L321.23 188.34Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M321.23 188.34L305.1 196.41L305.1 209.29L321.23 201.22Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M305.1 196.41L302.47 195.09L302.47 207.97L305.1 209.29Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M318.6 187.03L321.23 188.34L305.1 196.41L302.47 195.09Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M305.1 209.29L305.1 196.41M321.23 188.34L305.1 196.41L302.47 195.09\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M321.23 201.22L305.1 209.29L302.47 207.97L302.47 195.09L318.6 187.03L321.23 188.34Z\"/></g><g class=\"iso-solid\" data-p=\"51\" data-name=\"wall.E5\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M305.1 254.38L304.57 254.64L301.94 253.32L301.94 195.35L302.47 195.09L305.1 196.41Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M305.1 196.41L304.57 196.67L304.57 254.64L305.1 254.38Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M304.57 196.67L301.94 195.35L301.94 253.32L304.57 254.64Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M302.47 195.09L305.1 196.41L304.57 196.67L301.94 195.35Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M304.57 254.64L304.57 196.67M305.1 196.41L304.57 196.67L301.94 195.35\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M305.1 254.38L304.57 254.64L301.94 253.32L301.94 195.35L302.47 195.09L305.1 196.41Z\"/></g><g class=\"iso-solid\" data-p=\"14\" data-name=\"col.E2\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M304.57 254.64L300.37 256.74L297.74 255.43L297.74 197.46L301.94 195.35L304.57 196.67Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M304.57 196.67L300.37 198.77L300.37 256.74L304.57 254.64Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M300.37 198.77L297.74 197.46L297.74 255.43L300.37 256.74Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M301.94 195.35L304.57 196.67L300.37 198.77L297.74 197.46Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M300.37 256.74L300.37 198.77M304.57 196.67L300.37 198.77L297.74 197.46\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M304.47 196.67L300.37 198.72M304.47 196.67L304.57 196.67M300.37 198.72L297.84 197.46M297.84 197.46L297.74 197.46\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M304.57 254.64L300.37 256.74L297.74 255.43L297.74 197.46L301.94 195.35L304.57 196.67Z\"/></g><g class=\"iso-solid\" data-p=\"50\" data-name=\"wall.E4\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M300.37 256.74L299.84 257.01L297.21 255.69L297.21 197.72L297.74 197.46L300.37 198.77Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M300.37 198.77L299.84 199.04L299.84 257.01L300.37 256.74Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M299.84 199.04L297.21 197.72L297.21 255.69L299.84 257.01Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M297.74 197.46L300.37 198.77L299.84 199.04L297.21 197.72Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M299.84 257.01L299.84 199.04M300.37 198.77L299.84 199.04L297.21 197.72\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M300.37 256.74L299.84 257.01L297.21 255.69L297.21 197.72L297.74 197.46L300.37 198.77Z\"/></g><g class=\"iso-solid\" data-p=\"48\" data-name=\"wall.E2\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M299.84 257.01L268.28 272.78L265.65 271.47L265.65 256.44L297.21 240.66L299.84 241.98Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M299.84 241.98L268.28 257.75L268.28 272.78L299.84 257.01Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M268.28 257.75L265.65 256.44L265.65 271.47L268.28 272.78Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M297.21 240.66L299.84 241.98L268.28 257.75L265.65 256.44Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M268.28 272.78L268.28 257.75M299.84 241.98L268.28 257.75L265.65 256.44\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M299.84 257.01L268.28 272.78L265.65 271.47L265.65 256.44L297.21 240.66L299.84 241.98Z\"/></g><g class=\"iso-solid\" data-p=\"112\" data-name=\"kit.hood\" data-mat=\"gunmetal\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M376.73 220.54L379.89 212.96L383.53 211.13L394.05 216.39L394.05 222.4L387.25 225.8Z\"/><path class=\"iso-tn\" data-r=\"f0\" data-b=\"3\" style=\"--f:1\" d=\"M387.25 225.8L390.4 218.21L379.89 212.96L376.73 220.54Z\"/><path class=\"iso-tn\" data-r=\"f1\" data-b=\"3\" style=\"--f:1\" d=\"M390.4 218.21L394.05 216.39L383.53 211.13L379.89 212.96Z\"/><path class=\"iso-tn\" data-r=\"f2\" d=\"\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" d=\"M387.25 225.8L390.4 218.21L394.05 216.39L394.05 222.4Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M379.89 212.96L390.4 218.21M387.25 225.8L390.4 218.21L394.05 216.39\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M376.73 220.54L379.89 212.96L383.53 211.13L394.05 216.39L394.05 222.4L387.25 225.8Z\"/></g><g class=\"iso-solid\" data-p=\"111\" data-name=\"kit.uppers\" data-mat=\"timber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M396.47 217.39L390.33 220.46L343.58 197.08L343.58 182.05L349.71 178.98L396.47 202.36Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M396.47 202.36L390.33 205.43L390.33 220.46L396.47 217.39Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M390.33 205.43L343.58 182.05L343.58 197.08L390.33 220.46Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M349.71 178.98L396.47 202.36L390.33 205.43L343.58 182.05Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M390.33 220.46L390.33 205.43M396.47 202.36L390.33 205.43L343.58 182.05\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 0 0.02147 366.95 201.26)\" opacity=\"1\"><path class=\"iso-line\" data-tone=\"lo\" d=\"M-889.0 -350V350M-444.5 -350V350M0.0 -350V350M444.5 -350V350M889.0 -350V350\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M396.47 217.39L390.33 220.46L343.58 197.08L343.58 182.05L349.71 178.98L396.47 202.36Z\"/></g><g class=\"iso-solid\" data-p=\"101\" data-name=\"kit.side.L\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M396.78 257.27L385.6 262.86L385.28 262.7L385.28 222.98L396.47 217.39L396.78 217.55Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M396.78 217.55L385.6 223.14L385.6 262.86L396.78 257.27Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"stroke-width:0.32\" d=\"M385.6 223.14L385.28 222.98L385.28 262.7L385.6 262.86Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.28\" d=\"M396.47 217.39L396.78 217.55L385.6 223.14L385.28 222.98Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M385.6 262.86L385.6 223.14M396.78 217.55L385.6 223.14L385.28 222.98\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M396.78 257.27L385.6 262.86L385.28 262.7L385.28 222.98L396.47 217.39L396.78 217.55Z\"/></g><g class=\"iso-solid\" data-p=\"121\" data-name=\"kit.island.kick\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M361.72 274.8L355.41 277.96L325.26 262.88L325.26 261.16L331.57 258.01L361.72 273.08Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M361.72 273.08L355.41 276.24L355.41 277.96L361.72 274.8Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M355.41 276.24L325.26 261.16L325.26 262.88L355.41 277.96Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M331.57 258.01L361.72 273.08L355.41 276.24L325.26 261.16Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M355.41 277.96L355.41 276.24M361.72 273.08L355.41 276.24L325.26 261.16\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M361.72 274.8L355.41 277.96L325.26 262.88L325.26 261.16L331.57 258.01L361.72 273.08Z\"/></g><g class=\"iso-solid\" data-p=\"117\" data-name=\"kit.island.base\" data-mat=\"timber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M349.8 266.42L342.44 270.1L324.91 261.34L324.91 244.59L332.27 240.91L349.8 249.67Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M349.8 249.67L342.44 253.35L342.44 270.1L349.8 266.42Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M342.44 253.35L324.91 244.59L324.91 261.34L342.44 270.1Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M332.27 240.91L349.8 249.67L342.44 253.35L324.91 244.59Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M342.44 270.1L342.44 253.35M349.8 249.67L342.44 253.35L324.91 244.59\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 0.00877 0 0.02147 341.05 253.66)\" opacity=\"0\"><path class=\"iso-line\" data-tone=\"lo\" d=\"M0 -390V390\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M349.8 266.42L342.44 270.1L324.91 261.34L324.91 244.59L332.27 240.91L349.8 249.67Z\"/></g><g class=\"iso-solid\" data-p=\"35\" data-name=\"wall.N3\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M413.44 262.97L410.81 264.28L399.41 258.58L399.41 200.61L402.04 199.3L413.44 205Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M413.44 205L410.81 206.31L410.81 264.28L413.44 262.97Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M410.81 206.31L399.41 200.61L399.41 258.58L410.81 264.28Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M402.04 199.3L413.44 205L410.81 206.31L399.41 200.61Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M410.81 264.28L410.81 206.31M413.44 205L410.81 206.31L399.41 200.61\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M413.44 262.97L410.81 264.28L399.41 258.58L399.41 200.61L402.04 199.3L413.44 205Z\"/></g><g class=\"iso-solid\" data-p=\"135\" data-name=\"kit.stool1.leg3\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M322 268.23L321.58 268.44L321.16 268.23L321.16 254.91L321.58 254.7L322 254.91Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M322 254.91L321.58 255.12L321.58 268.44L322 268.23Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M321.58 255.12L321.16 254.91L321.16 268.23L321.58 268.44Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.38\" d=\"M321.58 254.7L322 254.91L321.58 255.12L321.16 254.91Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M321.58 268.44L321.58 255.12M322 254.91L321.58 255.12L321.16 254.91\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M322 268.23L321.58 268.44L321.16 268.23L321.16 254.91L321.58 254.7L322 254.91Z\"/></g><g class=\"iso-solid\" data-p=\"60\" data-name=\"win.W2\" data-mat=\"glass\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M298.96 241.54L267.41 257.32L266.53 256.88L266.53 231.11L298.09 215.34L298.96 215.77Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M298.96 215.77L267.41 231.55L267.41 257.32L298.96 241.54Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M267.41 231.55L266.53 231.11L266.53 256.88L267.41 257.32Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M298.09 215.34L298.96 215.77L267.41 231.55L266.53 231.11Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M267.41 257.32L267.41 231.55M298.96 215.77L267.41 231.55L266.53 231.11\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 0 0.02147 282.3 236.1)\" opacity=\"0\"><path d=\"M-900.0 -600.0H900.0V600.0H-900.0ZM-850.0 -550.0H850.0V550.0H-850.0Z\" style=\"fill:#33373b;fill-rule:evenodd\"/><path d=\"M-25.0 -550.0H25.0V550.0H-25.0Z\" style=\"fill:#33373b;\"/><path class=\"iso-line\" data-tone=\"faint\" d=\"M-576.0 300.0L-144.0 -264.0M-396.0 360.0L-36.0 -96.0\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M298.96 241.54L267.41 257.32L266.53 256.88L266.53 231.11L298.09 215.34L298.96 215.77Z\"/></g><g class=\"iso-solid\" data-p=\"118\" data-name=\"kit.island.plinth\" data-mat=\"timber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M360.32 271.68L352.96 275.36L342.44 270.1L342.44 266.45L349.8 262.77L360.32 268.03Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M360.32 268.03L352.96 271.71L352.96 275.36L360.32 271.68Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M352.96 271.71L342.44 266.45L342.44 270.1L352.96 275.36Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M349.8 262.77L360.32 268.03L352.96 271.71L342.44 266.45Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M352.96 275.36L352.96 271.71M360.32 268.03L352.96 271.71L342.44 266.45\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M360.32 271.68L352.96 275.36L342.44 270.1L342.44 266.45L349.8 262.77L360.32 268.03Z\"/></g><g class=\"iso-solid\" data-p=\"120\" data-name=\"kit.oven.door\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M360.62 267.72L360.27 267.9L349.85 262.69L349.85 249.91L350.21 249.74L360.62 254.95Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" style=\"stroke-width:0.35\" d=\"M360.62 254.95L360.27 255.12L360.27 267.9L360.62 267.72Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M360.27 255.12L349.85 249.91L349.85 262.69L360.27 267.9Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.31\" d=\"M350.21 249.74L360.62 254.95L360.27 255.12L349.85 249.91Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M360.27 267.9L360.27 255.12M360.62 254.95L360.27 255.12L349.85 249.91\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M360.54 254.95L360.27 255.08M360.54 254.95L360.62 254.95M360.27 255.08L349.93 249.91M349.93 249.91L349.85 249.91\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 0.00877 0 0.02147 355.42 258.72)\" opacity=\"0\"><path class=\"iso-line\" data-tone=\"lit\" d=\"M-296.99999999999994 -187.5H296.99999999999994M-227.0 -87.5H227.0V237.5H-227.0Z\"/><path d=\"M-247.0 -157.5H247.0V-139.5H-247.0Z\" style=\"fill:#c9ccd0;\"/><path d=\"M-185.0 -242.5L-185.2 -239.6L-185.7 -236.8L-186.7 -234.1L-187.9 -231.5L-189.5 -229.1L-191.4 -226.9L-193.6 -225.0L-196.0 -223.4L-198.6 -222.2L-201.3 -221.2L-204.1 -220.7L-207.0 -220.5L-209.9 -220.7L-212.7 -221.2L-215.4 -222.2L-218.0 -223.4L-220.4 -225.0L-222.6 -226.9L-224.5 -229.1L-226.1 -231.5L-227.3 -234.1L-228.3 -236.8L-228.8 -239.6L-229.0 -242.5L-228.8 -245.4L-228.3 -248.2L-227.3 -250.9L-226.1 -253.5L-224.5 -255.9L-222.6 -258.1L-220.4 -260.0L-218.0 -261.6L-215.4 -262.8L-212.7 -263.8L-209.9 -264.3L-207.0 -264.5L-204.1 -264.3L-201.3 -263.8L-198.6 -262.8L-196.0 -261.6L-193.6 -260.0L-191.4 -258.1L-189.5 -255.9L-187.9 -253.5L-186.7 -250.9L-185.7 -248.2L-185.2 -245.4ZM229.0 -242.5L228.8 -239.6L228.3 -236.8L227.3 -234.1L226.1 -231.5L224.5 -229.1L222.6 -226.9L220.4 -225.0L218.0 -223.4L215.4 -222.2L212.7 -221.2L209.9 -220.7L207.0 -220.5L204.1 -220.7L201.3 -221.2L198.6 -222.2L196.0 -223.4L193.6 -225.0L191.4 -226.9L189.5 -229.1L187.9 -231.5L186.7 -234.1L185.7 -236.8L185.2 -239.6L185.0 -242.5L185.2 -245.4L185.7 -248.2L186.7 -250.9L187.9 -253.5L189.5 -255.9L191.4 -258.1L193.6 -260.0L196.0 -261.6L198.6 -262.8L201.3 -263.8L204.1 -264.3L207.0 -264.5L209.9 -264.3L212.7 -263.8L215.4 -262.8L218.0 -261.6L220.4 -260.0L222.6 -258.1L224.5 -255.9L226.1 -253.5L227.3 -250.9L228.3 -248.2L228.8 -245.4Z\" style=\"fill:#c9ccd0;\"/><path d=\"M-70.0 -262.5H70.0V-222.5H-70.0Z\" style=\"fill:#4a5057;\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M360.62 267.72L360.27 267.9L349.85 262.69L349.85 249.91L350.21 249.74L360.62 254.95Z\"/></g><g class=\"iso-solid\" data-p=\"132\" data-name=\"kit.stool1.leg0\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M322 274.19L321.58 274.4L321.16 274.19L321.16 260.87L321.58 260.66L322 260.87Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M322 260.87L321.58 261.08L321.58 274.4L322 274.19Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M321.58 261.08L321.16 260.87L321.16 274.19L321.58 274.4Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.38\" d=\"M321.58 260.66L322 260.87L321.58 261.08L321.16 260.87Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M321.58 274.4L321.58 261.08M322 260.87L321.58 261.08L321.16 260.87\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M322 274.19L321.58 274.4L321.16 274.19L321.16 260.87L321.58 260.66L322 260.87Z\"/></g><g class=\"iso-solid\" data-p=\"119\" data-name=\"kit.oven.body\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M360.06 267.79L352.87 271.38L342.88 266.39L342.88 253.61L350.07 250.02L360.06 255.02Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M360.06 255.02L352.87 258.61L352.87 271.38L360.06 267.79Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M352.87 258.61L342.88 253.61L342.88 266.39L352.87 271.38Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M350.07 250.02L360.06 255.02L352.87 258.61L342.88 253.61Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M352.87 271.38L352.87 258.61M360.06 255.02L352.87 258.61L342.88 253.61\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M360.06 267.79L352.87 271.38L342.88 266.39L342.88 253.61L350.07 250.02L360.06 255.02Z\"/></g><g class=\"iso-solid\" data-p=\"127\" data-name=\"kit.stool0.leg1\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M326.21 276.29L325.79 276.5L325.36 276.29L325.36 262.98L325.79 262.77L326.21 262.98Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M326.21 262.98L325.79 263.19L325.79 276.5L326.21 276.29Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M325.79 263.19L325.36 262.98L325.36 276.29L325.79 276.5Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.38\" d=\"M325.79 262.77L326.21 262.98L325.79 263.19L325.36 262.98Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M325.79 276.5L325.79 263.19M326.21 262.98L325.79 263.19L325.36 262.98\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M326.21 276.29L325.79 276.5L325.36 276.29L325.36 262.98L325.79 262.77L326.21 262.98Z\"/></g><g class=\"iso-solid\" data-p=\"116\" data-name=\"kit.island.fill\" data-mat=\"timber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M362.42 272.73L355.06 276.41L352.96 275.36L352.96 258.61L360.32 254.93L362.42 255.98Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M362.42 255.98L355.06 259.67L355.06 276.41L362.42 272.73Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M355.06 259.67L352.96 258.61L352.96 275.36L355.06 276.41Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M360.32 254.93L362.42 255.98L355.06 259.67L352.96 258.61Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M355.06 276.41L355.06 259.67M362.42 255.98L355.06 259.67L352.96 258.61\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M362.42 272.73L355.06 276.41L352.96 275.36L352.96 258.61L360.32 254.93L362.42 255.98Z\"/></g><g class=\"iso-solid\" data-p=\"115\" data-name=\"kit.island.back\" data-mat=\"timber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M355.06 276.41L354.71 276.59L324.56 261.51L324.56 244.76L324.91 244.59L355.06 259.67Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" style=\"stroke-width:0.35\" d=\"M355.06 259.67L354.71 259.84L354.71 276.59L355.06 276.41Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M354.71 259.84L324.56 244.76L324.56 261.51L354.71 276.59Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.31\" d=\"M324.91 244.59L355.06 259.67L354.71 259.84L324.56 244.76Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M354.71 276.59L354.71 259.84M355.06 259.67L354.71 259.84L324.56 244.76\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M355.06 276.41L354.71 276.59L324.56 261.51L324.56 244.76L324.91 244.59L355.06 259.67Z\"/></g><g class=\"iso-solid\" data-p=\"134\" data-name=\"kit.stool1.leg2\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M327.96 271.21L327.54 271.42L327.12 271.21L327.12 257.89L327.54 257.68L327.96 257.89Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M327.96 257.89L327.54 258.1L327.54 271.42L327.96 271.21Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M327.54 258.1L327.12 257.89L327.12 271.21L327.54 271.42Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.38\" d=\"M327.54 257.68L327.96 257.89L327.54 258.1L327.12 257.89Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M327.54 271.42L327.54 258.1M327.96 257.89L327.54 258.1L327.12 257.89\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M327.96 271.21L327.54 271.42L327.12 271.21L327.12 257.89L327.54 257.68L327.96 257.89Z\"/></g><g class=\"iso-solid\" data-p=\"129\" data-name=\"kit.stool0.leg3\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M332.17 273.31L331.75 273.52L331.32 273.31L331.32 260L331.75 259.79L332.17 260Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M332.17 260L331.75 260.21L331.75 273.52L332.17 273.31Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M331.75 260.21L331.32 260L331.32 273.31L331.75 273.52Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.38\" d=\"M331.75 259.79L332.17 260L331.75 260.21L331.32 260Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M331.75 273.52L331.75 260.21M332.17 260L331.75 260.21L331.32 260\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M332.17 273.31L331.75 273.52L331.32 273.31L331.32 260L331.75 259.79L332.17 260Z\"/></g><g class=\"iso-solid\" data-p=\"130\" data-name=\"kit.stool1.seat\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M328.59 257.89L321.58 261.4L314.57 257.89L314.57 256.82L321.58 253.31L328.59 256.82Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M328.59 256.82L321.58 260.33L321.58 261.4L328.59 257.89Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M321.58 260.33L314.57 256.82L314.57 257.89L321.58 261.4Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M321.58 253.31L328.59 256.82L321.58 260.33L314.57 256.82Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M321.58 261.4L321.58 260.33M328.59 256.82L321.58 260.33L314.57 256.82\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M328.39 256.82L321.58 260.23M328.39 256.82L328.59 256.82M321.58 260.23L314.76 256.82M314.76 256.82L314.57 256.82\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M328.59 257.89L321.58 261.4L314.57 257.89L314.57 256.82L321.58 253.31L328.59 256.82Z\"/></g><g class=\"iso-solid\" data-p=\"123\" data-name=\"kit.island.top\" data-mat=\"bench\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M362.78 255.81L349.8 262.3L318.95 246.87L318.95 246.01L331.92 239.52L362.78 254.95Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M362.78 254.95L349.8 261.44L349.8 262.3L362.78 255.81Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M349.8 261.44L318.95 246.01L318.95 246.87L349.8 262.3Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M331.92 239.52L362.78 254.95L349.8 261.44L318.95 246.01Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M349.8 262.3L349.8 261.44M362.78 254.95L349.8 261.44L318.95 246.01\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M362.7 254.95L349.8 261.4M362.7 254.95L362.78 254.95M349.8 261.4L319.02 246.01M319.02 246.01L318.95 246.01\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M362.78 255.81L349.8 262.3L318.95 246.87L318.95 246.01L331.92 239.52L362.78 254.95Z\"/></g><g class=\"iso-solid\" data-p=\"128\" data-name=\"kit.stool0.leg2\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M338.13 276.29L337.71 276.5L337.29 276.29L337.29 262.98L337.71 262.77L338.13 262.98Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M338.13 262.98L337.71 263.19L337.71 276.5L338.13 276.29Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M337.71 263.19L337.29 262.98L337.29 276.29L337.71 276.5Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.38\" d=\"M337.71 262.77L338.13 262.98L337.71 263.19L337.29 262.98Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M337.71 276.5L337.71 263.19M338.13 262.98L337.71 263.19L337.29 262.98\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M338.13 276.29L337.71 276.5L337.29 276.29L337.29 262.98L337.71 262.77L338.13 262.98Z\"/></g><g class=\"iso-solid\" data-p=\"131\" data-name=\"kit.stool1.back\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M321.4 261.31L320.88 261.58L314.21 258.24L314.21 251.8L314.74 251.54L321.4 254.87Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M321.4 254.87L320.88 255.13L320.88 261.58L321.4 261.31Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M320.88 255.13L314.21 251.8L314.21 258.24L320.88 261.58Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M314.74 251.54L321.4 254.87L320.88 255.13L314.21 251.8Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M320.88 261.58L320.88 255.13M321.4 254.87L320.88 255.13L314.21 251.8\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M321.25 254.87L320.88 255.06M321.25 254.87L321.4 254.87M320.88 255.06L314.36 251.8M314.36 251.8L314.21 251.8\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M321.4 261.31L320.88 261.58L314.21 258.24L314.21 251.8L314.74 251.54L321.4 254.87Z\"/></g><g class=\"iso-solid\" data-p=\"65\" data-name=\"part.spine.N\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M398.63 258.19L351.64 281.68L350.07 280.89L350.07 222.92L397.05 199.43L398.63 200.22Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M398.63 200.22L351.64 223.71L351.64 281.68L398.63 258.19Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M351.64 223.71L350.07 222.92L350.07 280.89L351.64 281.68Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M397.05 199.43L398.63 200.22L351.64 223.71L350.07 222.92Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M351.64 281.68L351.64 223.71M398.63 200.22L351.64 223.71L350.07 222.92\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M398.63 258.19L351.64 281.68L350.07 280.89L350.07 222.92L397.05 199.43L398.63 200.22Z\"/></g><g class=\"iso-solid\" data-p=\"49\" data-name=\"wall.E3\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M299.84 216.21L268.28 231.99L265.65 230.67L265.65 213.5L297.21 197.72L299.84 199.04Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M299.84 199.04L268.28 214.81L268.28 231.99L299.84 216.21Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M268.28 214.81L265.65 213.5L265.65 230.67L268.28 231.99Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M297.21 197.72L299.84 199.04L268.28 214.81L265.65 213.5Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M268.28 231.99L268.28 214.81M299.84 199.04L268.28 214.81L265.65 213.5\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M299.84 216.21L268.28 231.99L265.65 230.67L265.65 213.5L297.21 197.72L299.84 199.04Z\"/></g><g class=\"iso-solid\" data-p=\"126\" data-name=\"kit.stool0.leg0\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M332.17 279.27L331.75 279.48L331.32 279.27L331.32 265.96L331.75 265.75L332.17 265.96Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M332.17 265.96L331.75 266.17L331.75 279.48L332.17 279.27Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M331.75 266.17L331.32 265.96L331.32 279.27L331.75 279.48Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.38\" d=\"M331.75 265.75L332.17 265.96L331.75 266.17L331.32 265.96Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M331.75 279.48L331.75 266.17M332.17 265.96L331.75 266.17L331.32 265.96\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M332.17 279.27L331.75 279.48L331.32 279.27L331.32 265.96L331.75 265.75L332.17 265.96Z\"/></g><g class=\"iso-solid\" data-p=\"124\" data-name=\"kit.stool0.seat\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M338.76 262.98L331.75 266.48L324.73 262.98L324.73 261.9L331.75 258.4L338.76 261.9Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M338.76 261.9L331.75 265.41L331.75 266.48L338.76 262.98Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M331.75 265.41L324.73 261.9L324.73 262.98L331.75 266.48Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M331.75 258.4L338.76 261.9L331.75 265.41L324.73 261.9Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M331.75 266.48L331.75 265.41M338.76 261.9L331.75 265.41L324.73 261.9\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M338.56 261.9L331.75 265.31M338.56 261.9L338.76 261.9M331.75 265.31L324.93 261.9M324.93 261.9L324.73 261.9\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M338.76 262.98L331.75 266.48L324.73 262.98L324.73 261.9L331.75 258.4L338.76 261.9Z\"/></g><g class=\"iso-solid\" data-p=\"4\" data-name=\"slab.top.N\" data-mat=\"concrete\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M456.48 282.69L414.58 303.64L379.52 286.11L379.52 283.96L421.42 263.01L456.48 280.54Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M456.48 280.54L414.58 301.49L414.58 303.64L456.48 282.69Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M414.58 301.49L379.52 283.96L379.52 286.11L414.58 303.64Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M421.42 263.01L456.48 280.54L414.58 301.49L379.52 283.96Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M414.58 303.64L414.58 301.49M456.48 280.54L414.58 301.49L379.52 283.96\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M456.48 282.69L414.58 303.64L379.52 286.11L379.52 283.96L421.42 263.01L456.48 280.54Z\"/></g><g class=\"iso-solid\" data-p=\"33\" data-name=\"wall.N1\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M444.99 278.74L442.36 280.06L410.81 264.28L410.81 262.13L413.44 260.82L444.99 276.6Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M444.99 276.6L442.36 277.91L442.36 280.06L444.99 278.74Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M442.36 277.91L410.81 262.13L410.81 264.28L442.36 280.06Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M413.44 260.82L444.99 276.6L442.36 277.91L410.81 262.13Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M442.36 280.06L442.36 277.91M444.99 276.6L442.36 277.91L410.81 262.13\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M444.99 278.74L442.36 280.06L410.81 264.28L410.81 262.13L413.44 260.82L444.99 276.6Z\"/></g><g class=\"iso-solid\" data-p=\"57\" data-name=\"win.W1n\" data-mat=\"glass\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M444.12 277.04L443.24 277.47L411.69 261.7L411.69 218.75L412.56 218.32L444.12 234.09Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M444.12 234.09L443.24 234.53L443.24 277.47L444.12 277.04Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M443.24 234.53L411.69 218.75L411.69 261.7L443.24 277.47Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M412.56 218.32L444.12 234.09L443.24 234.53L411.69 218.75Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M443.24 277.47L443.24 234.53M444.12 234.09L443.24 234.53L411.69 218.75\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 0.00877 0 0.02147 428.35 247.67)\" opacity=\"0\"><path d=\"M-900.0 -1000.0H900.0V1000.0H-900.0ZM-850.0 -950.0H850.0V950.0H-850.0Z\" style=\"fill:#33373b;fill-rule:evenodd\"/><path d=\"M-25.0 -950.0H25.0V950.0H-25.0Z\" style=\"fill:#33373b;\"/><path class=\"iso-line\" data-tone=\"faint\" d=\"M-576.0 500.0L-144.0 -440.0M-396.0 600.0L-36.0 -160.0\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M444.12 277.04L443.24 277.47L411.69 261.7L411.69 218.75L412.56 218.32L444.12 234.09Z\"/></g><g class=\"iso-solid\" data-p=\"125\" data-name=\"kit.stool0.back\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M331.57 266.4L331.04 266.66L324.38 263.33L324.38 256.89L324.91 256.62L331.57 259.96Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M331.57 259.96L331.04 260.22L331.04 266.66L331.57 266.4Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M331.04 260.22L324.38 256.89L324.38 263.33L331.04 266.66Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M324.91 256.62L331.57 259.96L331.04 260.22L324.38 256.89Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M331.04 266.66L331.04 260.22M331.57 259.96L331.04 260.22L324.38 256.89\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M331.42 259.96L331.04 260.14M331.42 259.96L331.57 259.96M331.04 260.14L324.53 256.89M324.53 256.89L324.38 256.89\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M331.57 266.4L331.04 266.66L324.38 263.33L324.38 256.89L324.91 256.62L331.57 259.96Z\"/></g><g class=\"iso-solid\" data-p=\"69\" data-name=\"door.D2.B2\" data-mat=\"timber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M368.74 273.82L353.31 281.53L352.61 281.18L352.61 237.7L368.03 229.99L368.74 230.34Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M368.74 230.34L353.31 238.05L353.31 281.53L368.74 273.82Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M353.31 238.05L352.61 237.7L352.61 281.18L353.31 281.53Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M368.03 229.99L368.74 230.34L353.31 238.05L352.61 237.7Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M353.31 281.53L353.31 238.05M368.74 230.34L353.31 238.05L352.61 237.7\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 0.00877 0 0.02147 361.03 255.94)\" opacity=\"1\"><path d=\"M270.0 0.0H390.0V20.0H270.0Z\" style=\"fill:#2d2f31;\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M368.74 273.82L353.31 281.53L352.61 281.18L352.61 237.7L368.03 229.99L368.74 230.34Z\"/></g><g class=\"iso-solid\" data-p=\"47\" data-name=\"wall.E1\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M268.28 272.78L247.25 283.3L244.62 281.99L244.62 224.02L265.65 213.5L268.28 214.81Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M268.28 214.81L247.25 225.33L247.25 283.3L268.28 272.78Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M247.25 225.33L244.62 224.02L244.62 281.99L247.25 283.3Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M265.65 213.5L268.28 214.81L247.25 225.33L244.62 224.02Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M247.25 283.3L247.25 225.33M268.28 214.81L247.25 225.33L244.62 224.02\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M268.28 272.78L247.25 283.3L244.62 281.99L244.62 224.02L265.65 213.5L268.28 214.81Z\"/></g><g class=\"iso-solid\" data-p=\"34\" data-name=\"wall.N2\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M444.99 233.66L442.36 234.97L410.81 219.19L410.81 206.31L413.44 205L444.99 220.77Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M444.99 220.77L442.36 222.09L442.36 234.97L444.99 233.66Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M442.36 222.09L410.81 206.31L410.81 219.19L442.36 234.97Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M413.44 205L444.99 220.77L442.36 222.09L410.81 206.31Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M442.36 234.97L442.36 222.09M444.99 220.77L442.36 222.09L410.81 206.31\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M444.99 233.66L442.36 234.97L410.81 219.19L410.81 206.31L413.44 205L444.99 220.77Z\"/></g><g class=\"iso-solid\" data-p=\"32\" data-name=\"wall.N0\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M450.95 281.72L448.33 283.04L442.36 280.06L442.36 222.09L444.99 220.77L450.95 223.75Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M450.95 223.75L448.33 225.07L448.33 283.04L450.95 281.72Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M448.33 225.07L442.36 222.09L442.36 280.06L448.33 283.04Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M444.99 220.77L450.95 223.75L448.33 225.07L442.36 222.09Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M448.33 283.04L448.33 225.07M450.95 223.75L448.33 225.07L442.36 222.09\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M450.95 281.72L448.33 283.04L442.36 280.06L442.36 222.09L444.99 220.77L450.95 223.75Z\"/></g><g class=\"iso-solid\" data-p=\"157\" data-name=\"gutter.E\" data-mat=\"gunmetal\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M352.43 166.89L180.46 252.88L176.07 250.69L176.07 247.68L348.05 161.69L352.43 163.88Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M352.43 163.88L180.46 249.87L180.46 252.88L352.43 166.89Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M180.46 249.87L176.07 247.68L176.07 250.69L180.46 252.88Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M348.05 161.69L352.43 163.88L180.46 249.87L176.07 247.68Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M180.46 252.88L180.46 249.87M352.43 163.88L180.46 249.87L176.07 247.68\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M352.43 166.89L180.46 252.88L176.07 250.69L176.07 247.68L348.05 161.69L352.43 163.88Z\"/></g><g class=\"iso-solid\" data-p=\"185\" data-name=\"gable.N\" data-mat=\"timber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M348.75 163.36L402.31 157.93L455.86 216.92L455.86 219.07L455.16 219.42L348.05 165.86L348.05 163.71Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1;stroke-width:0.28\" d=\"M348.05 163.71L401.61 158.28L402.31 157.93L348.75 163.36Z\"/><path class=\"iso-tn\" data-r=\"f3\" data-b=\"3\" d=\"M401.61 158.28L455.16 217.27L455.86 216.92L402.31 157.93Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"M455.16 217.27L455.16 219.42L455.86 219.07L455.86 216.92Z\"/><path class=\"iso-tn\" data-r=\"f5\" d=\"\"/><path class=\"iso-tn\" data-r=\"f6\" data-b=\"3\" d=\"M455.16 219.42L348.05 165.86L348.05 163.71L401.61 158.28L455.16 217.27Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M402.31 157.93L401.61 158.28M455.86 216.92L455.16 217.27M348.05 163.71L401.61 158.28L455.16 217.27L455.16 219.42\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 0.00877 0 0.02147 402.32 192.28)\" opacity=\"0\"><path class=\"iso-line\" data-tone=\"lo\" d=\"M2995.0 0V-121.45990180032751M2935.0 0V-150.91980360065494M2875.0 0V-180.37970540098192M2815.0 0V-209.83960720130935M2755.0 0V-239.29950900163678M2695.0 0V-268.7594108019642M2635.0 0V-298.2193126022912M2575.0 0V-327.6792144026186M2515.0 0V-357.139116202946M2455.0 0V-386.59901800327344M2395.0 0V-416.0589198036009M2335.0 0V-445.5188216039283M2275.0 0V-474.9787234042553M2215.0 0V-504.43862520458276M2155.0 0V-533.8985270049102M2095.0 0V-563.3584288052376M2035.0 0V-592.818330605565M1975.0 0V-622.2782324058924M1915.0 0V-651.7381342062198M1855.0 0V-681.1980360065469M1795.0 0V-710.6579378068743M1735.0 0V-740.1178396072016M1675.0 0V-769.5777414075291M1615.0 0V-799.0376432078565M1555.0 0V-828.4975450081835M1495.0 0V-857.9574468085113M1435.0 0V-887.4173486088383M1375.0 0V-916.8772504091653M1315.0 0V-946.3371522094932M1255.0 0V-975.7970540098202M1195.0 0V-1005.256955810148M1135.0 0V-1034.716857610475M1075.0 0V-1064.176759410803M1015.0 0V-1093.6366612111299M955.0 0V-1123.096563011457M895.0 0V-1152.5564648117847M835.0 0V-1182.0163666121118M775.0 0V-1211.4762684124396M715.0 0V-1240.9361702127667M655.0 0V-1270.3960720130945M595.0 0V-1299.8559738134215M535.0 0V-1329.3158756137484M475.0 0V-1358.7757774140764M415.0 0V-1388.2356792144033M355.0 0V-1417.6955810147313M295.0 0V-1447.1554828150581M235.0 0V-1476.615384615386M175.0 0V-1506.075286415713M115.0 0V-1535.53518821604M55.0 0V-1564.9950900163678M-5.0 0V-1589.5450081833053M-65.0 0V-1560.0851063829775M-125.0 0V-1530.6252045826504M-185.0 0V-1501.1653027823227M-245.0 0V-1471.7054009819956M-305.0 0V-1442.2454991816687M-365.0 0V-1412.7855973813407M-425.0 0V-1383.3256955810139M-485.0 0V-1353.8657937806859M-545.0 0V-1324.405891980359M-605.0 0V-1294.945990180031M-665.0 0V-1265.4860883797041M-725.0 0V-1236.026186579377M-785.0 0V-1206.5662847790493M-845.0 0V-1177.1063829787222M-905.0 0V-1147.6464811783944M-965.0 0V-1118.1865793780673M-1025.0 0V-1088.7266775777405M-1085.0 0V-1059.2667757774134M-1145.0 0V-1029.8068739770856M-1205.0 0V-1000.3469721767586M-1265.0 0V-970.8870703764317M-1325.0 0V-941.4271685761047M-1385.0 0V-911.9672667757777M-1445.0 0V-882.5073649754503M-1505.0 0V-853.0474631751233M-1565.0 0V-823.5875613747959M-1625.0 0V-794.1276595744689M-1685.0 0V-764.6677577741418M-1745.0 0V-735.2078559738145M-1805.0 0V-705.7479541734874M-1865.0 0V-676.28805237316M-1925.0 0V-646.828150572833M-1985.0 0V-617.368248772506M-2045.0 0V-587.9083469721791M-2105.0 0V-558.4484451718516M-2165.0 0V-528.9885433715247M-2225.0 0V-499.5286415711973M-2285.0 0V-470.06873977087025M-2345.0 0V-440.6088379705433M-2405.0 0V-411.14893617021585M-2465.0 0V-381.6890343698889M-2525.0 0V-352.2291325695619M-2585.0 0V-322.76923076923447M-2645.0 0V-293.3093289689075M-2705.0 0V-263.8494271685805M-2765.0 0V-234.3895253682531M-2825.0 0V-204.92962356792611M-2885.0 0V-175.46972176759914M-2945.0 0V-146.0098199672717M-3005.0 0V-116.54991816694472\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M348.75 163.36L402.31 157.93L455.86 216.92L455.86 219.07L455.16 219.42L348.05 165.86L348.05 163.71Z\"/></g><g class=\"iso-solid\" data-p=\"180\" data-name=\"truss5.bottom\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M349.36 164.61L451.22 215.54L451.22 216.61L450.34 217.05L348.49 166.12L348.49 165.05Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1\" d=\"M348.49 165.05L450.34 215.98L451.22 215.54L349.36 164.61Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M450.34 215.98L450.34 217.05L451.22 216.61L451.22 215.54Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M450.34 217.05L348.49 166.12L348.49 165.05L450.34 215.98Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M451.22 215.54L450.34 215.98M348.49 165.05L450.34 215.98L450.34 217.05\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M349.36 164.61L451.22 215.54L451.22 216.61L450.34 217.05L348.49 166.12L348.49 165.05Z\"/></g><g class=\"iso-solid\" data-p=\"182\" data-name=\"truss5.topE\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M351.99 163.94L400.29 159.05L400.29 160.77L399.41 161.21L351.12 166.1L351.12 164.38Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1;stroke-width:0.35\" d=\"M351.12 164.38L399.41 159.49L400.29 159.05L351.99 163.94Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M399.41 159.49L399.41 161.21L400.29 160.77L400.29 159.05Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M399.41 161.21L351.12 166.1L351.12 164.38L399.41 159.49Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M400.29 159.05L399.41 159.49M351.12 164.38L399.41 159.49L399.41 161.21\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M351.99 163.94L400.29 159.05L400.29 160.77L399.41 161.21L351.12 166.1L351.12 164.38Z\"/></g><g class=\"iso-solid\" data-p=\"183\" data-name=\"truss5.king\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M399.94 161.12L400.64 161.48L400.64 190.25L399.77 190.69L399.06 190.34L399.06 161.56Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1\" d=\"M399.06 161.56L399.77 161.91L400.64 161.48L399.94 161.12Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M399.77 161.91L399.77 190.69L400.64 190.25L400.64 161.48Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M399.77 190.69L399.06 190.34L399.06 161.56L399.77 161.91Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M400.64 161.48L399.77 161.91M399.06 161.56L399.77 161.91L399.77 190.69\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M399.94 161.12L400.64 161.48L400.64 190.25L399.77 190.69L399.06 190.34L399.06 161.56Z\"/></g><g class=\"iso-solid\" data-p=\"13\" data-name=\"col.E1\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M247.25 283.3L243.04 285.41L240.41 284.09L240.41 226.12L244.62 224.02L247.25 225.33Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M247.25 225.33L243.04 227.44L243.04 285.41L247.25 283.3Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M243.04 227.44L240.41 226.12L240.41 284.09L243.04 285.41Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M244.62 224.02L247.25 225.33L243.04 227.44L240.41 226.12Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M243.04 285.41L243.04 227.44M247.25 225.33L243.04 227.44L240.41 226.12\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M247.15 225.33L243.04 227.39M247.15 225.33L247.25 225.33M243.04 227.39L240.51 226.12M240.51 226.12L240.41 226.12\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M247.25 283.3L243.04 285.41L240.41 284.09L240.41 226.12L244.62 224.02L247.25 225.33Z\"/></g><g class=\"iso-solid\" data-p=\"181\" data-name=\"truss5.topW\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M400.29 159.05L448.59 212.24L448.59 213.96L447.71 214.4L399.41 161.21L399.41 159.49Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M399.41 159.49L447.71 212.68L448.59 212.24L400.29 159.05Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M447.71 212.68L447.71 214.4L448.59 213.96L448.59 212.24Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M447.71 214.4L399.41 161.21L399.41 159.49L447.71 212.68Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M448.59 212.24L447.71 212.68M399.41 159.49L447.71 212.68L447.71 214.4\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M400.29 159.05L448.59 212.24L448.59 213.96L447.71 214.4L399.41 161.21L399.41 159.49Z\"/></g><g class=\"iso-solid\" data-p=\"67\" data-name=\"part.head.B2\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M369 245.77L367.42 246.56L350.85 238.27L350.85 224.1L352.43 223.32L369 231.6Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M369 231.6L367.42 232.39L367.42 246.56L369 245.77Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M367.42 232.39L350.85 224.1L350.85 238.27L367.42 246.56Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M352.43 223.32L369 231.6L367.42 232.39L350.85 224.1Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M367.42 246.56L367.42 232.39M369 231.6L367.42 232.39L350.85 224.1\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M369 245.77L367.42 246.56L350.85 238.27L350.85 224.1L352.43 223.32L369 231.6Z\"/></g><g class=\"iso-solid\" data-p=\"46\" data-name=\"wall.E0\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M243.04 285.41L203.42 305.22L200.79 303.9L200.79 245.93L240.41 226.12L243.04 227.44Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M243.04 227.44L203.42 247.24L203.42 305.22L243.04 285.41Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M203.42 247.24L200.79 245.93L200.79 303.9L203.42 305.22Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M240.41 226.12L243.04 227.44L203.42 247.24L200.79 245.93Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M203.42 305.22L203.42 247.24M243.04 227.44L203.42 247.24L200.79 245.93\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M243.04 285.41L203.42 305.22L200.79 303.9L200.79 245.93L240.41 226.12L243.04 227.44Z\"/></g><g class=\"iso-solid\" data-p=\"145\" data-name=\"svc.board\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M229.54 268.14L219.02 273.4L217.27 272.53L217.27 257.5L227.79 252.24L229.54 253.11Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M229.54 253.11L219.02 258.37L219.02 273.4L229.54 268.14Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M219.02 258.37L217.27 257.5L217.27 272.53L219.02 273.4Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M227.79 252.24L229.54 253.11L219.02 258.37L217.27 257.5Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M219.02 273.4L219.02 258.37M229.54 253.11L219.02 258.37L217.27 257.5\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M229.39 253.11L219.02 258.3M229.39 253.11L229.54 253.11M219.02 258.3L217.42 257.5M217.42 257.5L217.27 257.5\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 0.00877 0 0.02147 224.29 263.26)\" opacity=\"1\"><path d=\"M-240.0 -120.0H-212.0V-40.0H-240.0ZM-192.0 -120.0H-164.0V-40.0H-192.0ZM-144.0 -120.0H-116.0V-40.0H-144.0ZM-96.0 -120.0H-68.0V-40.0H-96.0ZM-48.0 -120.0H-20.0V-40.0H-48.0ZM0.0 -120.0H28.0V-40.0H0.0ZM48.0 -120.0H76.0V-40.0H48.0ZM96.0 -120.0H124.0V-40.0H96.0ZM144.0 -120.0H172.0V-40.0H144.0ZM192.0 -120.0H220.0V-40.0H192.0ZM-192.0 40.0H-164.0V120.0H-192.0ZM-144.0 40.0H-116.0V120.0H-144.0ZM-96.0 40.0H-68.0V120.0H-96.0ZM-48.0 40.0H-20.0V120.0H-48.0ZM0.0 40.0H28.0V120.0H0.0ZM48.0 40.0H76.0V120.0H48.0ZM96.0 40.0H124.0V120.0H96.0ZM144.0 40.0H172.0V120.0H144.0Z\" style=\"fill:#3a3d40;\"/><path class=\"iso-line\" data-tone=\"lo\" d=\"M-275.0 -325.0H275.0V325.0H-275.0Z\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M229.54 268.14L219.02 273.4L217.27 272.53L217.27 257.5L227.79 252.24L229.54 253.11Z\"/></g><g class=\"iso-solid\" data-p=\"148\" data-name=\"svc.ac.floor\" data-mat=\"porcelain\" data-seamless=\"\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M219.53 304.08L219.49 304.38L219.37 304.69L219.17 304.98L218.89 305.25L218.55 305.51L218.15 305.74L217.68 305.94L217.17 306.12L216.62 306.25L216.03 306.35L215.43 306.41L214.82 306.43L214.2 306.41L213.6 306.35L213.01 306.25L212.46 306.12L211.95 305.94L211.48 305.74L211.08 305.51L210.74 305.25L210.46 304.98L210.27 304.69L210.15 304.38L210.1 304.08L210.1 265.86L210.15 265.55L210.27 265.25L210.46 264.96L210.74 264.68L211.08 264.42L211.48 264.19L211.95 263.99L212.46 263.82L213.01 263.68L213.6 263.58L214.2 263.52L214.82 263.5L215.43 263.52L216.03 263.58L216.62 263.68L217.17 263.82L217.68 263.99L218.15 264.19L218.55 264.42L218.89 264.68L219.17 264.96L219.37 265.25L219.49 265.55L219.53 265.86Z\"/><path class=\"iso-shade\" data-shade=\"0\" data-r=\"s0\" d=\"M219.53 304.08L219.17 304.98L218.15 305.74L216.62 306.25L214.82 306.43L214.82 268.21L216.62 268.03L218.15 267.52L219.17 266.76L219.53 265.86Z\"/><path class=\"iso-shade\" data-shade=\"1\" data-r=\"s1\" d=\"M214.82 306.43L213.34 306.31L213.34 268.1L214.82 268.21Z\"/><path class=\"iso-shade\" data-shade=\"2\" data-r=\"s2\" d=\"M213.34 306.31L212.49 306.12L211.72 305.85L211.72 267.64L212.49 267.91L213.34 268.1Z\"/><path class=\"iso-shade\" data-shade=\"3\" data-r=\"s3\" d=\"M211.72 305.85L210.81 305.31L210.25 304.66L210.25 266.45L210.81 267.1L211.72 267.64Z\"/><path class=\"iso-top\" data-r=\"s4\" d=\"M210.25 304.66L210.1 304.08L210.1 265.86L210.25 266.45Z\"/><path class=\"iso-tn\" data-r=\"k0\" d=\"\"/><path class=\"iso-tn\" data-r=\"k1\" data-b=\"3\" style=\"--f:1\" d=\"M218.15 267.52L216.95 267.96L215.55 268.18L214.08 268.18L212.68 267.96L211.48 267.52L210.62 266.93L210.16 266.23L210.16 265.49L210.62 264.79L211.48 264.19L212.68 263.76L214.08 263.53L215.55 263.53L216.95 263.76L218.15 264.19L219.01 264.79L219.47 265.49L219.47 266.23L219.01 266.93Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M219.53 265.86L219.3 266.59L218.63 267.24L217.58 267.76L216.27 268.1L214.82 268.21L213.36 268.1L212.05 267.76L211 267.24L210.34 266.59L210.1 265.86\"/><path class=\"iso-line\" data-tone=\"faint\" data-r=\"inner\" d=\"M219.49 302.66L219.13 303.31L218.4 303.88L217.39 304.33L216.16 304.62L214.82 304.71L213.47 304.62L212.24 304.33L211.23 303.88L210.51 303.31L210.14 302.66M219.49 274.31L219.13 274.97L218.4 275.54L217.39 275.99L216.16 276.28L214.82 276.37L213.47 276.28L212.24 275.99L211.23 275.54L210.51 274.97L210.14 274.31M219.49 271.31L219.13 271.96L218.4 272.54L217.39 272.98L216.16 273.27L214.82 273.37L213.47 273.27L212.24 272.98L211.23 272.54L210.51 271.96L210.14 271.31\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M219.53 304.08L219.49 304.38L219.37 304.69L219.17 304.98L218.89 305.25L218.55 305.51L218.15 305.74L217.68 305.94L217.17 306.12L216.62 306.25L216.03 306.35L215.43 306.41L214.82 306.43L214.2 306.41L213.6 306.35L213.01 306.25L212.46 306.12L211.95 305.94L211.48 305.74L211.08 305.51L210.74 305.25L210.46 304.98L210.27 304.69L210.15 304.38L210.1 304.08L210.1 265.86L210.15 265.55L210.27 265.25L210.46 264.96L210.74 264.68L211.08 264.42L211.48 264.19L211.95 263.99L212.46 263.82L213.01 263.68L213.6 263.58L214.2 263.52L214.82 263.5L215.43 263.52L216.03 263.58L216.62 263.68L217.17 263.82L217.68 263.99L218.15 264.19L218.55 264.42L218.89 264.68L219.17 264.96L219.37 265.25L219.49 265.55L219.53 265.86Z\"/></g><g class=\"iso-solid\" data-p=\"70\" data-name=\"pod.base\" data-mat=\"gunmetal\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M413.88 303.64L336.74 342.21L302.38 325.03L302.38 323.41L379.52 284.85L413.88 302.03Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M413.88 302.03L336.74 340.6L336.74 342.21L413.88 303.64Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M336.74 340.6L302.38 323.41L302.38 325.03L336.74 342.21Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M379.52 284.85L413.88 302.03L336.74 340.6L302.38 323.41Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M336.74 342.21L336.74 340.6M413.88 302.03L336.74 340.6L302.38 323.41\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M413.88 303.64L336.74 342.21L302.38 325.03L302.38 323.41L379.52 284.85L413.88 302.03Z\"/></g><g class=\"iso-solid\" data-p=\"72\" data-name=\"pod.floor.robe.N\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M412.65 301.76L402.48 306.85L369.88 290.54L369.88 290.01L380.04 284.92L412.65 301.23Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M412.65 301.23L402.48 306.31L402.48 306.85L412.65 301.76Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M402.48 306.31L369.88 290.01L369.88 290.54L402.48 306.85Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M380.04 284.92L412.65 301.23L402.48 306.31L369.88 290.01Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M402.48 306.85L402.48 306.31M412.65 301.23L402.48 306.31L369.88 290.01\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M412.65 301.76L402.48 306.85L369.88 290.54L369.88 290.01L380.04 284.92L412.65 301.23Z\"/></g><g class=\"iso-solid\" data-p=\"77\" data-name=\"pod.wall.Eb\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M380.39 284.75L350.85 299.52L349.98 299.08L349.98 243.26L379.52 228.49L380.39 228.92Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M380.39 228.92L350.85 243.69L350.85 299.52L380.39 284.75Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M350.85 243.69L349.98 243.26L349.98 299.08L350.85 299.52Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M379.52 228.49L380.39 228.92L350.85 243.69L349.98 243.26Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M350.85 299.52L350.85 243.69M380.39 228.92L350.85 243.69L349.98 243.26\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M380.39 284.75L350.85 299.52L349.98 299.08L349.98 243.26L379.52 228.49L380.39 228.92Z\"/></g><g class=\"iso-solid\" data-p=\"83\" data-name=\"pod.robe.N\" data-mat=\"timber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M413 301.05L412.65 301.23L380.04 284.92L380.04 229.1L380.39 228.92L413 245.23Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" style=\"stroke-width:0.35\" d=\"M413 245.23L412.65 245.4L412.65 301.23L413 301.05Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M412.65 245.4L380.04 229.1L380.04 284.92L412.65 301.23Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.31\" d=\"M380.39 228.92L413 245.23L412.65 245.4L380.04 229.1Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M412.65 301.23L412.65 245.4M413 245.23L412.65 245.4L380.04 229.1\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 0.00877 0 0.02147 396.71 264.98)\" opacity=\"0\"><path class=\"iso-line\" data-tone=\"lo\" d=\"M0 -1000V1300M-930 -1000H930\"/><path d=\"M-40.0 -60.0H-25.0V300.0H-40.0ZM25.0 -60.0H40.0V300.0H25.0Z\" style=\"fill:#2d2f31;\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M413 301.05L412.65 301.23L380.04 284.92L380.04 229.1L380.39 228.92L413 245.23Z\"/></g><g class=\"iso-solid\" data-p=\"74\" data-name=\"pod.shower.base\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M400.9 307.64L385.13 315.53L352.52 299.22L352.52 298.9L368.3 291.01L400.9 307.32Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" style=\"stroke-width:0.29\" d=\"M400.9 307.32L385.13 315.2L385.13 315.53L400.9 307.64Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"stroke-width:0.29\" d=\"M385.13 315.2L352.52 298.9L352.52 299.22L385.13 315.53Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M368.3 291.01L400.9 307.32L385.13 315.2L352.52 298.9Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M385.13 315.53L385.13 315.2M400.9 307.32L385.13 315.2L352.52 298.9\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 -0.01753 0.00877 376.71 303.09)\" opacity=\"1\"><path class=\"iso-line\" data-tone=\"faint\" d=\"M-630 -449.9999999999997V449.9999999999997M-330 -449.9999999999997V449.9999999999997M-30 -449.9999999999997V449.9999999999997M270 -449.9999999999997V449.9999999999997M570 -449.9999999999997V449.9999999999997M870 -449.9999999999997V449.9999999999997M-930 -150H930M-930 150H930\"/><path d=\"M-569.0 0.0L-569.4 5.9L-570.5 11.6L-572.4 17.2L-575.0 22.5L-578.3 27.4L-582.2 31.8L-586.6 35.7L-591.5 39.0L-596.8 41.6L-602.4 43.5L-608.1 44.6L-614.0 45.0L-619.9 44.6L-625.6 43.5L-631.2 41.6L-636.5 39.0L-641.4 35.7L-645.8 31.8L-649.7 27.4L-653.0 22.5L-655.6 17.2L-657.5 11.6L-658.6 5.9L-659.0 0.0L-658.6 -5.9L-657.5 -11.6L-655.6 -17.2L-653.0 -22.5L-649.7 -27.4L-645.8 -31.8L-641.4 -35.7L-636.5 -39.0L-631.2 -41.6L-625.6 -43.5L-619.9 -44.6L-614.0 -45.0L-608.1 -44.6L-602.4 -43.5L-596.8 -41.6L-591.5 -39.0L-586.6 -35.7L-582.2 -31.8L-578.3 -27.4L-575.0 -22.5L-572.4 -17.2L-570.5 -11.6L-569.4 -5.9Z\" style=\"fill:#3a3e42;\"/></g><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M400.9 307.64L385.13 315.53L352.52 299.22L352.52 298.9L368.3 291.01L400.9 307.32Z\"/></g><g class=\"iso-solid\" data-p=\"81\" data-name=\"pod.wall.Ni\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M402.48 306.31L400.9 307.1L368.3 290.8L368.3 234.97L369.88 234.18L402.48 250.49Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M402.48 250.49L400.9 251.28L400.9 307.1L402.48 306.31Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M400.9 251.28L368.3 234.97L368.3 290.8L400.9 307.1Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M369.88 234.18L402.48 250.49L400.9 251.28L368.3 234.97Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M400.9 307.1L400.9 251.28M402.48 250.49L400.9 251.28L368.3 234.97\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M402.48 306.31L400.9 307.1L368.3 290.8L368.3 234.97L369.88 234.18L402.48 250.49Z\"/></g><g class=\"iso-solid\" data-p=\"30\" data-name=\"wall.P1\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M212.54 306.97L209.91 308.29L203.42 305.04L203.42 247.24L206.05 245.93L212.54 249.17Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M212.54 249.17L209.91 250.49L209.91 308.29L212.54 306.97Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M209.91 250.49L203.42 247.24L203.42 305.04L209.91 308.29Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M206.05 245.93L212.54 249.17L209.91 250.49L203.42 247.24Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M209.91 308.29L209.91 250.49M212.54 249.17L209.91 250.49L203.42 247.24\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M212.54 306.97L209.91 308.29L203.42 305.04L203.42 247.24L206.05 245.93L212.54 249.17Z\"/></g><g class=\"iso-solid\" data-p=\"73\" data-name=\"pod.floor\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M385.13 315.53L347.96 334.11L315.35 317.81L315.35 317.27L352.52 298.69L385.13 314.99Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M385.13 314.99L347.96 333.57L347.96 334.11L385.13 315.53Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M347.96 333.57L315.35 317.27L315.35 317.81L347.96 334.11Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M352.52 298.69L385.13 314.99L347.96 333.57L315.35 317.27Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M347.96 334.11L347.96 333.57M385.13 314.99L347.96 333.57L315.35 317.27\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 -0.01753 0.00877 350.24 316.12)\" opacity=\"1\"><path class=\"iso-line\" data-tone=\"faint\" d=\"M-630 -1060V1060M-330 -1060V1060M-30 -1060V1060M270 -1060V1060M570 -1060V1060M870 -1060V1060M-930 -760H930M-930 -460H930M-930 -160H930M-930 140H930M-930 440H930M-930 740H930M-930 1040H930\"/><path d=\"M-20.0 -135.0L-20.3 -129.8L-21.4 -124.6L-23.0 -119.7L-25.4 -115.0L-28.3 -110.6L-31.7 -106.7L-35.6 -103.3L-40.0 -100.4L-44.7 -98.0L-49.6 -96.4L-54.8 -95.3L-60.0 -95.0L-65.2 -95.3L-70.4 -96.4L-75.3 -98.0L-80.0 -100.4L-84.4 -103.3L-88.3 -106.7L-91.7 -110.6L-94.6 -115.0L-97.0 -119.7L-98.6 -124.6L-99.7 -129.8L-100.0 -135.0L-99.7 -140.2L-98.6 -145.4L-97.0 -150.3L-94.6 -155.0L-91.7 -159.4L-88.3 -163.3L-84.4 -166.7L-80.0 -169.6L-75.3 -172.0L-70.4 -173.6L-65.2 -174.7L-60.0 -175.0L-54.8 -174.7L-49.6 -173.6L-44.7 -172.0L-40.0 -169.6L-35.6 -166.7L-31.7 -163.3L-28.3 -159.4L-25.4 -155.0L-23.0 -150.3L-21.4 -145.4L-20.3 -140.2Z\" style=\"fill:#3a3e42;\"/></g><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M385.13 315.53L347.96 334.11L315.35 317.81L315.35 317.27L352.52 298.69L385.13 314.99Z\"/></g><g class=\"iso-solid\" data-p=\"79\" data-name=\"pod.door.D3\" data-mat=\"glass\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M364.53 306.34L363.83 306.69L350.15 299.85L350.15 256.37L350.85 256.02L364.53 262.86Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M364.53 262.86L363.83 263.21L363.83 306.69L364.53 306.34Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M363.83 263.21L350.15 256.37L350.15 299.85L363.83 306.69Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M350.85 256.02L364.53 262.86L363.83 263.21L350.15 256.37Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M363.83 306.69L363.83 263.21M364.53 262.86L363.83 263.21L350.15 256.37\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 0 0.02147 356.98 281.53)\" opacity=\"1\"><path d=\"M-390.0 -1012.5H390.0V1012.5H-390.0ZM-350.0 -972.5H350.0V972.5H-350.0Z\" style=\"fill:#33373b;fill-rule:evenodd\"/><path class=\"iso-line\" data-tone=\"faint\" d=\"M-249.6 506.3L-62.4 -445.5M-171.6 607.5L-15.6 -162.0\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M364.53 306.34L363.83 306.69L350.15 299.85L350.15 256.37L350.85 256.02L364.53 262.86Z\"/></g><g class=\"iso-solid\" data-p=\"78\" data-name=\"pod.wall.Eh\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M350.85 255.72L336.92 262.69L336.04 262.25L336.04 250.22L349.98 243.26L350.85 243.69Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M350.85 243.69L336.92 250.66L336.92 262.69L350.85 255.72Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M336.92 250.66L336.04 250.22L336.04 262.25L336.92 262.69Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M349.98 243.26L350.85 243.69L336.92 250.66L336.04 250.22Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M336.92 262.69L336.92 250.66M350.85 243.69L336.92 250.66L336.04 250.22\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M350.85 255.72L336.92 262.69L336.04 262.25L336.04 250.22L349.98 243.26L350.85 243.69Z\"/></g><g class=\"iso-solid\" data-p=\"97\" data-name=\"pod.shower.screen\" data-mat=\"glass\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M385.06 315.02L384.88 315.11L374.36 309.85L374.36 266.91L374.54 266.82L385.06 272.08Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" style=\"stroke-width:0.18\" d=\"M385.06 272.08L384.88 272.17L384.88 315.11L385.06 315.02Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M384.88 272.17L374.36 266.91L374.36 309.85L384.88 315.11Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.16\" d=\"M374.54 266.82L385.06 272.08L384.88 272.17L374.36 266.91Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M384.88 315.11L384.88 272.17M385.06 272.08L384.88 272.17L374.36 266.91\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M385.06 315.02L384.88 315.11L374.36 309.85L374.36 266.91L374.54 266.82L385.06 272.08Z\"/></g><g class=\"iso-solid\" data-p=\"86\" data-name=\"pod.vanity\" data-mat=\"timber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M384.78 309.8L375.13 314.62L365.49 309.8L365.49 296.81L375.13 291.99L384.78 296.81Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M384.78 296.81L375.13 301.63L375.13 314.62L384.78 309.8Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M375.13 301.63L365.49 296.81L365.49 309.8L375.13 314.62Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M375.13 291.99L384.78 296.81L375.13 301.63L365.49 296.81Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M375.13 314.62L375.13 301.63M384.78 296.81L375.13 301.63L365.49 296.81\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 0 0.02147 370.3 300.89)\" opacity=\"0\"><path class=\"iso-line\" data-tone=\"lo\" d=\"M0 -302.5V302.5\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M384.78 309.8L375.13 314.62L365.49 309.8L365.49 296.81L375.13 291.99L384.78 296.81Z\"/></g><g class=\"iso-solid\" data-p=\"5\" data-name=\"porch.tile\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M250.58 328.79L230.68 338.74L175.63 311.22L175.63 311.05L195.53 301.1L250.58 328.62Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" style=\"stroke-width:0.15\" d=\"M250.58 328.62L230.68 338.57L230.68 338.74L250.58 328.79Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"stroke-width:0.15\" d=\"M230.68 338.57L175.63 311.05L175.63 311.22L230.68 338.74Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M195.53 301.1L250.58 328.62L230.68 338.57L175.63 311.05Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M230.68 338.74L230.68 338.57M250.58 328.62L230.68 338.57L175.63 311.05\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 -0.01753 0.00877 213.11 319.82)\" opacity=\"1\"><path class=\"iso-line\" data-tone=\"faint\" d=\"M-970 -567.5V567.5M-370 -567.5V567.5M230 -567.5V567.5M830 -567.5V567.5M1430 -567.5V567.5M-1570 33H1570\"/></g><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M250.58 328.79L230.68 338.74L175.63 311.22L175.63 311.05L195.53 301.1L250.58 328.62Z\"/></g><g class=\"iso-solid\" data-p=\"15\" data-name=\"porch.post\" data-mat=\"timber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M193.95 311.71L189.4 313.98L184.84 311.71L184.84 253.91L189.4 251.63L193.95 253.91Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M193.95 253.91L189.4 256.19L189.4 313.98L193.95 311.71Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M189.4 256.19L184.84 253.91L184.84 311.71L189.4 313.98Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M189.4 251.63L193.95 253.91L189.4 256.19L184.84 253.91Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M189.4 313.98L189.4 256.19M193.95 253.91L189.4 256.19L184.84 253.91\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M193.88 253.91L189.4 256.15M193.88 253.91L193.95 253.91M189.4 256.15L184.91 253.91M184.91 253.91L184.84 253.91\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 0 0.02147 187.11 283.95)\" opacity=\"1\"><path class=\"iso-line\" data-tone=\"lo\" d=\"M-98 -1341.9999999999998V1341.9999999999998M-66 -1341.9999999999998V1341.9999999999998M-34 -1341.9999999999998V1341.9999999999998M-2 -1341.9999999999998V1341.9999999999998M30 -1341.9999999999998V1341.9999999999998M62 -1341.9999999999998V1341.9999999999998M94 -1341.9999999999998V1341.9999999999998\"/></g><g data-r=\"plane1\" transform=\"matrix(0.01753 -0.00877 0 0.02147 187.11 281.66)\" opacity=\"0\"><path class=\"iso-line\" data-tone=\"lo\" d=\"M-98 -1341.9999999999998V1341.9999999999998M-66 -1341.9999999999998V1341.9999999999998M-34 -1341.9999999999998V1341.9999999999998M-2 -1341.9999999999998V1341.9999999999998M30 -1341.9999999999998V1341.9999999999998M62 -1341.9999999999998V1341.9999999999998M94 -1341.9999999999998V1341.9999999999998\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M193.95 311.71L189.4 313.98L184.84 311.71L184.84 253.91L189.4 251.63L193.95 253.91Z\"/></g><g class=\"iso-solid\" data-p=\"62\" data-name=\"door.D4.fixed\" data-mat=\"glass\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M232.26 318.15L231.73 318.41L210.7 307.89L210.7 252.24L211.22 251.98L232.26 262.5Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M232.26 262.5L231.73 262.76L231.73 318.41L232.26 318.15Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M231.73 262.76L210.7 252.24L210.7 307.89L231.73 318.41Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M211.22 251.98L232.26 262.5L231.73 262.76L210.7 252.24Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M231.73 318.41L231.73 262.76M232.26 262.5L231.73 262.76L210.7 252.24\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 0 0.02147 221.2 285.33)\" opacity=\"1\"><path d=\"M-600.0 -1296.0H600.0V1296.0H-600.0ZM-540.0 -1236.0H540.0V1236.0H-540.0Z\" style=\"fill:#33373b;fill-rule:evenodd\"/><path class=\"iso-line\" data-tone=\"faint\" d=\"M-384.0 648.0L-96.0 -570.2M-264.0 777.6L-24.0 -207.4\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M232.26 318.15L231.73 318.41L210.7 307.89L210.7 252.24L211.22 251.98L232.26 262.5Z\"/></g><g class=\"iso-solid\" data-p=\"63\" data-name=\"door.D4.leaf\" data-mat=\"glass\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M247.16 326.3L246.46 326.65L230.86 318.85L230.86 263.39L231.56 263.04L247.16 270.84Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M247.16 270.84L246.46 271.19L246.46 326.65L247.16 326.3Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M246.46 271.19L230.86 263.39L230.86 318.85L246.46 326.65Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M231.56 263.04L247.16 270.84L246.46 271.19L230.86 263.39Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M246.46 326.65L246.46 271.19M247.16 270.84L246.46 271.19L230.86 263.39\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 0 0.02147 238.65 295.03)\" opacity=\"1\"><path d=\"M-445.0 -1291.5H445.0V1291.5H-445.0ZM-365.0 -1211.5H365.0V1211.5H-365.0Z\" style=\"fill:#33373b;fill-rule:evenodd\"/><path class=\"iso-line\" data-tone=\"faint\" d=\"M-284.8 645.7L-71.2 -568.3M-195.8 774.9L-17.8 -206.6\"/><path d=\"M315.0 -60.0H335.0V260.0H315.0Z\" style=\"fill:#c9ccd0;\"/></g><g data-r=\"plane1\" transform=\"matrix(0.01753 0.00877 0 0.02147 239.37 294.67)\" opacity=\"0\"><path d=\"M-445.0 -1291.5H445.0V1291.5H-445.0ZM-365.0 -1211.5H365.0V1211.5H-365.0Z\" style=\"fill:#33373b;fill-rule:evenodd\"/><path class=\"iso-line\" data-tone=\"faint\" d=\"M-284.8 645.7L-71.2 -568.3M-195.8 774.9L-17.8 -206.6\"/><path d=\"M-335.0 -60.0H-315.0V260.0H-335.0Z\" style=\"fill:#c9ccd0;\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M247.16 326.3L246.46 326.65L230.86 318.85L230.86 263.39L231.56 263.04L247.16 270.84Z\"/></g><g class=\"iso-solid\" data-p=\"100\" data-name=\"pod.shower.rose\" data-mat=\"chrome\" data-seamless=\"\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M390.2 265.12L390.18 265.3L390.11 265.47L390 265.64L389.84 265.8L389.64 265.95L389.4 266.08L389.14 266.2L388.84 266.3L388.52 266.38L388.18 266.44L387.83 266.47L387.48 266.48L387.12 266.47L386.77 266.44L386.43 266.38L386.11 266.3L385.82 266.2L385.55 266.08L385.31 265.95L385.11 265.8L384.96 265.64L384.84 265.47L384.77 265.3L384.75 265.12L384.75 264.58L384.77 264.4L384.84 264.23L384.96 264.06L385.11 263.9L385.31 263.75L385.55 263.62L385.82 263.5L386.11 263.4L386.43 263.32L386.77 263.26L387.12 263.23L387.48 263.22L387.83 263.23L388.18 263.26L388.52 263.32L388.84 263.4L389.14 263.5L389.4 263.62L389.64 263.75L389.84 263.9L390 264.06L390.11 264.23L390.18 264.4L390.2 264.58Z\"/><path class=\"iso-shade\" data-shade=\"0\" data-r=\"s0\" d=\"M390.2 265.12L390 265.64L389.4 266.08L388.52 266.38L387.48 266.48L387.48 265.95L388.52 265.84L389.4 265.55L390 265.1L390.2 264.58Z\"/><path class=\"iso-shade\" data-shade=\"1\" data-r=\"s1\" d=\"M387.48 266.48L386.62 266.41L386.62 265.88L387.48 265.95Z\"/><path class=\"iso-shade\" data-shade=\"2\" data-r=\"s2\" d=\"M386.62 266.41L386.13 266.3L385.69 266.15L385.69 265.61L386.13 265.77L386.62 265.88Z\"/><path class=\"iso-shade\" data-shade=\"3\" data-r=\"s3\" d=\"M385.69 266.15L385.16 265.84L384.83 265.46L384.83 264.92L385.16 265.3L385.69 265.61Z\"/><path class=\"iso-top\" data-r=\"s4\" d=\"M384.83 265.46L384.75 265.12L384.75 264.58L384.83 264.92Z\"/><path class=\"iso-tn\" data-r=\"k0\" d=\"\"/><path class=\"iso-tn\" data-r=\"k1\" data-b=\"3\" style=\"--f:1\" d=\"M389.4 265.55L388.52 265.84L387.48 265.95L386.43 265.84L385.55 265.55L384.96 265.1L384.75 264.58L384.96 264.06L385.55 263.62L386.43 263.32L387.48 263.22L388.52 263.32L389.4 263.62L390 264.06L390.2 264.58L390 265.1Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M390.2 264.58L389.84 265.26L388.84 265.76L387.48 265.95L386.11 265.76L385.11 265.26L384.75 264.58\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M390.2 265.12L390.18 265.3L390.11 265.47L390 265.64L389.84 265.8L389.64 265.95L389.4 266.08L389.14 266.2L388.84 266.3L388.52 266.38L388.18 266.44L387.83 266.47L387.48 266.48L387.12 266.47L386.77 266.44L386.43 266.38L386.11 266.3L385.82 266.2L385.55 266.08L385.31 265.95L385.11 265.8L384.96 265.64L384.84 265.47L384.77 265.3L384.75 265.12L384.75 264.58L384.77 264.4L384.84 264.23L384.96 264.06L385.11 263.9L385.31 263.75L385.55 263.62L385.82 263.5L386.11 263.4L386.43 263.32L386.77 263.26L387.12 263.23L387.48 263.22L387.83 263.23L388.18 263.26L388.52 263.32L388.84 263.4L389.14 263.5L389.4 263.62L389.64 263.75L389.84 263.9L390 264.06L390.11 264.23L390.18 264.4L390.2 264.58Z\"/></g><g class=\"iso-solid\" data-p=\"85\" data-name=\"pod.washer\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M374.78 319.95L364.27 325.21L354.27 320.21L354.27 302.17L364.79 296.91L374.78 301.91Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M374.78 301.91L364.27 307.17L364.27 325.21L374.78 319.95Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M364.27 307.17L354.27 302.17L354.27 320.21L364.27 325.21Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M364.79 296.91L374.78 301.91L364.27 307.17L354.27 302.17Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M364.27 325.21L364.27 307.17M374.78 301.91L364.27 307.17L354.27 302.17\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M374.59 301.91L364.27 307.07M374.59 301.91L374.78 301.91M364.27 307.07L354.47 302.17M354.47 302.17L354.27 302.17\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 0 0.02147 359.52 308.56)\" opacity=\"0\"><path d=\"M200.0 60.0L198.3 86.1L193.2 111.8L184.8 136.5L173.2 160.0L158.7 181.8L141.4 201.4L121.8 218.7L100.0 233.2L76.5 244.8L51.8 253.2L26.1 258.3L0.0 260.0L-26.1 258.3L-51.8 253.2L-76.5 244.8L-100.0 233.2L-121.8 218.7L-141.4 201.4L-158.7 181.8L-173.2 160.0L-184.8 136.5L-193.2 111.8L-198.3 86.1L-200.0 60.0L-198.3 33.9L-193.2 8.2L-184.8 -16.5L-173.2 -40.0L-158.7 -61.8L-141.4 -81.4L-121.8 -98.7L-100.0 -113.2L-76.5 -124.8L-51.8 -133.2L-26.1 -138.3L-0.0 -140.0L26.1 -138.3L51.8 -133.2L76.5 -124.8L100.0 -113.2L121.8 -98.7L141.4 -81.4L158.7 -61.8L173.2 -40.0L184.8 -16.5L193.2 8.2L198.3 33.9Z\" style=\"fill:#3a3e42;\"/><path d=\"M150.0 60.0L148.7 79.6L144.9 98.8L138.6 117.4L129.9 135.0L119.0 151.3L106.1 166.1L91.3 179.0L75.0 189.9L57.4 198.6L38.8 204.9L19.6 208.7L0.0 210.0L-19.6 208.7L-38.8 204.9L-57.4 198.6L-75.0 189.9L-91.3 179.0L-106.1 166.1L-119.0 151.3L-129.9 135.0L-138.6 117.4L-144.9 98.8L-148.7 79.6L-150.0 60.0L-148.7 40.4L-144.9 21.2L-138.6 2.6L-129.9 -15.0L-119.0 -31.3L-106.1 -46.1L-91.3 -59.0L-75.0 -69.9L-57.4 -78.6L-38.8 -84.9L-19.6 -88.7L-0.0 -90.0L19.6 -88.7L38.8 -84.9L57.4 -78.6L75.0 -69.9L91.3 -59.0L106.1 -46.1L119.0 -31.3L129.9 -15.0L138.6 2.6L144.9 21.2L148.7 40.4Z\" style=\"fill:#1c1f22;\"/><path class=\"iso-line\" data-tone=\"lo\" d=\"M-260.0 -390.0H260.0V-310.0H-260.0Z\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M374.78 319.95L364.27 325.21L354.27 320.21L354.27 302.17L364.79 296.91L374.78 301.91Z\"/></g><g class=\"iso-solid\" data-p=\"99\" data-name=\"pod.shower.arm\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M392.23 266.67L391.88 266.85L387.3 264.56L387.3 264.13L387.65 263.96L392.23 266.25Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" style=\"stroke-width:0.35\" d=\"M392.23 266.25L391.88 266.42L391.88 266.85L392.23 266.67Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"stroke-width:0.38\" d=\"M391.88 266.42L387.3 264.13L387.3 264.56L391.88 266.85Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.31\" d=\"M387.65 263.96L392.23 266.25L391.88 266.42L387.3 264.13Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M391.88 266.85L391.88 266.42M392.23 266.25L391.88 266.42L387.3 264.13\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M392.23 266.67L391.88 266.85L387.3 264.56L387.3 264.13L387.65 263.96L392.23 266.25Z\"/></g><g class=\"iso-solid\" data-p=\"98\" data-name=\"pod.shower.riser\" data-mat=\"chrome\" data-seamless=\"\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M392.59 289.22L392.58 289.24L392.58 289.26L392.57 289.28L392.55 289.29L392.53 289.31L392.51 289.32L392.48 289.33L392.45 289.34L392.42 289.35L392.39 289.36L392.35 289.36L392.31 289.36L392.28 289.36L392.24 289.36L392.21 289.35L392.18 289.34L392.15 289.33L392.12 289.32L392.1 289.31L392.08 289.29L392.06 289.28L392.05 289.26L392.04 289.24L392.04 289.22L392.04 266.46L392.04 266.45L392.05 266.43L392.06 266.41L392.08 266.4L392.1 266.38L392.12 266.37L392.15 266.36L392.18 266.35L392.21 266.34L392.24 266.33L392.28 266.33L392.31 266.33L392.35 266.33L392.39 266.33L392.42 266.34L392.45 266.35L392.48 266.36L392.51 266.37L392.53 266.38L392.55 266.4L392.57 266.41L392.58 266.43L392.58 266.45L392.59 266.46Z\"/><path class=\"iso-shade\" data-shade=\"0\" data-r=\"s0\" d=\"M392.59 289.22L392.57 289.28L392.51 289.32L392.42 289.35L392.31 289.36L392.31 266.6L392.42 266.59L392.51 266.56L392.57 266.52L392.59 266.46Z\"/><path class=\"iso-shade\" data-shade=\"1\" data-r=\"s1\" d=\"M392.31 289.36L392.23 289.35L392.23 266.59L392.31 266.6Z\"/><path class=\"iso-shade\" data-shade=\"2\" data-r=\"s2\" d=\"M392.23 289.35L392.18 289.34L392.14 289.33L392.14 266.57L392.18 266.58L392.23 266.59Z\"/><path class=\"iso-shade\" data-shade=\"3\" data-r=\"s3\" d=\"M392.14 289.33L392.08 289.3L392.05 289.26L392.05 266.5L392.08 266.54L392.14 266.57Z\"/><path class=\"iso-top\" data-r=\"s4\" d=\"M392.05 289.26L392.04 289.22L392.04 266.46L392.05 266.5Z\"/><path class=\"iso-tn\" data-r=\"k0\" d=\"\"/><path class=\"iso-tn\" data-r=\"k1\" data-b=\"3\" style=\"--f:1;stroke-width:0.27\" d=\"M392.51 266.56L392.42 266.59L392.31 266.6L392.21 266.59L392.12 266.56L392.06 266.52L392.04 266.46L392.06 266.41L392.12 266.37L392.21 266.34L392.31 266.33L392.42 266.34L392.51 266.37L392.57 266.41L392.59 266.46L392.57 266.52Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M392.59 266.46L392.51 266.56L392.31 266.6L392.12 266.56L392.04 266.46\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M392.59 289.22L392.58 289.24L392.58 289.26L392.57 289.28L392.55 289.29L392.53 289.31L392.51 289.32L392.48 289.33L392.45 289.34L392.42 289.35L392.39 289.36L392.35 289.36L392.31 289.36L392.28 289.36L392.24 289.36L392.21 289.35L392.18 289.34L392.15 289.33L392.12 289.32L392.1 289.31L392.08 289.29L392.06 289.28L392.05 289.26L392.04 289.24L392.04 289.22L392.04 266.46L392.04 266.45L392.05 266.43L392.06 266.41L392.08 266.4L392.1 266.38L392.12 266.37L392.15 266.36L392.18 266.35L392.21 266.34L392.24 266.33L392.28 266.33L392.31 266.33L392.35 266.33L392.39 266.33L392.42 266.34L392.45 266.35L392.48 266.36L392.51 266.37L392.53 266.38L392.55 266.4L392.57 266.41L392.58 266.43L392.58 266.45L392.59 266.46Z\"/></g><g class=\"iso-solid\" data-p=\"87\" data-name=\"pod.vanity.side\" data-mat=\"timber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M364.23 325.44L363.91 325.6L353.92 320.6L353.92 302.24L354.24 302.08L364.23 307.08Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" style=\"stroke-width:0.32\" d=\"M364.23 307.08L363.91 307.24L363.91 325.6L364.23 325.44Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M363.91 307.24L353.92 302.24L353.92 320.6L363.91 325.6Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.28\" d=\"M354.24 302.08L364.23 307.08L363.91 307.24L353.92 302.24Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M363.91 325.6L363.91 307.24M364.23 307.08L363.91 307.24L353.92 302.24\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M364.23 325.44L363.91 325.6L353.92 320.6L353.92 302.24L354.24 302.08L364.23 307.08Z\"/></g><g class=\"iso-solid\" data-p=\"88\" data-name=\"pod.vanity.top\" data-mat=\"bench\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M384.78 296.81L363.91 307.24L353.75 302.15L353.75 301.3L374.61 290.86L384.78 295.95Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M384.78 295.95L363.91 306.38L363.91 307.24L384.78 296.81Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M363.91 306.38L353.75 301.3L353.75 302.15L363.91 307.24Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M374.61 290.86L384.78 295.95L363.91 306.38L353.75 301.3Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M363.91 307.24L363.91 306.38M384.78 295.95L363.91 306.38L353.75 301.3\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M384.78 296.81L363.91 307.24L353.75 302.15L353.75 301.3L374.61 290.86L384.78 295.95Z\"/></g><g class=\"iso-solid\" data-p=\"89\" data-name=\"pod.basin\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M381.88 295.64L374.52 299.32L368.56 296.34L368.56 294.09L375.92 290.41L381.88 293.39Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M381.88 293.39L374.52 297.07L374.52 299.32L381.88 295.64Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M374.52 297.07L368.56 294.09L368.56 296.34L374.52 299.32Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M375.92 290.41L381.88 293.39L374.52 297.07L368.56 294.09Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M374.52 299.32L374.52 297.07M381.88 293.39L374.52 297.07L368.56 294.09\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M381.39 293.39L374.52 296.82M381.39 293.39L381.88 293.39M374.52 296.82L369.06 294.09M369.06 294.09L368.56 294.09\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M381.88 295.64L374.52 299.32L368.56 296.34L368.56 294.09L375.92 290.41L381.88 293.39Z\"/></g><g class=\"iso-solid\" data-p=\"92\" data-name=\"pod.wc.pan\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M356.11 326.52L349.8 329.67L342.18 325.86L342.18 316.84L348.49 313.69L356.11 317.5Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M356.11 317.5L349.8 320.65L349.8 329.67L356.11 326.52Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M349.8 320.65L342.18 316.84L342.18 325.86L349.8 329.67Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M348.49 313.69L356.11 317.5L349.8 320.65L342.18 316.84Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M349.8 329.67L349.8 320.65M356.11 317.5L349.8 320.65L342.18 316.84\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M355.12 317.5L349.8 320.16M355.12 317.5L356.11 317.5M349.8 320.16L343.17 316.84M343.17 316.84L342.18 316.84\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M356.11 326.52L349.8 329.67L342.18 325.86L342.18 316.84L348.49 313.69L356.11 317.5Z\"/></g><g class=\"iso-solid\" data-p=\"64\" data-name=\"part.spine.S\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M297.3 308.85L256.63 329.19L255.05 328.4L255.05 270.43L295.72 250.09L297.3 250.88Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M297.3 250.88L256.63 271.22L256.63 329.19L297.3 308.85Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M256.63 271.22L255.05 270.43L255.05 328.4L256.63 329.19Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M295.72 250.09L297.3 250.88L256.63 271.22L255.05 270.43Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M256.63 329.19L256.63 271.22M297.3 250.88L256.63 271.22L255.05 270.43\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M297.3 308.85L256.63 329.19L255.05 328.4L255.05 270.43L295.72 250.09L297.3 250.88Z\"/></g><g class=\"iso-solid\" data-p=\"68\" data-name=\"door.D2.B1\" data-mat=\"timber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M297.03 309.67L281.61 317.38L280.91 317.03L280.91 273.55L296.33 265.84L297.03 266.19Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M297.03 266.19L281.61 273.9L281.61 317.38L297.03 309.67Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M281.61 273.9L280.91 273.55L280.91 317.03L281.61 317.38Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M296.33 265.84L297.03 266.19L281.61 273.9L280.91 273.55Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M281.61 317.38L281.61 273.9M297.03 266.19L281.61 273.9L280.91 273.55\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 0.00877 0 0.02147 289.33 291.79)\" opacity=\"1\"><path d=\"M-390.0 0.0H-270.0V20.0H-390.0Z\" style=\"fill:#2d2f31;\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M297.03 309.67L281.61 317.38L280.91 317.03L280.91 273.55L296.33 265.84L297.03 266.19Z\"/></g><g class=\"iso-solid\" data-p=\"71\" data-name=\"pod.floor.robe.S\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M346.38 334.9L336.22 339.98L303.61 323.68L303.61 323.14L313.78 318.06L346.38 334.36Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M346.38 334.36L336.22 339.44L336.22 339.98L346.38 334.9Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M336.22 339.44L303.61 323.14L303.61 323.68L336.22 339.98Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M313.78 318.06L346.38 334.36L336.22 339.44L303.61 323.14Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M336.22 339.98L336.22 339.44M346.38 334.36L336.22 339.44L303.61 323.14\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M346.38 334.9L336.22 339.98L303.61 323.68L303.61 323.14L313.78 318.06L346.38 334.36Z\"/></g><g class=\"iso-solid\" data-p=\"66\" data-name=\"part.head.B1\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M314.48 273.03L312.9 273.82L296.33 265.54L296.33 251.36L297.91 250.58L314.48 258.86Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M314.48 258.86L312.9 259.65L312.9 273.82L314.48 273.03Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M312.9 259.65L296.33 251.36L296.33 265.54L312.9 273.82Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M297.91 250.58L314.48 258.86L312.9 259.65L296.33 251.36Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M312.9 273.82L312.9 259.65M314.48 258.86L312.9 259.65L296.33 251.36\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M314.48 273.03L312.9 273.82L296.33 265.54L296.33 251.36L297.91 250.58L314.48 258.86Z\"/></g><g class=\"iso-solid\" data-p=\"76\" data-name=\"pod.wall.Ea\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M336.92 306.49L303.26 323.32L302.38 322.88L302.38 267.05L336.04 250.22L336.92 250.66Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M336.92 250.66L303.26 267.49L303.26 323.32L336.92 306.49Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M303.26 267.49L302.38 267.05L302.38 322.88L303.26 323.32Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M336.04 250.22L336.92 250.66L303.26 267.49L302.38 267.05Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M303.26 323.32L303.26 267.49M336.92 250.66L303.26 267.49L302.38 267.05\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M336.92 306.49L303.26 323.32L302.38 322.88L302.38 267.05L336.04 250.22L336.92 250.66Z\"/></g><g class=\"iso-solid\" data-p=\"90\" data-name=\"pod.mirror\" data-mat=\"timber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M384.78 289.4L364.27 299.66L361.64 298.34L361.64 283.31L382.15 273.06L384.78 274.37Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M384.78 274.37L364.27 284.63L364.27 299.66L384.78 289.4Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M364.27 284.63L361.64 283.31L361.64 298.34L364.27 299.66Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M382.15 273.06L384.78 274.37L364.27 284.63L361.64 283.31Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M364.27 299.66L364.27 284.63M384.78 274.37L364.27 284.63L361.64 283.31\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 0 0.02147 371.88 285.69)\" opacity=\"0\"><path d=\"M-573.0 -338.0H573.0V338.0H-573.0Z\" style=\"fill:#c3c8cc;\"/><path class=\"iso-line\" data-tone=\"lo\" d=\"M0 -350V350\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M384.78 289.4L364.27 299.66L361.64 298.34L361.64 283.31L382.15 273.06L384.78 274.37Z\"/></g><g class=\"iso-solid\" data-p=\"91\" data-name=\"pod.wc.cistern\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M359.27 327.92L352.61 331.25L349.63 329.76L349.63 312.15L356.29 308.82L359.27 310.31Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M359.27 310.31L352.61 313.64L352.61 331.25L359.27 327.92Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M352.61 313.64L349.63 312.15L349.63 329.76L352.61 331.25Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M356.29 308.82L359.27 310.31L352.61 313.64L349.63 312.15Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M352.61 331.25L352.61 313.64M359.27 310.31L352.61 313.64L349.63 312.15\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M358.9 310.31L352.61 313.46M358.9 310.31L359.27 310.31M352.61 313.46L350 312.15M350 312.15L349.63 312.15\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M359.27 327.92L352.61 331.25L349.63 329.76L349.63 312.15L356.29 308.82L359.27 310.31Z\"/></g><g class=\"iso-solid\" data-p=\"96\" data-name=\"pod.tissue\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M344.19 316.79L342.18 317.8L340.07 316.75L340.07 314.17L342.09 313.16L344.19 314.21Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M344.19 314.21L342.18 315.22L342.18 317.8L344.19 316.79Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M342.18 315.22L340.07 314.17L340.07 316.75L342.18 317.8Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M342.09 313.16L344.19 314.21L342.18 315.22L340.07 314.17Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M342.18 317.8L342.18 315.22M344.19 314.21L342.18 315.22L340.07 314.17\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M344.04 314.21L342.18 315.15M344.04 314.21L344.19 314.21M342.18 315.15L340.22 314.17M340.22 314.17L340.07 314.17\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M344.19 316.79L342.18 317.8L340.07 316.75L340.07 314.17L342.09 313.16L344.19 314.21Z\"/></g><g class=\"iso-solid\" data-p=\"93\" data-name=\"pod.rail\" data-mat=\"rubber\" data-seamless=\"\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M336.48 309.7L336.45 309.69L336.43 309.66L336.41 309.63L336.39 309.6L336.38 309.56L336.38 309.52L336.37 309.48L336.38 309.43L336.39 309.38L336.4 309.33L336.42 309.29L336.44 309.24L336.46 309.19L336.49 309.15L336.52 309.11L336.55 309.08L336.59 309.05L336.63 309.02L336.66 309L336.7 308.99L336.73 308.98L336.77 308.98L336.8 308.98L336.83 308.99L347.35 314.25L347.38 314.27L347.4 314.29L347.42 314.32L347.43 314.35L347.45 314.39L347.45 314.43L347.45 314.48L347.45 314.52L347.44 314.57L347.43 314.62L347.41 314.67L347.39 314.72L347.36 314.76L347.34 314.8L347.31 314.84L347.27 314.88L347.24 314.91L347.2 314.93L347.16 314.95L347.13 314.97L347.09 314.98L347.06 314.98L347.03 314.97L347 314.96Z\"/><path class=\"iso-shade\" data-shade=\"0\" data-r=\"s0\" d=\"M336.48 309.7L336.41 309.64L346.93 314.9L347 314.96Z\"/><path class=\"iso-shade\" data-shade=\"1\" data-r=\"s1\" d=\"M336.41 309.64L336.39 309.59L346.91 314.84L346.93 314.9Z\"/><path class=\"iso-shade\" data-shade=\"2\" data-r=\"s2\" d=\"M336.8 308.98L336.83 308.99L347.35 314.25L347.32 314.24ZM336.39 309.59L336.37 309.5L346.89 314.76L346.91 314.84Z\"/><path class=\"iso-shade\" data-shade=\"3\" data-r=\"s3\" d=\"M336.73 308.98L336.8 308.98L347.32 314.24L347.25 314.24ZM336.37 309.5L336.38 309.4L346.9 314.66L346.89 314.76Z\"/><path class=\"iso-top\" data-r=\"s4\" d=\"M336.38 309.4L336.42 309.29L336.48 309.17L336.55 309.08L336.64 309.01L336.73 308.98L347.25 314.24L347.16 314.27L347.07 314.34L346.99 314.43L346.93 314.54L346.9 314.66Z\"/><path class=\"iso-tn\" data-r=\"k0\" d=\"\"/><path class=\"iso-tn\" data-r=\"k1\" d=\"M347.17 314.26L347.28 314.24L347.37 314.27L347.43 314.35L347.45 314.47L347.43 314.61L347.37 314.75L347.28 314.87L347.17 314.95L347.07 314.98L346.97 314.95L346.91 314.87L346.89 314.75L346.91 314.61L346.97 314.46L347.07 314.34Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M347 314.96L346.89 314.78L346.96 314.5L347.14 314.28L347.35 314.25\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M336.48 309.7L336.45 309.69L336.43 309.66L336.41 309.63L336.39 309.6L336.38 309.56L336.38 309.52L336.37 309.48L336.38 309.43L336.39 309.38L336.4 309.33L336.42 309.29L336.44 309.24L336.46 309.19L336.49 309.15L336.52 309.11L336.55 309.08L336.59 309.05L336.63 309.02L336.66 309L336.7 308.99L336.73 308.98L336.77 308.98L336.8 308.98L336.83 308.99L347.35 314.25L347.38 314.27L347.4 314.29L347.42 314.32L347.43 314.35L347.45 314.39L347.45 314.43L347.45 314.48L347.45 314.52L347.44 314.57L347.43 314.62L347.41 314.67L347.39 314.72L347.36 314.76L347.34 314.8L347.31 314.84L347.27 314.88L347.24 314.91L347.2 314.93L347.16 314.95L347.13 314.97L347.09 314.98L347.06 314.98L347.03 314.97L347 314.96Z\"/></g><g class=\"iso-solid\" data-p=\"95\" data-name=\"pod.rail.fix1\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M337.41 310.24L336.74 310.57L336.39 310.4L336.39 309.97L337.06 309.63L337.41 309.81Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" style=\"stroke-width:0.38\" d=\"M337.41 309.81L336.74 310.14L336.74 310.57L337.41 310.24Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"stroke-width:0.35\" d=\"M336.74 310.14L336.39 309.97L336.39 310.4L336.74 310.57Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.31\" d=\"M337.06 309.63L337.41 309.81L336.74 310.14L336.39 309.97Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M336.74 310.57L336.74 310.14M337.41 309.81L336.74 310.14L336.39 309.97\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M337.41 310.24L336.74 310.57L336.39 310.4L336.39 309.97L337.06 309.63L337.41 309.81Z\"/></g><g class=\"iso-solid\" data-p=\"31\" data-name=\"wall.P2\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M249.35 269.73L246.72 271.04L209.91 252.64L209.91 250.49L212.54 249.17L249.35 267.58Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M249.35 267.58L246.72 268.9L246.72 271.04L249.35 269.73Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M246.72 268.9L209.91 250.49L209.91 252.64L246.72 271.04Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M212.54 249.17L249.35 267.58L246.72 268.9L209.91 250.49Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M246.72 271.04L246.72 268.9M249.35 267.58L246.72 268.9L209.91 250.49\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M249.35 269.73L246.72 271.04L209.91 252.64L209.91 250.49L212.54 249.17L249.35 267.58Z\"/></g><g class=\"iso-solid\" data-p=\"29\" data-name=\"wall.P0\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M253.17 327.29L250.54 328.61L246.72 326.69L246.72 268.9L249.35 267.58L253.17 269.49Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M253.17 269.49L250.54 270.81L250.54 328.61L253.17 327.29Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M250.54 270.81L246.72 268.9L246.72 326.69L250.54 328.61Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M249.35 267.58L253.17 269.49L250.54 270.81L246.72 268.9Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M250.54 328.61L250.54 270.81M253.17 269.49L250.54 270.81L246.72 268.9\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M253.17 327.29L250.54 328.61L246.72 326.69L246.72 268.9L249.35 267.58L253.17 269.49Z\"/></g><g class=\"iso-solid\" data-p=\"94\" data-name=\"pod.rail.fix0\" data-mat=\"rubber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M346.17 314.62L345.51 314.95L345.16 314.78L345.16 314.35L345.82 314.02L346.17 314.19Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" style=\"stroke-width:0.38\" d=\"M346.17 314.19L345.51 314.52L345.51 314.95L346.17 314.62Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"stroke-width:0.35\" d=\"M345.51 314.52L345.16 314.35L345.16 314.78L345.51 314.95Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.31\" d=\"M345.82 314.02L346.17 314.19L345.51 314.52L345.16 314.35Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M345.51 314.95L345.51 314.52M346.17 314.19L345.51 314.52L345.16 314.35\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M346.17 314.62L345.51 314.95L345.16 314.78L345.16 314.35L345.82 314.02L346.17 314.19Z\"/></g><g class=\"iso-solid\" data-p=\"80\" data-name=\"pod.wall.Si\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M347.96 333.57L346.38 334.36L313.78 318.06L313.78 262.23L315.35 261.44L347.96 277.75Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M347.96 277.75L346.38 278.54L346.38 334.36L347.96 333.57Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M346.38 278.54L313.78 262.23L313.78 318.06L346.38 334.36Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M315.35 261.44L347.96 277.75L346.38 278.54L313.78 262.23Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M346.38 334.36L346.38 278.54M347.96 277.75L346.38 278.54L313.78 262.23\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M347.96 333.57L346.38 334.36L313.78 318.06L313.78 262.23L315.35 261.44L347.96 277.75Z\"/></g><g class=\"iso-solid\" data-p=\"55\" data-name=\"wall.return.jamb\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M254 327.7L251.37 329.02L250.56 328.61L250.56 270.82L253.19 269.5L254 269.9Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M254 269.9L251.37 271.22L251.37 329.02L254 327.7Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M251.37 271.22L250.56 270.82L250.56 328.61L251.37 329.02Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M253.19 269.5L254 269.9L251.37 271.22L250.56 270.82Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M251.37 329.02L251.37 271.22M254 269.9L251.37 271.22L250.56 270.82\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M254 327.7L251.37 329.02L250.56 328.61L250.56 270.82L253.19 269.5L254 269.9Z\"/></g><g class=\"iso-solid\" data-p=\"82\" data-name=\"pod.robe.S\" data-mat=\"timber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M336.22 339.44L335.87 339.62L303.26 323.32L303.26 267.49L303.61 267.32L336.22 283.62Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" style=\"stroke-width:0.35\" d=\"M336.22 283.62L335.87 283.8L335.87 339.62L336.22 339.44Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M335.87 283.8L303.26 267.49L303.26 323.32L335.87 339.62Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1;stroke-width:0.31\" d=\"M303.61 267.32L336.22 283.62L335.87 283.8L303.26 267.49Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M335.87 339.62L335.87 283.8M336.22 283.62L335.87 283.8L303.26 267.49\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 0 0.02147 319.55 303.56)\" opacity=\"1\"><path class=\"iso-line\" data-tone=\"lo\" d=\"M0 -1000V1300M-930 -1000H930\"/><path d=\"M-40.0 -60.0H-25.0V300.0H-40.0ZM25.0 -60.0H40.0V300.0H25.0Z\" style=\"fill:#2d2f31;\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M336.22 339.44L335.87 339.62L303.26 323.32L303.26 267.49L303.61 267.32L336.22 283.62Z\"/></g><g class=\"iso-solid\" data-p=\"75\" data-name=\"pod.wall.W\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M413.88 301.49L336.74 340.06L335.87 339.62L335.87 283.8L413 245.23L413.88 245.67Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M413.88 245.67L336.74 284.23L336.74 340.06L413.88 301.49Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M336.74 284.23L335.87 283.8L335.87 339.62L336.74 340.06Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M413 245.23L413.88 245.67L336.74 284.23L335.87 283.8Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M336.74 340.06L336.74 284.23M413.88 245.67L336.74 284.23L335.87 283.8\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 0 0.02147 374.42 292.42)\" opacity=\"0\"><path d=\"M-1375.0 -600.0H-775.0V-200.0H-1375.0Z\" style=\"fill:#dfe8ea;\"/><path class=\"iso-line\" data-tone=\"lo\" d=\"M-1375.0 -600.0H-775.0V-200.0H-1375.0ZM-1345.0 -570.0H-805.0V-230.0H-1345.0Z\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M413.88 301.49L336.74 340.06L335.87 339.62L335.87 283.8L413 245.23L413.88 245.67Z\"/></g><g class=\"iso-solid\" data-p=\"84\" data-name=\"pod.roof\" data-mat=\"gunmetal\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M413.88 245.67L336.74 284.23L302.38 267.05L302.38 265.98L379.52 227.41L413.88 244.59Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M413.88 244.59L336.74 283.16L336.74 284.23L413.88 245.67Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M336.74 283.16L302.38 265.98L302.38 267.05L336.74 284.23Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M379.52 227.41L413.88 244.59L336.74 283.16L302.38 265.98Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M336.74 284.23L336.74 283.16M413.88 244.59L336.74 283.16L302.38 265.98\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 -0.01753 0.00877 358.13 255.27)\" opacity=\"1\"><text class=\"iso-face-text\" data-tone=\"lit\" font-size=\"110\" text-anchor=\"middle\" font-weight=\"700\" style=\"font-family:Helvetica, Arial, sans-serif;letter-spacing:.08em\" transform=\"translate(0.0 0.0)\">INTEGRATED MODULE</text><path class=\"iso-line\" data-tone=\"lit\" d=\"M-920.0 -2140.0H920.0V2140.0H-920.0Z\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M413.88 245.67L336.74 284.23L302.38 267.05L302.38 265.98L379.52 227.41L413.88 244.59Z\"/></g><g class=\"iso-solid\" data-p=\"54\" data-name=\"wall.return\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M256.63 329.19L240.67 337.17L238.04 335.85L238.04 277.88L254 269.9L256.63 271.22Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M256.63 271.22L240.67 279.19L240.67 337.17L256.63 329.19Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M240.67 279.19L238.04 277.88L238.04 335.85L240.67 337.17Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M254 269.9L256.63 271.22L240.67 279.19L238.04 277.88Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M240.67 337.17L240.67 279.19M256.63 271.22L240.67 279.19L238.04 277.88\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M256.63 329.19L240.67 337.17L238.04 335.85L238.04 277.88L254 269.9L256.63 271.22Z\"/></g><g class=\"iso-solid\" data-p=\"3\" data-name=\"slab.top.S\" data-mat=\"concrete\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M336.74 342.56L285.38 368.24L250.32 350.71L250.32 348.56L301.68 322.88L336.74 340.41Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M336.74 340.41L285.38 366.09L285.38 368.24L336.74 342.56Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M285.38 366.09L250.32 348.56L250.32 350.71L285.38 368.24Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M301.68 322.88L336.74 340.41L285.38 366.09L250.32 348.56Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M285.38 368.24L285.38 366.09M336.74 340.41L285.38 366.09L250.32 348.56\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M336.74 342.56L285.38 368.24L250.32 350.71L250.32 348.56L301.68 322.88L336.74 340.41Z\"/></g><g class=\"iso-solid\" data-p=\"1\" data-name=\"slab.top.W\" data-mat=\"concrete\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M464.37 286.63L293.27 372.18L285.38 368.24L285.38 366.09L456.48 280.54L464.37 284.49Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M464.37 284.49L293.27 370.04L293.27 372.18L464.37 286.63Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M293.27 370.04L285.38 366.09L285.38 368.24L293.27 372.18Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M456.48 280.54L464.37 284.49L293.27 370.04L285.38 366.09Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M293.27 372.18L293.27 370.04M464.37 284.49L293.27 370.04L285.38 366.09\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M464.37 286.63L293.27 372.18L285.38 368.24L285.38 366.09L456.48 280.54L464.37 284.49Z\"/></g><g class=\"iso-solid\" data-p=\"8\" data-name=\"col.NW\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M455.16 283.83L450.95 285.93L446.75 283.83L446.75 225.86L450.95 223.75L455.16 225.86Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M455.16 225.86L450.95 227.96L450.95 285.93L455.16 283.83Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M450.95 227.96L446.75 225.86L446.75 283.83L450.95 285.93Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M450.95 223.75L455.16 225.86L450.95 227.96L446.75 225.86Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M450.95 285.93L450.95 227.96M455.16 225.86L450.95 227.96L446.75 225.86\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M455.06 225.86L450.95 227.91M455.06 225.86L455.16 225.86M450.95 227.91L446.85 225.86M446.85 225.86L446.75 225.86\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M455.16 283.83L450.95 285.93L446.75 283.83L446.75 225.86L450.95 223.75L455.16 225.86Z\"/></g><g class=\"iso-solid\" data-p=\"17\" data-name=\"beam.N\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M455.16 225.86L451.66 227.61L344.54 174.05L344.54 167.61L348.05 165.86L455.16 219.42Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M455.16 219.42L451.66 221.17L451.66 227.61L455.16 225.86Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M451.66 221.17L344.54 167.61L344.54 174.05L451.66 227.61Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M348.05 165.86L455.16 219.42L451.66 221.17L344.54 167.61Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M451.66 227.61L451.66 221.17M455.16 219.42L451.66 221.17L344.54 167.61\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M455.06 219.42L451.66 221.12M455.06 219.42L455.16 219.42M451.66 221.12L344.64 167.61M344.64 167.61L344.54 167.61\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M455.16 225.86L451.66 227.61L344.54 174.05L344.54 167.61L348.05 165.86L455.16 219.42Z\"/></g><g class=\"iso-solid\" data-p=\"19\" data-name=\"beam.E\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M348.05 175.81L191.85 253.91L188.34 252.15L188.34 245.71L344.54 167.61L348.05 169.37Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M348.05 169.37L191.85 247.47L191.85 253.91L348.05 175.81Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M191.85 247.47L188.34 245.71L188.34 252.15L191.85 253.91Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M344.54 167.61L348.05 169.37L191.85 247.47L188.34 245.71Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M191.85 253.91L191.85 247.47M348.05 169.37L191.85 247.47L188.34 245.71\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M347.95 169.37L191.85 247.42M347.95 169.37L348.05 169.37M191.85 247.42L188.44 245.71M188.44 245.71L188.34 245.71\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M348.05 175.81L191.85 253.91L188.34 252.15L188.34 245.71L344.54 167.61L348.05 169.37Z\"/></g><g class=\"iso-solid\" data-p=\"24\" data-name=\"beam.D\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M351.73 221.04L349.1 222.35L302.03 198.82L302.03 192.37L304.66 191.06L351.73 214.6Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M351.73 214.6L349.1 215.91L349.1 222.35L351.73 221.04Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M349.1 215.91L302.03 192.37L302.03 198.82L349.1 222.35Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M304.66 191.06L351.73 214.6L349.1 215.91L302.03 192.37Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M349.1 222.35L349.1 215.91M351.73 214.6L349.1 215.91L302.03 192.37\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M351.63 214.6L349.1 215.86M351.63 214.6L351.73 214.6M349.1 215.86L302.13 192.37M302.13 192.37L302.03 192.37\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M351.73 221.04L349.1 222.35L302.03 198.82L302.03 192.37L304.66 191.06L351.73 214.6Z\"/></g><g class=\"iso-solid\" data-p=\"150\" data-name=\"svc.odu.B2\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M464.63 298.68L450.6 305.7L444.82 302.8L444.82 289.49L458.84 282.48L464.63 285.37Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M464.63 285.37L450.6 292.38L450.6 305.7L464.63 298.68Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M450.6 292.38L444.82 289.49L444.82 302.8L450.6 305.7Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M458.84 282.48L464.63 285.37L450.6 292.38L444.82 289.49Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M450.6 305.7L450.6 292.38M464.63 285.37L450.6 292.38L444.82 289.49\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M464.33 285.37L450.6 292.24M464.33 285.37L464.63 285.37M450.6 292.24L445.12 289.49M445.12 289.49L444.82 289.49\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 0.00877 0 0.02147 457.63 295.54)\" opacity=\"1\"><path class=\"iso-line\" data-tone=\"lo\" d=\"M-50.0 0.0L-50.7 9.4L-52.9 18.5L-56.5 27.2L-61.5 35.3L-67.6 42.4L-74.7 48.5L-82.8 53.5L-91.5 57.1L-100.6 59.3L-110.0 60.0L-119.4 59.3L-128.5 57.1L-137.2 53.5L-145.3 48.5L-152.4 42.4L-158.5 35.3L-163.5 27.2L-167.1 18.5L-169.3 9.4L-170.0 0.0L-169.3 -9.4L-167.1 -18.5L-163.5 -27.2L-158.5 -35.3L-152.4 -42.4L-145.3 -48.5L-137.2 -53.5L-128.5 -57.1L-119.4 -59.3L-110.0 -60.0L-100.6 -59.3L-91.5 -57.1L-82.8 -53.5L-74.7 -48.5L-67.6 -42.4L-61.5 -35.3L-56.5 -27.2L-52.9 -18.5L-50.7 -9.4ZM-16.0 0.0L-17.2 14.7L-20.6 29.0L-26.2 42.7L-34.0 55.3L-43.5 66.5L-54.7 76.0L-67.3 83.8L-81.0 89.4L-95.3 92.8L-110.0 94.0L-124.7 92.8L-139.0 89.4L-152.7 83.8L-165.3 76.0L-176.5 66.5L-186.0 55.3L-193.8 42.7L-199.4 29.0L-202.8 14.7L-204.0 0.0L-202.8 -14.7L-199.4 -29.0L-193.8 -42.7L-186.0 -55.3L-176.5 -66.5L-165.3 -76.0L-152.7 -83.8L-139.0 -89.4L-124.7 -92.8L-110.0 -94.0L-95.3 -92.8L-81.0 -89.4L-67.3 -83.8L-54.7 -76.0L-43.5 -66.5L-34.0 -55.3L-26.2 -42.7L-20.6 -29.0L-17.2 -14.7ZM18.0 0.0L16.4 20.0L11.7 39.6L4.0 58.1L-6.4 75.2L-19.5 90.5L-34.8 103.6L-51.9 114.0L-70.4 121.7L-90.0 126.4L-110.0 128.0L-130.0 126.4L-149.6 121.7L-168.1 114.0L-185.2 103.6L-200.5 90.5L-213.6 75.2L-224.0 58.1L-231.7 39.6L-236.4 20.0L-238.0 0.0L-236.4 -20.0L-231.7 -39.6L-224.0 -58.1L-213.6 -75.2L-200.5 -90.5L-185.2 -103.6L-168.1 -114.0L-149.6 -121.7L-130.0 -126.4L-110.0 -128.0L-90.0 -126.4L-70.4 -121.7L-51.9 -114.0L-34.8 -103.6L-19.5 -90.5L-6.4 -75.2L4.0 -58.1L11.7 -39.6L16.4 -20.0ZM52.0 0.0L50.0 25.3L44.1 50.1L34.3 73.5L21.1 95.2L4.6 114.6L-14.8 131.1L-36.5 144.3L-59.9 154.1L-84.7 160.0L-110.0 162.0L-135.3 160.0L-160.1 154.1L-183.5 144.3L-205.2 131.1L-224.6 114.6L-241.1 95.2L-254.3 73.5L-264.1 50.1L-270.0 25.3L-272.0 0.0L-270.0 -25.3L-264.1 -50.1L-254.3 -73.5L-241.1 -95.2L-224.6 -114.6L-205.2 -131.1L-183.5 -144.3L-160.1 -154.1L-135.3 -160.0L-110.0 -162.0L-84.7 -160.0L-59.9 -154.1L-36.5 -144.3L-14.8 -131.1L4.6 -114.6L21.1 -95.2L34.3 -73.5L44.1 -50.1L50.0 -25.3ZM86.0 0.0L83.6 30.7L76.4 60.6L64.6 89.0L48.6 115.2L28.6 138.6L5.2 158.6L-21.0 174.6L-49.4 186.4L-79.3 193.6L-110.0 196.0L-140.7 193.6L-170.6 186.4L-199.0 174.6L-225.2 158.6L-248.6 138.6L-268.6 115.2L-284.6 89.0L-296.4 60.6L-303.6 30.7L-306.0 0.0L-303.6 -30.7L-296.4 -60.6L-284.6 -89.0L-268.6 -115.2L-248.6 -138.6L-225.2 -158.6L-199.0 -174.6L-170.6 -186.4L-140.7 -193.6L-110.0 -196.0L-79.3 -193.6L-49.4 -186.4L-21.0 -174.6L5.2 -158.6L28.6 -138.6L48.6 -115.2L64.6 -89.0L76.4 -60.6L83.6 -30.7ZM120.0 0.0L117.2 36.0L108.7 71.1L94.9 104.4L76.1 135.2L52.6 162.6L25.2 186.1L-5.6 204.9L-38.9 218.7L-74.0 227.2L-110.0 230.0L-146.0 227.2L-181.1 218.7L-214.4 204.9L-245.2 186.1L-272.6 162.6L-296.1 135.2L-314.9 104.4L-328.7 71.1L-337.2 36.0L-340.0 0.0L-337.2 -36.0L-328.7 -71.1L-314.9 -104.4L-296.1 -135.2L-272.6 -162.6L-245.2 -186.1L-214.4 -204.9L-181.1 -218.7L-146.0 -227.2L-110.0 -230.0L-74.0 -227.2L-38.9 -218.7L-5.6 -204.9L25.2 -186.1L52.6 -162.6L76.1 -135.2L94.9 -104.4L108.7 -71.1L117.2 -36.0Z\"/><path class=\"iso-line\" data-tone=\"faint\" d=\"M190 -250V250M212 -250V250M234 -250V250M256 -250V250M278 -250V250M300 -250V250M322 -250V250M344 -250V250\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M464.63 298.68L450.6 305.7L444.82 302.8L444.82 289.49L458.84 282.48L464.63 285.37Z\"/></g><g class=\"iso-solid\" data-p=\"147\" data-name=\"svc.ac.B2\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M448.15 239.19L434.13 246.2L430.27 244.27L430.27 237.83L444.29 230.82L448.15 232.75Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M448.15 232.75L434.13 239.76L434.13 246.2L448.15 239.19Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M434.13 239.76L430.27 237.83L430.27 244.27L434.13 246.2Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M444.29 230.82L448.15 232.75L434.13 239.76L430.27 237.83Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M434.13 246.2L434.13 239.76M448.15 232.75L434.13 239.76L430.27 237.83\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M447.53 232.75L434.13 239.45M447.53 232.75L448.15 232.75M434.13 239.45L430.89 237.83M430.89 237.83L430.27 237.83\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 0 0.02147 437.27 237.54)\" opacity=\"0\"><path class=\"iso-line\" data-tone=\"lo\" d=\"M-340.00000000000034 59.999999999999915H340.00000000000034M-340.00000000000034 77.99999999999991H340.00000000000034M-340.00000000000034 95.99999999999991H340.00000000000034M-340.00000000000034 113.99999999999991H340.00000000000034\"/><path d=\"M338.0 -90.0L337.9 -89.0L337.7 -87.9L337.4 -86.9L336.9 -86.0L336.3 -85.1L335.7 -84.3L334.9 -83.7L334.0 -83.1L333.1 -82.6L332.1 -82.3L331.0 -82.1L330.0 -82.0L329.0 -82.1L327.9 -82.3L326.9 -82.6L326.0 -83.1L325.1 -83.7L324.3 -84.3L323.7 -85.1L323.1 -86.0L322.6 -86.9L322.3 -87.9L322.1 -89.0L322.0 -90.0L322.1 -91.0L322.3 -92.1L322.6 -93.1L323.1 -94.0L323.7 -94.9L324.3 -95.7L325.1 -96.3L326.0 -96.9L326.9 -97.4L327.9 -97.7L329.0 -97.9L330.0 -98.0L331.0 -97.9L332.1 -97.7L333.1 -97.4L334.0 -96.9L334.9 -96.3L335.7 -95.7L336.3 -94.9L336.9 -94.0L337.4 -93.1L337.7 -92.1L337.9 -91.0Z\" style=\"fill:#4fa3e0;\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M448.15 239.19L434.13 246.2L430.27 244.27L430.27 237.83L444.29 230.82L448.15 232.75Z\"/></g><g class=\"iso-solid\" data-p=\"45\" data-name=\"wall.W5\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M450.95 285.93L421.94 300.44L419.31 299.12L419.31 241.15L448.33 226.65L450.95 227.96Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M450.95 227.96L421.94 242.47L421.94 300.44L450.95 285.93Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M421.94 242.47L419.31 241.15L419.31 299.12L421.94 300.44Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M448.33 226.65L450.95 227.96L421.94 242.47L419.31 241.15Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M421.94 300.44L421.94 242.47M450.95 227.96L421.94 242.47L419.31 241.15\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M450.95 285.93L421.94 300.44L419.31 299.12L419.31 241.15L448.33 226.65L450.95 227.96Z\"/></g><g class=\"iso-solid\" data-p=\"12\" data-name=\"col.W2\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M421.94 300.44L417.73 302.54L415.1 301.23L415.1 243.26L419.31 241.15L421.94 242.47Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M421.94 242.47L417.73 244.57L417.73 302.54L421.94 300.44Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M417.73 244.57L415.1 243.26L415.1 301.23L417.73 302.54Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M419.31 241.15L421.94 242.47L417.73 244.57L415.1 243.26Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M417.73 302.54L417.73 244.57M421.94 242.47L417.73 244.57L415.1 243.26\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M421.84 242.47L417.73 244.52M421.84 242.47L421.94 242.47M417.73 244.52L415.2 243.26M415.2 243.26L415.1 243.26\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M421.94 300.44L417.73 302.54L415.1 301.23L415.1 243.26L419.31 241.15L421.94 242.47Z\"/></g><g class=\"iso-solid\" data-p=\"23\" data-name=\"beam.C\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M294.41 249.7L291.78 251.01L244.71 227.48L244.71 221.04L247.33 219.72L294.41 243.26Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M294.41 243.26L291.78 244.57L291.78 251.01L294.41 249.7Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M291.78 244.57L244.71 221.04L244.71 227.48L291.78 251.01Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M247.33 219.72L294.41 243.26L291.78 244.57L244.71 221.04Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M291.78 251.01L291.78 244.57M294.41 243.26L291.78 244.57L244.71 221.04\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M294.31 243.26L291.78 244.52M294.31 243.26L294.41 243.26M291.78 244.52L244.8 221.04M244.8 221.04L244.71 221.04\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M294.41 249.7L291.78 251.01L244.71 227.48L244.71 221.04L247.33 219.72L294.41 243.26Z\"/></g><g class=\"iso-solid\" data-p=\"20\" data-name=\"beam.G2\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M397.75 200.66L241.55 278.76L238.92 277.44L238.92 271L395.12 192.9L397.75 194.22Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M397.75 194.22L241.55 272.32L241.55 278.76L397.75 200.66Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M241.55 272.32L238.92 271L238.92 277.44L241.55 278.76Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M395.12 192.9L397.75 194.22L241.55 272.32L238.92 271Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M241.55 278.76L241.55 272.32M397.75 194.22L241.55 272.32L238.92 271\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M397.65 194.22L241.55 272.27M397.65 194.22L397.75 194.22M241.55 272.27L239.02 271M239.02 271L238.92 271\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M397.75 200.66L241.55 278.76L238.92 277.44L238.92 271L395.12 192.9L397.75 194.22Z\"/></g><g class=\"iso-solid\" data-p=\"22\" data-name=\"beam.E1\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M417.65 241.11L415.02 242.42L364.62 217.22L364.62 210.78L367.25 209.47L417.65 234.67Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M417.65 234.67L415.02 235.98L415.02 242.42L417.65 241.11Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M415.02 235.98L364.62 210.78L364.62 217.22L415.02 242.42Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M367.25 209.47L417.65 234.67L415.02 235.98L364.62 210.78Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M415.02 242.42L415.02 235.98M417.65 234.67L415.02 235.98L364.62 210.78\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M417.55 234.67L415.02 235.93M417.55 234.67L417.65 234.67M415.02 235.93L364.71 210.78M364.71 210.78L364.62 210.78\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M417.65 241.11L415.02 242.42L364.62 217.22L364.62 210.78L367.25 209.47L417.65 234.67Z\"/></g><g class=\"iso-solid\" data-p=\"44\" data-name=\"wall.W4\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M417.73 302.54L364.7 329.06L362.07 327.74L362.07 269.77L415.1 243.26L417.73 244.57Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M417.73 244.57L364.7 271.09L364.7 329.06L417.73 302.54Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M364.7 271.09L362.07 269.77L362.07 327.74L364.7 329.06Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M415.1 243.26L417.73 244.57L364.7 271.09L362.07 269.77Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M364.7 329.06L364.7 271.09M417.73 244.57L364.7 271.09L362.07 269.77\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M417.73 302.54L364.7 329.06L362.07 327.74L362.07 269.77L415.1 243.26L417.73 244.57Z\"/></g><g class=\"iso-solid\" data-p=\"155\" data-name=\"svc.hws.pipe2\" data-mat=\"copper\" data-seamless=\"\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M389.57 319.07L389.57 319.09L389.56 319.11L389.54 319.13L389.53 319.15L389.5 319.16L389.47 319.18L389.44 319.19L389.41 319.2L389.37 319.21L389.33 319.22L389.29 319.22L389.25 319.23L389.2 319.22L389.16 319.22L389.12 319.21L389.09 319.2L389.05 319.19L389.02 319.18L388.99 319.16L388.97 319.15L388.95 319.13L388.94 319.11L388.93 319.09L388.92 319.07L388.92 304.04L388.93 304.01L388.94 303.99L388.95 303.97L388.97 303.96L388.99 303.94L389.02 303.92L389.05 303.91L389.09 303.9L389.12 303.89L389.16 303.88L389.2 303.88L389.25 303.87L389.29 303.88L389.33 303.88L389.37 303.89L389.41 303.9L389.44 303.91L389.47 303.92L389.5 303.94L389.53 303.96L389.54 303.97L389.56 303.99L389.57 304.01L389.57 304.04Z\"/><path class=\"iso-shade\" data-shade=\"0\" data-r=\"s0\" d=\"M389.57 319.07L389.54 319.13L389.47 319.18L389.37 319.21L389.25 319.23L389.25 304.2L389.37 304.18L389.47 304.15L389.54 304.1L389.57 304.04Z\"/><path class=\"iso-shade\" data-shade=\"1\" data-r=\"s1\" d=\"M389.25 319.23L389.15 319.22L389.15 304.19L389.25 304.2Z\"/><path class=\"iso-shade\" data-shade=\"2\" data-r=\"s2\" d=\"M389.15 319.22L389.09 319.21L389.04 319.19L389.04 304.16L389.09 304.18L389.15 304.19Z\"/><path class=\"iso-shade\" data-shade=\"3\" data-r=\"s3\" d=\"M389.04 319.19L388.97 319.15L388.93 319.11L388.93 304.08L388.97 304.12L389.04 304.16Z\"/><path class=\"iso-top\" data-r=\"s4\" d=\"M388.93 319.11L388.92 319.07L388.92 304.04L388.93 304.08Z\"/><path class=\"iso-tn\" data-r=\"k0\" d=\"\"/><path class=\"iso-tn\" data-r=\"k1\" data-b=\"3\" style=\"--f:1;stroke-width:0.32\" d=\"M389.47 304.15L389.37 304.18L389.25 304.2L389.12 304.18L389.02 304.15L388.95 304.1L388.92 304.04L388.95 303.97L389.02 303.92L389.12 303.89L389.25 303.87L389.37 303.89L389.47 303.92L389.54 303.97L389.57 304.04L389.54 304.1Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M389.57 304.04L389.47 304.15L389.25 304.2L389.02 304.15L388.92 304.04\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M389.57 319.07L389.57 319.09L389.56 319.11L389.54 319.13L389.53 319.15L389.5 319.16L389.47 319.18L389.44 319.19L389.41 319.2L389.37 319.21L389.33 319.22L389.29 319.22L389.25 319.23L389.2 319.22L389.16 319.22L389.12 319.21L389.09 319.2L389.05 319.19L389.02 319.18L388.99 319.16L388.97 319.15L388.95 319.13L388.94 319.11L388.93 319.09L388.92 319.07L388.92 304.04L388.93 304.01L388.94 303.99L388.95 303.97L388.97 303.96L388.99 303.94L389.02 303.92L389.05 303.91L389.09 303.9L389.12 303.89L389.16 303.88L389.2 303.88L389.25 303.87L389.29 303.88L389.33 303.88L389.37 303.89L389.41 303.9L389.44 303.91L389.47 303.92L389.5 303.94L389.53 303.96L389.54 303.97L389.56 303.99L389.57 304.01L389.57 304.04Z\"/></g><g class=\"iso-solid\" data-p=\"154\" data-name=\"svc.hws.pipe1\" data-mat=\"steel\" data-seamless=\"\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M387.82 319.94L387.81 319.96L387.8 319.98L387.79 320L387.77 320.02L387.75 320.04L387.72 320.06L387.69 320.07L387.65 320.08L387.62 320.09L387.58 320.1L387.54 320.1L387.49 320.1L387.45 320.1L387.41 320.1L387.37 320.09L387.33 320.08L387.3 320.07L387.27 320.06L387.24 320.04L387.21 320.02L387.2 320L387.18 319.98L387.17 319.96L387.17 319.94L387.17 304.91L387.17 304.89L387.18 304.87L387.2 304.85L387.21 304.83L387.24 304.81L387.27 304.8L387.3 304.78L387.33 304.77L387.37 304.76L387.41 304.76L387.45 304.75L387.49 304.75L387.54 304.75L387.58 304.76L387.62 304.76L387.65 304.77L387.69 304.78L387.72 304.8L387.75 304.81L387.77 304.83L387.79 304.85L387.8 304.87L387.81 304.89L387.82 304.91Z\"/><path class=\"iso-shade\" data-shade=\"0\" data-r=\"s0\" d=\"M387.82 319.94L387.79 320L387.72 320.06L387.62 320.09L387.49 320.1L387.49 305.07L387.62 305.06L387.72 305.03L387.79 304.97L387.82 304.91Z\"/><path class=\"iso-shade\" data-shade=\"1\" data-r=\"s1\" d=\"M387.49 320.1L387.39 320.09L387.39 305.07L387.49 305.07Z\"/><path class=\"iso-shade\" data-shade=\"2\" data-r=\"s2\" d=\"M387.39 320.09L387.33 320.08L387.28 320.06L387.28 305.03L387.33 305.05L387.39 305.07Z\"/><path class=\"iso-shade\" data-shade=\"3\" data-r=\"s3\" d=\"M387.28 320.06L387.22 320.03L387.18 319.98L387.18 304.95L387.22 305L387.28 305.03Z\"/><path class=\"iso-top\" data-r=\"s4\" d=\"M387.18 319.98L387.17 319.94L387.17 304.91L387.18 304.95Z\"/><path class=\"iso-tn\" data-r=\"k0\" d=\"\"/><path class=\"iso-tn\" data-r=\"k1\" data-b=\"3\" style=\"--f:1;stroke-width:0.32\" d=\"M387.72 305.03L387.62 305.06L387.49 305.07L387.37 305.06L387.27 305.03L387.2 304.97L387.17 304.91L387.2 304.85L387.27 304.8L387.37 304.76L387.49 304.75L387.62 304.76L387.72 304.8L387.79 304.85L387.82 304.91L387.79 304.97Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M387.82 304.91L387.72 305.03L387.49 305.07L387.27 305.03L387.17 304.91\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M387.82 319.94L387.81 319.96L387.8 319.98L387.79 320L387.77 320.02L387.75 320.04L387.72 320.06L387.69 320.07L387.65 320.08L387.62 320.09L387.58 320.1L387.54 320.1L387.49 320.1L387.45 320.1L387.41 320.1L387.37 320.09L387.33 320.08L387.3 320.07L387.27 320.06L387.24 320.04L387.21 320.02L387.2 320L387.18 319.98L387.17 319.96L387.17 319.94L387.17 304.91L387.17 304.89L387.18 304.87L387.2 304.85L387.21 304.83L387.24 304.81L387.27 304.8L387.3 304.78L387.33 304.77L387.37 304.76L387.41 304.76L387.45 304.75L387.49 304.75L387.54 304.75L387.58 304.76L387.62 304.76L387.65 304.77L387.69 304.78L387.72 304.8L387.75 304.81L387.77 304.83L387.79 304.85L387.8 304.87L387.81 304.89L387.82 304.91Z\"/></g><g class=\"iso-solid\" data-p=\"153\" data-name=\"svc.hws.pipe0\" data-mat=\"copper\" data-seamless=\"\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M386.06 320.82L386.06 320.84L386.05 320.86L386.04 320.88L386.02 320.9L386 320.92L385.97 320.93L385.94 320.95L385.9 320.96L385.86 320.97L385.82 320.97L385.78 320.98L385.74 320.98L385.7 320.98L385.66 320.97L385.62 320.97L385.58 320.96L385.54 320.95L385.51 320.93L385.48 320.92L385.46 320.9L385.44 320.88L385.43 320.86L385.42 320.84L385.42 320.82L385.42 305.79L385.42 305.77L385.43 305.75L385.44 305.73L385.46 305.71L385.48 305.69L385.51 305.67L385.54 305.66L385.58 305.65L385.62 305.64L385.66 305.63L385.7 305.63L385.74 305.63L385.78 305.63L385.82 305.63L385.86 305.64L385.9 305.65L385.94 305.66L385.97 305.67L386 305.69L386.02 305.71L386.04 305.73L386.05 305.75L386.06 305.77L386.06 305.79Z\"/><path class=\"iso-shade\" data-shade=\"0\" data-r=\"s0\" d=\"M386.06 320.82L386.04 320.88L385.97 320.93L385.86 320.97L385.74 320.98L385.74 305.95L385.86 305.94L385.97 305.9L386.04 305.85L386.06 305.79Z\"/><path class=\"iso-shade\" data-shade=\"1\" data-r=\"s1\" d=\"M385.74 320.98L385.64 320.97L385.64 305.94L385.74 305.95Z\"/><path class=\"iso-shade\" data-shade=\"2\" data-r=\"s2\" d=\"M385.64 320.97L385.58 320.96L385.53 320.94L385.53 305.91L385.58 305.93L385.64 305.94Z\"/><path class=\"iso-shade\" data-shade=\"3\" data-r=\"s3\" d=\"M385.53 320.94L385.47 320.9L385.43 320.86L385.43 305.83L385.47 305.87L385.53 305.91Z\"/><path class=\"iso-top\" data-r=\"s4\" d=\"M385.43 320.86L385.42 320.82L385.42 305.79L385.43 305.83Z\"/><path class=\"iso-tn\" data-r=\"k0\" d=\"\"/><path class=\"iso-tn\" data-r=\"k1\" data-b=\"3\" style=\"--f:1;stroke-width:0.32\" d=\"M385.97 305.9L385.86 305.94L385.74 305.95L385.62 305.94L385.51 305.9L385.44 305.85L385.42 305.79L385.44 305.73L385.51 305.67L385.62 305.64L385.74 305.63L385.86 305.64L385.97 305.67L386.04 305.73L386.06 305.79L386.04 305.85Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M386.06 305.79L385.97 305.9L385.74 305.95L385.51 305.9L385.42 305.79\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M386.06 320.82L386.06 320.84L386.05 320.86L386.04 320.88L386.02 320.9L386 320.92L385.97 320.93L385.94 320.95L385.9 320.96L385.86 320.97L385.82 320.97L385.78 320.98L385.74 320.98L385.7 320.98L385.66 320.97L385.62 320.97L385.58 320.96L385.54 320.95L385.51 320.93L385.48 320.92L385.46 320.9L385.44 320.88L385.43 320.86L385.42 320.84L385.42 320.82L385.42 305.79L385.42 305.77L385.43 305.75L385.44 305.73L385.46 305.71L385.48 305.69L385.51 305.67L385.54 305.66L385.58 305.65L385.62 305.64L385.66 305.63L385.7 305.63L385.74 305.63L385.78 305.63L385.82 305.63L385.86 305.64L385.9 305.65L385.94 305.66L385.97 305.67L386 305.69L386.02 305.71L386.04 305.73L386.05 305.75L386.06 305.77L386.06 305.79Z\"/></g><g class=\"iso-solid\" data-p=\"152\" data-name=\"svc.hws\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M392.88 304.54L386.74 307.6L382.36 305.41L382.36 291.46L388.49 288.39L392.88 290.58Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M392.88 290.58L386.74 293.65L386.74 307.6L392.88 304.54Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M386.74 293.65L382.36 291.46L382.36 305.41L386.74 307.6Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M388.49 288.39L392.88 290.58L386.74 293.65L382.36 291.46Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M386.74 307.6L386.74 293.65M392.88 290.58L386.74 293.65L382.36 291.46\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M392.58 290.58L386.74 293.5M392.58 290.58L392.88 290.58M386.74 293.5L382.65 291.46M382.65 291.46L382.36 291.46\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 0.00877 0 0.02147 389.82 299.1)\" opacity=\"1\"><path class=\"iso-line\" data-tone=\"lo\" d=\"M-115.00000000000026 -254.99999999999994H115.00000000000026M-115.00000000000026 -236.99999999999994H115.00000000000026M-115.00000000000026 -218.99999999999994H115.00000000000026M-115.00000000000026 -200.99999999999994H115.00000000000026M-115.00000000000026 -182.99999999999994H115.00000000000026\"/><path d=\"M-45.0 40.0H45.0V80.0H-45.0Z\" style=\"fill:#3a3e42;\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M392.88 304.54L386.74 307.6L382.36 305.41L382.36 291.46L388.49 288.39L392.88 290.58Z\"/></g><g class=\"iso-solid\" data-p=\"42\" data-name=\"wall.W2\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M364.7 329.06L354.19 334.32L351.56 333L351.56 300.8L362.07 295.54L364.7 296.85Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M364.7 296.85L354.19 302.11L354.19 334.32L364.7 329.06Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M354.19 302.11L351.56 300.8L351.56 333L354.19 334.32Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M362.07 295.54L364.7 296.85L354.19 302.11L351.56 300.8Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M354.19 334.32L354.19 302.11M364.7 296.85L354.19 302.11L351.56 300.8\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M364.7 329.06L354.19 334.32L351.56 333L351.56 300.8L362.07 295.54L364.7 296.85Z\"/></g><g class=\"iso-solid\" data-p=\"59\" data-name=\"win.W4\" data-mat=\"glass\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M363.83 296.41L353.31 301.67L352.43 301.23L352.43 292.65L362.95 287.39L363.83 287.83Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M363.83 287.83L353.31 293.08L353.31 301.67L363.83 296.41Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M353.31 293.08L352.43 292.65L352.43 301.23L353.31 301.67Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M362.95 287.39L363.83 287.83L353.31 293.08L352.43 292.65Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M353.31 301.67L353.31 293.08M363.83 287.83L353.31 293.08L352.43 292.65\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 0.00877 0 0.02147 358.58 294.75)\" opacity=\"1\"><path d=\"M-300.0 -200.0H300.0V200.0H-300.0ZM-250.0 -150.0H250.0V150.0H-250.0Z\" style=\"fill:#33373b;fill-rule:evenodd\"/><path class=\"iso-line\" data-tone=\"faint\" d=\"M-192.0 100.0L-48.0 -88.0M-132.0 120.0L-12.0 -32.0\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M363.83 296.41L353.31 301.67L352.43 301.23L352.43 292.65L362.95 287.39L363.83 287.83Z\"/></g><g class=\"iso-solid\" data-p=\"7\" data-name=\"col.S\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M241.46 337.56L238.83 338.87L234.63 336.77L234.63 278.8L237.25 277.49L241.46 279.59Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M241.46 279.59L238.83 280.9L238.83 338.87L241.46 337.56Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M238.83 280.9L234.63 278.8L234.63 336.77L238.83 338.87Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M237.25 277.49L241.46 279.59L238.83 280.9L234.63 278.8Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M238.83 338.87L238.83 280.9M241.46 279.59L238.83 280.9L234.63 278.8\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M241.36 279.59L238.83 280.85M241.36 279.59L241.46 279.59M238.83 280.85L234.72 278.8M234.72 278.8L234.63 278.8\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M241.46 337.56L238.83 338.87L234.63 336.77L234.63 278.8L237.25 277.49L241.46 279.59Z\"/></g><g class=\"iso-solid\" data-p=\"43\" data-name=\"wall.W3\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M364.7 288.26L354.19 293.52L351.56 292.21L351.56 275.03L362.07 269.77L364.7 271.09Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M364.7 271.09L354.19 276.35L354.19 293.52L364.7 288.26Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M354.19 276.35L351.56 275.03L351.56 292.21L354.19 293.52Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M362.07 269.77L364.7 271.09L354.19 276.35L351.56 275.03Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M354.19 293.52L354.19 276.35M364.7 271.09L354.19 276.35L351.56 275.03\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M364.7 288.26L354.19 293.52L351.56 292.21L351.56 275.03L362.07 269.77L364.7 271.09Z\"/></g><g class=\"iso-solid\" data-p=\"41\" data-name=\"wall.W1\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M354.19 334.32L338.85 341.99L336.22 340.67L336.22 282.7L351.56 275.03L354.19 276.35Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M354.19 276.35L338.85 284.02L338.85 341.99L354.19 334.32Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M338.85 284.02L336.22 282.7L336.22 340.67L338.85 341.99Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M351.56 275.03L354.19 276.35L338.85 284.02L336.22 282.7Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M338.85 341.99L338.85 284.02M354.19 276.35L338.85 284.02L336.22 282.7\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M354.19 334.32L338.85 341.99L336.22 340.67L336.22 282.7L351.56 275.03L354.19 276.35Z\"/></g><g class=\"iso-solid\" data-p=\"21\" data-name=\"beam.B\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M334.55 282.66L331.92 283.97L281.52 258.77L281.52 252.33L284.15 251.02L334.55 276.22Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M334.55 276.22L331.92 277.53L331.92 283.97L334.55 282.66Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M331.92 277.53L281.52 252.33L281.52 258.77L331.92 283.97Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M284.15 251.02L334.55 276.22L331.92 277.53L281.52 252.33Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M331.92 283.97L331.92 277.53M334.55 276.22L331.92 277.53L281.52 252.33\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M334.45 276.22L331.92 277.48M334.45 276.22L334.55 276.22M331.92 277.48L281.62 252.33M281.62 252.33L281.52 252.33\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M334.55 282.66L331.92 283.97L281.52 258.77L281.52 252.33L284.15 251.02L334.55 276.22Z\"/></g><g class=\"iso-solid\" data-p=\"141\" data-name=\"svc.hot\" data-mat=\"copper\" data-seamless=\"\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M407.65 201.66L407.68 201.64L407.71 201.64L407.75 201.64L407.78 201.65L407.82 201.66L407.86 201.68L407.89 201.71L407.93 201.74L407.96 201.77L407.99 201.81L408.02 201.86L408.05 201.9L408.07 201.95L408.08 202L408.1 202.05L408.11 202.09L408.11 202.14L408.11 202.18L408.1 202.23L408.09 202.26L408.08 202.3L408.06 202.33L408.03 202.35L408.01 202.37L258.82 276.96L258.79 276.97L258.76 276.97L258.72 276.97L258.69 276.97L258.65 276.95L258.61 276.93L258.58 276.91L258.54 276.88L258.51 276.84L258.48 276.8L258.45 276.76L258.43 276.71L258.4 276.67L258.39 276.62L258.37 276.57L258.37 276.52L258.36 276.47L258.36 276.43L258.37 276.39L258.38 276.35L258.4 276.32L258.41 276.29L258.44 276.27L258.46 276.25Z\"/><path class=\"iso-shade\" data-shade=\"0\" data-r=\"s0\" d=\"M408.07 201.96L408.11 202.09L408.11 202.21L408.07 202.31L408.01 202.37L258.82 276.96L258.88 276.9L258.92 276.8L258.92 276.68L258.88 276.55Z\"/><path class=\"iso-shade\" data-shade=\"1\" data-r=\"s1\" d=\"M408.03 201.88L408.07 201.96L258.88 276.55L258.85 276.47Z\"/><path class=\"iso-shade\" data-shade=\"2\" data-r=\"s2\" d=\"M407.98 201.79L408.03 201.88L258.85 276.47L258.79 276.38Z\"/><path class=\"iso-shade\" data-shade=\"3\" data-r=\"s3\" d=\"M407.9 201.72L407.98 201.79L258.79 276.38L258.72 276.31Z\"/><path class=\"iso-top\" data-r=\"s4\" d=\"M407.65 201.66L407.73 201.64L407.82 201.66L407.9 201.72L258.72 276.31L258.63 276.25L258.54 276.23L258.46 276.25Z\"/><path class=\"iso-tn\" data-r=\"k0\" d=\"\"/><path class=\"iso-tn\" data-r=\"k1\" data-b=\"3\" d=\"M258.64 276.26L258.75 276.34L258.84 276.46L258.9 276.6L258.92 276.74L258.9 276.86L258.84 276.95L258.75 276.97L258.64 276.95L258.53 276.87L258.44 276.75L258.38 276.61L258.36 276.46L258.38 276.34L258.44 276.26L258.53 276.23Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M258.46 276.25L258.67 276.28L258.86 276.5L258.92 276.78L258.82 276.96\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M407.65 201.66L407.68 201.64L407.71 201.64L407.75 201.64L407.78 201.65L407.82 201.66L407.86 201.68L407.89 201.71L407.93 201.74L407.96 201.77L407.99 201.81L408.02 201.86L408.05 201.9L408.07 201.95L408.08 202L408.1 202.05L408.11 202.09L408.11 202.14L408.11 202.18L408.1 202.23L408.09 202.26L408.08 202.3L408.06 202.33L408.03 202.35L408.01 202.37L258.82 276.96L258.79 276.97L258.76 276.97L258.72 276.97L258.69 276.97L258.65 276.95L258.61 276.93L258.58 276.91L258.54 276.88L258.51 276.84L258.48 276.8L258.45 276.76L258.43 276.71L258.4 276.67L258.39 276.62L258.37 276.57L258.37 276.52L258.36 276.47L258.36 276.43L258.37 276.39L258.38 276.35L258.4 276.32L258.41 276.29L258.44 276.27L258.46 276.25Z\"/></g><g class=\"iso-solid\" data-p=\"140\" data-name=\"svc.cold\" data-mat=\"copper\" data-seamless=\"\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M409.4 202.53L409.43 202.52L409.47 202.52L409.5 202.52L409.54 202.53L409.57 202.54L409.61 202.56L409.65 202.58L409.68 202.62L409.72 202.65L409.75 202.69L409.77 202.73L409.8 202.78L409.82 202.83L409.84 202.87L409.85 202.92L409.86 202.97L409.86 203.02L409.86 203.06L409.86 203.1L409.84 203.14L409.83 203.17L409.81 203.2L409.79 203.22L409.76 203.24L260.57 277.84L260.54 277.85L260.51 277.85L260.48 277.85L260.44 277.84L260.4 277.83L260.37 277.81L260.33 277.78L260.3 277.75L260.26 277.72L260.23 277.68L260.2 277.63L260.18 277.59L260.16 277.54L260.14 277.49L260.13 277.44L260.12 277.4L260.12 277.35L260.12 277.31L260.12 277.27L260.13 277.23L260.15 277.19L260.17 277.17L260.19 277.14L260.22 277.13Z\"/><path class=\"iso-shade\" data-shade=\"0\" data-r=\"s0\" d=\"M409.82 202.83L409.86 202.96L409.86 203.09L409.82 203.18L409.76 203.24L260.57 277.84L260.64 277.78L260.67 277.68L260.67 277.56L260.64 277.43Z\"/><path class=\"iso-shade\" data-shade=\"1\" data-r=\"s1\" d=\"M409.79 202.75L409.82 202.83L260.64 277.43L260.6 277.35Z\"/><path class=\"iso-shade\" data-shade=\"2\" data-r=\"s2\" d=\"M409.73 202.67L409.79 202.75L260.6 277.35L260.54 277.26Z\"/><path class=\"iso-shade\" data-shade=\"3\" data-r=\"s3\" d=\"M409.66 202.59L409.73 202.67L260.54 277.26L260.47 277.19Z\"/><path class=\"iso-top\" data-r=\"s4\" d=\"M409.4 202.53L409.48 202.52L409.57 202.54L409.66 202.59L260.47 277.19L260.38 277.13L260.29 277.11L260.22 277.13Z\"/><path class=\"iso-tn\" data-r=\"k0\" d=\"\"/><path class=\"iso-tn\" data-r=\"k1\" data-b=\"3\" d=\"M260.4 277.14L260.5 277.22L260.59 277.34L260.65 277.48L260.68 277.62L260.65 277.74L260.59 277.82L260.5 277.85L260.4 277.82L260.29 277.74L260.2 277.62L260.14 277.48L260.11 277.34L260.14 277.22L260.2 277.14L260.29 277.11Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M260.22 277.13L260.42 277.15L260.61 277.37L260.67 277.65L260.57 277.84\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M409.4 202.53L409.43 202.52L409.47 202.52L409.5 202.52L409.54 202.53L409.57 202.54L409.61 202.56L409.65 202.58L409.68 202.62L409.72 202.65L409.75 202.69L409.77 202.73L409.8 202.78L409.82 202.83L409.84 202.87L409.85 202.92L409.86 202.97L409.86 203.02L409.86 203.06L409.86 203.1L409.84 203.14L409.83 203.17L409.81 203.2L409.79 203.22L409.76 203.24L260.57 277.84L260.54 277.85L260.51 277.85L260.48 277.85L260.44 277.84L260.4 277.83L260.37 277.81L260.33 277.78L260.3 277.75L260.26 277.72L260.23 277.68L260.2 277.63L260.18 277.59L260.16 277.54L260.14 277.49L260.13 277.44L260.12 277.4L260.12 277.35L260.12 277.31L260.12 277.27L260.13 277.23L260.15 277.19L260.17 277.17L260.19 277.14L260.22 277.13Z\"/></g><g class=\"iso-solid\" data-p=\"142\" data-name=\"svc.refrig\" data-mat=\"steel\" data-seamless=\"\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M428.73 215.77L428.76 215.76L428.78 215.76L428.81 215.76L428.83 215.76L428.86 215.77L428.89 215.79L428.91 215.81L428.94 215.83L428.97 215.86L428.99 215.89L429.01 215.92L429.03 215.95L429.05 215.99L429.06 216.03L429.07 216.06L429.07 216.1L429.08 216.13L429.08 216.17L429.07 216.2L429.06 216.22L429.05 216.25L429.04 216.27L429.02 216.29L429 216.3L286.82 287.39L286.8 287.4L286.78 287.4L286.75 287.4L286.73 287.39L286.7 287.38L286.67 287.37L286.64 287.35L286.62 287.33L286.59 287.3L286.57 287.27L286.55 287.24L286.53 287.2L286.51 287.17L286.5 287.13L286.49 287.1L286.48 287.06L286.48 287.02L286.48 286.99L286.49 286.96L286.49 286.93L286.51 286.91L286.52 286.89L286.54 286.87L286.56 286.86Z\"/><path class=\"iso-shade\" data-shade=\"0\" data-r=\"s0\" d=\"M429.05 215.99L429.07 216.09L429.07 216.18L429.05 216.26L429 216.3L286.82 287.39L286.87 287.34L286.9 287.27L286.9 287.18L286.87 287.08Z\"/><path class=\"iso-shade\" data-shade=\"1\" data-r=\"s1\" d=\"M429.02 215.93L429.05 215.99L286.87 287.08L286.84 287.02Z\"/><path class=\"iso-shade\" data-shade=\"2\" data-r=\"s2\" d=\"M428.98 215.87L429.02 215.93L286.84 287.02L286.8 286.96Z\"/><path class=\"iso-shade\" data-shade=\"3\" data-r=\"s3\" d=\"M428.92 215.81L428.98 215.87L286.8 286.96L286.75 286.9Z\"/><path class=\"iso-top\" data-r=\"s4\" d=\"M428.73 215.77L428.79 215.76L428.86 215.77L428.92 215.81L286.75 286.9L286.68 286.86L286.62 286.84L286.56 286.86Z\"/><path class=\"iso-tn\" data-r=\"k0\" d=\"\"/><path class=\"iso-tn\" data-r=\"k1\" data-b=\"3\" style=\"stroke-width:0.36\" d=\"M286.69 286.86L286.77 286.92L286.84 287.01L286.89 287.12L286.9 287.23L286.89 287.32L286.84 287.38L286.77 287.4L286.69 287.38L286.61 287.32L286.54 287.23L286.5 287.12L286.48 287.02L286.5 286.93L286.54 286.87L286.61 286.84Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M286.56 286.86L286.71 286.88L286.85 287.04L286.9 287.25L286.82 287.39\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M428.73 215.77L428.76 215.76L428.78 215.76L428.81 215.76L428.83 215.76L428.86 215.77L428.89 215.79L428.91 215.81L428.94 215.83L428.97 215.86L428.99 215.89L429.01 215.92L429.03 215.95L429.05 215.99L429.06 216.03L429.07 216.06L429.07 216.1L429.08 216.13L429.08 216.17L429.07 216.2L429.06 216.22L429.05 216.25L429.04 216.27L429.02 216.29L429 216.3L286.82 287.39L286.8 287.4L286.78 287.4L286.75 287.4L286.73 287.39L286.7 287.38L286.67 287.37L286.64 287.35L286.62 287.33L286.59 287.3L286.57 287.27L286.55 287.24L286.53 287.2L286.51 287.17L286.5 287.13L286.49 287.1L286.48 287.06L286.48 287.02L286.48 286.99L286.49 286.96L286.49 286.93L286.51 286.91L286.52 286.89L286.54 286.87L286.56 286.86Z\"/></g><g class=\"iso-solid\" data-p=\"176\" data-name=\"truss4.bottom\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M317.46 180.56L419.31 231.49L419.31 232.56L418.44 233L316.58 182.08L316.58 181Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1\" d=\"M316.58 181L418.44 231.93L419.31 231.49L317.46 180.56Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M418.44 231.93L418.44 233L419.31 232.56L419.31 231.49Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M418.44 233L316.58 182.08L316.58 181L418.44 231.93Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M419.31 231.49L418.44 231.93M316.58 181L418.44 231.93L418.44 233\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M317.46 180.56L419.31 231.49L419.31 232.56L418.44 233L316.58 182.08L316.58 181Z\"/></g><g class=\"iso-solid\" data-p=\"178\" data-name=\"truss4.topE\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M320.09 179.9L368.38 175L368.38 176.72L367.51 177.16L319.21 182.05L319.21 180.34Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1;stroke-width:0.35\" d=\"M319.21 180.34L367.51 175.44L368.38 175L320.09 179.9Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M367.51 175.44L367.51 177.16L368.38 176.72L368.38 175Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M367.51 177.16L319.21 182.05L319.21 180.34L367.51 175.44Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M368.38 175L367.51 175.44M319.21 180.34L367.51 175.44L367.51 177.16\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M320.09 179.9L368.38 175L368.38 176.72L367.51 177.16L319.21 182.05L319.21 180.34Z\"/></g><g class=\"iso-solid\" data-p=\"179\" data-name=\"truss4.king\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M368.03 177.08L368.74 177.43L368.74 206.2L367.86 206.64L367.16 206.29L367.16 177.52Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1\" d=\"M367.16 177.52L367.86 177.87L368.74 177.43L368.03 177.08Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M367.86 177.87L367.86 206.64L368.74 206.2L368.74 177.43Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M367.86 206.64L367.16 206.29L367.16 177.52L367.86 177.87Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M368.74 177.43L367.86 177.87M367.16 177.52L367.86 177.87L367.86 206.64\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M368.03 177.08L368.74 177.43L368.74 206.2L367.86 206.64L367.16 206.29L367.16 177.52Z\"/></g><g class=\"iso-solid\" data-p=\"172\" data-name=\"truss3.bottom\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M285.55 196.52L387.41 247.44L387.41 248.52L386.53 248.96L284.68 198.03L284.68 196.96Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1\" d=\"M284.68 196.96L386.53 247.88L387.41 247.44L285.55 196.52Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M386.53 247.88L386.53 248.96L387.41 248.52L387.41 247.44Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M386.53 248.96L284.68 198.03L284.68 196.96L386.53 247.88Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M387.41 247.44L386.53 247.88M284.68 196.96L386.53 247.88L386.53 248.96\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M285.55 196.52L387.41 247.44L387.41 248.52L386.53 248.96L284.68 198.03L284.68 196.96Z\"/></g><g class=\"iso-solid\" data-p=\"174\" data-name=\"truss3.topE\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M288.18 195.85L336.48 190.96L336.48 192.67L335.6 193.11L287.31 198.01L287.31 196.29Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1;stroke-width:0.35\" d=\"M287.31 196.29L335.6 191.39L336.48 190.96L288.18 195.85Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M335.6 191.39L335.6 193.11L336.48 192.67L336.48 190.96Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M335.6 193.11L287.31 198.01L287.31 196.29L335.6 191.39Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M336.48 190.96L335.6 191.39M287.31 196.29L335.6 191.39L335.6 193.11\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M288.18 195.85L336.48 190.96L336.48 192.67L335.6 193.11L287.31 198.01L287.31 196.29Z\"/></g><g class=\"iso-solid\" data-p=\"177\" data-name=\"truss4.topW\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M368.38 175L416.68 228.19L416.68 229.91L415.81 230.35L367.51 177.16L367.51 175.44Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M367.51 175.44L415.81 228.63L416.68 228.19L368.38 175Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M415.81 228.63L415.81 230.35L416.68 229.91L416.68 228.19Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M415.81 230.35L367.51 177.16L367.51 175.44L415.81 228.63Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M416.68 228.19L415.81 228.63M367.51 175.44L415.81 228.63L415.81 230.35\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M368.38 175L416.68 228.19L416.68 229.91L415.81 230.35L367.51 177.16L367.51 175.44Z\"/></g><g class=\"iso-solid\" data-p=\"175\" data-name=\"truss3.king\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M336.13 193.03L336.83 193.38L336.83 222.16L335.95 222.59L335.25 222.24L335.25 193.47Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1\" d=\"M335.25 193.47L335.95 193.82L336.83 193.38L336.13 193.03Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M335.95 193.82L335.95 222.59L336.83 222.16L336.83 193.38Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M335.95 222.59L335.25 222.24L335.25 193.47L335.95 193.82Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M336.83 193.38L335.95 193.82M335.25 193.47L335.95 193.82L335.95 222.59\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M336.13 193.03L336.83 193.38L336.83 222.16L335.95 222.59L335.25 222.24L335.25 193.47Z\"/></g><g class=\"iso-solid\" data-p=\"143\" data-name=\"svc.conduit\" data-mat=\"signal\" data-seamless=\"\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M274.12 206.63L274.1 206.62L274.09 206.61L274.07 206.59L274.06 206.56L274.06 206.54L274.05 206.51L274.05 206.48L274.05 206.45L274.06 206.41L274.07 206.38L274.08 206.35L274.1 206.31L274.11 206.28L274.13 206.25L274.15 206.23L274.18 206.2L274.2 206.18L274.23 206.16L274.25 206.15L274.28 206.14L274.3 206.14L274.32 206.13L274.35 206.14L274.37 206.15L370.96 254.44L370.98 254.45L371 254.47L371.01 254.49L371.02 254.51L371.03 254.54L371.03 254.57L371.03 254.6L371.03 254.63L371.02 254.66L371.02 254.7L371 254.73L370.99 254.76L370.97 254.79L370.95 254.82L370.93 254.85L370.91 254.87L370.88 254.89L370.86 254.91L370.83 254.93L370.81 254.94L370.78 254.94L370.76 254.94L370.74 254.94L370.72 254.93Z\"/><path class=\"iso-shade\" data-shade=\"0\" data-r=\"s0\" d=\"M274.12 206.63L274.08 206.59L370.67 254.89L370.72 254.93Z\"/><path class=\"iso-shade\" data-shade=\"1\" data-r=\"s1\" d=\"M274.08 206.59L274.06 206.55L370.66 254.85L370.67 254.89Z\"/><path class=\"iso-shade\" data-shade=\"2\" data-r=\"s2\" d=\"M274.35 206.14L274.37 206.15L370.96 254.44L370.94 254.43ZM274.06 206.55L274.05 206.5L370.65 254.79L370.66 254.85Z\"/><path class=\"iso-shade\" data-shade=\"3\" data-r=\"s3\" d=\"M274.3 206.14L274.35 206.14L370.94 254.43L370.89 254.43ZM274.05 206.5L274.06 206.43L370.65 254.73L370.65 254.79Z\"/><path class=\"iso-top\" data-r=\"s4\" d=\"M274.06 206.43L274.08 206.35L274.12 206.27L274.17 206.2L274.23 206.16L274.3 206.14L370.89 254.43L370.83 254.46L370.77 254.5L370.72 254.57L370.68 254.64L370.65 254.73Z\"/><path class=\"iso-tn\" data-r=\"k0\" d=\"\"/><path class=\"iso-tn\" data-r=\"k1\" style=\"stroke-width:0.33\" d=\"M370.84 254.45L370.91 254.43L370.98 254.45L371.02 254.51L371.03 254.59L371.02 254.69L370.98 254.79L370.91 254.87L370.84 254.92L370.77 254.94L370.7 254.92L370.66 254.87L370.65 254.78L370.66 254.69L370.7 254.59L370.77 254.51Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M370.72 254.93L370.65 254.81L370.69 254.61L370.82 254.46L370.96 254.44\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M274.12 206.63L274.1 206.62L274.09 206.61L274.07 206.59L274.06 206.56L274.06 206.54L274.05 206.51L274.05 206.48L274.05 206.45L274.06 206.41L274.07 206.38L274.08 206.35L274.1 206.31L274.11 206.28L274.13 206.25L274.15 206.23L274.18 206.2L274.2 206.18L274.23 206.16L274.25 206.15L274.28 206.14L274.3 206.14L274.32 206.13L274.35 206.14L274.37 206.15L370.96 254.44L370.98 254.45L371 254.47L371.01 254.49L371.02 254.51L371.03 254.54L371.03 254.57L371.03 254.6L371.03 254.63L371.02 254.66L371.02 254.7L371 254.73L370.99 254.76L370.97 254.79L370.95 254.82L370.93 254.85L370.91 254.87L370.88 254.89L370.86 254.91L370.83 254.93L370.81 254.94L370.78 254.94L370.76 254.94L370.74 254.94L370.72 254.93Z\"/></g><g class=\"iso-solid\" data-p=\"168\" data-name=\"truss2.bottom\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M253.47 212.56L355.32 263.48L355.32 264.56L354.45 265L252.59 214.07L252.59 213Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1\" d=\"M252.59 213L354.45 263.92L355.32 263.48L253.47 212.56Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M354.45 263.92L354.45 265L355.32 264.56L355.32 263.48Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M354.45 265L252.59 214.07L252.59 213L354.45 263.92Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M355.32 263.48L354.45 263.92M252.59 213L354.45 263.92L354.45 265\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M253.47 212.56L355.32 263.48L355.32 264.56L354.45 265L252.59 214.07L252.59 213Z\"/></g><g class=\"iso-solid\" data-p=\"170\" data-name=\"truss2.topE\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M256.1 211.89L304.4 207L304.4 208.71L303.52 209.15L255.22 214.05L255.22 212.33Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1;stroke-width:0.35\" d=\"M255.22 212.33L303.52 207.43L304.4 207L256.1 211.89Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M303.52 207.43L303.52 209.15L304.4 208.71L304.4 207Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M303.52 209.15L255.22 214.05L255.22 212.33L303.52 207.43Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M304.4 207L303.52 207.43M255.22 212.33L303.52 207.43L303.52 209.15\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M256.1 211.89L304.4 207L304.4 208.71L303.52 209.15L255.22 214.05L255.22 212.33Z\"/></g><g class=\"iso-solid\" data-p=\"173\" data-name=\"truss3.topW\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M336.48 190.96L384.78 244.15L384.78 245.87L383.9 246.3L335.6 193.11L335.6 191.39Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M335.6 191.39L383.9 244.59L384.78 244.15L336.48 190.96Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M383.9 244.59L383.9 246.3L384.78 245.87L384.78 244.15Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M383.9 246.3L335.6 193.11L335.6 191.39L383.9 244.59Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M384.78 244.15L383.9 244.59M335.6 191.39L383.9 244.59L383.9 246.3\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M336.48 190.96L384.78 244.15L384.78 245.87L383.9 246.3L335.6 193.11L335.6 191.39Z\"/></g><g class=\"iso-solid\" data-p=\"171\" data-name=\"truss2.king\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M304.05 209.07L304.75 209.42L304.75 238.2L303.87 238.63L303.17 238.28L303.17 209.51Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1\" d=\"M303.17 209.51L303.87 209.86L304.75 209.42L304.05 209.07Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M303.87 209.86L303.87 238.63L304.75 238.2L304.75 209.42Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M303.87 238.63L303.17 238.28L303.17 209.51L303.87 209.86Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M304.75 209.42L303.87 209.86M303.17 209.51L303.87 209.86L303.87 238.63\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M304.05 209.07L304.75 209.42L304.75 238.2L303.87 238.63L303.17 238.28L303.17 209.51Z\"/></g><g class=\"iso-solid\" data-p=\"164\" data-name=\"truss1.bottom\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M221.56 228.51L323.42 279.44L323.42 280.51L322.54 280.95L220.69 230.02L220.69 228.95Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1\" d=\"M220.69 228.95L322.54 279.88L323.42 279.44L221.56 228.51Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M322.54 279.88L322.54 280.95L323.42 280.51L323.42 279.44Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M322.54 280.95L220.69 230.02L220.69 228.95L322.54 279.88Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M323.42 279.44L322.54 279.88M220.69 228.95L322.54 279.88L322.54 280.95\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M221.56 228.51L323.42 279.44L323.42 280.51L322.54 280.95L220.69 230.02L220.69 228.95Z\"/></g><g class=\"iso-solid\" data-p=\"166\" data-name=\"truss1.topE\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M224.19 227.84L272.49 222.95L272.49 224.67L271.62 225.11L223.32 230L223.32 228.28Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1;stroke-width:0.35\" d=\"M223.32 228.28L271.62 223.39L272.49 222.95L224.19 227.84Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M271.62 223.39L271.62 225.11L272.49 224.67L272.49 222.95Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M271.62 225.11L223.32 230L223.32 228.28L271.62 223.39Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M272.49 222.95L271.62 223.39M223.32 228.28L271.62 223.39L271.62 225.11\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M224.19 227.84L272.49 222.95L272.49 224.67L271.62 225.11L223.32 230L223.32 228.28Z\"/></g><g class=\"iso-solid\" data-p=\"169\" data-name=\"truss2.topW\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M304.4 207L352.69 260.19L352.69 261.91L351.82 262.34L303.52 209.15L303.52 207.43Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M303.52 207.43L351.82 260.63L352.69 260.19L304.4 207Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M351.82 260.63L351.82 262.34L352.69 261.91L352.69 260.19Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M351.82 262.34L303.52 209.15L303.52 207.43L351.82 260.63Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M352.69 260.19L351.82 260.63M303.52 207.43L351.82 260.63L351.82 262.34\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M304.4 207L352.69 260.19L352.69 261.91L351.82 262.34L303.52 209.15L303.52 207.43Z\"/></g><g class=\"iso-solid\" data-p=\"144\" data-name=\"svc.conduit2\" data-mat=\"signal\" data-seamless=\"\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M218.02 234.68L218.01 234.67L217.99 234.65L217.98 234.64L217.97 234.61L217.96 234.59L217.95 234.56L217.95 234.53L217.96 234.5L217.96 234.46L217.97 234.43L217.98 234.4L218 234.36L218.01 234.33L218.03 234.3L218.05 234.28L218.08 234.25L218.1 234.23L218.13 234.21L218.15 234.2L218.18 234.19L218.2 234.18L218.23 234.18L218.25 234.19L218.27 234.19L314.86 282.49L314.88 282.5L314.9 282.52L314.91 282.54L314.92 282.56L314.93 282.59L314.93 282.62L314.93 282.65L314.93 282.68L314.93 282.71L314.92 282.74L314.9 282.78L314.89 282.81L314.87 282.84L314.85 282.87L314.83 282.9L314.81 282.92L314.79 282.94L314.76 282.96L314.73 282.97L314.71 282.98L314.69 282.99L314.66 282.99L314.64 282.99L314.62 282.98Z\"/><path class=\"iso-shade\" data-shade=\"0\" data-r=\"s0\" d=\"M218.02 234.68L217.98 234.64L314.57 282.94L314.62 282.98Z\"/><path class=\"iso-shade\" data-shade=\"1\" data-r=\"s1\" d=\"M217.98 234.64L217.96 234.6L314.56 282.9L314.57 282.94Z\"/><path class=\"iso-shade\" data-shade=\"2\" data-r=\"s2\" d=\"M218.25 234.19L218.27 234.19L314.86 282.49L314.84 282.48ZM217.96 234.6L217.95 234.54L314.55 282.84L314.56 282.9Z\"/><path class=\"iso-shade\" data-shade=\"3\" data-r=\"s3\" d=\"M218.2 234.19L218.25 234.19L314.84 282.48L314.79 282.48ZM217.95 234.54L217.96 234.48L314.55 282.77L314.55 282.84Z\"/><path class=\"iso-top\" data-r=\"s4\" d=\"M217.96 234.48L217.98 234.4L218.02 234.32L218.08 234.25L218.14 234.21L218.2 234.19L314.79 282.48L314.73 282.5L314.67 282.55L314.62 282.62L314.58 282.69L314.55 282.77Z\"/><path class=\"iso-tn\" data-r=\"k0\" d=\"\"/><path class=\"iso-tn\" data-r=\"k1\" style=\"stroke-width:0.33\" d=\"M314.74 282.5L314.81 282.48L314.88 282.5L314.92 282.56L314.93 282.64L314.92 282.74L314.88 282.83L314.81 282.92L314.74 282.97L314.67 282.99L314.6 282.97L314.56 282.92L314.55 282.83L314.56 282.73L314.6 282.64L314.67 282.55Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M314.62 282.98L314.55 282.86L314.59 282.66L314.72 282.51L314.86 282.49\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M218.02 234.68L218.01 234.67L217.99 234.65L217.98 234.64L217.97 234.61L217.96 234.59L217.95 234.56L217.95 234.53L217.96 234.5L217.96 234.46L217.97 234.43L217.98 234.4L218 234.36L218.01 234.33L218.03 234.3L218.05 234.28L218.08 234.25L218.1 234.23L218.13 234.21L218.15 234.2L218.18 234.19L218.2 234.18L218.23 234.18L218.25 234.19L218.27 234.19L314.86 282.49L314.88 282.5L314.9 282.52L314.91 282.54L314.92 282.56L314.93 282.59L314.93 282.62L314.93 282.65L314.93 282.68L314.93 282.71L314.92 282.74L314.9 282.78L314.89 282.81L314.87 282.84L314.85 282.87L314.83 282.9L314.81 282.92L314.79 282.94L314.76 282.96L314.73 282.97L314.71 282.98L314.69 282.99L314.66 282.99L314.64 282.99L314.62 282.98Z\"/></g><g class=\"iso-solid\" data-p=\"167\" data-name=\"truss1.king\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M272.14 225.02L272.84 225.38L272.84 254.15L271.97 254.59L271.26 254.24L271.26 225.46Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1\" d=\"M271.26 225.46L271.97 225.81L272.84 225.38L272.14 225.02Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M271.97 225.81L271.97 254.59L272.84 254.15L272.84 225.38Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M271.97 254.59L271.26 254.24L271.26 225.46L271.97 225.81Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M272.84 225.38L271.97 225.81M271.26 225.46L271.97 225.81L271.97 254.59\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M272.14 225.02L272.84 225.38L272.84 254.15L271.97 254.59L271.26 254.24L271.26 225.46Z\"/></g><g class=\"iso-solid\" data-p=\"28\" data-name=\"wall.S3\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M252.86 343.26L250.23 344.57L238.83 338.87L238.83 280.9L241.46 279.59L252.86 285.29Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M252.86 285.29L250.23 286.6L250.23 344.57L252.86 343.26Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M250.23 286.6L238.83 280.9L238.83 338.87L250.23 344.57Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M241.46 279.59L252.86 285.29L250.23 286.6L238.83 280.9Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M250.23 344.57L250.23 286.6M252.86 285.29L250.23 286.6L238.83 280.9\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M252.86 343.26L250.23 344.57L238.83 338.87L238.83 280.9L241.46 279.59L252.86 285.29Z\"/></g><g class=\"iso-solid\" data-p=\"11\" data-name=\"col.W1\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M338.85 341.99L334.64 344.09L332.01 342.78L332.01 284.8L336.22 282.7L338.85 284.02Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M338.85 284.02L334.64 286.12L334.64 344.09L338.85 341.99Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M334.64 286.12L332.01 284.8L332.01 342.78L334.64 344.09Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M336.22 282.7L338.85 284.02L334.64 286.12L332.01 284.8Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M334.64 344.09L334.64 286.12M338.85 284.02L334.64 286.12L332.01 284.8\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M338.75 284.02L334.64 286.07M338.75 284.02L338.85 284.02M334.64 286.07L332.11 284.8M332.11 284.8L332.01 284.8\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M338.85 341.99L334.64 344.09L332.01 342.78L332.01 284.8L336.22 282.7L338.85 284.02Z\"/></g><g class=\"iso-solid\" data-p=\"26\" data-name=\"wall.S1\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M284.41 359.04L281.78 360.35L250.23 344.57L250.23 342.43L252.86 341.11L284.41 356.89Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M284.41 356.89L281.78 358.2L281.78 360.35L284.41 359.04Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M281.78 358.2L250.23 342.43L250.23 344.57L281.78 360.35Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M252.86 341.11L284.41 356.89L281.78 358.2L250.23 342.43Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M281.78 360.35L281.78 358.2M284.41 356.89L281.78 358.2L250.23 342.43\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M284.41 359.04L281.78 360.35L250.23 344.57L250.23 342.43L252.86 341.11L284.41 356.89Z\"/></g><g class=\"iso-solid\" data-p=\"56\" data-name=\"win.W1s\" data-mat=\"glass\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M283.54 357.33L282.66 357.76L251.1 341.99L251.1 299.05L251.98 298.61L283.54 314.39Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M283.54 314.39L282.66 314.82L282.66 357.76L283.54 357.33Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M282.66 314.82L251.1 299.05L251.1 341.99L282.66 357.76Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M251.98 298.61L283.54 314.39L282.66 314.82L251.1 299.05Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M282.66 357.76L282.66 314.82M283.54 314.39L282.66 314.82L251.1 299.05\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 0 0.02147 266.87 328.41)\" opacity=\"1\"><path d=\"M-900.0 -1000.0H900.0V1000.0H-900.0ZM-850.0 -950.0H850.0V950.0H-850.0Z\" style=\"fill:#33373b;fill-rule:evenodd\"/><path d=\"M-25.0 -950.0H25.0V950.0H-25.0Z\" style=\"fill:#33373b;\"/><path class=\"iso-line\" data-tone=\"faint\" d=\"M-576.0 500.0L-144.0 -440.0M-396.0 600.0L-36.0 -160.0\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M283.54 357.33L282.66 357.76L251.1 341.99L251.1 299.05L251.98 298.61L283.54 314.39Z\"/></g><g class=\"iso-solid\" data-p=\"160\" data-name=\"truss0.bottom\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M189.66 244.46L291.51 295.39L291.51 296.46L290.64 296.9L188.78 245.98L188.78 244.9Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1\" d=\"M188.78 244.9L290.64 295.83L291.51 295.39L189.66 244.46Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M290.64 295.83L290.64 296.9L291.51 296.46L291.51 295.39Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M290.64 296.9L188.78 245.98L188.78 244.9L290.64 295.83Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M291.51 295.39L290.64 295.83M188.78 244.9L290.64 295.83L290.64 296.9\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M189.66 244.46L291.51 295.39L291.51 296.46L290.64 296.9L188.78 245.98L188.78 244.9Z\"/></g><g class=\"iso-solid\" data-p=\"162\" data-name=\"truss0.topE\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M192.29 243.8L240.59 238.9L240.59 240.62L239.71 241.06L191.41 245.95L191.41 244.24Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1;stroke-width:0.35\" d=\"M191.41 244.24L239.71 239.34L240.59 238.9L192.29 243.8Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M239.71 239.34L239.71 241.06L240.59 240.62L240.59 238.9Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M239.71 241.06L191.41 245.95L191.41 244.24L239.71 239.34Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M240.59 238.9L239.71 239.34M191.41 244.24L239.71 239.34L239.71 241.06\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M192.29 243.8L240.59 238.9L240.59 240.62L239.71 241.06L191.41 245.95L191.41 244.24Z\"/></g><g class=\"iso-solid\" data-p=\"165\" data-name=\"truss1.topW\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M272.49 222.95L320.79 276.14L320.79 277.86L319.91 278.3L271.62 225.11L271.62 223.39Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M271.62 223.39L319.91 276.58L320.79 276.14L272.49 222.95Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M319.91 276.58L319.91 278.3L320.79 277.86L320.79 276.14Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M319.91 278.3L271.62 225.11L271.62 223.39L319.91 276.58Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M320.79 276.14L319.91 276.58M271.62 223.39L319.91 276.58L319.91 278.3\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M272.49 222.95L320.79 276.14L320.79 277.86L319.91 278.3L271.62 225.11L271.62 223.39Z\"/></g><g class=\"iso-solid\" data-p=\"149\" data-name=\"svc.odu.B1\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M326.49 367.76L312.46 374.77L306.68 371.88L306.68 358.56L320.7 351.55L326.49 354.44Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M326.49 354.44L312.46 361.46L312.46 374.77L326.49 367.76Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M312.46 361.46L306.68 358.56L306.68 371.88L312.46 374.77Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M320.7 351.55L326.49 354.44L312.46 361.46L306.68 358.56Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M312.46 374.77L312.46 361.46M326.49 354.44L312.46 361.46L306.68 358.56\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M326.19 354.44L312.46 361.31M326.19 354.44L326.49 354.44M312.46 361.31L306.97 358.56M306.97 358.56L306.68 358.56\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 0.00877 0 0.02147 319.48 364.61)\" opacity=\"1\"><path class=\"iso-line\" data-tone=\"lo\" d=\"M-50.0 0.0L-50.7 9.4L-52.9 18.5L-56.5 27.2L-61.5 35.3L-67.6 42.4L-74.7 48.5L-82.8 53.5L-91.5 57.1L-100.6 59.3L-110.0 60.0L-119.4 59.3L-128.5 57.1L-137.2 53.5L-145.3 48.5L-152.4 42.4L-158.5 35.3L-163.5 27.2L-167.1 18.5L-169.3 9.4L-170.0 0.0L-169.3 -9.4L-167.1 -18.5L-163.5 -27.2L-158.5 -35.3L-152.4 -42.4L-145.3 -48.5L-137.2 -53.5L-128.5 -57.1L-119.4 -59.3L-110.0 -60.0L-100.6 -59.3L-91.5 -57.1L-82.8 -53.5L-74.7 -48.5L-67.6 -42.4L-61.5 -35.3L-56.5 -27.2L-52.9 -18.5L-50.7 -9.4ZM-16.0 0.0L-17.2 14.7L-20.6 29.0L-26.2 42.7L-34.0 55.3L-43.5 66.5L-54.7 76.0L-67.3 83.8L-81.0 89.4L-95.3 92.8L-110.0 94.0L-124.7 92.8L-139.0 89.4L-152.7 83.8L-165.3 76.0L-176.5 66.5L-186.0 55.3L-193.8 42.7L-199.4 29.0L-202.8 14.7L-204.0 0.0L-202.8 -14.7L-199.4 -29.0L-193.8 -42.7L-186.0 -55.3L-176.5 -66.5L-165.3 -76.0L-152.7 -83.8L-139.0 -89.4L-124.7 -92.8L-110.0 -94.0L-95.3 -92.8L-81.0 -89.4L-67.3 -83.8L-54.7 -76.0L-43.5 -66.5L-34.0 -55.3L-26.2 -42.7L-20.6 -29.0L-17.2 -14.7ZM18.0 0.0L16.4 20.0L11.7 39.6L4.0 58.1L-6.4 75.2L-19.5 90.5L-34.8 103.6L-51.9 114.0L-70.4 121.7L-90.0 126.4L-110.0 128.0L-130.0 126.4L-149.6 121.7L-168.1 114.0L-185.2 103.6L-200.5 90.5L-213.6 75.2L-224.0 58.1L-231.7 39.6L-236.4 20.0L-238.0 0.0L-236.4 -20.0L-231.7 -39.6L-224.0 -58.1L-213.6 -75.2L-200.5 -90.5L-185.2 -103.6L-168.1 -114.0L-149.6 -121.7L-130.0 -126.4L-110.0 -128.0L-90.0 -126.4L-70.4 -121.7L-51.9 -114.0L-34.8 -103.6L-19.5 -90.5L-6.4 -75.2L4.0 -58.1L11.7 -39.6L16.4 -20.0ZM52.0 0.0L50.0 25.3L44.1 50.1L34.3 73.5L21.1 95.2L4.6 114.6L-14.8 131.1L-36.5 144.3L-59.9 154.1L-84.7 160.0L-110.0 162.0L-135.3 160.0L-160.1 154.1L-183.5 144.3L-205.2 131.1L-224.6 114.6L-241.1 95.2L-254.3 73.5L-264.1 50.1L-270.0 25.3L-272.0 0.0L-270.0 -25.3L-264.1 -50.1L-254.3 -73.5L-241.1 -95.2L-224.6 -114.6L-205.2 -131.1L-183.5 -144.3L-160.1 -154.1L-135.3 -160.0L-110.0 -162.0L-84.7 -160.0L-59.9 -154.1L-36.5 -144.3L-14.8 -131.1L4.6 -114.6L21.1 -95.2L34.3 -73.5L44.1 -50.1L50.0 -25.3ZM86.0 0.0L83.6 30.7L76.4 60.6L64.6 89.0L48.6 115.2L28.6 138.6L5.2 158.6L-21.0 174.6L-49.4 186.4L-79.3 193.6L-110.0 196.0L-140.7 193.6L-170.6 186.4L-199.0 174.6L-225.2 158.6L-248.6 138.6L-268.6 115.2L-284.6 89.0L-296.4 60.6L-303.6 30.7L-306.0 0.0L-303.6 -30.7L-296.4 -60.6L-284.6 -89.0L-268.6 -115.2L-248.6 -138.6L-225.2 -158.6L-199.0 -174.6L-170.6 -186.4L-140.7 -193.6L-110.0 -196.0L-79.3 -193.6L-49.4 -186.4L-21.0 -174.6L5.2 -158.6L28.6 -138.6L48.6 -115.2L64.6 -89.0L76.4 -60.6L83.6 -30.7ZM120.0 0.0L117.2 36.0L108.7 71.1L94.9 104.4L76.1 135.2L52.6 162.6L25.2 186.1L-5.6 204.9L-38.9 218.7L-74.0 227.2L-110.0 230.0L-146.0 227.2L-181.1 218.7L-214.4 204.9L-245.2 186.1L-272.6 162.6L-296.1 135.2L-314.9 104.4L-328.7 71.1L-337.2 36.0L-340.0 0.0L-337.2 -36.0L-328.7 -71.1L-314.9 -104.4L-296.1 -135.2L-272.6 -162.6L-245.2 -186.1L-214.4 -204.9L-181.1 -218.7L-146.0 -227.2L-110.0 -230.0L-74.0 -227.2L-38.9 -218.7L-5.6 -204.9L25.2 -186.1L52.6 -162.6L76.1 -135.2L94.9 -104.4L108.7 -71.1L117.2 -36.0Z\"/><path class=\"iso-line\" data-tone=\"faint\" d=\"M190 -250V250M212 -250V250M234 -250V250M256 -250V250M278 -250V250M300 -250V250M322 -250V250M344 -250V250\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M326.49 367.76L312.46 374.77L306.68 371.88L306.68 358.56L320.7 351.55L326.49 354.44Z\"/></g><g class=\"iso-solid\" data-p=\"163\" data-name=\"truss0.king\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M240.23 240.98L240.94 241.33L240.94 270.1L240.06 270.54L239.36 270.19L239.36 241.42Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1\" d=\"M239.36 241.42L240.06 241.77L240.94 241.33L240.23 240.98Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M240.06 241.77L240.06 270.54L240.94 270.1L240.94 241.33Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M240.06 270.54L239.36 270.19L239.36 241.42L240.06 241.77Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M240.94 241.33L240.06 241.77M239.36 241.42L240.06 241.77L240.06 270.54\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M240.23 240.98L240.94 241.33L240.94 270.1L240.06 270.54L239.36 270.19L239.36 241.42Z\"/></g><g class=\"iso-solid\" data-p=\"27\" data-name=\"wall.S2\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M284.41 313.95L281.78 315.26L250.23 299.48L250.23 286.6L252.86 285.29L284.41 301.06Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M284.41 301.06L281.78 302.38L281.78 315.26L284.41 313.95Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M281.78 302.38L250.23 286.6L250.23 299.48L281.78 315.26Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M252.86 285.29L284.41 301.06L281.78 302.38L250.23 286.6Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M281.78 315.26L281.78 302.38M284.41 301.06L281.78 302.38L250.23 286.6\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M284.41 313.95L281.78 315.26L250.23 299.48L250.23 286.6L252.86 285.29L284.41 301.06Z\"/></g><g class=\"iso-solid\" data-p=\"25\" data-name=\"wall.S0\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M290.37 362.02L287.74 363.33L281.78 360.35L281.78 302.38L284.41 301.06L290.37 304.04Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M290.37 304.04L287.74 305.36L287.74 363.33L290.37 362.02Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M287.74 305.36L281.78 302.38L281.78 360.35L287.74 363.33Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M284.41 301.06L290.37 304.04L287.74 305.36L281.78 302.38Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M287.74 363.33L287.74 305.36M290.37 304.04L287.74 305.36L281.78 302.38\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M290.37 362.02L287.74 363.33L281.78 360.35L281.78 302.38L284.41 301.06L290.37 304.04Z\"/></g><g class=\"iso-solid\" data-p=\"146\" data-name=\"svc.ac.B1\" data-mat=\"porcelain\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M310.71 307.91L296.68 314.92L292.83 312.99L292.83 306.55L306.85 299.54L310.71 301.47Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M310.71 301.47L296.68 308.48L296.68 314.92L310.71 307.91Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M296.68 308.48L292.83 306.55L292.83 312.99L296.68 314.92Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M306.85 299.54L310.71 301.47L296.68 308.48L292.83 306.55Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M296.68 314.92L296.68 308.48M310.71 301.47L296.68 308.48L292.83 306.55\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M310.09 301.47L296.68 308.17M310.09 301.47L310.71 301.47M296.68 308.17L293.45 306.55M293.45 306.55L292.83 306.55\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 0 0.02147 299.83 306.26)\" opacity=\"0\"><path class=\"iso-line\" data-tone=\"lo\" d=\"M-340 59.999999999999915H340M-340 77.99999999999991H340M-340 95.99999999999991H340M-340 113.99999999999991H340\"/><path d=\"M338.0 -90.0L337.9 -89.0L337.7 -87.9L337.4 -86.9L336.9 -86.0L336.3 -85.1L335.7 -84.3L334.9 -83.7L334.0 -83.1L333.1 -82.6L332.1 -82.3L331.0 -82.1L330.0 -82.0L329.0 -82.1L327.9 -82.3L326.9 -82.6L326.0 -83.1L325.1 -83.7L324.3 -84.3L323.7 -85.1L323.1 -86.0L322.6 -86.9L322.3 -87.9L322.1 -89.0L322.0 -90.0L322.1 -91.0L322.3 -92.1L322.6 -93.1L323.1 -94.0L323.7 -94.9L324.3 -95.7L325.1 -96.3L326.0 -96.9L326.9 -97.4L327.9 -97.7L329.0 -97.9L330.0 -98.0L331.0 -97.9L332.1 -97.7L333.1 -97.4L334.0 -96.9L334.9 -96.3L335.7 -95.7L336.3 -94.9L336.9 -94.0L337.4 -93.1L337.7 -92.1L337.9 -91.0Z\" style=\"fill:#4fa3e0;\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M310.71 307.91L296.68 314.92L292.83 312.99L292.83 306.55L306.85 299.54L310.71 301.47Z\"/></g><g class=\"iso-solid\" data-p=\"40\" data-name=\"wall.W0\" data-mat=\"render\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M334.64 344.09L296.16 363.33L293.53 362.02L293.53 304.04L332.01 284.8L334.64 286.12Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M334.64 286.12L296.16 305.36L296.16 363.33L334.64 344.09Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M296.16 305.36L293.53 304.04L293.53 362.02L296.16 363.33Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M332.01 284.8L334.64 286.12L296.16 305.36L293.53 304.04Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M296.16 363.33L296.16 305.36M334.64 286.12L296.16 305.36L293.53 304.04\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M334.64 344.09L296.16 363.33L293.53 362.02L293.53 304.04L332.01 284.8L334.64 286.12Z\"/></g><g class=\"iso-solid\" data-p=\"6\" data-name=\"col.SW\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M296.16 363.33L291.95 365.43L287.74 363.33L287.74 305.36L291.95 303.26L296.16 305.36Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M296.16 305.36L291.95 307.46L291.95 365.43L296.16 363.33Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M291.95 307.46L287.74 305.36L287.74 363.33L291.95 365.43Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M291.95 303.26L296.16 305.36L291.95 307.46L287.74 305.36Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M291.95 365.43L291.95 307.46M296.16 305.36L291.95 307.46L287.74 305.36\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M296.06 305.36L291.95 307.41M296.06 305.36L296.16 305.36M291.95 307.41L287.84 305.36M287.84 305.36L287.74 305.36\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M296.16 363.33L291.95 365.43L287.74 363.33L287.74 305.36L291.95 303.26L296.16 305.36Z\"/></g><g class=\"iso-solid\" data-p=\"18\" data-name=\"beam.W\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M451.66 227.61L295.46 305.71L291.95 303.96L291.95 297.52L448.15 219.42L451.66 221.17Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M451.66 221.17L295.46 299.27L295.46 305.71L451.66 227.61Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M295.46 299.27L291.95 297.52L291.95 303.96L295.46 305.71Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M448.15 219.42L451.66 221.17L295.46 299.27L291.95 297.52Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M295.46 305.71L295.46 299.27M451.66 221.17L295.46 299.27L291.95 297.52\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M451.56 221.17L295.46 299.22M451.56 221.17L451.66 221.17M295.46 299.22L292.05 297.52M292.05 297.52L291.95 297.52\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M451.66 227.61L295.46 305.71L291.95 303.96L291.95 297.52L448.15 219.42L451.66 221.17Z\"/></g><g class=\"iso-solid\" data-p=\"16\" data-name=\"beam.S\" data-mat=\"uhpc\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M295.46 305.71L291.95 307.46L184.84 253.91L184.84 247.47L188.34 245.71L295.46 299.27Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M295.46 299.27L291.95 301.02L291.95 307.46L295.46 305.71Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M291.95 301.02L184.84 247.47L184.84 253.91L291.95 307.46Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M188.34 245.71L295.46 299.27L291.95 301.02L184.84 247.47Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M291.95 307.46L291.95 301.02M295.46 299.27L291.95 301.02L184.84 247.47\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M295.36 299.27L291.95 300.97M295.36 299.27L295.46 299.27M291.95 300.97L184.94 247.47M184.94 247.47L184.84 247.47\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 0 0.02147 238.38 277.47)\" opacity=\"1\"><path class=\"iso-line\" data-tone=\"faint\" d=\"M-3055 120.00000000000014H3055\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M295.46 305.71L291.95 307.46L184.84 253.91L184.84 247.47L188.34 245.71L295.46 299.27Z\"/></g><g class=\"iso-solid\" data-p=\"184\" data-name=\"gable.S\" data-mat=\"timber\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M184.84 245.32L238.39 239.89L291.95 298.87L291.95 301.02L291.25 301.37L184.14 247.82L184.14 245.67Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1;stroke-width:0.28\" d=\"M184.14 245.67L237.69 240.24L238.39 239.89L184.84 245.32Z\"/><path class=\"iso-tn\" data-r=\"f3\" data-b=\"3\" d=\"M237.69 240.24L291.25 299.23L291.95 298.87L238.39 239.89Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"M291.25 299.23L291.25 301.37L291.95 301.02L291.95 298.87Z\"/><path class=\"iso-tn\" data-r=\"f5\" d=\"\"/><path class=\"iso-tn\" data-r=\"f6\" data-b=\"3\" d=\"M291.25 301.37L184.14 247.82L184.14 245.67L237.69 240.24L291.25 299.23Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M238.39 239.89L237.69 240.24M291.95 298.87L291.25 299.23M184.14 245.67L237.69 240.24L291.25 299.23L291.25 301.37\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 -0.00877 0 0.02147 237.68 274.6)\" opacity=\"1\"><path class=\"iso-line\" data-tone=\"lo\" d=\"M-2995.0 0V-121.45990180032751M-2935.0 0V-150.91980360065494M-2875.0 0V-180.37970540098192M-2815.0 0V-209.83960720130935M-2755.0 0V-239.29950900163678M-2695.0 0V-268.7594108019642M-2635.0 0V-298.2193126022912M-2575.0 0V-327.6792144026186M-2515.0 0V-357.139116202946M-2455.0 0V-386.59901800327344M-2395.0 0V-416.0589198036009M-2335.0 0V-445.5188216039283M-2275.0 0V-474.9787234042553M-2215.0 0V-504.43862520458276M-2155.0 0V-533.8985270049102M-2095.0 0V-563.3584288052376M-2035.0 0V-592.818330605565M-1975.0 0V-622.2782324058924M-1915.0 0V-651.7381342062198M-1855.0 0V-681.1980360065469M-1795.0 0V-710.6579378068743M-1735.0 0V-740.1178396072016M-1675.0 0V-769.5777414075291M-1615.0 0V-799.0376432078565M-1555.0 0V-828.4975450081835M-1495.0 0V-857.9574468085113M-1435.0 0V-887.4173486088383M-1375.0 0V-916.8772504091653M-1315.0 0V-946.3371522094932M-1255.0 0V-975.7970540098202M-1195.0 0V-1005.256955810148M-1135.0 0V-1034.716857610475M-1075.0 0V-1064.176759410803M-1015.0 0V-1093.6366612111299M-955.0 0V-1123.096563011457M-895.0 0V-1152.5564648117847M-835.0 0V-1182.0163666121118M-775.0 0V-1211.4762684124396M-715.0 0V-1240.9361702127667M-655.0 0V-1270.3960720130945M-595.0 0V-1299.8559738134215M-535.0 0V-1329.3158756137484M-475.0 0V-1358.7757774140764M-415.0 0V-1388.2356792144033M-355.0 0V-1417.6955810147313M-295.0 0V-1447.1554828150581M-235.0 0V-1476.615384615386M-175.0 0V-1506.075286415713M-115.0 0V-1535.53518821604M-55.0 0V-1564.9950900163678M5.0 0V-1589.5450081833053M65.0 0V-1560.0851063829775M125.0 0V-1530.6252045826504M185.0 0V-1501.1653027823227M245.0 0V-1471.7054009819956M305.0 0V-1442.2454991816687M365.0 0V-1412.7855973813407M425.0 0V-1383.3256955810139M485.0 0V-1353.8657937806859M545.0 0V-1324.405891980359M605.0 0V-1294.945990180031M665.0 0V-1265.4860883797041M725.0 0V-1236.026186579377M785.0 0V-1206.5662847790493M845.0 0V-1177.1063829787222M905.0 0V-1147.6464811783944M965.0 0V-1118.1865793780673M1025.0 0V-1088.7266775777405M1085.0 0V-1059.2667757774134M1145.0 0V-1029.8068739770856M1205.0 0V-1000.3469721767586M1265.0 0V-970.8870703764317M1325.0 0V-941.4271685761047M1385.0 0V-911.9672667757777M1445.0 0V-882.5073649754503M1505.0 0V-853.0474631751233M1565.0 0V-823.5875613747959M1625.0 0V-794.1276595744689M1685.0 0V-764.6677577741418M1745.0 0V-735.2078559738145M1805.0 0V-705.7479541734874M1865.0 0V-676.28805237316M1925.0 0V-646.828150572833M1985.0 0V-617.368248772506M2045.0 0V-587.9083469721791M2105.0 0V-558.4484451718516M2165.0 0V-528.9885433715247M2225.0 0V-499.5286415711973M2285.0 0V-470.06873977087025M2345.0 0V-440.6088379705433M2405.0 0V-411.14893617021585M2465.0 0V-381.6890343698889M2525.0 0V-352.2291325695619M2585.0 0V-322.76923076923447M2645.0 0V-293.3093289689075M2705.0 0V-263.8494271685805M2765.0 0V-234.3895253682531M2825.0 0V-204.92962356792611M2885.0 0V-175.46972176759914M2945.0 0V-146.0098199672717M3005.0 0V-116.54991816694472\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M184.84 245.32L238.39 239.89L291.95 298.87L291.95 301.02L291.25 301.37L184.14 247.82L184.14 245.67Z\"/></g><g class=\"iso-solid\" data-p=\"187\" data-name=\"roof.E\" data-mat=\"gunmetal\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M348.93 160.32L405.99 154.54L405.99 156.09L234.01 242.08L176.95 247.86L176.95 246.31Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" style=\"--f:1\" d=\"M176.95 246.31L234.01 240.53L405.99 154.54L348.93 160.32Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M234.01 240.53L234.01 242.08L405.99 156.09L405.99 154.54Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M234.01 242.08L176.95 247.86L176.95 246.31L234.01 240.53Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M405.99 154.54L234.01 240.53M176.95 246.31L234.01 240.53L234.01 242.08\"/><g data-r=\"plane0\" transform=\"matrix(-0.01753 0.00877 -0.01574 0.0016 291.46 200.41)\" opacity=\"0.55\"><path class=\"iso-line\" data-tone=\"faint\" d=\"M-4780 -1813V1813M-4530 -1813V1813M-4280 -1813V1813M-4030 -1813V1813M-3780 -1813V1813M-3530 -1813V1813M-3280 -1813V1813M-3030 -1813V1813M-2780 -1813V1813M-2530 -1813V1813M-2280 -1813V1813M-2030 -1813V1813M-1780 -1813V1813M-1530 -1813V1813M-1280 -1813V1813M-1030 -1813V1813M-780 -1813V1813M-530 -1813V1813M-280 -1813V1813M-30 -1813V1813M220 -1813V1813M470 -1813V1813M720 -1813V1813M970 -1813V1813M1220 -1813V1813M1470 -1813V1813M1720 -1813V1813M1970 -1813V1813M2220 -1813V1813M2470 -1813V1813M2720 -1813V1813M2970 -1813V1813M3220 -1813V1813M3470 -1813V1813M3720 -1813V1813M3970 -1813V1813M4220 -1813V1813M4470 -1813V1813M4720 -1813V1813\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M348.93 160.32L405.99 154.54L405.99 156.09L234.01 242.08L176.95 247.86L176.95 246.31Z\"/></g><g class=\"iso-solid\" data-p=\"193\" data-name=\"pv.04\" data-mat=\"solar\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M345.46 162.31L363.3 160.51L363.57 161.32L333.38 176.41L315.54 178.22L315.27 177.41Z\"/><path class=\"iso-tn\" data-r=\"f0\" data-b=\"3\" style=\"--f:1\" d=\"M315.27 177.41L333.11 175.6L363.3 160.51L345.46 162.31Z\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M333.11 175.6L333.38 176.41L363.57 161.32L363.3 160.51Z\"/><path class=\"iso-tn\" data-r=\"f2\" d=\"\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M315.27 177.41L333.11 175.6L333.38 176.41L315.54 178.22Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M363.3 160.51L333.11 175.6M315.27 177.41L333.11 175.6L333.38 176.41\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 -0.01574 0.0016 339.28 168.94)\" opacity=\"0.55\"><path class=\"iso-line\" data-tone=\"lit\" d=\"M-689 -567V567M-517 -567V567M-344 -567V567M-172 -567V567M0 -567V567M172 -567V567M344 -567V567M517 -567V567M689 -567V567M-861 -378H861M-861 -189H861M-861 -0H861M-861 189H861M-861 378H861\"/><path class=\"iso-line\" data-tone=\"mid\" d=\"M-846.0 -552.0H846.0V552.0H-846.0Z\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M345.46 162.31L363.3 160.51L363.57 161.32L333.38 176.41L315.54 178.22L315.27 177.41Z\"/></g><g class=\"iso-solid\" data-p=\"198\" data-name=\"pv.14\" data-mat=\"solar\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M363.62 160.47L381.46 158.67L381.73 159.48L351.54 174.57L333.7 176.38L333.43 175.57Z\"/><path class=\"iso-tn\" data-r=\"f0\" data-b=\"3\" style=\"--f:1\" d=\"M333.43 175.57L351.27 173.76L381.46 158.67L363.62 160.47Z\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M351.27 173.76L351.54 174.57L381.73 159.48L381.46 158.67Z\"/><path class=\"iso-tn\" data-r=\"f2\" d=\"\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M333.43 175.57L351.27 173.76L351.54 174.57L333.7 176.38Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M381.46 158.67L351.27 173.76M333.43 175.57L351.27 173.76L351.54 174.57\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 -0.01574 0.0016 357.44 167.1)\" opacity=\"0.55\"><path class=\"iso-line\" data-tone=\"lit\" d=\"M-689 -567V567M-517 -567V567M-344 -567V567M-172 -567V567M0 -567V567M172 -567V567M344 -567V567M517 -567V567M689 -567V567M-861 -378H861M-861 -189H861M-861 -0H861M-861 189H861M-861 378H861\"/><path class=\"iso-line\" data-tone=\"mid\" d=\"M-846.0 -552.0H846.0V552.0H-846.0Z\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M363.62 160.47L381.46 158.67L381.73 159.48L351.54 174.57L333.7 176.38L333.43 175.57Z\"/></g><g class=\"iso-solid\" data-p=\"192\" data-name=\"pv.03\" data-mat=\"solar\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M314.92 177.58L332.76 175.78L333.03 176.59L302.84 191.68L285 193.49L284.73 192.68Z\"/><path class=\"iso-tn\" data-r=\"f0\" data-b=\"3\" style=\"--f:1\" d=\"M284.73 192.68L302.57 190.87L332.76 175.78L314.92 177.58Z\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M302.57 190.87L302.84 191.68L333.03 176.59L332.76 175.78Z\"/><path class=\"iso-tn\" data-r=\"f2\" d=\"\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M284.73 192.68L302.57 190.87L302.84 191.68L285 193.49Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M332.76 175.78L302.57 190.87M284.73 192.68L302.57 190.87L302.84 191.68\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 -0.01574 0.0016 308.74 184.21)\" opacity=\"0.55\"><path class=\"iso-line\" data-tone=\"lit\" d=\"M-689 -567V567M-517 -567V567M-344 -567V567M-172 -567V567M0 -567V567M172 -567V567M344 -567V567M517 -567V567M689 -567V567M-861 -378H861M-861 -189H861M-861 -0H861M-861 189H861M-861 378H861\"/><path class=\"iso-line\" data-tone=\"mid\" d=\"M-846.0 -552.0H846.0V552.0H-846.0Z\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M314.92 177.58L332.76 175.78L333.03 176.59L302.84 191.68L285 193.49L284.73 192.68Z\"/></g><g class=\"iso-solid\" data-p=\"197\" data-name=\"pv.13\" data-mat=\"solar\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M333.08 175.74L350.92 173.94L351.19 174.74L321 189.84L303.16 191.65L302.89 190.84Z\"/><path class=\"iso-tn\" data-r=\"f0\" data-b=\"3\" style=\"--f:1\" d=\"M302.89 190.84L320.73 189.03L350.92 173.94L333.08 175.74Z\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M320.73 189.03L321 189.84L351.19 174.74L350.92 173.94Z\"/><path class=\"iso-tn\" data-r=\"f2\" d=\"\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M302.89 190.84L320.73 189.03L321 189.84L303.16 191.65Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M350.92 173.94L320.73 189.03M302.89 190.84L320.73 189.03L321 189.84\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 -0.01574 0.0016 326.9 182.37)\" opacity=\"0.55\"><path class=\"iso-line\" data-tone=\"lit\" d=\"M-689 -567V567M-517 -567V567M-344 -567V567M-172 -567V567M0 -567V567M172 -567V567M344 -567V567M517 -567V567M689 -567V567M-861 -378H861M-861 -189H861M-861 -0H861M-861 189H861M-861 378H861\"/><path class=\"iso-line\" data-tone=\"mid\" d=\"M-846.0 -552.0H846.0V552.0H-846.0Z\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M333.08 175.74L350.92 173.94L351.19 174.74L321 189.84L303.16 191.65L302.89 190.84Z\"/></g><g class=\"iso-solid\" data-p=\"191\" data-name=\"pv.02\" data-mat=\"solar\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M284.38 192.85L302.22 191.04L302.49 191.85L272.31 206.95L254.46 208.76L254.19 207.95Z\"/><path class=\"iso-tn\" data-r=\"f0\" data-b=\"3\" style=\"--f:1\" d=\"M254.19 207.95L272.04 206.14L302.22 191.04L284.38 192.85Z\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M272.04 206.14L272.31 206.95L302.49 191.85L302.22 191.04Z\"/><path class=\"iso-tn\" data-r=\"f2\" d=\"\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M254.19 207.95L272.04 206.14L272.31 206.95L254.46 208.76Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M302.22 191.04L272.04 206.14M254.19 207.95L272.04 206.14L272.31 206.95\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 -0.01574 0.0016 278.2 199.48)\" opacity=\"0.55\"><path class=\"iso-line\" data-tone=\"lit\" d=\"M-689 -567V567M-517 -567V567M-344 -567V567M-172 -567V567M0 -567V567M172 -567V567M344 -567V567M517 -567V567M689 -567V567M-861 -378H861M-861 -189H861M-861 -0H861M-861 189H861M-861 378H861\"/><path class=\"iso-line\" data-tone=\"mid\" d=\"M-846.0 -552.0H846.0V552.0H-846.0Z\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M284.38 192.85L302.22 191.04L302.49 191.85L272.31 206.95L254.46 208.76L254.19 207.95Z\"/></g><g class=\"iso-solid\" data-p=\"196\" data-name=\"pv.12\" data-mat=\"solar\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M302.54 191.01L320.38 189.2L320.65 190.01L290.47 205.11L272.62 206.92L272.35 206.11Z\"/><path class=\"iso-tn\" data-r=\"f0\" data-b=\"3\" style=\"--f:1\" d=\"M272.35 206.11L290.2 204.3L320.38 189.2L302.54 191.01Z\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M290.2 204.3L290.47 205.11L320.65 190.01L320.38 189.2Z\"/><path class=\"iso-tn\" data-r=\"f2\" d=\"\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M272.35 206.11L290.2 204.3L290.47 205.11L272.62 206.92Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M320.38 189.2L290.2 204.3M272.35 206.11L290.2 204.3L290.47 205.11\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 -0.01574 0.0016 296.36 197.64)\" opacity=\"0.55\"><path class=\"iso-line\" data-tone=\"lit\" d=\"M-689 -567V567M-517 -567V567M-344 -567V567M-172 -567V567M0 -567V567M172 -567V567M344 -567V567M517 -567V567M689 -567V567M-861 -378H861M-861 -189H861M-861 -0H861M-861 189H861M-861 378H861\"/><path class=\"iso-line\" data-tone=\"mid\" d=\"M-846.0 -552.0H846.0V552.0H-846.0Z\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M302.54 191.01L320.38 189.2L320.65 190.01L290.47 205.11L272.62 206.92L272.35 206.11Z\"/></g><g class=\"iso-solid\" data-p=\"190\" data-name=\"pv.01\" data-mat=\"solar\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M253.84 208.12L271.68 206.31L271.96 207.12L241.77 222.22L223.92 224.03L223.65 223.22Z\"/><path class=\"iso-tn\" data-r=\"f0\" data-b=\"3\" style=\"--f:1\" d=\"M223.65 223.22L241.5 221.41L271.68 206.31L253.84 208.12Z\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M241.5 221.41L241.77 222.22L271.96 207.12L271.68 206.31Z\"/><path class=\"iso-tn\" data-r=\"f2\" d=\"\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M223.65 223.22L241.5 221.41L241.77 222.22L223.92 224.03Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M271.68 206.31L241.5 221.41M223.65 223.22L241.5 221.41L241.77 222.22\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 -0.01574 0.0016 247.66 214.75)\" opacity=\"0.55\"><path class=\"iso-line\" data-tone=\"lit\" d=\"M-689 -567V567M-517 -567V567M-344 -567V567M-172 -567V567M0 -567V567M172 -567V567M344 -567V567M517 -567V567M689 -567V567M-861 -378H861M-861 -189H861M-861 -0H861M-861 189H861M-861 378H861\"/><path class=\"iso-line\" data-tone=\"mid\" d=\"M-846.0 -552.0H846.0V552.0H-846.0Z\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M253.84 208.12L271.68 206.31L271.96 207.12L241.77 222.22L223.92 224.03L223.65 223.22Z\"/></g><g class=\"iso-solid\" data-p=\"195\" data-name=\"pv.11\" data-mat=\"solar\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M272 206.28L289.84 204.47L290.11 205.28L259.93 220.38L242.08 222.19L241.81 221.38Z\"/><path class=\"iso-tn\" data-r=\"f0\" data-b=\"3\" style=\"--f:1\" d=\"M241.81 221.38L259.66 219.57L289.84 204.47L272 206.28Z\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M259.66 219.57L259.93 220.38L290.11 205.28L289.84 204.47Z\"/><path class=\"iso-tn\" data-r=\"f2\" d=\"\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M241.81 221.38L259.66 219.57L259.93 220.38L242.08 222.19Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M289.84 204.47L259.66 219.57M241.81 221.38L259.66 219.57L259.93 220.38\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 -0.01574 0.0016 265.82 212.91)\" opacity=\"0.55\"><path class=\"iso-line\" data-tone=\"lit\" d=\"M-689 -567V567M-517 -567V567M-344 -567V567M-172 -567V567M0 -567V567M172 -567V567M344 -567V567M517 -567V567M689 -567V567M-861 -378H861M-861 -189H861M-861 -0H861M-861 189H861M-861 378H861\"/><path class=\"iso-line\" data-tone=\"mid\" d=\"M-846.0 -552.0H846.0V552.0H-846.0Z\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M272 206.28L289.84 204.47L290.11 205.28L259.93 220.38L242.08 222.19L241.81 221.38Z\"/></g><g class=\"iso-solid\" data-p=\"189\" data-name=\"pv.00\" data-mat=\"solar\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M223.3 223.39L241.15 221.58L241.42 222.39L211.23 237.49L193.38 239.3L193.11 238.49Z\"/><path class=\"iso-tn\" data-r=\"f0\" data-b=\"3\" style=\"--f:1\" d=\"M193.11 238.49L210.96 236.68L241.15 221.58L223.3 223.39Z\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M210.96 236.68L211.23 237.49L241.42 222.39L241.15 221.58Z\"/><path class=\"iso-tn\" data-r=\"f2\" d=\"\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M193.11 238.49L210.96 236.68L211.23 237.49L193.38 239.3Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M241.15 221.58L210.96 236.68M193.11 238.49L210.96 236.68L211.23 237.49\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 -0.01574 0.0016 217.13 230.02)\" opacity=\"0.55\"><path class=\"iso-line\" data-tone=\"lit\" d=\"M-689 -567V567M-517 -567V567M-344 -567V567M-172 -567V567M0 -567V567M172 -567V567M344 -567V567M517 -567V567M689 -567V567M-861 -378H861M-861 -189H861M-861 -0H861M-861 189H861M-861 378H861\"/><path class=\"iso-line\" data-tone=\"mid\" d=\"M-846.0 -552.0H846.0V552.0H-846.0Z\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M223.3 223.39L241.15 221.58L241.42 222.39L211.23 237.49L193.38 239.3L193.11 238.49Z\"/></g><g class=\"iso-solid\" data-p=\"194\" data-name=\"pv.10\" data-mat=\"solar\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M241.46 221.55L259.31 219.74L259.58 220.55L229.39 235.65L211.54 237.46L211.27 236.65Z\"/><path class=\"iso-tn\" data-r=\"f0\" data-b=\"3\" style=\"--f:1\" d=\"M211.27 236.65L229.12 234.84L259.31 219.74L241.46 221.55Z\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M229.12 234.84L229.39 235.65L259.58 220.55L259.31 219.74Z\"/><path class=\"iso-tn\" data-r=\"f2\" d=\"\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M211.27 236.65L229.12 234.84L229.39 235.65L211.54 237.46Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M259.31 219.74L229.12 234.84M211.27 236.65L229.12 234.84L229.39 235.65\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 -0.01574 0.0016 235.28 228.18)\" opacity=\"0.55\"><path class=\"iso-line\" data-tone=\"lit\" d=\"M-689 -567V567M-517 -567V567M-344 -567V567M-172 -567V567M0 -567V567M172 -567V567M344 -567V567M517 -567V567M689 -567V567M-861 -378H861M-861 -189H861M-861 -0H861M-861 189H861M-861 378H861\"/><path class=\"iso-line\" data-tone=\"mid\" d=\"M-846.0 -552.0H846.0V552.0H-846.0Z\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M241.46 221.55L259.31 219.74L259.58 220.55L229.39 235.65L211.54 237.46L211.27 236.65Z\"/></g><g class=\"iso-solid\" data-p=\"161\" data-name=\"truss0.topW\" data-mat=\"steel\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M240.59 238.9L288.88 292.09L288.88 293.81L288.01 294.25L239.71 241.06L239.71 239.34Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M239.71 239.34L288.01 292.53L288.88 292.09L240.59 238.9Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M288.01 292.53L288.01 294.25L288.88 293.81L288.88 292.09Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M288.01 294.25L239.71 241.06L239.71 239.34L288.01 292.53Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M288.88 292.09L288.01 292.53M239.71 239.34L288.01 292.53L288.01 294.25\"/><path class=\"iso-line iso-edge\" data-tone=\"mid\" data-r=\"edge\" d=\"M240.59 238.9L288.88 292.09L288.88 293.81L288.01 294.25L239.71 241.06L239.71 239.34Z\"/></g><g class=\"iso-solid\" data-p=\"158\" data-name=\"downpipe.SW\" data-mat=\"gunmetal\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M295.46 367.89L292.3 369.47L289.15 367.89L289.15 306.7L292.3 305.12L295.46 306.7Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M295.46 306.7L292.3 308.27L292.3 369.47L295.46 367.89Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M292.3 308.27L289.15 306.7L289.15 367.89L292.3 369.47Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M292.3 305.12L295.46 306.7L292.3 308.27L289.15 306.7Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M292.3 369.47L292.3 308.27M295.46 306.7L292.3 308.27L289.15 306.7\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M295.36 306.7L292.3 308.22M295.36 306.7L295.46 306.7M292.3 308.22L289.25 306.7M289.25 306.7L289.15 306.7\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M295.46 367.89L292.3 369.47L289.15 367.89L289.15 306.7L292.3 305.12L295.46 306.7Z\"/></g><g class=\"iso-solid\" data-p=\"156\" data-name=\"gutter.W\" data-mat=\"gunmetal\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M463.93 222.64L291.95 308.63L287.57 306.43L287.57 303.43L459.54 217.44L463.93 219.63Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M463.93 219.63L291.95 305.62L291.95 308.63L463.93 222.64Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M291.95 305.62L287.57 303.43L287.57 306.43L291.95 308.63Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M459.54 217.44L463.93 219.63L291.95 305.62L287.57 303.43Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M291.95 308.63L291.95 305.62M463.93 219.63L291.95 305.62L287.57 303.43\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M463.93 222.64L291.95 308.63L287.57 306.43L287.57 303.43L459.54 217.44L463.93 219.63Z\"/></g><g class=\"iso-solid\" data-p=\"186\" data-name=\"roof.W\" data-mat=\"gunmetal\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M405.99 154.54L463.05 217.38L463.05 218.94L291.07 304.93L234.01 242.08L234.01 240.53Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M234.01 240.53L291.07 303.37L463.05 217.38L405.99 154.54Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"M291.07 303.37L291.07 304.93L463.05 218.94L463.05 217.38Z\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" d=\"M291.07 304.93L234.01 242.08L234.01 240.53L291.07 303.37Z\"/><path class=\"iso-line iso-crease\" data-tone=\"faint\" data-r=\"crease\" d=\"M463.05 217.38L291.07 303.37M234.01 240.53L291.07 303.37L291.07 304.93\"/><g data-r=\"plane0\" transform=\"matrix(0.01753 -0.00877 0.01574 0.01734 348.54 228.95)\" opacity=\"1\"><path class=\"iso-line\" data-tone=\"faint\" d=\"M-4780 -1813V1813M-4530 -1813V1813M-4280 -1813V1813M-4030 -1813V1813M-3780 -1813V1813M-3530 -1813V1813M-3280 -1813V1813M-3030 -1813V1813M-2780 -1813V1813M-2530 -1813V1813M-2280 -1813V1813M-2030 -1813V1813M-1780 -1813V1813M-1530 -1813V1813M-1280 -1813V1813M-1030 -1813V1813M-780 -1813V1813M-530 -1813V1813M-280 -1813V1813M-30 -1813V1813M220 -1813V1813M470 -1813V1813M720 -1813V1813M970 -1813V1813M1220 -1813V1813M1470 -1813V1813M1720 -1813V1813M1970 -1813V1813M2220 -1813V1813M2470 -1813V1813M2720 -1813V1813M2970 -1813V1813M3220 -1813V1813M3470 -1813V1813M3720 -1813V1813M3970 -1813V1813M4220 -1813V1813M4470 -1813V1813M4720 -1813V1813\"/></g><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M405.99 154.54L463.05 217.38L463.05 218.94L291.07 304.93L234.01 242.08L234.01 240.53Z\"/></g><g class=\"iso-solid\" data-p=\"188\" data-name=\"ridge.cap\" data-mat=\"gunmetal\"><path class=\"iso-fill\" data-r=\"fill\" d=\"M407.39 154.98L235.41 240.97L232.61 239.57L232.61 238.32L404.59 152.33L407.39 153.74Z\"/><path class=\"iso-tn\" data-r=\"f0\" d=\"\"/><path class=\"iso-tn\" data-r=\"f1\" d=\"M407.39 153.74L235.41 239.73L235.41 240.97L407.39 154.98Z\"/><path class=\"iso-tn\" data-r=\"f2\" data-b=\"3\" d=\"M235.41 239.73L232.61 238.32L232.61 239.57L235.41 240.97Z\"/><path class=\"iso-tn\" data-r=\"f3\" d=\"\"/><path class=\"iso-tn\" data-r=\"f4\" d=\"\"/><path class=\"iso-tn\" data-r=\"f5\" data-b=\"3\" style=\"--f:1\" d=\"M404.59 152.33L407.39 153.74L235.41 239.73L232.61 238.32Z\"/><path class=\"iso-line iso-crease\" data-tone=\"lo\" data-r=\"crease\" d=\"M235.41 240.97L235.41 239.73M407.39 153.74L235.41 239.73L232.61 238.32\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v0\" opacity=\"1\" d=\"M407.24 153.74L235.41 239.65M407.24 153.74L407.39 153.74M235.41 239.65L232.76 238.32M232.76 238.32L232.61 238.32\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v1\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-bevel\" data-tone=\"lo\" data-r=\"v2\" opacity=\"0\" d=\"\"/><path class=\"iso-line iso-edge\" data-tone=\"hi\" data-r=\"edge\" d=\"M407.39 154.98L235.41 240.97L232.61 239.57L232.61 238.32L404.59 152.33L407.39 153.74Z\"/></g></g></svg>";
const COLORS = {"base":{"page":"#f2f2ef","card":"#fbfbfa","text":"#57575a","strong":"#18181a","muted":"#8c8c90","paper":"#fbfbfa","face":"#ffffff","top":"#ffffff","shade-0":"#dcdcd9","shade-1":"#e5e5e2","shade-2":"#ededea","shade-3":"#f4f4f1","lit-top":"#ffffff","lit-shade":"#eeeeeb","hi":"#26262a","mid":"#8a8a8f","lo":"#b4b4b8","faint":"#d4d4d6","lit":"#000000","halo":"#8a8a80","halo-opacity":".32","dot":"#3a3a3e","red":"#e5484d","green":"#30a46c","blue":"#3e63dd","weight":".6px","ease":"cubic-bezier(.32,.72,0,1)","mono":"ui-monospace,\"SF Mono\",Menlo,Consolas,monospace","lift":"inset 0 1px 0 0 #ffffff,0 0 0 1px #0000000f,0 1px 1px -.5px #0000000a,0 3px 3px -1.5px #0000000a,0 6px 6px -3px #0000000a,0 12px 12px -6px #0000000a"},"mats":{"porcelain":{"paper":"#f4f3f1","face":"#fbfaf8","top":"#ffffff","shade-0":"#d9d7d3","shade-1":"#e4e2de","shade-2":"#eeece9","shade-3":"#f6f5f3","lit-top":"#ffffff","lit-shade":"#efeeeb","hi":"#5d5a56","mid":"#a19d98","lo":"#c9c6c1","faint":"#e2e0dc","dot":"#6d6a66","lit":"#000000"},"concrete":{"paper":"#989894","face":"#aaa8a2","top":"#bebab3","shade-0":"#767777","shade-1":"#888886","shade-2":"#989894","shade-3":"#aaa8a2","lit-top":"#c7c3bb","lit-shade":"#a4a29d","hi":"#2b2f33","mid":"#595b5b","lo":"#7b7c7b","faint":"#90908d","dot":"#33373b","lit":"#000000"},"gunmetal":{"paper":"#444a51","face":"#50575e","top":"#5f666e","shade-0":"#2f3439","shade-1":"#393f45","shade-2":"#444a51","shade-3":"#50575e","lit-top":"#6d757d","lit-shade":"#4b5258","hi":"#0f1113","mid":"#1d2125","lo":"#272b30","faint":"#30353a","dot":"#b0b5ba","lit":"#000000"},"uhpc":{"paper":"#b6b7b2","face":"#cbcac3","top":"#e3e0d8","shade-0":"#8e908f","shade-1":"#a3a4a1","shade-2":"#b6b7b2","shade-3":"#cbcac3","lit-top":"#efebe1","lit-shade":"#c4c3bd","hi":"#2b2f33","mid":"#6a6d6e","lo":"#949694","faint":"#adadaa","dot":"#33373b","lit":"#000000"},"rubber":{"paper":"#2a2b2e","face":"#34363a","top":"#46484d","shade-0":"#1b1c1e","shade-1":"#222326","shade-2":"#2a2b2e","shade-3":"#34363a","lit-top":"#55575c","lit-shade":"#2f3134","hi":"#070708","mid":"#111214","lo":"#18191b","faint":"#1f2023","dot":"#6a6c70","lit":"#000000"},"render":{"paper":"#fffef9","face":"#ffffff","top":"#ffffff","shade-0":"#e4e1da","shade-1":"#f0ece6","shade-2":"#faf7f1","shade-3":"#fffffc","lit-top":"#ffffff","lit-shade":"#fcf9f3","hi":"#5d5a56","mid":"#a9a49d","lo":"#d4cfc8","faint":"#eeeae4","dot":"#6d6a66","lit":"#000000"},"steel":{"paper":"#b8bdc1","face":"#cdd1d4","top":"#e5e8ea","shade-0":"#8f959b","shade-1":"#a4aaaf","shade-2":"#b8bdc1","shade-3":"#cdd1d4","lit-top":"#f1f3f4","lit-shade":"#c6cacd","hi":"#2b2f33","mid":"#6b7177","lo":"#959ba1","faint":"#aeb3b8","dot":"#33373b","lit":"#000000"},"glass":{"paper":"#e3eff2","face":"#eef7f9","top":"#f7fcfd","shade-0":"#b9d2d8","shade-1":"#c8dde2","shade-2":"#d6e7eb","shade-3":"#e3eff2","lit-top":"#ffffff","lit-shade":"#e0eef1","hi":"#1f4954","mid":"#5f8e99","lo":"#97bcc5","faint":"#c3dbe0","dot":"#2a5b66","lit":"#000000"},"bench":{"paper":"#f7f0e4","face":"#fef7eb","top":"#fffcf2","shade-0":"#dcd4c8","shade-1":"#e7dfd2","shade-2":"#f1e9dd","shade-3":"#f9f2e6","lit-top":"#fffcf2","lit-shade":"#f2ebdf","hi":"#5d5a56","mid":"#a39b90","lo":"#ccc4b7","faint":"#e5ddd0","dot":"#6d6a66","lit":"#000000"},"timber":{"paper":"#af7f49","face":"#be8e5b","top":"#c89b6b","shade-0":"#86592b","shade-1":"#9c6c39","shade-2":"#af7f49","shade-3":"#be8e5b","lit-top":"#cea274","lit-shade":"#b98954","hi":"#4b3920","mid":"#6f4722","lo":"#8d5f31","faint":"#a17040","dot":"#4a381f","lit":"#2a1d0c"},"chrome":{"paper":"#8e959c","face":"#c3c8cd","top":"#f7f8f9","shade-0":"#a2a9b0","shade-1":"#6f767d","shade-2":"#454b52","shade-3":"#cacfd4","lit-top":"#ffffff","lit-shade":"#bcc2c8","hi":"#202428","mid":"#585e65","lo":"#878d94","faint":"#a9afb5","dot":"#2a2e33","lit":"#000000"},"copper":{"paper":"#b3633e","face":"#c9784f","top":"#df9670","shade-0":"#7c4128","shade-1":"#9a5132","shade-2":"#b3633e","shade-3":"#c9784f","lit-top":"#eaa985","lit-shade":"#be6d46","hi":"#3a1a0c","mid":"#6e3820","lo":"#925037","faint":"#a65d3f","dot":"#3a1a0c","lit":"#1c0b04"},"signal":{"paper":"#e45a52","face":"#ec7067","top":"#f48a80","shade-0":"#b8352f","shade-1":"#c9423b","shade-2":"#d84d46","shade-3":"#e45a52","lit-top":"#ff9d94","lit-shade":"#ec7067","hi":"#5e0f0c","mid":"#9e2a25","lo":"#c4524b","faint":"#e08a83","dot":"#5e0f0c","lit":"#000000"},"solar":{"paper":"#232a37","face":"#29313f","top":"#313a4a","shade-0":"#181e26","shade-1":"#1d242e","shade-2":"#232a37","shade-3":"#29313f","lit-top":"#384354","lit-shade":"#272f3b","hi":"#0f1113","mid":"#0f1319","lo":"#141820","faint":"#191e27","dot":"#b0b5ba","lit":"#000000"}},"weight":0.62,"haloOpacity":0.3};
const T3_ROOT = Math.sqrt(1.6);
const T3_TAU = Math.PI * 2;
const T3_RAD = Math.PI / 180;
const T3_LB = [0, 0.2, 0.42, 0.62];
const T3_EB = [0.25, 0.5, 0.75];
const T3_SOFT = 0.035;
const T3_LEVELS = 32;
const T3_Q = 64;
const t3State = { detail: 1, exact: false };

function t3Num(v) {
  if (t3State.exact) return String(Math.round(v * 1e6) / 1e6);
  let t = Math.round(v * 100);
  if (t === 0) return "0";
  let sign = "";
  if (t < 0) {
    sign = "-";
    t = -t;
  }
  const whole = Math.floor(t / 100);
  const part = t - whole * 100;
  if (part === 0) return sign + whole;
  if (part < 10) return sign + whole + ".0" + part;
  return sign + whole + "." + (part % 10 === 0 ? part / 10 : part);
}

function t3Fix(v, scale) {
  const t = Math.round(v * scale) / scale;
  return t === 0 ? "0" : String(t);
}

function t3Path(buf, count, closed) {
  if (count < 2) return "";
  let s = "M" + t3Num(buf[0]) + " " + t3Num(buf[1]);
  for (let i = 1; i < count; i++) s += "L" + t3Num(buf[2 * i]) + " " + t3Num(buf[2 * i + 1]);
  return closed ? s + "Z" : s;
}

const t3Step = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function t3Level(score, bands) {
  let u = 0;
  for (let i = 0; i < bands.length; i++) u += t3Step(bands[i] - T3_SOFT, bands[i] + T3_SOFT, score);
  return Math.round(u * T3_Q);
}

function t3Grow(f, name, size, Kind) {
  if (!f[name] || f[name].length < size) f[name] = new Kind(Math.max(size, f[name] ? f[name].length * 2 : 16));
  return f[name];
}

function t3Box(buf, count, box) {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (let i = 0; i < count; i++) {
    const x = buf[2 * i];
    const y = buf[2 * i + 1];
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  }
  box[0] = x0;
  box[1] = y0;
  box[2] = x1;
  box[3] = y1;
}

function t3Unit(v) {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
}

function t3Rot(axis, degrees) {
  const [x, y, z] = t3Unit(axis);
  const c = Math.cos(degrees * T3_RAD);
  const s = Math.sin(degrees * T3_RAD);
  const C = 1 - c;
  return new Float64Array([c + x * x * C, x * y * C - z * s, x * z * C + y * s, y * x * C + z * s, c + y * y * C, y * z * C - x * s, z * x * C - y * s, z * y * C + x * s, c + z * z * C]);
}

function t3Mul(A, B) {
  const out = new Float64Array(9);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) out[r * 3 + c] = A[r * 3] * B[c] + A[r * 3 + 1] * B[3 + c] + A[r * 3 + 2] * B[6 + c];
  return out;
}

const t3Apply = (R, v) => [R[0] * v[0] + R[1] * v[1] + R[2] * v[2], R[3] * v[0] + R[4] * v[1] + R[5] * v[2], R[6] * v[0] + R[7] * v[1] + R[8] * v[2]];

const T3_EYE = new Float64Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);

function t3Camera(P, pose) {
  const a = (P.azimuth ?? 45) * T3_RAD;
  const e = (P.elevation ?? 30) * T3_RAD;
  const k = P.scale * T3_ROOT;
  const sa = Math.sin(a);
  const ca = Math.cos(a);
  const se = Math.sin(e);
  const ce = Math.cos(e);
  const cam = { m: new Float64Array(6), ox: 0, oy: 0, V: [0, 0, 0], L: [0, 0, 0], k, turn: 0, R: T3_EYE, t: [0, 0, 0], lx: 0, ly: 1, sa, ca, se, ce, origin: P.origin };
  const lw = Math.hypot(sa, ca, 1.2);
  if (pose && pose.R && !(pose.turn !== undefined && pose.root)) {
    const R = pose.R;
    const t = pose.t ?? [0, 0, 0];
    const r0 = [sa * k, -ca * k, 0];
    const r1 = [ca * se * k, sa * se * k, -ce * k];
    for (let c = 0; c < 3; c++) {
      cam.m[c] = r0[0] * R[c] + r0[1] * R[3 + c] + r0[2] * R[6 + c];
      cam.m[3 + c] = r1[0] * R[c] + r1[1] * R[3 + c] + r1[2] * R[6 + c];
    }
    cam.ox = P.origin[0] + r0[0] * t[0] + r0[1] * t[1] + r0[2] * t[2];
    cam.oy = P.origin[1] + r1[0] * t[0] + r1[1] * t[1] + r1[2] * t[2];
    const V = [ca * ce, sa * ce, se];
    const L = [-sa / lw, ca / lw, 1.2 / lw];
    for (let c = 0; c < 3; c++) {
      cam.V[c] = R[c] * V[0] + R[3 + c] * V[1] + R[6 + c] * V[2];
      cam.L[c] = R[c] * L[0] + R[3 + c] * L[1] + R[6 + c] * L[2];
    }
    cam.R = R;
    cam.t = t;
  } else {
    const turn = pose ? pose.turn ?? 0 : 0;
    const pivot = pose && pose.pivot ? pose.pivot : [0, 0];
    const b = a - turn * T3_RAD;
    const sb = Math.sin(b);
    const cb = Math.cos(b);
    cam.m[0] = sb * k;
    cam.m[1] = -cb * k;
    cam.m[2] = 0;
    cam.m[3] = cb * se * k;
    cam.m[4] = sb * se * k;
    cam.m[5] = -ce * k;
    cam.ox = P.origin[0] + (pivot[0] * sa - pivot[1] * ca) * k;
    cam.oy = P.origin[1] + (pivot[0] * ca + pivot[1] * sa) * se * k;
    cam.V = [cb * ce, sb * ce, se];
    cam.L = [-sb / lw, cb / lw, 1.2 / lw];
    cam.turn = turn;
    const c = Math.cos(turn * T3_RAD);
    const s = Math.sin(turn * T3_RAD);
    cam.R = new Float64Array([c, -s, 0, s, c, 0, 0, 0, 1]);
    cam.t = [pivot[0], pivot[1], 0];
  }
  const lh = Math.hypot(cam.L[0], cam.L[1]) || 1;
  cam.lx = cam.L[0] / lh;
  cam.ly = cam.L[1] / lh;
  return cam;
}

function t3Quat(q) {
  const l = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
  const x = q[0] / l;
  const y = q[1] / l;
  const z = q[2] / l;
  const w = q[3] / l;
  return new Float64Array([1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]);
}

function t3FreeRot(v) {
  if (v.R) return v.R instanceof Float64Array ? v.R : Float64Array.from(v.R);
  if (v.q) return t3Quat(v.q);
  if (v.axis) return t3Rot(v.axis, v.angle ?? 0);
  return T3_EYE;
}

function t3Poses(groups, values) {
  const get = (name) => (values instanceof Map ? values.get(name) : values ? values[name] : undefined) ?? 0;
  const list = [];
  for (let index = 0; index < groups.length; index++) {
    const g = groups[index];
    const v = get(g.name);
    let parent = g.parent === undefined || g.parent === null || g.parent < 0 ? null : list[g.parent];
    let po = parent ? groups[g.parent].origin : [0, 0, 0];
    let R = T3_EYE;
    let t = [g.origin[0] - po[0], g.origin[1] - po[1], g.origin[2] - po[2]];
    if (g.kind === "turn") R = t3Rot([0, 0, 1], v);
    else if (g.kind === "hinge") R = t3Rot(g.axis, v);
    else if (g.kind === "slide") {
      const d = t3Unit(g.direction);
      t[0] += d[0] * v;
      t[1] += d[1] * v;
      t[2] += d[2] * v;
    } else if (g.kind === "free" && v && typeof v === "object") {
      R = t3FreeRot(v);
      if (v.world) {
        parent = null;
        po = [0, 0, 0];
        t = [g.origin[0], g.origin[1], g.origin[2]];
      }
      if (v.t) {
        t[0] += v.t[0];
        t[1] += v.t[1];
        t[2] += v.t[2];
      }
    }
    if (!parent) {
      const pose = { R, t, value: v };
      if (g.kind === "turn") Object.assign(pose, { turn: v, pivot: [g.origin[0], g.origin[1]], root: true });
      list.push(pose);
      continue;
    }
    const tw = t3Apply(parent.R, t);
    list.push({ R: t3Mul(parent.R, R), t: [tw[0] + parent.t[0], tw[1] + parent.t[1], tw[2] + parent.t[2]], value: v });
  }
  return list;
}

function t3PosesMap(groups, values) {
  const list = t3Poses(groups, values);
  return new Map(groups.map((g, index) => [g.name, list[index]]));
}

function t3Roles(part) {
  const roles = [];
  const spec = part.spec;
  const details = part.details ?? {};
  const add = (name, type, extra = {}) => roles.push({ name, type, ...extra });
  const tone = part.tone ?? "hi";
  const crease = part.crease ?? "faint";
  const fadedSlots = (prefix, count, cls, lineTone) => {
    for (let j = 0; j < count; j++) add(`${prefix}${j}`, "slot", { cls, tone: lineTone });
  };
  const planes = () => (part.planes ?? []).forEach((_, j) => add(`plane${j}`, "plane"));
  const dots = () => (part.dots ?? []).forEach((dot, j) => add(`c${j}`, "dot", { tone: dot.tone ?? "mid", size: dot.size ?? 0.5 }));
  const sheets = (top) => {
    for (let t = 0; t < 4; t++) add(`s${t}`, "path", { cls: "iso-shade", shade: t });
    if (top) add("s4", "path", { cls: "iso-top" });
  };
  const inner = () => {
    if ((details.seams && details.seams.length) || (details.ribs && details.ribs.seams)) add("inner", "path", { cls: "iso-line", tone: "faint" });
  };
  const ribs = () => {
    if (details.ribs) fadedSlots("r", spec.slots?.ribs ?? 6, "iso-line", details.ribs.tone ?? "lo");
  };
  if (part.kind === "prism") {
    add("fill", "path", { cls: "iso-fill" });
    const faces = spec.ring.length / 2 + (spec.up ? 0 : 2);
    for (let j = 0; j < faces; j++) add(`f${j}`, "face");
    if (spec.up) add("top", "xform", { cls: "iso-top" });
    if (crease !== "none") add("crease", "path", { cls: "iso-line iso-crease", tone: crease });
    if (spec.bevel && crease !== "none") fadedSlots("v", spec.slots?.bevel ?? 6, "iso-line iso-bevel", crease);
    if (details.seams && details.seams.length) add("inner", "path", { cls: "iso-line", tone: "faint" });
    planes();
    add("edge", "path", { cls: "iso-line iso-edge", tone });
    dots();
  } else if (part.kind === "round" || part.kind === "lathe") {
    add("fill", "path", { cls: "iso-fill" });
    sheets(true);
    const ends = part.kind === "round" ? spec.ends : spec.caps.map((cap) => (cap ? "flat" : "open"));
    ends.forEach((end, j) => end === "flat" && add(`k${j}`, "face"));
    if (crease !== "none") add("crease", "path", { cls: "iso-line iso-crease", tone: crease });
    inner();
    ribs();
    planes();
    add("edge", "path", { cls: "iso-line iso-edge", tone });
    dots();
  } else if (part.kind === "ball") {
    add("fill", "path", { cls: "iso-fill" });
    sheets(false);
    spec.flats.forEach((_, j) => add(`f${j}`, "face"));
    if (crease !== "none") add("crease", "path", { cls: "iso-line iso-crease", tone: crease });
    planes();
    add("edge", "path", { cls: "iso-line iso-edge", tone });
    dots();
  } else if (part.kind === "tube") {
    add("body", "path", { cls: "tb-body" });
    if (spec.wide) {
      add("shine", "path", { cls: "tb-shine" });
      add("shade", "path", { cls: "tb-shade" });
    }
    if (spec.rings) fadedSlots("r", spec.slots?.ribs ?? 6, "tb-ring", spec.rings.tone ?? "lo");
    add("edges", "path", { cls: "iso-line tb-edge", tone });
  } else if (part.kind === "fixed") {
    add("move", "self");
    ribs();
    planes();
    dots();
  }
  return roles;
}

function t3Planes(list) {
  return (list ?? []).map((plane) => ({ o: plane.o, u: plane.u, v: plane.v, n: plane.n, fade: plane.fade ?? [0.04, 0.3], billboard: Boolean(plane.billboard) }));
}

function t3Dots(list) {
  return (list ?? []).map((dot) => ({ p: dot.p, n: dot.n ?? null, size: dot.size ?? 0.5, fade: dot.fade ?? [0.04, 0.42] }));
}

function t3PreparePrism(run, part) {
  const spec = part.spec;
  const n = spec.ring.length / 2;
  run.n = n;
  run.up = Boolean(spec.up);
  const ring = Float64Array.from(spec.ring);
  run.ring = ring;
  const nx = new Float64Array(n);
  const ny = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const dx = ring[2 * j] - ring[2 * i];
    const dy = ring[2 * j + 1] - ring[2 * i + 1];
    const l = Math.hypot(dx, dy) || 1;
    nx[i] = dy / l;
    ny[i] = -dx / l;
  }
  run.nx = nx;
  run.ny = ny;
  const F = spec.up ? { o: [0, 0, 0], a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] } : spec.F;
  run.F = F;
  run.s0 = spec.up ? spec.z0 : spec.s0;
  run.s1 = spec.up ? spec.z1 : spec.s1;
  const lo = new Float64Array(3 * n);
  const hi = new Float64Array(3 * n);
  const N3 = new Float64Array(3 * n);
  for (let i = 0; i < n; i++) {
    const x = ring[2 * i];
    const y = ring[2 * i + 1];
    for (let c = 0; c < 3; c++) {
      const base = F.o[c] + F.u[c] * x + F.v[c] * y;
      lo[3 * i + c] = base + F.a[c] * run.s0;
      hi[3 * i + c] = base + F.a[c] * run.s1;
      N3[3 * i + c] = F.u[c] * nx[i] + F.v[c] * ny[i];
    }
  }
  run.lo = lo;
  run.hi = hi;
  run.N3 = N3;
  run.sharp = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const p = (i - 1 + n) % n;
    run.sharp[i] = nx[p] * nx[i] + ny[p] * ny[i] < Math.cos(0.35) ? 1 : 0;
  }
  if (spec.bevel) {
    const inset = new Float64Array(2 * n);
    for (let i = 0; i < n; i++) {
      const p = (i - 1 + n) % n;
      const mx = nx[p] + nx[i];
      const my = ny[p] + ny[i];
      const l = Math.hypot(mx, my) || 1;
      inset[2 * i] = ring[2 * i] - (mx / l) * spec.bevel;
      inset[2 * i + 1] = ring[2 * i + 1] - (my / l) * spec.bevel;
    }
    run.inset = inset;
  }
  run.seams = part.details && part.details.seams ? part.details.seams.slice() : null;
  run.cut = spec.cuts && spec.cuts.length ? spec.cuts : null;
}

function t3Axes(run, part) {
  if (run.kind === "ball") return run.flats.map((flat) => flat.n);
  if (run.kind === "tube") return run.tips.slice();
  if (run.kind === "prism") {
    const out = [run.F.a];
    for (let i = 0; i < run.n; i++) {
      const n = [run.N3[3 * i], run.N3[3 * i + 1], run.N3[3 * i + 2]];
      if (out.every((m) => Math.abs(m[0] * n[0] + m[1] * n[1] + m[2] * n[2]) < 0.9995)) out.push(n);
    }
    return out;
  }
  if (run.F) return [run.F.a];
  if (part.spec && part.spec.F) return [part.spec.F.a];
  return [];
}

function t3Cloud(run, part) {
  const out = [];
  const ring = (F, s, r, count) => {
    for (let j = 0; j < count; j++) {
      const c = Math.cos((j / count) * T3_TAU);
      const n = Math.sin((j / count) * T3_TAU);
      out.push(F.o[0] + F.a[0] * s + r * (c * F.u[0] + n * F.v[0]), F.o[1] + F.a[1] * s + r * (c * F.u[1] + n * F.v[1]), F.o[2] + F.a[2] * s + r * (c * F.u[2] + n * F.v[2]));
    }
  };
  if (run.kind === "prism") {
    for (let i = 0; i < 3 * run.n; i++) out.push(run.lo[i]);
    for (let i = 0; i < 3 * run.n; i++) out.push(run.hi[i]);
  } else if (run.kind === "round") {
    ring(run.F, run.s0, run.r0, 24);
    ring(run.F, run.s1, run.r1, 24);
    for (const [end, s, r] of [[0, run.s0, run.r0], [1, run.s1, run.r1]]) {
      if (run.ends[end] !== "dome") continue;
      const sign = end ? 1 : -1;
      for (const b of [0.5, 1.0, 1.35]) ring(run.F, s + sign * r * Math.sin(b), r * Math.cos(b), 6);
      out.push(run.F.o[0] + run.F.a[0] * (s + sign * r), run.F.o[1] + run.F.a[1] * (s + sign * r), run.F.o[2] + run.F.a[2] * (s + sign * r));
    }
  } else if (run.kind === "ball") {
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < 64; i++) {
      const y = 1 - (2 * (i + 0.5)) / 64;
      const rad = Math.sqrt(1 - y * y);
      const w = [Math.cos(golden * i) * rad, Math.sin(golden * i) * rad, y];
      const p = [run.c[0] + run.r * w[0], run.c[1] + run.r * w[1], run.c[2] + run.r * w[2]];
      let inside = true;
      for (const flat of run.flats) if ((p[0] - run.c[0]) * flat.n[0] + (p[1] - run.c[1]) * flat.n[1] + (p[2] - run.c[2]) * flat.n[2] > flat.d + 1e-9) inside = false;
      if (inside) out.push(p[0], p[1], p[2]);
    }
    for (const flat of run.flats)
      for (let j = 0; j < 12; j++) {
        const c = Math.cos((j / 12) * T3_TAU) * flat.rho;
        const n = Math.sin((j / 12) * T3_TAU) * flat.rho;
        out.push(run.c[0] + flat.n[0] * flat.d + c * flat.u[0] + n * flat.v[0], run.c[1] + flat.n[1] * flat.d + c * flat.u[1] + n * flat.v[1], run.c[2] + flat.n[2] * flat.d + c * flat.u[2] + n * flat.v[2]);
      }
  } else if (run.kind === "lathe") {
    const lv = run.levels;
    const step = Math.max(4, Math.floor(lv.length / 4 / 8)) * 4;
    for (let i = 0; i < lv.length; i += step) ring(run.F, lv[i], lv[i + 1], 8);
    ring(run.F, lv[lv.length - 4], lv[lv.length - 3], 8);
  } else if (run.kind === "tube") {
    const b = run.body;
    const stride = Math.max(1, Math.floor(b.count / 8));
    for (let i = 0; i < b.count; i += stride) {
      const T = t3Unit([b.D3[3 * i], b.D3[3 * i + 1], b.D3[3 * i + 2]]);
      const [u, v] = t3Basis(T);
      ring({ o: [b.P3[3 * i], b.P3[3 * i + 1], b.P3[3 * i + 2]], a: T, u, v }, 0, run.r, 8);
    }
  } else if (part.cloud) for (const v of part.cloud) out.push(v);
  return Float64Array.from(out);
}

function t3Unpack(value, grouped) {
  if (!value) return new Float64Array(0);
  if (typeof value !== "string") return Float64Array.from(value);
  const text = atob(value);
  const bytes = new Uint8Array(text.length);
  for (let i = 0; i < text.length; i++) bytes[i] = text.charCodeAt(i);
  const view = new DataView(bytes.buffer);
  const size = grouped ? 10 : 8;
  const stride = grouped ? 6 : 5;
  const count = bytes.length / size;
  const out = new Float64Array(count * stride);
  for (let e = 0; e < count; e++) {
    let o = e * size;
    const at = e * stride;
    out[at] = view.getUint16(o);
    out[at + 1] = view.getUint16(o + 2);
    o += 4;
    if (grouped) {
      out[at + 2] = view.getUint16(o) - 1;
      o += 2;
    }
    let x = (view.getUint16(o) / 65535) * 2 - 1;
    let y = (view.getUint16(o + 2) / 65535) * 2 - 1;
    const z = 1 - Math.abs(x) - Math.abs(y);
    if (z < 0) {
      const ox = (1 - Math.abs(y)) * (x >= 0 ? 1 : -1);
      const oy = (1 - Math.abs(x)) * (y >= 0 ? 1 : -1);
      x = ox;
      y = oy;
    }
    const l = Math.hypot(x, y, z) || 1;
    out[at + stride - 3] = x / l;
    out[at + stride - 2] = y / l;
    out[at + stride - 1] = z / l;
  }
  return out;
}

function t3Prepare(data, { unit = 1 } = {}) {
  const P = data.P;
  const runs = data.parts.map((part, index) => {
    const run = { index, name: part.name, kind: part.kind, group: part.group ?? -1, layer: part.layer, part, roles: t3Roles(part), planes: t3Planes(part.planes), dots: t3Dots(part.dots), unit };
    run.role = Object.fromEntries(run.roles.map((role, j) => [role.name, j]));
    if (part.kind === "prism") t3PreparePrism(run, part);
    else if (part.kind === "round") t3PrepareRound(run, part, P, unit);
    else if (part.kind === "ball") t3PrepareBall(run, part, P, unit);
    else if (part.kind === "lathe") t3PrepareLathe(run, part, P, unit);
    else if (part.kind === "tube") t3PrepareTube(run, part, data);
    else if (part.kind === "fixed") {
      run.anchor = part.spec.anchor;
      run.home = part.spec.home;
      run.box0 = part.spec.box;
      run.hull0 = Float64Array.from(part.spec.hull);
      run.F = part.spec.F ?? null;
      run.ribs = part.details && part.details.ribs ? part.details.ribs : null;
    }
    run.slots = part.spec.slots ?? {};
    run.cloud = t3Cloud(run, part);
    run.axes = t3Axes(run, part);
    const cn = run.cloud.length / 3;
    run.centroid = [0, 0, 0];
    for (let i = 0; i < cn; i++) for (let c = 0; c < 3; c++) run.centroid[c] += run.cloud[3 * i + c] / Math.max(1, cn);
    return run;
  });
  const layers = data.layers.map((layer, index) => {
    const parts = Int32Array.from(layer.parts);
    const local = new Map();
    parts.forEach((global, at) => local.set(global, at));
    const planar = t3Unpack(data.planes && data.planes[layer.name], false);
    const dynamic = Int32Array.from((data.dynamic && data.dynamic[layer.name]) ?? []);
    const free = Int32Array.from((data.free && data.free[layer.name]) ?? []);
    const framed = t3Unpack(data.framed && data.framed[layer.name], true);
    const groupPairs = [];
    const raw = (data.groupPairs && data.groupPairs[layer.name]) ?? [];
    const members = new Map();
    for (const global of parts) {
      const g = runs[global].group;
      if (!members.has(g)) members.set(g, []);
      members.get(g).push(global);
    }
    for (let p = 0; p < raw.length; p += 6) groupPairs.push({ a: Int32Array.from(members.get(raw[p]) ?? []), b: Int32Array.from(members.get(raw[p + 1]) ?? []), frame: raw[p + 2], n: [raw[p + 3], raw[p + 4], raw[p + 5]], boxA: new Float64Array(4), boxB: new Float64Array(4) });
    const looseAt = new Uint8Array(parts.length);
    for (const global of free) looseAt[local.get(global)] = 1;
    return { index, name: layer.name, parts, local, rest: Int32Array.from(layer.rest ?? layer.parts), planar, framed, groupPairs, dynamic, free, looseAt, warm: new Map() };
  });
  return { P, data, unit, groups: data.groups, runs, layers };
}

function t3Frame(run) {
  const count = run.roles.length;
  return { d: new Array(count).fill(""), q: new Int32Array(count), w: new Float64Array(count).fill(-1), t: new Array(count).fill(""), o: new Float64Array(count).fill(1), box: new Float64Array(4), hull: new Float64Array(64), hullN: 0, cx: new Float64Array(count), cy: new Float64Array(count), quads: null, quadN: 0 };
}

const t3Buf = { a: new Float64Array(1024), b: new Float64Array(1024), c: new Float64Array(1024) };

function t3Scratch(name, size) {
  if (t3Buf[name].length < size) t3Buf[name] = new Float64Array(size * 2);
  return t3Buf[name];
}

function t3SetHull(f, buf, count) {
  const hull = t3Grow(f, "hull", 2 * count, Float64Array);
  for (let i = 0; i < 2 * count; i++) hull[i] = buf[i];
  f.hullN = count;
}

function t3Faded(f, run, prefix, lines, count) {
  if (!f.fade) f.fade = {};
  const detail = t3State.detail;
  if (detail < 1) for (let i = 0; i < count; i++) lines.alpha[i] *= detail;
  if (detail < 0.01) count = 0;
  f.fade[prefix] = { key: lines.key.slice(0, count), alpha: lines.alpha.slice(0, count) };
  const slots = run.slots[prefix === "v" ? "bevel" : "ribs"] ?? 6;
  const levels = run._levels ?? (run._levels = new Array(T3_LEVELS + 1));
  for (let l = 0; l <= T3_LEVELS; l++) levels[l] = "";
  for (let i = 0; i < count; i++) {
    const alpha = lines.alpha[i];
    const level = Math.min(T3_LEVELS, Math.round(alpha * T3_LEVELS));
    if (level <= 0) continue;
    levels[level] += lines.d[i];
  }
  const present = [];
  for (let l = T3_LEVELS; l >= 1; l--) if (levels[l]) present.push([l, levels[l]]);
  while (present.length > slots) {
    let best = 1;
    let gap = Infinity;
    for (let i = 1; i < present.length; i++) {
      const g = present[i - 1][0] - present[i][0];
      if (g < gap) {
        gap = g;
        best = i;
      }
    }
    const [a, da] = present[best - 1];
    const [b, db] = present[best];
    present.splice(best - 1, 2, [(a + b) / 2, da + db]);
  }
  for (let j = 0; j < slots; j++) {
    const role = run.role[`${prefix}${j}`];
    if (role === undefined) continue;
    if (j < present.length) {
      f.d[role] = present[j][1];
      f.o[role] = present[j][0] / T3_LEVELS;
    } else {
      f.d[role] = "";
      f.o[role] = 0;
    }
  }
  return present.length;
}

const t3Lines = { d: [], alpha: [], key: [] };
const t3None = { d: [], alpha: [], key: [] };

function t3EmitPrism(run, cam, f) {
  const n = run.n;
  const m = cam.m;
  const ox = cam.ox;
  const oy = cam.oy;
  const V = cam.V;
  const L = cam.L;
  const lo = run.lo;
  const hi = run.hi;
  const N3 = run.N3;
  const bot = t3Scratch("a", 2 * n);
  const top = t3Scratch("b", 2 * n);
  for (let i = 0; i < n; i++) {
    const a = 3 * i;
    bot[2 * i] = ox + m[0] * lo[a] + m[1] * lo[a + 1] + m[2] * lo[a + 2];
    bot[2 * i + 1] = oy + m[3] * lo[a] + m[4] * lo[a + 1] + m[5] * lo[a + 2];
    top[2 * i] = ox + m[0] * hi[a] + m[1] * hi[a + 1] + m[2] * hi[a + 2];
    top[2 * i + 1] = oy + m[3] * hi[a] + m[4] * hi[a + 1] + m[5] * hi[a + 2];
  }
  const F = run.F;
  const aV = F.a[0] * V[0] + F.a[1] * V[1] + F.a[2] * V[2];
  const near = aV >= 0 ? top : bot;
  const far = aV >= 0 ? bot : top;
  const facing = run._facing ?? (run._facing = new Float64Array(n));
  for (let i = 0; i < n; i++) facing[i] = N3[3 * i] * V[0] + N3[3 * i + 1] * V[1] + N3[3 * i + 2] * V[2];
  const on = (i) => facing[((i % n) + n) % n] > 1e-9;
  let i0 = -1;
  for (let i = 0; i < n; i++)
    if (on(i) && !on(i - 1)) {
      i0 = i;
      break;
    }
  const sil = t3Scratch("c", 4 * n + 8);
  const silAt = run._silAt ?? (run._silAt = new Int32Array(2 * n + 4));
  let count = 0;
  let i1 = i0;
  const nearSet = aV >= 0 ? hi : lo;
  const farSet = aV >= 0 ? lo : hi;
  if (i0 < 0) {
    for (let i = 0; i < n; i++) {
      sil[2 * count] = near[2 * i];
      sil[2 * count + 1] = near[2 * i + 1];
      silAt[count] = i;
      count++;
    }
  } else {
    while (on(i1)) i1++;
    for (let j = i0; j <= i1; j++) {
      const i = j % n;
      sil[2 * count] = far[2 * i];
      sil[2 * count + 1] = far[2 * i + 1];
      silAt[count] = -1 - i;
      count++;
    }
    for (let j = i1; j <= i0 + n; j++) {
      const i = j % n;
      sil[2 * count] = near[2 * i];
      sil[2 * count + 1] = near[2 * i + 1];
      silAt[count] = i;
      count++;
    }
    if (count > 2 && Math.abs(sil[0] - sil[2 * count - 2]) < 1e-9 && Math.abs(sil[1] - sil[2 * count - 1]) < 1e-9) count--;
  }
  const outline = t3Path(sil, count, true);
  f.d[run.role.fill] = outline;
  if (run.cut) {
    const inPlane = (index) => {
      const at = silAt[index];
      const set = at < 0 ? farSet : nearSet;
      const v = at < 0 ? -1 - at : at;
      return run.cut.some((cut) => Math.abs(cut.n[0] * set[3 * v] + cut.n[1] * set[3 * v + 1] + cut.n[2] * set[3 * v + 2] - cut.d) < 1e-3);
    };
    const flags = new Uint8Array(count);
    const onSame = (i, j) => {
      const at = (index) => {
        const a = silAt[index];
        const set = a < 0 ? farSet : nearSet;
        const v = a < 0 ? -1 - a : a;
        return [set[3 * v], set[3 * v + 1], set[3 * v + 2]];
      };
      const p = at(i);
      const q = at(j);
      return run.cut.some((cut) => Math.abs(cut.n[0] * p[0] + cut.n[1] * p[1] + cut.n[2] * p[2] - cut.d) < 1e-3 && Math.abs(cut.n[0] * q[0] + cut.n[1] * q[1] + cut.n[2] * q[2] - cut.d) < 1e-3);
    };
    for (let j = 0; j < count; j++) flags[j] = inPlane(j) && onSame(j, (j + 1) % count) ? 1 : 0;
    f.d[run.role.edge] = t3Broken(sil, count, flags);
  } else f.d[run.role.edge] = outline;
  t3Box(sil, count, f.box);
  t3SetHull(f, sil, count);
  const quad = new Float64Array(8);
  for (let i = 0; i < n; i++) {
    const role = run.role[`f${i}`];
    if (!(facing[i] > 1e-6)) {
      f.d[role] = "";
      continue;
    }
    const j = (i + 1) % n;
    quad[0] = top[2 * i];
    quad[1] = top[2 * i + 1];
    quad[2] = top[2 * j];
    quad[3] = top[2 * j + 1];
    quad[4] = bot[2 * j];
    quad[5] = bot[2 * j + 1];
    quad[6] = bot[2 * i];
    quad[7] = bot[2 * i + 1];
    f.d[role] = t3Path(quad, 4, true);
    let score;
    if (run.up) {
      score = (run.nx[i] * cam.lx + run.ny[i] * cam.ly + 1) / 2;
      f.q[role] = t3Level(score, T3_EB);
    } else {
      score = N3[3 * i] * L[0] + N3[3 * i + 1] * L[1] + N3[3 * i + 2] * L[2];
      f.q[role] = t3Level(score, T3_LB);
    }
    const e1 = Math.hypot(quad[2] - quad[0], quad[3] - quad[1]);
    const e2 = Math.hypot(quad[6] - quad[0], quad[7] - quad[1]);
    const area = Math.abs((quad[2] - quad[0]) * (quad[7] - quad[1]) - (quad[3] - quad[1]) * (quad[6] - quad[0]));
    const wide = area / (Math.max(e1, e2) || 1);
    f.w[role] = wide < 0.4 ? Math.round(wide * 100) / 100 : -1;
  }
  if (run.up) {
    const z = run.s1;
    f.t[run.role.top] = `matrix(${t3Fix(m[0], 1e5)} ${t3Fix(m[3], 1e5)} ${t3Fix(m[1], 1e5)} ${t3Fix(m[4], 1e5)} ${t3Fix(ox + m[2] * z, 100)} ${t3Fix(oy + m[5] * z, 100)})`;
  } else {
    for (let side = 0; side < 2; side++) {
      const role = run.role[`f${n + side}`];
      const sign = side ? 1 : -1;
      const face = sign * aV;
      if (!(face > 1e-6)) {
        f.d[role] = "";
        continue;
      }
      const ring = side ? top : bot;
      f.d[role] = t3Path(ring, n, true);
      f.q[role] = t3Level(sign * (F.a[0] * L[0] + F.a[1] * L[1] + F.a[2] * L[2]), T3_LB);
      let minor = Infinity;
      let x0 = Infinity;
      let x1 = -Infinity;
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        const ex = ring[2 * j] - ring[2 * i];
        const ey = ring[2 * j + 1] - ring[2 * i + 1];
        const l = Math.hypot(ex, ey);
        if (l < 1e-9) continue;
        let lo2 = Infinity;
        let hi2 = -Infinity;
        for (let q = 0; q < n; q++) {
          const v = ((ring[2 * q] - ring[2 * i]) * ey - (ring[2 * q + 1] - ring[2 * i + 1]) * ex) / l;
          if (v < lo2) lo2 = v;
          if (v > hi2) hi2 = v;
        }
        minor = Math.min(minor, hi2 - lo2);
        x0 = Math.min(x0, lo2);
        x1 = Math.max(x1, hi2);
      }
      f.w[role] = minor < 0.4 ? Math.round(minor * 100) / 100 : -1;
    }
  }
  if (run.role.crease !== undefined) {
    let crease = "";
    if (run.up) {
      if (i0 >= 0) {
        const buf = t3Scratch("a", 0);
        let c = 0;
        const rim = t3Scratch("c", 2 * n + 4);
        for (let j = i0; j <= i1; j++) {
          const i = j % n;
          rim[2 * c] = top[2 * i];
          rim[2 * c + 1] = top[2 * i + 1];
          c++;
        }
        crease = t3Path(rim, c, false);
        void buf;
      }
    } else {
      const capOn = [-aV > 1e-6, aV > 1e-6];
      const seg = new Float64Array(4);
      for (let i = 0; i < n; i++) {
        const p = (i - 1 + n) % n;
        if (run.sharp[i] && facing[i] > 1e-6 && facing[p] > 1e-6) {
          seg[0] = bot[2 * i];
          seg[1] = bot[2 * i + 1];
          seg[2] = top[2 * i];
          seg[3] = top[2 * i + 1];
          crease += t3Path(seg, 2, false);
        }
      }
      for (let side = 0; side < 2; side++) {
        if (!capOn[side] || i0 < 0) continue;
        const ring = side ? top : bot;
        const rim = t3Scratch("c", 2 * n + 4);
        let c = 0;
        for (let j = i0; j <= i1; j++) {
          const i = j % n;
          rim[2 * c] = ring[2 * i];
          rim[2 * c + 1] = ring[2 * i + 1];
          c++;
        }
        crease += t3Path(rim, c, false);
      }
    }
    f.d[run.role.crease] = crease;
  }
  if (run.inset && run.role.v0 !== undefined && t3State.detail < 0.01) f.levels = t3Faded(f, run, "v", t3None, 0);
  else if (run.inset && run.role.v0 !== undefined) {
    const lines = t3Lines;
    lines.d.length = 0;
    lines.alpha.length = 0;
  lines.key.length = 0;
    lines.key.length = 0;
    const capSide = aV >= 0 ? 1 : 0;
    const s = capSide ? run.s1 : run.s0;
    const capAlpha = run.up ? 1 : t3Step(0.02, 0.2, Math.abs(aV));
    const ins = t3Scratch("c", 2 * n);
    for (let i = 0; i < n; i++) {
      const x = run.inset[2 * i];
      const y = run.inset[2 * i + 1];
      const px = F.o[0] + F.a[0] * s + F.u[0] * x + F.v[0] * y;
      const py = F.o[1] + F.a[1] * s + F.u[1] * x + F.v[1] * y;
      const pz = F.o[2] + F.a[2] * s + F.u[2] * x + F.v[2] * y;
      ins[2 * i] = ox + m[0] * px + m[1] * py + m[2] * pz;
      ins[2 * i + 1] = oy + m[3] * px + m[4] * py + m[5] * pz;
    }
    const rim = capSide ? top : bot;
    const seg = new Float64Array(4);
    for (let i = 0; i < n; i++) {
      const p = (i - 1 + n) % n;
      const ai = capAlpha * t3Step(0, 0.14, facing[i]);
      const ap = capAlpha * t3Step(0, 0.14, facing[p]);
      if (ai > 0.01) {
        const j = (i + 1) % n;
        seg[0] = ins[2 * i];
        seg[1] = ins[2 * i + 1];
        seg[2] = ins[2 * j];
        seg[3] = ins[2 * j + 1];
        lines.d.push(t3Path(seg, 2, false));
        lines.alpha.push(ai);
        lines.key.push(2 * i);
      }
      const corner = ai * (1 - ap) + ap * (1 - ai);
      if (corner > 0.01) {
        seg[0] = ins[2 * i];
        seg[1] = ins[2 * i + 1];
        seg[2] = rim[2 * i];
        seg[3] = rim[2 * i + 1];
        lines.d.push(t3Path(seg, 2, false));
        lines.alpha.push(corner);
        lines.key.push(2 * i + 1);
      }
    }
    f.levels = t3Faded(f, run, "v", lines, lines.d.length);
  }
  if (run.seams && run.role.inner !== undefined) {
    let inner = "";
    if (i0 >= 0) {
      const rim = t3Scratch("c", 2 * n + 4);
      for (const s of run.seams) {
        let c = 0;
        for (let j = i0; j <= i1; j++) {
          const i = j % n;
          const x = run.ring[2 * i];
          const y = run.ring[2 * i + 1];
          const px = F.o[0] + F.a[0] * s + F.u[0] * x + F.v[0] * y;
          const py = F.o[1] + F.a[1] * s + F.u[1] * x + F.v[1] * y;
          const pz = F.o[2] + F.a[2] * s + F.u[2] * x + F.v[2] * y;
          rim[2 * c] = ox + m[0] * px + m[1] * py + m[2] * pz;
          rim[2 * c + 1] = oy + m[3] * px + m[4] * py + m[5] * pz;
          c++;
        }
        inner += t3Path(rim, c, false);
      }
    }
    f.d[run.role.inner] = inner;
  }
}

function t3Broken(buf, count, skip) {
  let start = -1;
  for (let j = 0; j < count; j++)
    if (skip[(j - 1 + count) % count] && !skip[j]) {
      start = j;
      break;
    }
  if (start < 0) return skip[0] ? "" : t3Path(buf, count, true);
  let out = "";
  let run = [];
  for (let step = 0; step < count; step++) {
    const j = (start + step) % count;
    if (skip[j]) {
      if (run.length) {
        run.push((j + 0) % count);
        out += t3PathOf(run.map((i) => [buf[2 * i], buf[2 * i + 1]]), false);
        run = [];
      }
      continue;
    }
    run.push(j);
  }
  if (run.length) {
    run.push((start + count) % count);
    out += t3PathOf(run.map((i) => [buf[2 * i], buf[2 * i + 1]]), false);
  }
  return out;
}

function t3EmitPlanes(run, cam, f, sx = 0, sy = 0) {
  const m = cam.m;
  const V = cam.V;
  for (let j = 0; j < run.planes.length; j++) {
    const plane = run.planes[j];
    const role = run.role[`plane${j}`];
    const o = plane.o;
    const X = cam.ox - sx + m[0] * o[0] + m[1] * o[1] + m[2] * o[2];
    const Y = cam.oy - sy + m[3] * o[0] + m[4] * o[1] + m[5] * o[2];
    const facing = plane.n[0] * V[0] + plane.n[1] * V[1] + plane.n[2] * V[2];
    const alpha = Math.round(t3Step(plane.fade[0], plane.fade[1], facing) * 100) / 100;
    f.o[role] = alpha;
    if (plane.billboard) {
      f.t[role] = `translate(${t3Num(X)} ${t3Num(Y)})`;
      continue;
    }
    const u = plane.u;
    const v = plane.v;
    const a = m[0] * u[0] + m[1] * u[1] + m[2] * u[2];
    const b = m[3] * u[0] + m[4] * u[1] + m[5] * u[2];
    const c = m[0] * v[0] + m[1] * v[1] + m[2] * v[2];
    const d = m[3] * v[0] + m[4] * v[1] + m[5] * v[2];
    f.t[role] = `matrix(${t3Fix(a, 1e5)} ${t3Fix(b, 1e5)} ${t3Fix(c, 1e5)} ${t3Fix(d, 1e5)} ${t3Fix(X, 100)} ${t3Fix(Y, 100)})`;
  }
}

function t3EmitDots(run, cam, f, sx = 0, sy = 0) {
  const m = cam.m;
  const V = cam.V;
  for (let j = 0; j < run.dots.length; j++) {
    const dot = run.dots[j];
    const role = run.role[`c${j}`];
    const p = dot.p;
    f.cx[role] = cam.ox - sx + m[0] * p[0] + m[1] * p[1] + m[2] * p[2];
    f.cy[role] = cam.oy - sy + m[3] * p[0] + m[4] * p[1] + m[5] * p[2];
    const alpha = (dot.n ? t3Step(dot.fade[0], dot.fade[1], dot.n[0] * V[0] + dot.n[1] * V[1] + dot.n[2] * V[2]) : 1) * t3State.detail;
    f.o[role] = alpha < 0.005 ? 0 : Math.round(alpha * 100) / 100;
  }
}

function t3EmitFixed(run, cam, f) {
  const a = run.anchor;
  const m = cam.m;
  const X = cam.ox + m[0] * a[0] + m[1] * a[1] + m[2] * a[2];
  const Y = cam.oy + m[3] * a[0] + m[4] * a[1] + m[5] * a[2];
  const dx = X - run.home[0];
  const dy = Y - run.home[1];
  const rx = Math.round(dx * 100) / 100;
  const ry = Math.round(dy * 100) / 100;
  f.t[run.role.move] = rx || ry ? `translate(${t3Num(rx)} ${t3Num(ry)})` : "";
  f.shiftX = rx;
  f.shiftY = ry;
  const b = run.box0;
  f.box[0] = b[0] + rx;
  f.box[1] = b[1] + ry;
  f.box[2] = b[2] + rx;
  f.box[3] = b[3] + ry;
  const count = run.hull0.length / 2;
  const hull = t3Grow(f, "hull", 2 * count, Float64Array);
  for (let i = 0; i < count; i++) {
    hull[2 * i] = run.hull0[2 * i] + rx;
    hull[2 * i + 1] = run.hull0[2 * i + 1] + ry;
  }
  f.hullN = count;
  if (run.ribs && run.F) t3EmitRibs(run, cam, f, run.F, run.ribs, rx, ry);
  t3EmitPlanes(run, cam, f, rx, ry);
  t3EmitDots(run, cam, f, rx, ry);
}

function t3EmitRibs(run, cam, f, F, ribs, sx, sy) {
  if (t3State.detail < 0.01) {
    f.levels = t3Faded(f, run, "r", t3None, 0);
    return;
  }
  const m = cam.m;
  const V = cam.V;
  const lines = t3Lines;
  lines.d.length = 0;
  lines.alpha.length = 0;
  lines.key.length = 0;
  const { s0, s1, count, phase = 0, twist = 0, fade = [0.1, 0.55] } = ribs;
  const r0 = ribs.r0 ?? ribs.r;
  const r1 = ribs.r1 ?? r0;
  const slope = (r1 - r0) / (s1 - s0 || 1);
  const norm = Math.hypot(1, slope);
  const aV = F.a[0] * V[0] + F.a[1] * V[1] + F.a[2] * V[2];
  const uV = F.u[0] * V[0] + F.u[1] * V[1] + F.u[2] * V[2];
  const vV = F.v[0] * V[0] + F.v[1] * V[1] + F.v[2] * V[2];
  const seg = new Float64Array(4);
  const at = (s, r, t, out, index) => {
    const c = Math.cos(t);
    const n = Math.sin(t);
    const px = F.o[0] + F.a[0] * s + r * (c * F.u[0] + n * F.v[0]);
    const py = F.o[1] + F.a[1] * s + r * (c * F.u[1] + n * F.v[1]);
    const pz = F.o[2] + F.a[2] * s + r * (c * F.u[2] + n * F.v[2]);
    out[index] = cam.ox - sx + m[0] * px + m[1] * py + m[2] * pz;
    out[index + 1] = cam.oy - sy + m[3] * px + m[4] * py + m[5] * pz;
  };
  for (let i = 0; i < count; i++) {
    const t = phase + (i / count) * T3_TAU;
    const tm = t + twist / 2;
    const facing = (Math.cos(tm) * uV + Math.sin(tm) * vV - slope * aV) / norm;
    const alpha = t3Step(fade[0], fade[1], facing);
    if (alpha * T3_LEVELS < 0.5) continue;
    at(s0, r0, t, seg, 0);
    at(s1, r1, t + twist, seg, 2);
    lines.d.push(t3Path(seg, 2, false));
    lines.alpha.push(alpha);
    lines.key.push(i);
  }
  f.levels = t3Faded(f, run, "r", lines, lines.d.length);
}


function t3Geo(F, cam) {
  const m = cam.m;
  const V = cam.V;
  const L = cam.L;
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const lin = (w) => [m[0] * w[0] + m[1] * w[1] + m[2] * w[2], m[3] * w[0] + m[4] * w[1] + m[5] * w[2]];
  const O = [cam.ox + m[0] * F.o[0] + m[1] * F.o[1] + m[2] * F.o[2], cam.oy + m[3] * F.o[0] + m[4] * F.o[1] + m[5] * F.o[2]];
  const aV = dot(F.a, V);
  const uV = dot(F.u, V);
  const vV = dot(F.v, V);
  const aL = dot(F.a, L);
  const uL = dot(F.u, L);
  const vL = dot(F.v, L);
  return { O, SA: lin(F.a), SU: lin(F.u), SV: lin(F.v), aV, aL, view: { a: aV, flat: Math.hypot(uV, vV), phi: Math.atan2(vV, uV) }, light: { a: aL, flat: Math.hypot(uL, vL), phi: Math.atan2(vL, uL) } };
}

function t3At(geo, s, r, t, buf, index) {
  const c = Math.cos(t);
  const n = Math.sin(t);
  buf[index] = geo.O[0] + s * geo.SA[0] + r * (c * geo.SU[0] + n * geo.SV[0]);
  buf[index + 1] = geo.O[1] + s * geo.SA[1] + r * (c * geo.SU[1] + n * geo.SV[1]);
}

function t3Arcs(nr, na, view, light) {
  const cuts = [];
  if (Math.abs(nr) > 1e-9) {
    const visibleCut = -(na * view.a) / (nr * view.flat);
    if (visibleCut > -1 && visibleCut < 1) {
      const d = Math.acos(visibleCut);
      cuts.push(view.phi - d, view.phi + d);
    }
    for (let b = 0; b < T3_LB.length; b++) {
      const c = (T3_LB[b] - na * light.a) / (nr * light.flat);
      if (c > -1 && c < 1) {
        const d = Math.acos(c);
        cuts.push(light.phi - d, light.phi + d);
      }
    }
  }
  for (let i = 0; i < cuts.length; i++) {
    const w = ((cuts[i] % T3_TAU) + T3_TAU) % T3_TAU;
    cuts[i] = Math.round(w * 1e9) / 1e9;
  }
  cuts.sort((a, b) => a - b);
  const sorted = [];
  for (let i = 0; i < cuts.length; i++) if (!sorted.length || cuts[i] !== sorted[sorted.length - 1]) sorted.push(cuts[i]);
  const label = (angle) => {
    const facing = nr * view.flat * Math.cos(angle - view.phi) + na * view.a;
    if (facing <= 1e-9) return -1;
    const score = nr * light.flat * Math.cos(angle - light.phi) + na * light.a;
    let tone = 0;
    while (tone < T3_LB.length && score >= T3_LB[tone]) tone++;
    return tone;
  };
  if (!sorted.length) {
    const tone = label(0);
    return tone < 0 ? [] : [{ tone, from: 0, to: T3_TAU, full: true }];
  }
  const merged = [];
  for (let index = 0; index < sorted.length; index++) {
    const from = sorted[index];
    const to = index + 1 < sorted.length ? sorted[index + 1] : sorted[0] + T3_TAU;
    const tone = label((from + to) / 2);
    const last = merged[merged.length - 1];
    if (last && last.tone === tone && Math.abs(last.to - from) < 1e-9) last.to = to;
    else merged.push({ tone, from, to });
  }
  if (merged.length > 1 && merged[0].tone === merged[merged.length - 1].tone && Math.abs(merged[merged.length - 1].to - T3_TAU - merged[0].from) < 1e-9) {
    const last = merged.pop();
    merged[0].from = last.from - T3_TAU;
  }
  const out = [];
  for (const arc of merged) if (arc.tone >= 0) out.push(arc);
  return out;
}

function t3Strip(geo, s0, r0, s1, r1, from, to, step) {
  const count = Math.max(1, Math.ceil((to - from) / step));
  const buf = t3Scratch("c", 4 * count + 8);
  for (let j = 0; j <= count; j++) {
    const t = from + ((to - from) * j) / count;
    t3At(geo, s0, r0, t, buf, 2 * j);
    t3At(geo, s1, r1, t, buf, 2 * (2 * count + 1 - j));
  }
  return t3Path(t3Oriented(buf, 2 * count + 2), 2 * count + 2, true);
}

function t3Oriented(buf, count) {
  let area = 0;
  for (let i = 0; i < count; i++) {
    const j = (i + 1) % count;
    area += buf[2 * i] * buf[2 * j + 1] - buf[2 * j] * buf[2 * i + 1];
  }
  if (area >= 0) return buf;
  for (let i = 0, j = count - 1; i < j; i++, j--) {
    const x = buf[2 * i];
    const y = buf[2 * i + 1];
    buf[2 * i] = buf[2 * j];
    buf[2 * i + 1] = buf[2 * j + 1];
    buf[2 * j] = x;
    buf[2 * j + 1] = y;
  }
  return buf;
}

function t3Hull(points) {
  const sorted = points.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (sorted.length < 3) return sorted;
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [];
  for (const p of sorted) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 1e-12) lower.pop();
    lower.push(p);
  }
  const upper = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const p = sorted[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 1e-12) upper.pop();
    upper.push(p);
  }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}

function t3PathOf(points, closed) {
  if (points.length < 2) return "";
  let s = "M" + t3Num(points[0][0]) + " " + t3Num(points[0][1]);
  for (let i = 1; i < points.length; i++) s += "L" + t3Num(points[i][0]) + " " + t3Num(points[i][1]);
  return closed ? s + "Z" : s;
}

function t3Basis(w) {
  const helper = Math.abs(w[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1];
  const u = t3Unit([helper[1] * w[2] - helper[2] * w[1], helper[2] * w[0] - helper[0] * w[2], helper[0] * w[1] - helper[1] * w[0]]);
  return [u, [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]]];
}

function t3Meet(A, a, B, b) {
  const ab = A[0] * B[0] + A[1] * B[1] + A[2] * B[2];
  const det = 1 - ab * ab;
  if (det < 1e-12) return [];
  const alpha = (a - b * ab) / det;
  const beta = (b - a * ab) / det;
  const base = [A[0] * alpha + B[0] * beta, A[1] * alpha + B[1] * beta, A[2] * alpha + B[2] * beta];
  const rest = 1 - (base[0] * base[0] + base[1] * base[1] + base[2] * base[2]);
  if (rest < 0) return [];
  const cr = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]];
  const k = Math.sqrt(rest / det);
  return [
    [base[0] + cr[0] * k, base[1] + cr[1] * k, base[2] + cr[2] * k],
    [base[0] - cr[0] * k, base[1] - cr[1] * k, base[2] - cr[2] * k],
  ];
}

const t3Tables = new Map();
function t3Table(count) {
  let table = t3Tables.get(count);
  if (!table) {
    table = new Float64Array(2 * count);
    for (let j = 0; j < count; j++) {
      table[2 * j] = Math.cos((j / count) * T3_TAU);
      table[2 * j + 1] = Math.sin((j / count) * T3_TAU);
    }
    t3Tables.set(count, table);
  }
  return table;
}

function t3Dome(cam, C, e, r, count, sheets) {
  const m = cam.m;
  const V = cam.V;
  const L = cam.L;
  const Sx = cam.ox + m[0] * C[0] + m[1] * C[1] + m[2] * C[2];
  const Sy = cam.oy + m[3] * C[0] + m[4] * C[1] + m[5] * C[2];
  const flat = (n) => [Sx + r * (m[0] * n[0] + m[1] * n[1] + m[2] * n[2]), Sy + r * (m[3] * n[0] + m[4] * n[1] + m[5] * n[2])];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const table = t3Table(count);
  const circle = (W, value, keep) => {
    const [U, Q] = t3Basis(W);
    const rad = Math.sqrt(Math.max(0, 1 - value * value));
    const out = [];
    for (let j = 0; j < count; j++) {
      const cs = table[2 * j] * rad;
      const sn = table[2 * j + 1] * rad;
      const n = [W[0] * value + U[0] * cs + Q[0] * sn, W[1] * value + U[1] * cs + Q[1] * sn, W[2] * value + U[2] * cs + Q[2] * sn];
      if (keep(n)) out.push(n);
    }
    return out;
  };
  const rim = circle(V, 0, (n) => dot(n, e) >= -1e-9).map((n) => [flat(n), dot(n, L)]);
  const base = circle(e, 0, (n) => dot(n, V) >= -1e-9).map((n) => [flat(n), dot(n, L)]);
  const corners = t3Meet(V, 0, e, 0).map((n) => [flat(n), dot(n, L)]);
  for (let tone = 0; tone < 5; tone++) {
    const tau = tone === 0 ? -Infinity : T3_LB[tone - 1];
    const candidates = [];
    for (const list of [rim, base, corners]) for (const [p, lit] of list) if (lit >= tau - 1e-9) candidates.push(p);
    if (tone > 0) {
      for (const n of circle(L, tau, (n) => dot(n, V) >= -1e-9 && dot(n, e) >= -1e-9)) candidates.push(flat(n));
      for (const n of t3Meet(L, tau, V, 0)) if (dot(n, e) >= -1e-9) candidates.push(flat(n));
      for (const n of t3Meet(L, tau, e, 0)) if (dot(n, V) >= -1e-9) candidates.push(flat(n));
    }
    if (candidates.length < 3) continue;
    const region = t3Hull(candidates);
    if (region.length >= 3) sheets[tone] += t3PathOf(region, true);
  }
}

function t3BoxOf(pts, box) {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const [x, y] of pts) {
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  }
  box[0] = x0;
  box[1] = y0;
  box[2] = x1;
  box[3] = y1;
}

function t3Thin(points, most) {
  if (points.length <= most) return points;
  const n = points.length;
  const picks = [];
  for (let i = 0; i < most; i++) picks.push(Math.floor((i * n) / most));
  const thin = picks.map((i) => points[i]);
  let err = 0;
  for (let j = 0; j < most; j++) {
    const a = thin[j];
    const b = thin[(j + 1) % most];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const l = Math.hypot(dx, dy) || 1;
    const end = j + 1 < most ? picks[j + 1] : picks[0] + n;
    for (let i = picks[j] + 1; i < end; i++) {
      const p = points[i % n];
      const out = ((p[0] - a[0]) * dy - (p[1] - a[1]) * dx) / l;
      if (Math.abs(out) > err) err = Math.abs(out);
    }
  }
  return t3Grown(thin, err);
}

function t3Grown(poly, by) {
  if (!(by > 0)) return poly;
  let area = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    area += a[0] * b[1] - b[0] * a[1];
  }
  const sign = area >= 0 ? 1 : -1;
  const n = poly.length;
  const normals = poly.map((a, i) => {
    const b = poly[(i + 1) % n];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [(sign * (b[1] - a[1])) / l, (-sign * (b[0] - a[0])) / l];
  });
  return poly.map((p, i) => {
    const na = normals[(i - 1 + n) % n];
    const nb = normals[i];
    const mx = na[0] + nb[0];
    const my = na[1] + nb[1];
    const dd = (mx * mx + my * my) / 2 || 1;
    return [p[0] + (mx * by) / dd, p[1] + (my * by) / dd];
  });
}

function t3HullOut(f, points, most = 32) {
  const thin = t3Thin(points, most);
  const hull = t3Grow(f, "hull", 2 * thin.length, Float64Array);
  for (let i = 0; i < thin.length; i++) {
    hull[2 * i] = thin[i][0];
    hull[2 * i + 1] = thin[i][1];
  }
  f.hullN = thin.length;
}

function t3SupportHull(geo, cam, components, dirs) {
  const table = t3Table(dirs);
  const pts = [];
  const { O, SA, SU, SV } = geo;
  for (let j = 0; j < dirs; j++) {
    const dx = table[2 * j];
    const dy = table[2 * j + 1];
    const pa = SA[0] * dx + SA[1] * dy;
    const pu = SU[0] * dx + SU[1] * dy;
    const pv = SV[0] * dx + SV[1] * dy;
    const w = Math.hypot(pu, pv);
    let best = -Infinity;
    let px = 0;
    let py = 0;
    for (let c = 0; c < components.length; c += 3) {
      const kind = components[c];
      const s = components[c + 1];
      const r = components[c + 2];
      if (kind === 0) {
        const value = s * pa + r * w;
        if (value > best) {
          best = value;
          const cs = w > 1e-12 ? pu / w : 1;
          const sn = w > 1e-12 ? pv / w : 0;
          px = O[0] + s * SA[0] + r * (cs * SU[0] + sn * SV[0]);
          py = O[1] + s * SA[1] + r * (cs * SU[1] + sn * SV[1]);
        }
      } else {
        const rk = r * cam.k;
        const value = s * pa + rk;
        if (value > best) {
          best = value;
          px = O[0] + s * SA[0] + rk * dx;
          py = O[1] + s * SA[1] + rk * dy;
        }
      }
    }
    const last = pts[pts.length - 1];
    if (!last || Math.abs(last[0] - px) + Math.abs(last[1] - py) > 0.02) pts.push([px, py]);
  }
  if (pts.length > 2) {
    const a = pts[0];
    const b = pts[pts.length - 1];
    if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) <= 0.02) pts.pop();
  }
  return pts;
}

function t3ArcPoints(geo, s, r, from, to, k, out, cut = false) {
  const count = Math.max(2, Math.ceil((Math.abs(to - from) * 48) / T3_TAU), Math.ceil((Math.abs(to - from) * Math.max(r, 1e-6) * k) / 1.5));
  for (let j = 0; j <= count; j++) {
    const t = from + ((to - from) * j) / count;
    const c = Math.cos(t);
    const n = Math.sin(t);
    const p = [geo.O[0] + s * geo.SA[0] + r * (c * geo.SU[0] + n * geo.SV[0]), geo.O[1] + s * geo.SA[1] + r * (c * geo.SU[1] + n * geo.SV[1])];
    if (cut) p.cut = true;
    out.push(p);
  }
}

function t3RoundOutline(run, geo, cam) {
  const k = cam.k;
  const { s0, s1, r0, r1, ends } = run;
  const domes = (ends[0] === "dome" ? 1 : 0) + (ends[1] === "dome" ? 1 : 0);
  if (domes === 2) {
    const c0 = [geo.O[0] + s0 * geo.SA[0], geo.O[1] + s0 * geo.SA[1]];
    const c1 = [geo.O[0] + s1 * geo.SA[0], geo.O[1] + s1 * geo.SA[1]];
    const rk = r0 * k;
    const dx = c1[0] - c0[0];
    const dy = c1[1] - c0[1];
    const l = Math.hypot(dx, dy);
    const count = Math.max(24, Math.ceil((Math.PI * rk) / 1.5));
    const out = [];
    if (l < 1e-6) {
      for (let j = 0; j < 2 * count; j++) {
        const t = (j / (2 * count)) * T3_TAU;
        out.push([c1[0] + rk * Math.cos(t), c1[1] + rk * Math.sin(t)]);
      }
      return out;
    }
    const beta = Math.atan2(dy, dx);
    for (let j = 0; j <= count; j++) {
      const t = beta - Math.PI / 2 + (Math.PI * j) / count;
      out.push([c1[0] + rk * Math.cos(t), c1[1] + rk * Math.sin(t)]);
    }
    for (let j = 0; j <= count; j++) {
      const t = beta + Math.PI / 2 + (Math.PI * j) / count;
      out.push([c0[0] + rk * Math.cos(t), c0[1] + rk * Math.sin(t)]);
    }
    return out;
  }
  if (domes === 1) {
    const pts = [];
    for (const [end, s, r] of [[0, s0, r0], [1, s1, r1]]) {
      t3ArcPoints(geo, s, r, 0, T3_TAU, k, pts);
      if (ends[end] !== "dome") continue;
      const sign = end ? 1 : -1;
      const c = [geo.O[0] + s * geo.SA[0], geo.O[1] + s * geo.SA[1]];
      const rk = r * k;
      const beta = Math.atan2(sign * geo.SA[1], sign * geo.SA[0]);
      const count = Math.max(24, Math.ceil((Math.PI * rk) / 1.5));
      for (let j = 0; j <= count; j++) {
        const t = beta - Math.PI / 2 + (Math.PI * j) / count;
        pts.push([c[0] + rk * Math.cos(t), c[1] + rk * Math.sin(t)]);
      }
    }
    return t3Hull(pts);
  }
  const view = geo.view;
  const out = [];
  let c;
  if (view.flat < 1e-9) c = run.na * view.a > 0 ? -2 : 2;
  else c = -(run.na * view.a) / (run.nr * view.flat);
  if (c <= -1 || c >= 1) {
    const side = c <= -1;
    const capFirst = -geo.aV > 0;
    const keepFirst = side ? !capFirst : capFirst;
    const s = keepFirst ? s0 : s1;
    const r = keepFirst ? r0 : r1;
    t3ArcPoints(geo, s, r, 0, T3_TAU, k, out, run.cutS !== null && Math.abs(run.cutS - s) < 1e-6);
    out.pop();
    return out;
  }
  const d = Math.acos(c);
  const lo = view.phi - d;
  const hi = view.phi + d;
  const cut0 = run.cutS !== null && Math.abs(run.cutS - s0) < 1e-6;
  const cut1 = run.cutS !== null && Math.abs(run.cutS - s1) < 1e-6;
  if (-geo.aV > 0) t3ArcPoints(geo, s0, r0, hi, lo + T3_TAU, k, out, cut0);
  else t3ArcPoints(geo, s0, r0, lo, hi, k, out, cut0);
  const tail = [];
  if (geo.aV > 0) t3ArcPoints(geo, s1, r1, hi, lo + T3_TAU, k, tail, cut1);
  else t3ArcPoints(geo, s1, r1, lo, hi, k, tail, cut1);
  const first = out[out.length - 1];
  const a = tail[0];
  const b = tail[tail.length - 1];
  if (Math.hypot(a[0] - first[0], a[1] - first[1]) > Math.hypot(b[0] - first[0], b[1] - first[1])) tail.reverse();
  for (const p of tail) out.push(p);
  return out;
}

function t3LatheMid(a, b) {
  const h = b.s - a.s;
  const ga = -a.na / a.nr;
  const gb = -b.na / b.nr;
  const nr = a.nr + b.nr;
  const na = a.na + b.na;
  const l = Math.hypot(nr, na) || 1;
  return { s: (a.s + b.s) / 2, r: (a.r + b.r) / 2 + (h * (ga - gb)) / 8, nr: nr / l, na: na / l };
}

function t3LatheOutline(run, geo, cam) {
  const k = cam.k;
  const view = geo.view;
  const lv = run.levels;
  const pts = [];
  const cut = (L) => (view.flat < 1e-9 ? Infinity : -(L.na * view.a) / (L.nr * view.flat));
  const inside = (L) => L.r <= 1e-9 || Math.abs(cut(L)) < 1;
  const sides = (L) => {
    if (L.r <= 1e-9) {
      const p = [geo.O[0] + L.s * geo.SA[0], geo.O[1] + L.s * geo.SA[1]];
      return [p, p];
    }
    const c = Math.max(-1, Math.min(1, cut(L)));
    const d = Math.acos(c);
    return [view.phi - d, view.phi + d].map((t) => {
      const cs = Math.cos(t);
      const sn = Math.sin(t);
      return [geo.O[0] + L.s * geo.SA[0] + L.r * (cs * geo.SU[0] + sn * geo.SV[0]), geo.O[1] + L.s * geo.SA[1] + L.r * (cs * geo.SU[1] + sn * geo.SV[1])];
    });
  };
  const span = (a, b) => {
    const pa = sides(a);
    const pb = sides(b);
    return Math.max(Math.hypot(pa[0][0] - pb[0][0], pa[0][1] - pb[0][1]), Math.hypot(pa[1][0] - pb[1][0], pa[1][1] - pb[1][1]));
  };
  const refine = (a, b, depth) => {
    if (depth >= 10 || span(a, b) < 1.2) return;
    const mid = t3LatheMid(a, b);
    refine(a, mid, depth + 1);
    pts.push(...sides(mid));
    refine(mid, b, depth + 1);
  };
  let previous = null;
  for (let i = 0; i < lv.length; i += 4) {
    const L = { s: lv[i], r: lv[i + 1], nr: lv[i + 2], na: lv[i + 3] };
    if (inside(L)) pts.push(...sides(L));
    if (previous) {
      const pin = inside(previous);
      const lin = inside(L);
      if (pin && lin) refine(previous, L, 0);
      else if (pin !== lin) {
        let a = pin ? previous : L;
        let b = pin ? L : previous;
        const start = a;
        for (let it = 0; it < 14; it++) {
          const mid = t3LatheMid(a.s < b.s ? a : b, a.s < b.s ? b : a);
          if (inside(mid)) a = mid;
          else b = mid;
        }
        pts.push(...sides(a));
        refine(start.s < a.s ? start : a, start.s < a.s ? a : start, 0);
      }
    }
    previous = L;
  }
  for (const i of [0, lv.length - 4]) if (lv[i + 1] > 1e-9) t3ArcPoints(geo, lv[i], lv[i + 1], 0, T3_TAU, k, pts);
  return t3Hull(pts);
}

function t3SeamArc(geo, s, r, slope, k, trim = 0.3) {
  const view = geo.view;
  const norm = Math.hypot(1, slope);
  let lo;
  let hi;
  if (view.flat < 1e-9) {
    if (!((-slope * view.a) / norm > 0)) return "";
    lo = view.phi;
    hi = view.phi + T3_TAU;
  } else {
    const cc = (slope * view.a) / view.flat;
    if (cc >= 1) return "";
    if (cc <= -1) {
      lo = view.phi;
      hi = view.phi + T3_TAU;
    } else {
      const d = Math.acos(cc);
      lo = view.phi - d;
      hi = view.phi + d;
    }
  }
  const full = hi - lo >= T3_TAU - 1e-9;
  const buf = t3Scratch("c", 2 * 520);
  if (!full) {
    const span = hi - lo;
    const cutAt = (from, sign) => {
      t3At(geo, s, r, from, buf, 0);
      const px = buf[0];
      const py = buf[1];
      let a = 0;
      let b = span * 0.25;
      t3At(geo, s, r, from + sign * b, buf, 0);
      if (Math.hypot(buf[0] - px, buf[1] - py) <= trim) return b;
      for (let it = 0; it < 18; it++) {
        const mid = (a + b) / 2;
        t3At(geo, s, r, from + sign * mid, buf, 0);
        if (Math.hypot(buf[0] - px, buf[1] - py) < trim) a = mid;
        else b = mid;
      }
      return (a + b) / 2;
    };
    const d0 = cutAt(lo, 1);
    const d1 = cutAt(hi, -1);
    lo += d0;
    hi -= d1;
  }
  const count = Math.min(512, Math.max(4, Math.ceil(((hi - lo) * r * k) / 1.5)));
  for (let j = 0; j <= count; j++) t3At(geo, s, r, lo + ((hi - lo) * j) / count, buf, 2 * j);
  return t3Path(buf, full ? count : count + 1, full);
}

function t3RibLines(geo, F, cam, ribs, sx, sy) {
  const lines = t3Lines;
  lines.d.length = 0;
  lines.alpha.length = 0;
  lines.key.length = 0;
  const { s0, s1, count, phase = 0, twist = 0, fade = [0.1, 0.55] } = ribs;
  const r0 = ribs.r0 ?? ribs.r;
  const r1 = ribs.r1 ?? r0;
  const slope = (r1 - r0) / (s1 - s0 || 1);
  const norm = Math.hypot(1, slope);
  const view = geo.view;
  const seg = new Float64Array(4);
  for (let i = 0; i < count; i++) {
    const t = phase + (i / count) * T3_TAU;
    const tm = t + twist / 2;
    const facing = (view.flat * Math.cos(tm - view.phi) - slope * view.a) / norm;
    const alpha = t3Step(fade[0], fade[1], facing);
    if (alpha * T3_LEVELS < 0.5) continue;
    t3At(geo, s0, r0, t, seg, 0);
    t3At(geo, s1, r1, t + twist, seg, 2);
    seg[0] -= sx;
    seg[1] -= sy;
    seg[2] -= sx;
    seg[3] -= sy;
    lines.d.push(t3Path(seg, 2, false));
    lines.alpha.push(alpha);
    lines.key.push(i);
  }
  return lines;
}

function t3PrepareRound(run, part, P, unit) {
  const spec = part.spec;
  const k = P.scale * T3_ROOT;
  run.F = spec.F;
  run.s0 = spec.s0;
  run.s1 = spec.s1;
  run.r0 = spec.r0;
  run.r1 = spec.r1;
  run.ends = spec.ends;
  const g = (spec.r1 - spec.r0) / (spec.s1 - spec.s0 || 1);
  const norm = Math.hypot(1, g);
  run.nr = 1 / norm;
  run.na = -g / norm;
  run.g = g;
  const rmax = Math.max(spec.r0, spec.r1);
  const around = T3_TAU * rmax * k * unit;
  run.fine = Math.max(around < 30 ? 16 : 24, Math.min(96, Math.ceil(around / 2.2)));
  run.dirs = Math.max(around < 30 ? 16 : 32, Math.min(256, Math.ceil(around / 1.5)));
  run.capCount = Math.max(around < 30 ? 16 : 24, Math.min(160, Math.ceil(around / 1.5)));
  run.domeCount = Math.max(around < 30 ? 12 : 16, Math.min(48, Math.round(run.fine * 0.75)));
  const comps = [];
  for (const [end, s, r] of [[0, spec.s0, spec.r0], [1, spec.s1, spec.r1]]) comps.push(spec.ends[end] === "dome" ? 1 : 0, s, r);
  run.components = comps;
  const details = part.details ?? {};
  run.seams = (details.seams ?? []).map((s) => ({ s, r: spec.r0 + g * (s - spec.s0), slope: g }));
  run.ribs = details.ribs ? { ...details.ribs, r0: details.ribs.r0 ?? spec.r0 + g * (details.ribs.s0 - spec.s0), r1: details.ribs.r1 ?? spec.r0 + g * (details.ribs.s1 - spec.s0) } : null;
  run.cutS = null;
  for (const cut of spec.cuts ?? []) {
    const along = cut.n[0] * spec.F.a[0] + cut.n[1] * spec.F.a[1] + cut.n[2] * spec.F.a[2];
    const sCut = (cut.d - (cut.n[0] * spec.F.o[0] + cut.n[1] * spec.F.o[1] + cut.n[2] * spec.F.o[2])) / along;
    if (Math.abs(sCut - spec.s0) < 1e-6 || Math.abs(sCut - spec.s1) < 1e-6) run.cutS = sCut;
  }
}

function t3EmitRound(run, cam, f) {
  const geo = t3Geo(run.F, cam);
  const k = cam.k;
  const step = T3_TAU / run.fine;
  const sheets = ["", "", "", "", ""];
  const { s0, s1, r0, r1 } = run;
  for (const arc of t3Arcs(run.nr, run.na, geo.view, geo.light)) sheets[arc.tone] += t3Strip(geo, s0, r0, s1, r1, arc.from, arc.to, step);
  const F = run.F;
  for (let end = 0; end < 2; end++) {
    if (run.ends[end] !== "dome") continue;
    const s = end ? s1 : s0;
    const sign = end ? 1 : -1;
    const C = [F.o[0] + F.a[0] * s, F.o[1] + F.a[1] * s, F.o[2] + F.a[2] * s];
    t3Dome(cam, C, [F.a[0] * sign, F.a[1] * sign, F.a[2] * sign], end ? r1 : r0, run.domeCount, sheets);
  }
  for (let t = 0; t < 5; t++) f.d[run.role[`s${t}`]] = sheets[t];
  const pts = t3RoundOutline(run, geo, cam);
  const outline = t3PathOf(pts, true);
  f.d[run.role.fill] = outline;
  if (run.cutS !== null) {
    const buf = new Float64Array(2 * pts.length);
    const skip = new Uint8Array(pts.length);
    pts.forEach((p, j) => {
      buf[2 * j] = p[0];
      buf[2 * j + 1] = p[1];
    });
    for (let j = 0; j < pts.length; j++) skip[j] = pts[j].cut && pts[(j + 1) % pts.length].cut ? 1 : 0;
    f.d[run.role.edge] = t3Broken(buf, pts.length, skip);
  } else f.d[run.role.edge] = outline;
  t3BoxOf(pts, f.box);
  t3HullOut(f, pts);
  const view = geo.view;
  let crease = "";
  for (let end = 0; end < 2; end++) {
    if (run.ends[end] !== "flat") continue;
    const role = run.role[`k${end}`];
    const sign = end ? 1 : -1;
    const s = end ? s1 : s0;
    const r = end ? r1 : r0;
    const face = sign * geo.aV;
    if (!(face > 1e-9)) {
      f.d[role] = "";
      continue;
    }
    const n = run.capCount;
    const buf = t3Scratch("c", 2 * n);
    const table = t3Table(n);
    for (let j = 0; j < n; j++) {
      const c = table[2 * j];
      const q = table[2 * j + 1];
      buf[2 * j] = geo.O[0] + s * geo.SA[0] + r * (c * geo.SU[0] + q * geo.SV[0]);
      buf[2 * j + 1] = geo.O[1] + s * geo.SA[1] + r * (c * geo.SU[1] + q * geo.SV[1]);
    }
    f.d[role] = t3Path(buf, n, true);
    f.q[role] = t3Level(sign * geo.aL, T3_LB);
    const minor = 2 * r * k * Math.abs(face);
    f.w[role] = minor < 0.4 ? Math.round(minor * 100) / 100 : -1;
    if (run.role.crease === undefined) continue;
    let lo;
    let hi;
    if (view.flat < 1e-9) {
      if (!(run.na * view.a > 1e-9)) continue;
      lo = 0;
      hi = T3_TAU;
    } else {
      const cc = -(run.na * view.a) / (run.nr * view.flat);
      if (cc >= 1) continue;
      if (cc <= -1) {
        lo = view.phi;
        hi = view.phi + T3_TAU;
      } else {
        const d = Math.acos(cc);
        lo = view.phi - d;
        hi = view.phi + d;
      }
    }
    const count = Math.min(400, Math.max(4, Math.ceil(((hi - lo) * r * k) / 1.5)));
    const arc = t3Scratch("c", 2 * count + 2);
    for (let j = 0; j <= count; j++) t3At(geo, s, r, lo + ((hi - lo) * j) / count, arc, 2 * j);
    crease += t3Path(arc, count + 1, false);
  }
  if (run.role.crease !== undefined) f.d[run.role.crease] = crease;
  if (run.role.inner !== undefined) {
    let inner = "";
    for (const seam of run.seams) inner += t3SeamArc(geo, seam.s, seam.r, seam.slope, k);
    if (run.ribs && run.ribs.seams) {
      const rs = run.ribs;
      const slope = (rs.r1 - rs.r0) / (rs.s1 - rs.s0 || 1);
      if (rs.seams !== "last") inner += t3SeamArc(geo, rs.s0, rs.r0, slope, k);
      if (rs.seams !== "first") inner += t3SeamArc(geo, rs.s1, rs.r1, slope, k);
    }
    f.d[run.role.inner] = inner;
  }
  if (run.ribs) {
    const lines = t3State.detail < 0.01 ? t3None : t3RibLines(geo, run.F, cam, run.ribs, 0, 0);
    f.levels = t3Faded(f, run, "r", lines, lines.d.length);
  }
}

function t3PrepareBall(run, part, P, unit) {
  const spec = part.spec;
  const k = P.scale * T3_ROOT;
  run.c = spec.c;
  run.r = spec.r;
  run.flats = spec.flats.map((flat) => {
    const n = t3Unit(flat.n);
    const rho = Math.sqrt(Math.max(0, spec.r * spec.r - flat.d * flat.d));
    const [u, v] = t3Basis(n);
    return { n, d: flat.d, rho, u, v };
  });
  run.limb = Math.max(32, Math.min(160, Math.ceil((T3_TAU * spec.r * k * unit) / 1.5)));
  run.rimCount = run.flats.map((flat) => Math.max(20, Math.min(120, Math.ceil((T3_TAU * flat.rho * k * unit) / 1.5))));
}

function t3ClipConvex(subject, clip) {
  if (subject.length < 3 || clip.length < 3) return [];
  let area = 0;
  for (let i = 0; i < clip.length; i++) {
    const a = clip[i];
    const b = clip[(i + 1) % clip.length];
    area += a[0] * b[1] - b[0] * a[1];
  }
  const sign = area >= 0 ? 1 : -1;
  let out = subject;
  for (let i = 0; i < clip.length && out.length; i++) {
    const a = clip[i];
    const b = clip[(i + 1) % clip.length];
    const side = (p) => sign * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]));
    const input = out;
    out = [];
    for (let j = 0; j < input.length; j++) {
      const p = input[j];
      const q = input[(j + 1) % input.length];
      const sp = side(p);
      const sq = side(q);
      if (sp >= 0) out.push(p);
      if ((sp >= 0) !== (sq >= 0)) {
        const t = sp / (sp - sq);
        out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
      }
    }
  }
  return out;
}

function t3EmitBall(run, cam, f) {
  const m = cam.m;
  const V = cam.V;
  const L = cam.L;
  const { c, r, flats } = run;
  const Cx = cam.ox + m[0] * c[0] + m[1] * c[1] + m[2] * c[2];
  const Cy = cam.oy + m[3] * c[0] + m[4] * c[1] + m[5] * c[2];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const flat = (w) => [Cx + r * (m[0] * w[0] + m[1] * w[1] + m[2] * w[2]), Cy + r * (m[3] * w[0] + m[4] * w[1] + m[5] * w[2])];
  const inside = (w, skip = -1) => {
    for (let i = 0; i < flats.length; i++) if (i !== skip && dot(w, flats[i].n) * r > flats[i].d + 1e-7) return false;
    return true;
  };
  const [U, W] = t3Basis(V);
  const n = run.limb;
  const table = t3Table(n);
  const limb = [];
  for (let j = 0; j < n; j++) limb.push([U[0] * table[2 * j] + W[0] * table[2 * j + 1], U[1] * table[2 * j] + W[1] * table[2 * j + 1], U[2] * table[2 * j] + W[2] * table[2 * j + 1]]);
  const sil = [];
  for (const w of limb) if (inside(w)) sil.push(flat(w));
  const rims = flats.map((cut, ci) => {
    const count = run.rimCount[ci];
    const t = t3Table(count);
    const list = [];
    for (let j = 0; j < count; j++) {
      const w = [(cut.n[0] * cut.d + cut.rho * (cut.u[0] * t[2 * j] + cut.v[0] * t[2 * j + 1])) / r, (cut.n[1] * cut.d + cut.rho * (cut.u[1] * t[2 * j] + cut.v[1] * t[2 * j + 1])) / r, (cut.n[2] * cut.d + cut.rho * (cut.u[2] * t[2 * j] + cut.v[2] * t[2 * j + 1])) / r];
      list.push({ w, keep: inside(w, ci), p: flat(w) });
    }
    return list;
  });
  flats.forEach((cut, ci) => {
    for (const w of t3Meet(V, 0, cut.n, cut.d / r)) if (inside(w, ci)) sil.push(flat(w));
    rims[ci].forEach(({ keep, p }) => keep && sil.push(p));
  });
  const hull = t3Hull(sil);
  const outline = t3PathOf(hull, true);
  f.d[run.role.fill] = outline;
  f.d[run.role.edge] = outline;
  f.d[run.role.s0] = outline;
  const capOf = (threshold) => {
    const points = [];
    for (const w of limb) if (dot(w, L) >= threshold && inside(w)) points.push(flat(w));
    const radius = Math.sqrt(Math.max(0, 1 - threshold * threshold));
    const [LU, LW] = t3Basis(L);
    for (let j = 0; j < n; j++) {
      const w = [L[0] * threshold + radius * (LU[0] * table[2 * j] + LW[0] * table[2 * j + 1]), L[1] * threshold + radius * (LU[1] * table[2 * j] + LW[1] * table[2 * j + 1]), L[2] * threshold + radius * (LU[2] * table[2 * j] + LW[2] * table[2 * j + 1])];
      if (dot(w, V) >= -1e-9) points.push(flat(w));
    }
    if (dot(L, V) > threshold) points.push(flat(V));
    for (const w of t3Meet(L, threshold, V, 0)) if (inside(w)) points.push(flat(w));
    flats.forEach((cut, ci) => {
      for (const w of t3Meet(V, 0, cut.n, cut.d / r)) if (inside(w, ci) && dot(w, L) >= threshold) points.push(flat(w));
      for (const w of t3Meet(L, threshold, cut.n, cut.d / r)) if (inside(w, ci) && dot(w, V) >= -1e-9) points.push(flat(w));
      for (const { w, keep, p } of rims[ci]) if (keep && dot(w, L) >= threshold && dot(w, V) >= -1e-9) points.push(p);
    });
    if (points.length < 3) return "";
    const region = t3ClipConvex(t3Hull(points), hull);
    return region.length >= 3 ? t3PathOf(region, true) : "";
  };
  f.d[run.role.s1] = capOf(T3_LB[1]);
  f.d[run.role.s2] = capOf(T3_LB[2]);
  f.d[run.role.s3] = capOf(T3_LB[3]);
  let crease = "";
  flats.forEach((cut, ci) => {
    const role = run.role[`f${ci}`];
    const face = dot(cut.n, V);
    if (!(face > 1e-9)) {
      f.d[role] = "";
      return;
    }
    const pts = t3ClipConvex(rims[ci].map(({ p }) => p), hull);
    f.d[role] = t3PathOf(pts, true);
    f.q[role] = t3Level(dot(cut.n, L), T3_LB);
    const minor = 2 * cut.rho * cam.k * face;
    f.w[role] = minor < 0.4 ? Math.round(minor * 100) / 100 : -1;
    const list = rims[ci];
    const seen = list.map(({ w, keep }) => keep && dot(w, V) > 0);
    const start = seen.indexOf(false);
    if (start < 0) {
      crease += t3PathOf(list.map(({ p }) => p), true);
      return;
    }
    let cur = null;
    for (let s = 1; s <= list.length; s++) {
      const i = (start + s) % list.length;
      if (seen[i]) (cur ??= []).push(list[i].p);
      else if (cur) {
        if (cur.length > 1) crease += t3PathOf(cur, false);
        cur = null;
      }
    }
    if (cur && cur.length > 1) crease += t3PathOf(cur, false);
  });
  if (run.role.crease !== undefined) f.d[run.role.crease] = crease;
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const [x, y] of hull) {
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  }
  f.box[0] = x0;
  f.box[1] = y0;
  f.box[2] = x1;
  f.box[3] = y1;
  t3HullOut(f, hull);
}

function t3PrepareLathe(run, part, P, unit) {
  const spec = part.spec;
  const k = P.scale * T3_ROOT;
  run.F = spec.F;
  run.levels = spec.levels;
  run.caps = spec.caps;
  let rmax = 0;
  for (let i = 0; i < spec.levels.length; i += 4) rmax = Math.max(rmax, spec.levels[i + 1]);
  run.fine = Math.max(24, Math.min(96, Math.ceil((T3_TAU * rmax * k * unit) / 2.2)));
  run.dirs = Math.max(32, Math.min(256, Math.ceil((T3_TAU * rmax * k * unit) / 1.5)));
  run.capCount = Math.max(24, Math.min(160, Math.ceil((T3_TAU * rmax * k * unit) / 1.5)));
  const comps = [];
  for (let i = 0; i < spec.levels.length; i += 4) comps.push(0, spec.levels[i], spec.levels[i + 1]);
  run.components = comps;
  const details = part.details ?? {};
  run.seams = (details.seams ?? []).map((seam) => (typeof seam === "number" ? t3LatheSeam(spec.levels, seam) : seam));
  run.ribs = details.ribs ?? null;
}

function t3LatheSeam(levels, s) {
  for (let i = 0; i + 4 < levels.length; i += 4) {
    const sa = levels[i];
    const sb = levels[i + 4];
    if ((s - sa) * (s - sb) <= 0 && sa !== sb) {
      const t = (s - sa) / (sb - sa);
      const r = levels[i + 1] + (levels[i + 5] - levels[i + 1]) * t;
      const slope = (levels[i + 5] - levels[i + 1]) / (sb - sa);
      return { s, r, slope };
    }
  }
  return { s, r: levels[1], slope: 0 };
}

function t3LatheSheets(levels, geo, step, buckets) {
  const at = (L, t) => {
    const c = Math.cos(t);
    const n = Math.sin(t);
    return [geo.O[0] + L.s * geo.SA[0] + L.r * (c * geo.SU[0] + n * geo.SV[0]), geo.O[1] + L.s * geo.SA[1] + L.r * (c * geo.SU[1] + n * geo.SV[1])];
  };
  const arcPoints = (L, from, to) => {
    const count = Math.max(1, Math.ceil((to - from) / step));
    const out = new Array(count + 1);
    for (let index = 0; index <= count; index++) out[index] = at(L, from + ((to - from) * index) / count);
    return out;
  };
  const oriented = (points) => {
    let area = 0;
    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      const b = points[(i + 1) % points.length];
      area += a[0] * b[1] - b[0] * a[1];
    }
    return area < 0 ? points.reverse() : points;
  };
  const centreOf = (arc, reference) => {
    let mid = (arc.from + arc.to) / 2 - reference;
    mid = ((mid % T3_TAU) + T3_TAU) % T3_TAU;
    return mid;
  };
  const present = [false, false, false, false, false];
  for (const L of levels) {
    const groups = [null, null, null, null, null];
    for (const arc of L.arcs) {
      if (!groups[arc.tone]) groups[arc.tone] = [];
      groups[arc.tone].push(arc);
      present[arc.tone] = true;
    }
    for (const list of groups) if (list && list.length > 1) list.sort((x, y) => centreOf(x, geo.light.phi) - centreOf(y, geo.light.phi));
    L.groups = groups;
  }
  const align = (reference, arc) => {
    const out = { ...arc };
    const centre = (reference.from + reference.to) / 2;
    while ((out.from + out.to) / 2 - centre > Math.PI) {
      out.from -= T3_TAU;
      out.to -= T3_TAU;
    }
    while (centre - (out.from + out.to) / 2 > Math.PI) {
      out.from += T3_TAU;
      out.to += T3_TAU;
    }
    return out;
  };
  const overlap = (x, y) => Math.min(x.to, y.to) - Math.max(x.from, y.from);
  const sheet = (tone, run) => {
    const chains = run[0].groups[tone].map((arc) => [arc]);
    for (let q = 1; q < run.length; q++) {
      const next = run[q].groups[tone];
      const used = new Uint8Array(next.length);
      for (const chain of chains) {
        const prev = chain[q - 1];
        let best = -1;
        let score = -Infinity;
        for (let j = 0; j < next.length; j++) {
          if (used[j]) continue;
          const value = overlap(prev, align(prev, next[j]));
          if (value > score) {
            score = value;
            best = j;
          }
        }
        used[best] = 1;
        chain.push(align(prev, next[best]));
      }
    }
    chains.forEach((chain) => {
      const last = run.length - 1;
      const points = arcPoints(run[0], chain[0].from, chain[0].to);
      for (let q = 1; q < last; q++) points.push(at(run[q], chain[q].to));
      points.push(...arcPoints(run[last], chain[last].from, chain[last].to).reverse());
      for (let q = last - 1; q >= 1; q--) points.push(at(run[q], chain[q].from));
      buckets[tone] += t3PathOf(oriented(points), true);
    });
  };
  const strip = (tone, a, b) => {
    const below = a.groups[tone] ?? [];
    const above = b.groups[tone] ?? [];
    const whole = (arc) => arc.to - arc.from >= T3_TAU - 1e-6;
    const seat = (ring, arc) => {
      const gap = T3_TAU - (arc.to - arc.from);
      return { from: arc.from - gap / 2, to: arc.to + gap / 2 };
    };
    const quad = (lo, hi) => {
      if (whole(hi) && !whole(lo)) hi = seat(hi, lo);
      else if (whole(lo) && !whole(hi)) lo = seat(lo, hi);
      const points = [...arcPoints(a, lo.from, lo.to), ...arcPoints(b, hi.from, hi.to).reverse()];
      buckets[tone] += t3PathOf(oriented(points), true);
    };
    const links = below.map(() => []);
    const back = above.map(() => []);
    below.forEach((lo, i) =>
      above.forEach((hi, j) => {
        if (overlap(lo, align(lo, hi)) > -0.05) {
          links[i].push(j);
          back[j].push(i);
        }
      }),
    );
    const doneLo = new Uint8Array(below.length);
    const doneHi = new Uint8Array(above.length);
    const share = (span, parts, flip) => {
      if (whole(span)) {
        const base = parts[0].from;
        const sorted = parts.map((arc) => {
          const shift = T3_TAU * Math.floor((arc.from - base) / T3_TAU);
          return { from: arc.from - shift, to: arc.to - shift };
        }).sort((x, y) => x.from - y.from);
        const n = sorted.length;
        const cuts = sorted.map((arc, q) => {
          const next = q + 1 < n ? sorted[q + 1].from : sorted[0].from + T3_TAU;
          return (arc.to + next) / 2;
        });
        sorted.forEach((arc, q) => {
          const piece = { from: q ? cuts[q - 1] : cuts[n - 1] - T3_TAU, to: cuts[q] };
          if (flip) quad(arc, piece);
          else quad(piece, arc);
        });
        return;
      }
      const sorted = parts.map((arc) => align(span, arc)).sort((x, y) => x.from - y.from);
      const cuts = [span.from];
      for (let q = 1; q < sorted.length; q++) cuts.push(Math.min(span.to, Math.max(span.from, (sorted[q - 1].to + sorted[q].from) / 2)));
      cuts.push(span.to);
      sorted.forEach((arc, q) => {
        const piece = { from: cuts[q], to: cuts[q + 1] };
        if (flip) quad(arc, piece);
        else quad(piece, arc);
      });
    };
    for (let j = 0; j < above.length; j++) {
      if (back[j].length < 2 || back[j].some((i) => links[i].length !== 1)) continue;
      share(above[j], back[j].map((i) => below[i]), false);
      doneHi[j] = 1;
      for (const i of back[j]) doneLo[i] = 1;
    }
    for (let i = 0; i < below.length; i++) {
      if (doneLo[i] || links[i].length < 2 || links[i].some((j) => back[j].length !== 1)) continue;
      share(below[i], links[i].map((j) => above[j]), true);
      doneLo[i] = 1;
      for (const j of links[i]) doneHi[j] = 1;
    }
    for (let i = 0; i < below.length; i++) {
      if (doneLo[i]) continue;
      const lo = below[i];
      let best = -1;
      let score = -Infinity;
      for (const j of links[i]) {
        if (doneHi[j]) continue;
        const value = overlap(lo, align(lo, above[j]));
        if (value > score) {
          score = value;
          best = j;
        }
      }
      if (best >= 0) {
        doneHi[best] = 1;
        quad(lo, align(lo, above[best]));
      } else {
        const centre = (lo.from + lo.to) / 2;
        quad(lo, { from: centre, to: centre });
      }
    }
    for (let j = 0; j < above.length; j++) {
      if (doneHi[j]) continue;
      const centre = (above[j].from + above[j].to) / 2;
      quad({ from: centre, to: centre }, above[j]);
    }
  };
  for (let tone = 0; tone < 5; tone++) {
    if (!present[tone]) continue;
    for (let q = 1; q < levels.length; q++) strip(tone, levels[q - 1], levels[q]);
  }
  void sheet;
}

function t3EmitLathe(run, cam, f) {
  const geo = t3Geo(run.F, cam);
  const k = cam.k;
  const step = T3_TAU / run.fine;
  const sheets = ["", "", "", "", ""];
  const lv = run.levels;
  const levelAt = (s, r, nr, na) => ({ s, r, nr, na, arcs: t3Arcs(nr, na, geo.view, geo.light) });
  const same = (a, b) => {
    if (a.arcs.length !== b.arcs.length) return false;
    for (let i = 0; i < a.arcs.length; i++) if (a.arcs[i].tone !== b.arcs[i].tone || Boolean(a.arcs[i].full) !== Boolean(b.arcs[i].full)) return false;
    return true;
  };
  const reach = (a, b) => Math.hypot((b.s - a.s) * Math.hypot(geo.SA[0], geo.SA[1]), (b.r - a.r) * k) + Math.abs(b.r - a.r) * k;
  const levels = [];
  const wrap = (x, ref) => x + T3_TAU * Math.round((ref - x) / T3_TAU);
  const close = (a, mid, b) => {
    const r = Math.max(a.r, b.r) * k;
    for (let i = 0; i < mid.arcs.length; i++) {
      const m = mid.arcs[i];
      if (m.full) continue;
      for (const key of ["from", "to"]) {
        const x = m[key];
        const guess = (wrap(a.arcs[i][key], x) + wrap(b.arcs[i][key], x)) / 2;
        if (Math.abs(guess - x) * r > 0.25) return false;
      }
    }
    return true;
  };
  const refine = (a, b, depth) => {
    if (depth >= 8 || reach(a, b) < 0.1) {
      levels.push(b);
      return;
    }
    const m = t3LatheMid(a, b);
    const mid = levelAt(m.s, m.r, m.nr, m.na);
    if (same(a, b) && same(a, mid) && close(a, mid, b)) {
      levels.push(b);
      return;
    }
    refine(a, mid, depth + 1);
    refine(mid, b, depth + 1);
  };
  let previous = levelAt(lv[0], lv[1], lv[2], lv[3]);
  levels.push(previous);
  for (let i = 4; i < lv.length; i += 4) {
    const next = levelAt(lv[i], lv[i + 1], lv[i + 2], lv[i + 3]);
    refine(previous, next, 0);
    previous = next;
  }
  t3LatheSheets(levels, geo, step, sheets);
  for (let t = 0; t < 5; t++) f.d[run.role[`s${t}`]] = sheets[t];
  const pts = t3LatheOutline(run, geo, cam);
  const outline = t3PathOf(pts, true);
  f.d[run.role.fill] = outline;
  f.d[run.role.edge] = outline;
  t3BoxOf(pts, f.box);
  t3HullOut(f, pts);
  let crease = "";
  const view = geo.view;
  const ends = [[0, lv[0], lv[1], -1, 4], [1, lv[lv.length - 4], lv[lv.length - 3], 1, lv.length - 8]];
  for (const [end, s, r, sign, near] of ends) {
    const role = run.role[`k${end}`];
    if (role === undefined) continue;
    const face = sign * geo.aV;
    if (!(face > 1e-9) || r <= 1e-9) {
      f.d[role] = "";
      continue;
    }
    const n = run.capCount;
    const buf = t3Scratch("c", 2 * n);
    const table = t3Table(n);
    for (let j = 0; j < n; j++) {
      const c = table[2 * j];
      const q = table[2 * j + 1];
      buf[2 * j] = geo.O[0] + s * geo.SA[0] + r * (c * geo.SU[0] + q * geo.SV[0]);
      buf[2 * j + 1] = geo.O[1] + s * geo.SA[1] + r * (c * geo.SU[1] + q * geo.SV[1]);
    }
    f.d[role] = t3Path(buf, n, true);
    f.q[role] = t3Level(sign * geo.aL, T3_LB);
    const minor = 2 * r * k * Math.abs(face);
    f.w[role] = minor < 0.4 ? Math.round(minor * 100) / 100 : -1;
    if (run.role.crease === undefined) continue;
    const nr = lv[near + 2];
    const na = lv[near + 3];
    let lo;
    let hi;
    if (view.flat < 1e-9) {
      if (!(na * view.a > 1e-9)) continue;
      lo = 0;
      hi = T3_TAU;
    } else {
      const cc = -(na * view.a) / (nr * view.flat);
      if (cc >= 1) continue;
      if (cc <= -1) {
        lo = view.phi;
        hi = view.phi + T3_TAU;
      } else {
        const d = Math.acos(cc);
        lo = view.phi - d;
        hi = view.phi + d;
      }
    }
    const count = Math.min(400, Math.max(4, Math.ceil(((hi - lo) * r * k) / 1.5)));
    const arc = t3Scratch("c", 2 * count + 2);
    for (let j = 0; j <= count; j++) t3At(geo, s, r, lo + ((hi - lo) * j) / count, arc, 2 * j);
    crease += t3Path(arc, count + 1, false);
  }
  if (run.role.crease !== undefined) f.d[run.role.crease] = crease;
  if (run.role.inner !== undefined) {
    let inner = "";
    for (const seam of run.seams) inner += t3SeamArc(geo, seam.s, seam.r, seam.slope, k);
    f.d[run.role.inner] = inner;
  }
  if (run.ribs) {
    const lines = t3State.detail < 0.01 ? t3None : t3RibLines(geo, run.F, cam, run.ribs, 0, 0);
    f.levels = t3Faded(f, run, "r", lines, lines.d.length);
  }
}

const T3_SHINE = (() => {
  const l = Math.hypot(-0.55, -0.835);
  return [-0.55 / l, -0.835 / l];
})();

function t3RouteOf(flat) {
  const n = flat.length / 3;
  const along = new Float64Array(n);
  for (let i = 1; i < n; i++) along[i] = along[i - 1] + Math.hypot(flat[3 * i] - flat[3 * i - 3], flat[3 * i + 1] - flat[3 * i - 2], flat[3 * i + 2] - flat[3 * i - 1]);
  return { flat, n, along, total: along[n - 1] };
}

function t3PointAlong(route, at) {
  const { flat, n, along } = route;
  if (at <= 0) return [flat[0], flat[1], flat[2]];
  if (at >= along[n - 1]) return [flat[3 * n - 3], flat[3 * n - 2], flat[3 * n - 1]];
  let lo = 0;
  let hi = n - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (along[mid] <= at) lo = mid;
    else hi = mid;
  }
  const span = along[hi] - along[lo] || 1;
  const t = (at - along[lo]) / span;
  return [flat[3 * lo] + (flat[3 * hi] - flat[3 * lo]) * t, flat[3 * lo + 1] + (flat[3 * hi + 1] - flat[3 * lo + 1]) * t, flat[3 * lo + 2] + (flat[3 * hi + 2] - flat[3 * lo + 2]) * t];
}

function t3Cut(route, from, to) {
  const { flat, n, along } = route;
  const out = [];
  for (let i = 1; i < n; i++) {
    const start = along[i - 1];
    const end = along[i];
    if (end >= from && start <= to) {
      const length = end - start || 1;
      const t0 = Math.max(0, (from - start) / length);
      const t1 = Math.min(1, (to - start) / length);
      const at = (t) => [flat[3 * i - 3] + (flat[3 * i] - flat[3 * i - 3]) * t, flat[3 * i - 2] + (flat[3 * i + 1] - flat[3 * i - 2]) * t, flat[3 * i - 1] + (flat[3 * i + 2] - flat[3 * i - 1]) * t];
      if (!out.length) out.push(at(t0));
      out.push(at(t1));
    }
  }
  return out;
}

function t3TangentAlong(route, at) {
  const a = t3PointAlong(route, Math.max(0, at - 0.6));
  const b = t3PointAlong(route, Math.min(route.total, at + 0.6));
  return t3Unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
}

const t3RouteCache = new WeakMap();

function t3PrepareTube(run, part, data) {
  const spec = part.spec;
  const source = data.routes[spec.route];
  let route = t3RouteCache.get(source);
  if (!route) {
    route = t3RouteOf(source.points);
    t3RouteCache.set(source, route);
  }
  const total = route.total;
  const r = source.r;
  const step = Math.max(0.05, Math.min(source.spacing, total / 4) * 0.5);
  const lead = 0.5;
  run.r = r;
  run.wide = Boolean(source.wide);
  run.hue = source.hue ?? null;
  const partOf = (start, end) => {
    const points = t3Cut(route, Math.max(0, start), Math.min(total, end));
    let walked = Math.max(0, start);
    const count = points.length;
    const P3 = new Float64Array(3 * count);
    const D3 = new Float64Array(3 * count);
    for (let i = 0; i < count; i++) {
      if (i > 0) walked += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1], points[i][2] - points[i - 1][2]);
      const a = t3PointAlong(route, Math.max(0, Math.min(total, walked - step)));
      const b = t3PointAlong(route, Math.max(0, Math.min(total, walked + step)));
      for (let c = 0; c < 3; c++) {
        P3[3 * i + c] = points[i][c];
        D3[3 * i + c] = b[c] - a[c];
      }
    }
    return { count, P3, D3 };
  };
  const openStart = spec.open0 && spec.from > 0;
  const openEnd = spec.open1 && spec.to < total;
  run.body = partOf(openStart ? spec.from - lead : spec.from, openEnd ? spec.to + lead : spec.to);
  run.stripe = openStart || openEnd ? partOf(openStart ? spec.from - 2 * lead : spec.from, openEnd ? spec.to + 2 * lead : spec.to) : run.body;
  const ends = [!spec.open0 && (spec.from <= 1e-6 || spec.gap0), !spec.open1 && (spec.to >= total - 1e-6 || spec.gap1)];
  run.capped = [ends[0] && (spec.gap0 || spec.caps[0]), ends[1] && (spec.gap1 || spec.caps[1])];
  const P3 = run.body.P3;
  const last = run.body.count - 1;
  const vec = (i, j) => t3Unit([P3[3 * i] - P3[3 * j], P3[3 * i + 1] - P3[3 * j + 1], P3[3 * i + 2] - P3[3 * j + 2]]);
  run.tips = [vec(1, 0), vec(last, last - 1)];
  run.rings = null;
  if (source.rings) {
    const { pitch = 3, twist = 0, cross = false, fade = [0.1, 0.55], phase = 0, steps = 16 } = source.rings;
    const lo = openStart ? spec.from - 2 * lead : spec.from;
    const hi = openEnd ? spec.to + 2 * lead : spec.to;
    const margin = twist ? 0 : Math.min(pitch * 0.35, (hi - lo) / 2);
    const from = Math.max(lo, !openStart ? lo + margin : lo);
    const to = Math.min(hi, !openEnd ? hi - margin : hi);
    const segments = [];
    if (to > from) {
      const hands = twist ? (cross ? [1, -1] : [1]) : [0];
      const reach = Math.abs(twist) * r;
      const first = Math.ceil((from - reach - phase) / pitch);
      const lastIndex = Math.floor((to + reach - phase) / pitch);
      const surface = (t, theta) => {
        const at = Math.max(0, Math.min(total, t));
        return { c: t3PointAlong(route, at), T: t3TangentAlong(route, at), theta };
      };
      for (let index = first; index <= lastIndex; index++) {
        const station = phase + index * pitch;
        for (const hand of hands) {
          const samples = [];
          for (let k = 0; k <= steps; k++) {
            const theta = (k / steps) * Math.PI;
            const t = station + hand * twist * r * (k / steps - 0.5);
            samples.push({ t, theta });
          }
          for (let k = 0; k < steps; k++) {
            let a = samples[k];
            let b = samples[k + 1];
            if ((a.t < from && b.t < from) || (a.t > to && b.t > to)) continue;
            const clipTo = (x, y, edge) => ({ t: edge, theta: x.theta + ((y.theta - x.theta) * (edge - x.t)) / (y.t - x.t || 1e-9) });
            if (a.t < from) a = clipTo(a, b, from);
            if (b.t < from) b = clipTo(b, a, from);
            if (a.t > to) a = clipTo(a, b, to);
            if (b.t > to) b = clipTo(b, a, to);
            segments.push([surface(a.t, a.theta), surface(b.t, b.theta)]);
          }
        }
      }
    }
    run.rings = { segments, fade, tone: source.rings.tone ?? "lo" };
  }
}

function t3Sides(part, cam, r) {
  const m = cam.m;
  const k = cam.k;
  const n = part.count;
  const out = { n, flat: new Float64Array(2 * n), left: new Float64Array(2 * n), right: new Float64Array(2 * n), shineA: new Float64Array(2 * n), shineB: new Float64Array(2 * n), shadeA: new Float64Array(2 * n), shadeB: new Float64Array(2 * n), frames: [] };
  const half = r * k;
  for (let i = 0; i < n; i++) {
    const x = part.P3[3 * i];
    const y = part.P3[3 * i + 1];
    const z = part.P3[3 * i + 2];
    const px = cam.ox + m[0] * x + m[1] * y + m[2] * z;
    const py = cam.oy + m[3] * x + m[4] * y + m[5] * z;
    const dx = m[0] * part.D3[3 * i] + m[1] * part.D3[3 * i + 1] + m[2] * part.D3[3 * i + 2];
    const dy = m[3] * part.D3[3 * i] + m[4] * part.D3[3 * i + 1] + m[5] * part.D3[3 * i + 2];
    const l = Math.hypot(dx, dy) || 1;
    const nx = -dy / l;
    const ny = dx / l;
    out.flat[2 * i] = px;
    out.flat[2 * i + 1] = py;
    out.frames.push({ p: [px, py], nx, ny, half });
    out.left[2 * i] = px + nx * half;
    out.left[2 * i + 1] = py + ny * half;
    out.right[2 * i] = px - nx * half;
    out.right[2 * i + 1] = py - ny * half;
    const toward = nx * T3_SHINE[0] + ny * T3_SHINE[1];
    const shineAt = half * 0.44 * toward;
    const shineHalf = half * 0.24;
    out.shineA[2 * i] = px + nx * (shineAt + shineHalf);
    out.shineA[2 * i + 1] = py + ny * (shineAt + shineHalf);
    out.shineB[2 * i] = px + nx * (shineAt - shineHalf);
    out.shineB[2 * i + 1] = py + ny * (shineAt - shineHalf);
    const shadeAt = -half * 0.62 * toward;
    const shadeHalf = half * 0.2;
    out.shadeA[2 * i] = px + nx * (shadeAt + shadeHalf);
    out.shadeA[2 * i + 1] = py + ny * (shadeAt + shadeHalf);
    out.shadeB[2 * i] = px + nx * (shadeAt - shadeHalf);
    out.shadeB[2 * i + 1] = py + ny * (shadeAt - shadeHalf);
  }
  return out;
}

const t3Pts = (buf, n) => {
  const out = new Array(n);
  for (let i = 0; i < n; i++) out[i] = [buf[2 * i], buf[2 * i + 1]];
  return out;
};

function t3TubeCap(cam, centre, tangent, radius, inward) {
  const V = cam.V;
  const m = cam.m;
  let n1 = [tangent[1] * V[2] - tangent[2] * V[1], tangent[2] * V[0] - tangent[0] * V[2], tangent[0] * V[1] - tangent[1] * V[0]];
  if (Math.hypot(n1[0], n1[1], n1[2]) < 1e-6) {
    const helper = Math.abs(tangent[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1];
    n1 = [helper[1] * tangent[2] - helper[2] * tangent[1], helper[2] * tangent[0] - helper[0] * tangent[2], helper[0] * tangent[1] - helper[1] * tangent[0]];
  }
  n1 = t3Unit(n1);
  const n2 = t3Unit([tangent[1] * n1[2] - tangent[2] * n1[1], tangent[2] * n1[0] - tangent[0] * n1[2], tangent[0] * n1[1] - tangent[1] * n1[0]]);
  const steps = 28;
  const proj = (p) => [cam.ox + m[0] * p[0] + m[1] * p[1] + m[2] * p[2], cam.oy + m[3] * p[0] + m[4] * p[1] + m[5] * p[2]];
  const ring = new Array(steps);
  for (let index = 0; index < steps; index++) {
    const angle = (index / steps) * T3_TAU;
    const cs = radius * Math.cos(angle);
    const sn = radius * Math.sin(angle);
    ring[index] = proj([centre[0] + n1[0] * cs + n2[0] * sn, centre[1] + n1[1] * cs + n2[1] * sn, centre[2] + n1[2] * cs + n2[2] * sn]);
  }
  const C = proj(centre);
  const probe = proj([centre[0] + n2[0], centre[1] + n2[1], centre[2] + n2[2]]);
  const along = (probe[0] - C[0]) * inward[0] + (probe[1] - C[1]) * inward[1];
  const from = along > 0 ? steps / 2 : 0;
  const half = (start) => Array.from({ length: steps / 2 + 1 }, (_, index) => ring[(start + index) % steps]);
  return { ring, arc: half(from), inner: half((from + steps / 2) % steps) };
}

function t3StripeEnd(half, centre, nx, ny, from, to) {
  const offset = (p) => (p[0] - centre[0]) * nx + (p[1] - centre[1]) * ny;
  const values = half.map(offset);
  const lo = Math.min(from, to);
  const hi = Math.max(from, to);
  const points = [];
  const cross = (k, level) => {
    const t = (level - values[k]) / (values[k + 1] - values[k] || 1e-9);
    return [half[k][0] + (half[k + 1][0] - half[k][0]) * t, half[k][1] + (half[k + 1][1] - half[k][1]) * t];
  };
  for (let k = 0; k < half.length; k++) {
    if (values[k] >= lo && values[k] <= hi) points.push(half[k]);
    if (k < half.length - 1) for (const level of [lo, hi]) if ((values[k] - level) * (values[k + 1] - level) < 0) points.push(cross(k, level));
  }
  return points
    .map((p) => [p, offset(p)])
    .sort((x, y) => (from > to ? y[1] - x[1] : x[1] - y[1]))
    .map(([p]) => p);
}

function t3EmitTube(run, cam, f) {
  const r = run.r;
  const sides = t3Sides(run.body, cam, r);
  const bands = run.stripe === run.body ? sides : t3Sides(run.stripe, cam, r);
  const n = sides.n;
  const left = t3Pts(sides.left, n);
  const right = t3Pts(sides.right, n);
  const loop = left.concat(right.slice().reverse());
  let area = 0;
  for (let i = 0; i < loop.length; i++) {
    const a = loop[i];
    const b = loop[(i + 1) % loop.length];
    area += a[0] * b[1] - b[0] * a[1];
  }
  const sign = Math.sign(area);
  let body = t3PathOf(loop, true);
  let edges = t3PathOf(left, false) + t3PathOf(right, false);
  const tips = [null, null];
  const last = n - 1;
  const quads = [];
  for (let i = 0; i < last; i++) quads.push([left[i], left[i + 1], right[i + 1], right[i]]);
  for (const side of [0, 1]) {
    if (!run.capped[side]) continue;
    const at = side ? last : 0;
    const other = side ? last - 1 : 1;
    const tangent = run.tips[side];
    const outward = side ? tangent : [-tangent[0], -tangent[1], -tangent[2]];
    const inward = [sides.flat[2 * other] - sides.flat[2 * at], sides.flat[2 * other + 1] - sides.flat[2 * at + 1]];
    const centre = [run.body.P3[3 * at], run.body.P3[3 * at + 1], run.body.P3[3 * at + 2]];
    const { ring, arc, inner } = t3TubeCap(cam, centre, tangent, r, inward);
    let ringArea = 0;
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i];
      const b = ring[(i + 1) % ring.length];
      ringArea += a[0] * b[1] - b[0] * a[1];
    }
    body += t3PathOf(Math.sign(ringArea) === sign ? ring : ring.slice().reverse(), true);
    edges += t3PathOf(arc, false);
    const V = cam.V;
    const open = outward[0] * V[0] + outward[1] * V[1] + outward[2] * V[2] > 0;
    if (open) edges += t3PathOf(inner, false);
    tips[side] = { half: open ? inner : arc, frame: sides.frames[at] };
    quads.push(ring);
  }
  f.d[run.role.body] = body;
  f.d[run.role.edges] = edges;
  if (run.wide) {
    const toward = (frame) => frame.nx * T3_SHINE[0] + frame.ny * T3_SHINE[1];
    const shineOffsets = (frame) => [frame.half * 0.44 * toward(frame) + frame.half * 0.24, frame.half * 0.44 * toward(frame) - frame.half * 0.24];
    const shadeOffsets = (frame) => [-frame.half * 0.62 * toward(frame) + frame.half * 0.2, -frame.half * 0.62 * toward(frame) - frame.half * 0.2];
    const bn = bands.n;
    const band = (A, B, offsets) => {
      const head = tips[1] ? t3StripeEnd(tips[1].half, tips[1].frame.p, tips[1].frame.nx, tips[1].frame.ny, offsets(tips[1].frame)[0], offsets(tips[1].frame)[1]) : [];
      const tail = tips[0] ? t3StripeEnd(tips[0].half, tips[0].frame.p, tips[0].frame.nx, tips[0].frame.ny, offsets(tips[0].frame)[1], offsets(tips[0].frame)[0]) : [];
      return t3PathOf([...t3Pts(A, bn), ...head, ...t3Pts(B, bn).reverse(), ...tail], true);
    };
    f.d[run.role.shine] = band(bands.shineA, bands.shineB, shineOffsets);
    f.d[run.role.shade] = band(bands.shadeA, bands.shadeB, shadeOffsets);
  }
  if (run.rings) {
    const lines = t3Lines;
    lines.d.length = 0;
    lines.alpha.length = 0;
  lines.key.length = 0;
    lines.key.length = 0;
    const V = cam.V;
    const m = cam.m;
    const seg = new Float64Array(4);
    const surface = (sample, out, index) => {
      const T = sample.T;
      let n1 = [T[1] * V[2] - T[2] * V[1], T[2] * V[0] - T[0] * V[2], T[0] * V[1] - T[1] * V[0]];
      const l1 = Math.hypot(n1[0], n1[1], n1[2]);
      if (l1 < 1e-6) return null;
      n1 = [n1[0] / l1, n1[1] / l1, n1[2] / l1];
      let n2 = t3Unit([T[1] * n1[2] - T[2] * n1[1], T[2] * n1[0] - T[0] * n1[2], T[0] * n1[1] - T[1] * n1[0]]);
      if (n2[0] * V[0] + n2[1] * V[1] + n2[2] * V[2] < 0) n2 = [-n2[0], -n2[1], -n2[2]];
      const cs = Math.cos(sample.theta);
      const sn = Math.sin(sample.theta);
      const normal = [n1[0] * cs + n2[0] * sn, n1[1] * cs + n2[1] * sn, n1[2] * cs + n2[2] * sn];
      const p = [sample.c[0] + normal[0] * r, sample.c[1] + normal[1] * r, sample.c[2] + normal[2] * r];
      out[index] = cam.ox + m[0] * p[0] + m[1] * p[1] + m[2] * p[2];
      out[index + 1] = cam.oy + m[3] * p[0] + m[4] * p[1] + m[5] * p[2];
      return normal[0] * V[0] + normal[1] * V[1] + normal[2] * V[2];
    };
    const fade = run.rings.fade;
    let index = -1;
    for (const [a, b] of run.rings.segments) {
      index++;
      const fa = surface(a, seg, 0);
      const fb = surface(b, seg, 2);
      if (fa === null || fb === null) continue;
      const alpha = fade ? t3Step(fade[0], fade[1], (fa + fb) / 2) : 1;
      if (alpha * T3_LEVELS < 0.5) continue;
      lines.d.push(t3Path(seg, 2, false));
      lines.alpha.push(alpha);
      lines.key.push(index);
    }
    f.levels = t3Faded(f, run, "r", lines, lines.d.length);
  }
  const all = left.concat(right);
  t3BoxOf(all, f.box);
  for (const q of quads) for (const p of q) {
    if (p[0] < f.box[0]) f.box[0] = p[0];
    if (p[1] < f.box[1]) f.box[1] = p[1];
    if (p[0] > f.box[2]) f.box[2] = p[0];
    if (p[1] > f.box[3]) f.box[3] = p[1];
  }
  const list = f.quadList && f.quadList.length === quads.length ? f.quadList : (f.quadList = quads.map(() => [new Float64Array(0), 0]));
  for (let qi = 0; qi < quads.length; qi++) {
    const q = quads[qi];
    let entry = list[qi];
    if (entry[0].length < 2 * q.length) entry[0] = new Float64Array(2 * q.length);
    const buf = entry[0];
    for (let i = 0; i < q.length; i++) {
      buf[2 * i] = q[i][0];
      buf[2 * i + 1] = q[i][1];
    }
    entry[1] = q.length;
  }
  f.quadN = quads.length;
  f.quads = f.quadList;
  f.hullN = 0;
}

function t3Emit(run, cam, out) {
  const f = out ?? t3Frame(run);
  if (run.kind === "prism") t3EmitPrism(run, cam, f);
  else if (run.kind === "round") t3EmitRound(run, cam, f);
  else if (run.kind === "ball") t3EmitBall(run, cam, f);
  else if (run.kind === "lathe") t3EmitLathe(run, cam, f);
  else if (run.kind === "tube") {
    t3EmitTube(run, cam, f);
    return f;
  } else if (run.kind === "fixed") {
    t3EmitFixed(run, cam, f);
    return f;
  }
  t3EmitPlanes(run, cam, f);
  t3EmitDots(run, cam, f);
  return f;
}

function t3Overlap(a, b, pad) {
  return a[0] < b[2] - pad && b[0] < a[2] - pad && a[1] < b[3] - pad && b[1] < a[3] - pad;
}

function t3Apart(A, an, B, bn, pad) {
  for (let pass = 0; pass < 2; pass++) {
    const P = pass ? B : A;
    const pn = pass ? bn : an;
    for (let i = 0; i < pn; i++) {
      const j = (i + 1) % pn;
      const nx = P[2 * j + 1] - P[2 * i + 1];
      const ny = P[2 * i] - P[2 * j];
      const l = Math.hypot(nx, ny);
      if (l < 1e-9) continue;
      let a0 = Infinity;
      let a1 = -Infinity;
      for (let q = 0; q < an; q++) {
        const v = (A[2 * q] * nx + A[2 * q + 1] * ny) / l;
        if (v < a0) a0 = v;
        if (v > a1) a1 = v;
      }
      let b0 = Infinity;
      let b1 = -Infinity;
      for (let q = 0; q < bn; q++) {
        const v = (B[2 * q] * nx + B[2 * q + 1] * ny) / l;
        if (v < b0) b0 = v;
        if (v > b1) b1 = v;
      }
      if (a1 < b0 + pad || b1 < a0 + pad) return true;
    }
  }
  return false;
}

function t3Disjoint(fa, fb, pad) {
  const qa = fa.quadN ? fa.quads : null;
  const qb = fb.quadN ? fb.quads : null;
  if (!qa && !qb) return t3Apart(fa.hull, fa.hullN, fb.hull, fb.hullN, pad);
  const listA = qa ? fa.quadList : [[fa.hull, fa.hullN]];
  const listB = qb ? fb.quadList : [[fb.hull, fb.hullN]];
  for (const [A, an] of listA) for (const [B, bn] of listB) if (!t3Apart(A, an, B, bn, pad)) return false;
  return true;
}

function t3Support(cloud, R, t, dir, world) {
  let best = -Infinity;
  let at = 0;
  const n = cloud.length / 3;
  const dx = R[0] * dir[0] + R[3] * dir[1] + R[6] * dir[2];
  const dy = R[1] * dir[0] + R[4] * dir[1] + R[7] * dir[2];
  const dz = R[2] * dir[0] + R[5] * dir[1] + R[8] * dir[2];
  for (let i = 0; i < n; i++) {
    const v = cloud[3 * i] * dx + cloud[3 * i + 1] * dy + cloud[3 * i + 2] * dz;
    if (v > best) {
      best = v;
      at = i;
    }
  }
  const x = cloud[3 * at];
  const y = cloud[3 * at + 1];
  const z = cloud[3 * at + 2];
  world[0] = R[0] * x + R[1] * y + R[2] * z + t[0];
  world[1] = R[3] * x + R[4] * y + R[5] * z + t[1];
  world[2] = R[6] * x + R[7] * y + R[8] * z + t[2];
  return best + dir[0] * t[0] + dir[1] * t[1] + dir[2] * t[2];
}

function t3Gjk(cloudA, camA, cloudB, camB, warm, rounds = 8, hints = null) {
  let w = warm && (warm[0] || warm[1] || warm[2]) ? [warm[0], warm[1], warm[2]] : null;
  const a = [0, 0, 0];
  const b = [0, 0, 0];
  if (!w) {
    t3Support(cloudA, camA.R, camA.t, [1, 0, 0], a);
    t3Support(cloudB, camB.R, camB.t, [-1, 0, 0], b);
    w = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  }
  let margin = -Infinity;
  let best = w;
  const step = (limit) => {
    for (let it = 0; it < limit; it++) {
      const l = Math.hypot(w[0], w[1], w[2]);
      if (l < 1e-12) break;
      const n = [w[0] / l, w[1] / l, w[2] / l];
      const hiA = t3Support(cloudA, camA.R, camA.t, n, a);
      const loB = -t3Support(cloudB, camB.R, camB.t, [-n[0], -n[1], -n[2]], b);
      const value = loB - hiA;
      if (value > margin) {
        margin = value;
        best = n;
      }
      const s = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const ds = [w[0] - s[0], w[1] - s[1], w[2] - s[2]];
      const dd = ds[0] * ds[0] + ds[1] * ds[1] + ds[2] * ds[2];
      if (dd < 1e-14) break;
      const tt = Math.max(0, Math.min(1, (w[0] * ds[0] + w[1] * ds[1] + w[2] * ds[2]) / dd));
      w = [w[0] - ds[0] * tt, w[1] - ds[1] * tt, w[2] - ds[2] * tt];
    }
  };
  step(rounds);
  if (margin < 0) step(24);
  if (margin < 0.05 && hints) {
    if (hints.centroids) {
      const [ca, cb] = hints.centroids;
      const wa = [camA.R[0] * ca[0] + camA.R[1] * ca[1] + camA.R[2] * ca[2] + camA.t[0], camA.R[3] * ca[0] + camA.R[4] * ca[1] + camA.R[5] * ca[2] + camA.t[1], camA.R[6] * ca[0] + camA.R[7] * ca[1] + camA.R[8] * ca[2] + camA.t[2]];
      const wb = [camB.R[0] * cb[0] + camB.R[1] * cb[1] + camB.R[2] * cb[2] + camB.t[0], camB.R[3] * cb[0] + camB.R[4] * cb[1] + camB.R[5] * cb[2] + camB.t[1], camB.R[6] * cb[0] + camB.R[7] * cb[1] + camB.R[8] * cb[2] + camB.t[2]];
      const n = t3Unit([wb[0] - wa[0], wb[1] - wa[1], wb[2] - wa[2]]);
      const hiA = t3Support(cloudA, camA.R, camA.t, n, a);
      const loB = -t3Support(cloudB, camB.R, camB.t, [-n[0], -n[1], -n[2]], b);
      if (loB - hiA > margin) {
        margin = loB - hiA;
        best = n;
      }
    }
    for (const [axis, cam] of hints) {
      const R = cam.R;
      const w0 = [R[0] * axis[0] + R[1] * axis[1] + R[2] * axis[2], R[3] * axis[0] + R[4] * axis[1] + R[5] * axis[2], R[6] * axis[0] + R[7] * axis[1] + R[8] * axis[2]];
      for (const sign of [1, -1]) {
        const n = [w0[0] * sign, w0[1] * sign, w0[2] * sign];
        const hiA = t3Support(cloudA, camA.R, camA.t, n, a);
        const loB = -t3Support(cloudB, camB.R, camB.t, [-n[0], -n[1], -n[2]], b);
        if (loB - hiA > margin) {
          margin = loB - hiA;
          best = n;
        }
      }
    }
  }
  const l = Math.hypot(best[0], best[1], best[2]) || 1;
  return { n: [best[0] / l, best[1] / l, best[2] / l], margin };
}

function t3Order(layer, frames, cams, previous, stats, scene) {
  const parts = layer.parts;
  const count = parts.length;
  const local = layer.local;
  const rank = layer._rank ?? (layer._rank = new Int32Array(count));
  if (previous) for (let at = 0; at < count; at++) rank[local.get(previous[at])] = at;
  else for (let at = 0; at < count; at++) rank[local.get(layer.rest[at])] = at;
  let groupEdges = 0;
  if (layer.groupPairs) for (const gp of layer.groupPairs) groupEdges += gp.a.length * gp.b.length;
  const maxEdges = layer.planar.length / 5 + (layer.framed ? layer.framed.length / 6 : 0) + groupEdges + layer.dynamic.length / 2 + (layer.free ? layer.free.length * count : 0) + 1;
  const head = layer._head ?? (layer._head = new Int32Array(count));
  const next = layer._next && layer._next.length >= maxEdges ? layer._next : (layer._next = new Int32Array(maxEdges));
  const to = layer._to && layer._to.length >= maxEdges ? layer._to : (layer._to = new Int32Array(maxEdges));
  const live = layer._live && layer._live.length >= maxEdges ? layer._live : (layer._live = new Uint8Array(maxEdges));
  const indeg = layer._indeg ?? (layer._indeg = new Int32Array(count));
  head.fill(-1);
  indeg.fill(0);
  let edges = 0;
  const addEdge = (back, front) => {
    to[edges] = front;
    next[edges] = head[back];
    live[edges] = 1;
    head[back] = edges;
    indeg[front]++;
    edges++;
  };
  const runs = scene ? scene.runs : null;
  const groupOf = (global) => (runs ? runs[global].group : -1);
  const planar = layer.planar;
  for (let p = 0; p < planar.length; p += 5) {
    const i = planar[p];
    const j = planar[p + 1];
    const fi = frames[i];
    const fj = frames[j];
    if (!t3Overlap(fi.box, fj.box, -0.05)) continue;
    const g = groupOf(i);
    const V = g >= 0 ? cams[g].V : cams.world.V;
    const s = planar[p + 2] * V[0] + planar[p + 3] * V[1] + planar[p + 4] * V[2];
    if (s < 1e-7 && s > -1e-7) continue;
    const li = local.get(i);
    const lj = local.get(j);
    if (s > 0) addEdge(li, lj);
    else addEdge(lj, li);
  }
  const framed = layer.framed;
  if (framed)
    for (let p = 0; p < framed.length; p += 6) {
      const i = framed[p];
      const j = framed[p + 1];
      if (!t3Overlap(frames[i].box, frames[j].box, -0.05)) continue;
      const g = framed[p + 2];
      const V = g >= 0 ? cams[g].V : cams.world.V;
      const s = framed[p + 3] * V[0] + framed[p + 4] * V[1] + framed[p + 5] * V[2];
      if (s < 1e-7 && s > -1e-7) continue;
      const li = local.get(i);
      const lj = local.get(j);
      if (s > 0) addEdge(li, lj);
      else addEdge(lj, li);
    }
  if (layer.groupPairs)
    for (const gp of layer.groupPairs) {
      const union = (list, box) => {
        box[0] = Infinity;
        box[1] = Infinity;
        box[2] = -Infinity;
        box[3] = -Infinity;
        for (let q = 0; q < list.length; q++) {
          const b = frames[list[q]].box;
          if (b[0] < box[0]) box[0] = b[0];
          if (b[1] < box[1]) box[1] = b[1];
          if (b[2] > box[2]) box[2] = b[2];
          if (b[3] > box[3]) box[3] = b[3];
        }
      };
      union(gp.a, gp.boxA);
      union(gp.b, gp.boxB);
      if (!t3Overlap(gp.boxA, gp.boxB, -0.05)) continue;
      const V = gp.frame >= 0 ? cams[gp.frame].V : cams.world.V;
      const s = gp.n[0] * V[0] + gp.n[1] * V[1] + gp.n[2] * V[2];
      if (s < 1e-7 && s > -1e-7) continue;
      for (let x = 0; x < gp.a.length; x++) {
        const i = gp.a[x];
        const bi = frames[i].box;
        if (!t3Overlap(bi, gp.boxB, -0.05)) continue;
        for (let y = 0; y < gp.b.length; y++) {
          const j = gp.b[y];
          if (!t3Overlap(bi, frames[j].box, -0.05)) continue;
          if (s > 0) addEdge(local.get(i), local.get(j));
          else addEdge(local.get(j), local.get(i));
        }
      }
    }
  const dynamic = layer.dynamic;
  let unseparated = 0;
  let solved = 0;
  const rel = layer.rel ?? (layer.rel = new Map());
  const cross = (i, j) => {
    const ri = runs[i];
    const rj = runs[j];
    const ci = ri.group >= 0 ? cams[ri.group] : cams.world;
    const cj = rj.group >= 0 ? cams[rj.group] : cams.world;
    const A = ci.R;
    const B = cj.R;
    const dx = cj.t[0] - ci.t[0];
    const dy = cj.t[1] - ci.t[1];
    const dz = cj.t[2] - ci.t[2];
    const key = i * 65536 + j;
    let memo = rel.get(key);
    if (!memo) {
      memo = { pose: new Float64Array(12), n: [0, 0, 0], margin: -Infinity, fresh: false };
      rel.set(key, memo);
    }
    const pose = memo.pose;
    let same = memo.fresh;
    let at = 0;
    for (let c = 0; c < 3; c++)
      for (let r = 0; r < 3; r++) {
        const v = A[c] * B[r] + A[3 + c] * B[3 + r] + A[6 + c] * B[6 + r];
        if (same && Math.abs(pose[at] - v) > 1e-12) same = false;
        pose[at++] = v;
      }
    for (let c = 0; c < 3; c++) {
      const v = A[c] * dx + A[3 + c] * dy + A[6 + c] * dz;
      if (same && Math.abs(pose[at] - v) > 1e-9) same = false;
      pose[at++] = v;
    }
    let nx;
    let ny;
    let nz;
    if (same) {
      const n = memo.n;
      nx = A[0] * n[0] + A[1] * n[1] + A[2] * n[2];
      ny = A[3] * n[0] + A[4] * n[1] + A[5] * n[2];
      nz = A[6] * n[0] + A[7] * n[1] + A[8] * n[2];
    } else {
      const n = memo.n;
      const warm = memo.fresh ? [A[0] * n[0] + A[1] * n[1] + A[2] * n[2], A[3] * n[0] + A[4] * n[1] + A[5] * n[2], A[6] * n[0] + A[7] * n[1] + A[8] * n[2]] : null;
      const hints = [...ri.axes.map((axis) => [axis, ci]), ...rj.axes.map((axis) => [axis, cj]), [[0, 0, 1], cams.world], [[1, 0, 0], ci], [[0, 1, 0], ci], [[0, 0, 1], ci]];
      hints.centroids = [ri.centroid, rj.centroid];
      const hit = t3Gjk(ri.cloud, ci, rj.cloud, cj, warm, 8, hints);
      solved++;
      nx = hit.n[0];
      ny = hit.n[1];
      nz = hit.n[2];
      n[0] = A[0] * nx + A[3] * ny + A[6] * nz;
      n[1] = A[1] * nx + A[4] * ny + A[7] * nz;
      n[2] = A[2] * nx + A[5] * ny + A[8] * nz;
      memo.margin = hit.margin;
      memo.fresh = true;
    }
    if (memo.margin < -0.08) {
      unseparated++;
      if (globalThis.__t3unsep) globalThis.__t3unsep.push([ri.part?.name ?? ri.name ?? i, rj.part?.name ?? rj.name ?? j, memo.margin]);
    }
    const V = cams.world.V;
    return nx * V[0] + ny * V[1] + nz * V[2];
  };
  for (let p = 0; p < dynamic.length; p += 2) {
    const i = dynamic[p];
    const j = dynamic[p + 1];
    if (!t3Overlap(frames[i].box, frames[j].box, -0.05)) continue;
    const s = cross(i, j);
    if (s < 1e-7 && s > -1e-7) continue;
    const li = local.get(i);
    const lj = local.get(j);
    if (s > 0) addEdge(li, lj);
    else addEdge(lj, li);
  }
  const loose = layer.free;
  if (loose && loose.length) {
    const isLoose = layer.looseAt;
    for (let a = 0; a < loose.length; a++) {
      const i = loose[a];
      const gi = runs[i].group;
      const bi = frames[i].box;
      for (let b = 0; b < count; b++) {
        const j = parts[b];
        if (j === i || runs[j].group === gi) continue;
        if (isLoose[b] && j < i) continue;
        if (!t3Overlap(bi, frames[j].box, -0.05)) continue;
        const s = cross(i, j);
        if (s < 1e-7 && s > -1e-7) continue;
        const li = local.get(i);
        if (s > 0) addEdge(li, b);
        else addEdge(b, li);
      }
    }
  }
  const heap = layer._heap ?? (layer._heap = new Int32Array(count));
  const done = layer._done ?? (layer._done = new Uint8Array(count));
  done.fill(0);
  let size = 0;
  const less = (a, b) => rank[a] < rank[b];
  const push = (v) => {
    let i = size++;
    heap[i] = v;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!less(heap[i], heap[p])) break;
      const tmp = heap[i];
      heap[i] = heap[p];
      heap[p] = tmp;
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    heap[0] = heap[--size];
    let i = 0;
    for (;;) {
      const l = 2 * i + 1;
      const r = l + 1;
      let s = i;
      if (l < size && less(heap[l], heap[s])) s = l;
      if (r < size && less(heap[r], heap[s])) s = r;
      if (s === i) break;
      const tmp = heap[i];
      heap[i] = heap[s];
      heap[s] = tmp;
      i = s;
    }
    return top;
  };
  for (let v = 0; v < count; v++) if (indeg[v] === 0) push(v);
  const out = new Int32Array(count);
  let placed = 0;
  let forced = 0;
  let refined = 0;
  let tested = false;
  const mark = layer._mark && layer._mark.length >= count ? layer._mark : (layer._mark = new Uint8Array(count));
  const via = layer._via && layer._via.length >= count ? layer._via : (layer._via = new Int32Array(count));
  const iter = layer._iter && layer._iter.length >= count ? layer._iter : (layer._iter = new Int32Array(count));
  const stack = layer._stack && layer._stack.length >= count ? layer._stack : (layer._stack = new Int32Array(count));
  const checked = layer._checked && layer._checked.length >= maxEdges ? layer._checked : (layer._checked = new Uint8Array(maxEdges));
  checked.fill(0, 0, edges);
  const breakCycle = () => {
    mark.fill(0, 0, count);
    for (let root = 0; root < count; root++) {
      if (done[root] || mark[root]) continue;
      let top = 0;
      stack[top++] = root;
      mark[root] = 1;
      iter[root] = head[root];
      while (top) {
        const v = stack[top - 1];
        let e = iter[v];
        while (e >= 0 && (!live[e] || done[to[e]] || mark[to[e]] === 2)) e = next[e];
        if (e < 0) {
          mark[v] = 2;
          top--;
          continue;
        }
        iter[v] = next[e];
        const w = to[e];
        if (mark[w] === 1) {
          let dropped = false;
          let x = v;
          let edge = e;
          for (;;) {
            if (!checked[edge]) {
              checked[edge] = 1;
              const a = x;
              const b = to[edge];
              if (t3Disjoint(frames[parts[a]], frames[parts[b]], 0.1)) {
                live[edge] = 0;
                indeg[b]--;
                refined++;
                dropped = true;
                if (indeg[b] === 0) push(b);
              }
            }
            if (x === w) break;
            edge = via[x];
            let from = -1;
            for (let s = 0; s < top; s++) if (stack[s] === x) from = s > 0 ? stack[s - 1] : -1;
            if (from < 0) break;
            x = from;
          }
          return dropped ? 1 : 0;
        }
        via[w] = e;
        mark[w] = 1;
        iter[w] = head[w];
        stack[top++] = w;
      }
    }
    return -1;
  };
  while (placed < count) {
    if (size === 0) {
      let broken = 0;
      for (let tries = 0; tries < 64 && size === 0; tries++) {
        const result = breakCycle();
        if (result <= 0) break;
        broken++;
      }
      if (size) continue;
      void broken;
      if (!tested) {
        // before guessing: drop every remaining edge whose two parts do not overlap on screen
        tested = true;
        for (let v = 0; v < count; v++) {
          if (done[v]) continue;
          for (let e = head[v]; e >= 0; e = next[e]) {
            if (!live[e] || checked[e] || done[to[e]]) continue;
            checked[e] = 1;
            if (!t3Disjoint(frames[parts[v]], frames[parts[to[e]]], 0.1)) continue;
            live[e] = 0;
            refined++;
            if (--indeg[to[e]] === 0) push(to[e]);
          }
        }
        if (size) continue;
      }
      let pick = -1;
      for (let v = 0; v < count; v++) if (!done[v] && (pick < 0 || indeg[v] < indeg[pick] || (indeg[v] === indeg[pick] && rank[v] < rank[pick]))) pick = v;
      forced++;
      if (globalThis.__t3forced) globalThis.__t3forced.push(parts[pick]);
      indeg[pick] = 0;
      push(pick);
    }
    const v = pop();
    if (done[v]) continue;
    done[v] = 1;
    out[placed++] = parts[v];
    for (let e = head[v]; e >= 0; e = next[e]) {
      if (!live[e]) continue;
      const w = to[e];
      if (done[w]) continue;
      if (--indeg[w] === 0) push(w);
    }
  }
  if (stats) {
    stats.edges = (stats.edges ?? 0) + edges;
    stats.forced = (stats.forced ?? 0) + forced;
    stats.refined = (stats.refined ?? 0) + refined;
    stats.unseparated = (stats.unseparated ?? 0) + unseparated;
    stats.solved = (stats.solved ?? 0) + solved;
  }
  return out;
}

function t3Keep(values) {
  const n = values.length;
  const tails = [];
  const tailAt = [];
  const back = new Int32Array(n).fill(-1);
  for (let i = 0; i < n; i++) {
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < values[i]) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = values[i];
    tailAt[lo] = i;
    back[i] = lo > 0 ? tailAt[lo - 1] : -1;
  }
  const keep = new Uint8Array(n);
  let k = tails.length ? tailAt[tails.length - 1] : -1;
  while (k >= 0) {
    keep[k] = 1;
    k = back[k];
  }
  return keep;
}

function t3Cams(scene, values) {
  const poses = t3Poses(scene.groups, values);
  const cams = poses.map((pose) => t3Camera(scene.P, pose));
  cams.world = t3Camera(scene.P, null);
  cams.poses = poses;
  return cams;
}

function t3Mount(stage, data, { onHold = null, onFrame = null, follow = null, painter = "svg" } = {}) {
  void painter;
  const layerEls = new Map([...stage.querySelectorAll("svg[data-live]")].map((svg) => [svg.dataset.live, svg]));
  const first = layerEls.values().next().value;
  const viewWidth = first && first.viewBox && first.viewBox.baseVal ? first.viewBox.baseVal.width : 0;
  const unitOf = () => {
    const width = first ? first.getBoundingClientRect().width : 0;
    return viewWidth && width ? Math.round((width / viewWidth) * 100) / 100 : 1;
  };
  let unit = unitOf();
  let scene = t3Prepare(data, { unit });
  const runs = () => scene.runs;
  const count = data.parts.length;
  const nodes = new Array(count);
  const bound = new Array(count);
  const cache = new Array(count);
  const containers = new Map();
  for (const [name, svg] of layerEls) containers.set(name, svg.querySelector(".iso-parts") ?? svg);
  for (const run of scene.runs) {
    const layer = data.layers[run.layer];
    const container = containers.get(layer.name);
    const node = container ? container.querySelector(`[data-p="${run.index}"]`) : null;
    nodes[run.index] = node;
    const map = {};
    if (node) {
      map.move = node;
      node.querySelectorAll("[data-r]").forEach((el) => (map[el.getAttribute("data-r")] = el));
    }
    bound[run.index] = run.roles.map((role) => map[role.name] ?? null);
    cache[run.index] = run.roles.map(() => ({ d: null, q: null, b: null, f: null, w: null, t: null, o: null, cx: null, cy: null }));
  }
  const frames = scene.runs.map((run) => t3Frame(run));
  const values = Object.fromEntries(data.groups.map((g) => [g.name, data.values ? data.values[g.name] ?? 0 : 0]));
  let lastPoses = null;
  let cams = null;
  const orders = scene.layers.map((layer) => Int32Array.from(layer.rest));
  const changes = [];
  const stats = { ms: 0, writes: 0, moved: 0, forced: 0, refined: 0, unseparated: 0, emitted: 0 };
  let writes = 0;
  const write = (index) => {
    const run = scene.runs[index];
    const f = frames[index];
    const els = bound[index];
    const memo = cache[index];
    for (let r = 0; r < run.roles.length; r++) {
      const el = els[r];
      if (!el) continue;
      const role = run.roles[r];
      const c = memo[r];
      const type = role.type;
      if (type === "path" || type === "face" || type === "slot") {
        const d = f.d[r];
        if (c.d !== d) {
          el.setAttribute("d", d);
          c.d = d;
          writes++;
        }
        if (type === "face") {
          const q = f.q[r];
          if (c.q !== q) {
            const band = Math.min(3, Math.floor(q / T3_Q));
            const mix = (q - T3_Q * band) / T3_Q;
            if (c.b !== band) {
              el.setAttribute("data-b", String(band));
              c.b = band;
              writes++;
            }
            if (c.f !== mix) {
              if (mix) el.style.setProperty("--f", String(mix));
              else el.style.removeProperty("--f");
              c.f = mix;
              writes++;
            }
            c.q = q;
          }
          const w = f.w[r];
          if (c.w !== w) {
            if (w < 0) el.style.removeProperty("stroke-width");
            else el.style.strokeWidth = String(w);
            c.w = w;
            writes++;
          }
        } else if (type === "slot") {
          const o = f.o[r];
          if (c.o !== o) {
            el.setAttribute("opacity", String(Math.round(o * 1000) / 1000));
            c.o = o;
            writes++;
          }
        }
      } else if (type === "xform" || type === "self" || type === "plane") {
        const t = f.t[r];
        if (c.t !== t) {
          if (t) el.setAttribute("transform", t);
          else el.removeAttribute("transform");
          c.t = t;
          writes++;
        }
        if (type === "plane") {
          const o = f.o[r];
          if (c.o !== o) {
            el.setAttribute("opacity", String(o));
            c.o = o;
            writes++;
          }
        }
      } else if (type === "dot") {
        const x = Math.round(f.cx[r] * 100) / 100;
        const y = Math.round(f.cy[r] * 100) / 100;
        const o = f.o[r];
        if (c.cx !== x) {
          el.setAttribute("cx", String(x));
          c.cx = x;
          writes++;
        }
        if (c.cy !== y) {
          el.setAttribute("cy", String(y));
          c.cy = y;
          writes++;
        }
        if (c.o !== o) {
          el.setAttribute("fill-opacity", String(o));
          c.o = o;
          writes++;
        }
      }
    }
  };
  const samePose = (a, b) => {
    if (!a || !b) return false;
    for (let i = 0; i < 9; i++) if (a.R[i] !== b.R[i]) return false;
    return a.t[0] === b.t[0] && a.t[1] === b.t[1] && a.t[2] === b.t[2];
  };
  let lastUnit = unit;
  let moved = 0;
  const render = () => {
    const t0 = performance.now();
    writes = 0;
    moved = 0;
    cams = t3Cams(scene, values);
    t3State.detail = detail;
    const poses = cams.poses;
    const fresh = lastUnit !== unit || !lastPoses;
    let emitted = 0;
    for (const run of scene.runs) {
      const g = run.group;
      const changed = fresh || (g >= 0 ? !samePose(poses[g], lastPoses[g]) : false);
      if (!changed) continue;
      t3Emit(run, g >= 0 ? cams[g] : cams.world, frames[run.index]);
      write(run.index);
      emitted++;
    }
    lastPoses = poses;
    lastUnit = unit;
    const orderStats = { forced: 0, refined: 0, unseparated: 0, edges: 0 };
    scene.layers.forEach((layer, index) => {
      const previous = orders[index];
      const order = t3Order(layer, frames, cams, previous, orderStats, scene);
      let same = true;
      for (let j = 0; j < order.length; j++)
        if (order[j] !== previous[j]) {
          same = false;
          break;
        }
      if (same) return;
      const container = containers.get(layer.name);
      const position = new Map();
      previous.forEach((global, at) => position.set(global, at));
      const keep = t3Keep(Array.from(order, (global) => position.get(global)));
      let after = null;
      const shifted = [];
      for (let j = order.length - 1; j >= 0; j--) {
        const node = nodes[order[j]];
        if (!keep[j] && node && container) {
          container.insertBefore(node, after);
          moved++;
          shifted.push(scene.runs[order[j]].name);
        }
        if (node) after = node;
      }
      orders[index] = order;
      if (shifted.length) changes.push({ layer: layer.name, moved: shifted });
    });
    stats.ms = performance.now() - t0;
    stats.writes = writes;
    stats.moved = moved;
    stats.forced = orderStats.forced;
    stats.refined = orderStats.refined;
    stats.unseparated = orderStats.unseparated;
    stats.emitted = emitted;
    t3State.detail = 1;
    if (onFrame) onFrame(controller);
    return { ...stats };
  };
  let detail = 1;
  const set = (next, options) => {
    if (options && options.detail !== undefined) {
      const value = Math.max(0, Math.min(1, options.detail));
      if (value !== detail) {
        detail = value;
        lastPoses = null;
      }
    }
    if (typeof next === "number") {
      const g = data.groups.find((group) => group.kind === "turn");
      if (g) values[g.name] = next;
    } else if (next) for (const [name, value] of Object.entries(next)) values[name] = value;
    if (follow) Object.assign(values, follow({ ...values }));
    return render();
  };
  let unwrap = new Map();
  const angleAt = (clientX, clientY, z = 0, groupName) => {
    const svg = first;
    const box = svg.getBoundingClientRect();
    const vb = svg.viewBox.baseVal;
    const x = vb.x + ((clientX - box.left) / box.width) * vb.width;
    const y = vb.y + ((clientY - box.top) / box.height) * vb.height;
    const c = t3Camera(scene.P, null);
    const p = (x - c.ox) / c.k;
    const q = (y - c.oy + z * c.ce * c.k) / (c.se * c.k);
    const wx = p * c.sa + q * c.ca;
    const wy = -p * c.ca + q * c.sa;
    const group = data.groups.find((g) => g.name === groupName) ?? data.groups.find((g) => g.kind === "turn");
    const pivot = group ? group.origin : [0, 0, 0];
    const raw = (Math.atan2(wy - pivot[1], wx - pivot[0]) * 180) / Math.PI;
    const key = group ? group.name : "";
    const last = unwrap.get(key);
    let angle = raw;
    if (last !== undefined) angle = last + ((((raw - last) % 360) + 540) % 360) - 180;
    unwrap.set(key, angle);
    return angle;
  };
  const observer = typeof ResizeObserver === "function" && first
    ? new ResizeObserver(() => {
        const next = unitOf();
        if (Math.abs(next - unit) < 0.05) return;
        unit = next;
        scene = t3Prepare(data, { unit });
        render();
      })
    : null;
  if (observer) observer.observe(first);
  if (follow) Object.assign(values, follow({ ...values }));
  const controller = {
    set,
    render,
    angleAt,
    get values() {
      return { ...values };
    },
    cover: (names, options) => t3Cover(controller, names, options),
    order: (name) => {
      const index = name === undefined ? 0 : scene.layers.findIndex((layer) => layer.name === name);
      return index < 0 ? [] : Array.from(orders[index], (global) => scene.runs[global].name);
    },
    orderIndex: (name) => {
      const index = name === undefined ? 0 : scene.layers.findIndex((layer) => layer.name === name);
      return index < 0 ? null : orders[index];
    },
    events: () => changes.splice(0, changes.length),
    stats: () => ({ ...stats }),
    frames: () => frames,
    cams: () => cams,
    scene: () => scene,
    pose: (name) => t3PoseOf(scene, cams, name),
    detach: (name) => {
      const index = scene.groups.findIndex((g) => g.name === name);
      const pose = t3PoseOf(scene, cams, name);
      const o = scene.groups[index].origin;
      return { world: true, R: pose.R, t: [pose.t[0] - o[0], pose.t[1] - o[1], pose.t[2] - o[2]] };
    },
    anchor: (name, point, direction) => t3Anchor(scene, cams, name, point, direction),
    destroy: () => {
      if (observer) observer.disconnect();
      if (typeof window !== "undefined" && window.__isoTurn && window.__isoTurn.controller === controller) delete window.__isoTurn;
    },
  };
  const hold = () => {
    if (onHold) onHold();
  };
  if (typeof window !== "undefined") {
    window.__isoTurn = {
      controller,
      set(next) {
        hold();
        return set(next);
      },
      get() {
        hold();
        return { ...values };
      },
      order(name) {
        hold();
        return controller.order(name);
      },
      events() {
        hold();
        return controller.events();
      },
      stats() {
        hold();
        return controller.stats();
      },
      layers() {
        hold();
        return scene.layers.map((layer) => layer.name);
      },
    };
  }
  render();
  return controller;
}

function t3Enclose(points, edges) {
  const hull = t3Hull(points);
  const n = hull.length;
  if (n < 3) return [];
  let area = 0;
  for (let i = 0; i < n; i++) area += hull[i][0] * hull[(i + 1) % n][1] - hull[(i + 1) % n][0] * hull[i][1];
  const sign = area >= 0 ? 1 : -1;
  let lines = [];
  for (let i = 0; i < n; i++) {
    const p = hull[i];
    const q = hull[(i + 1) % n];
    const dx = q[0] - p[0];
    const dy = q[1] - p[1];
    const l = Math.hypot(dx, dy);
    if (l < 1e-9) continue;
    const nx = (sign * dy) / l;
    const ny = (-sign * dx) / l;
    lines.push([nx, ny, -(nx * p[0] + ny * p[1])]);
  }
  const meet = (A, B) => {
    const det = A[0] * B[1] - A[1] * B[0];
    if (Math.abs(det) < 1e-12) return null;
    return [(-A[2] * B[1] + B[2] * A[1]) / det, (-A[0] * B[2] + B[0] * A[2]) / det];
  };
  while (lines.length > edges) {
    let best = -1;
    let cost = Infinity;
    const m = lines.length;
    for (let i = 0; i < m; i++) {
      const prev = lines[(i - 1 + m) % m];
      const self = lines[i];
      const next = lines[(i + 1) % m];
      const turn = prev[0] * next[1] - prev[1] * next[0];
      if (sign * turn <= 1e-9) continue;
      const apex = meet(prev, next);
      const a = meet(prev, self);
      const b = meet(self, next);
      if (!apex || !a || !b) continue;
      const added = Math.abs((a[0] - apex[0]) * (b[1] - apex[1]) - (a[1] - apex[1]) * (b[0] - apex[0])) / 2;
      if (added < cost) {
        cost = added;
        best = i;
      }
    }
    if (best < 0) break;
    lines.splice(best, 1);
  }
  return lines;
}

function t3Cover(controller, names, { polygons = 6, edges = 10, pad = 0.3, layers = null } = {}) {
  const uCoverEdge = new Float32Array(polygons * edges * 3);
  const uCoverCount = new Float32Array(polygons);
  const scene = controller.scene();
  const frames = controller.frames();
  const sets = Array.isArray(names) ? (names.length && Array.isArray(names[0]) ? names : [names]) : [[names]];
  const candidates = [];
  const taken = new Set();
  for (const list of sets) {
    const targets = scene.runs.filter((run) => list.includes(run.name));
    if (!targets.length) continue;
    const box = [Infinity, Infinity, -Infinity, -Infinity];
    for (const run of targets) {
      const b = frames[run.index].box;
      box[0] = Math.min(box[0], b[0]);
      box[1] = Math.min(box[1], b[1]);
      box[2] = Math.max(box[2], b[2]);
      box[3] = Math.max(box[3], b[3]);
    }
    const home = targets[0].layer;
    scene.layers.forEach((layer, index) => {
      const order = controller.orderIndex(layer.name);
      if (!order) return;
      let from = 0;
      if (index === home) {
        for (let at = 0; at < order.length; at++) if (targets.some((run) => run.index === order[at])) from = at + 1;
      } else if (!(layers && layers.includes(layer.name)) || index < home) return;
      for (let at = from; at < order.length; at++) {
        const run = scene.runs[order[at]];
        if (list.includes(run.name) || taken.has(run.index)) continue;
        const f = frames[run.index];
        const b = f.box;
        if (!(b[0] < box[2] + pad && box[0] < b[2] + pad && b[1] < box[3] + pad && box[1] < b[3] + pad)) continue;
        if (!targets.some((target) => !t3Disjoint(frames[target.index], f, -pad))) continue;
        taken.add(run.index);
        const share = (Math.min(b[2], box[2]) - Math.max(b[0], box[0])) * (Math.min(b[3], box[3]) - Math.max(b[1], box[1]));
        candidates.push({ run, f, share });
      }
    });
  }
  candidates.sort((a, b) => b.share - a.share);
  const parts = [];
  let slot = 0;
  for (const { run, f } of candidates) {
    if (slot >= polygons) break;
    const points = [];
    if (f.quadN) for (const [buf, count] of f.quadList) for (let i = 0; i < count; i++) points.push([buf[2 * i], buf[2 * i + 1]]);
    else for (let i = 0; i < f.hullN; i++) points.push([f.hull[2 * i], f.hull[2 * i + 1]]);
    const lines = t3Enclose(points, edges);
    if (!lines.length) continue;
    lines.forEach((line, e) => {
      const at = (slot * edges + e) * 3;
      uCoverEdge[at] = line[0];
      uCoverEdge[at + 1] = line[1];
      uCoverEdge[at + 2] = line[2] - pad;
    });
    uCoverCount[slot] = lines.length;
    parts.push(run.name);
    slot++;
  }
  return { uCoverEdge, uCoverCount, dropped: Math.max(0, candidates.length - slot), parts };
}

function t3PoseOf(scene, cams, name) {
  const index = scene.groups.findIndex((g) => g.name === name);
  const cam = index >= 0 && cams ? cams[index] : null;
  return { R: cam ? Array.from(cam.R) : Array.from(T3_EYE), t: cam ? [cam.t[0], cam.t[1], cam.t[2]] : [0, 0, 0] };
}

function t3Anchor(scene, cams, name, point, direction) {
  const index = name === null || name === undefined ? -1 : scene.groups.findIndex((g) => g.name === name);
  const cam = index >= 0 ? cams[index] : cams.world;
  const o = index >= 0 ? scene.groups[index].origin : [0, 0, 0];
  const R = cam.R;
  const q = [point[0] - o[0], point[1] - o[1], point[2] - o[2]];
  const world = [R[0] * q[0] + R[1] * q[1] + R[2] * q[2] + cam.t[0], R[3] * q[0] + R[4] * q[1] + R[5] * q[2] + cam.t[1], R[6] * q[0] + R[7] * q[1] + R[8] * q[2] + cam.t[2]];
  const w = cams.world;
  const screen = [w.ox + w.m[0] * world[0] + w.m[1] * world[1] + w.m[2] * world[2], w.oy + w.m[3] * world[0] + w.m[4] * world[1] + w.m[5] * world[2]];
  const out = { world, screen };
  if (direction) out.direction = [R[0] * direction[0] + R[1] * direction[1] + R[2] * direction[2], R[3] * direction[0] + R[4] * direction[1] + R[5] * direction[2], R[6] * direction[0] + R[7] * direction[1] + R[8] * direction[2]];
  return out;
}

function t3FloorOf(scene, name, R = T3_EYE) {
  const index = scene.groups.findIndex((g) => g.name === name);
  let low = Infinity;
  for (const run of scene.runs) {
    if (run.group !== index) continue;
    const c = run.cloud;
    for (let i = 0; i < c.length; i += 3) {
      const z = R[6] * c[i] + R[7] * c[i + 1] + R[8] * c[i + 2];
      if (z < low) low = z;
    }
  }
  return low;
}

function t3Compose(A, B) {
  return Array.from(t3Mul(A, B));
}

function t3PoseUniforms(controller, group, prefix = "uGroup") {
  const scene = controller.scene();
  const index = scene.groups.findIndex((g) => g.name === group);
  const cams = controller.cams();
  const cam = index >= 0 && cams ? cams[index] : null;
  const R = cam ? cam.R : T3_EYE;
  const t = cam ? cam.t : [0, 0, 0];
  const o = index >= 0 ? scene.groups[index].origin : [0, 0, 0];
  const T = [t[0] - (R[0] * o[0] + R[1] * o[1] + R[2] * o[2]), t[1] - (R[3] * o[0] + R[4] * o[1] + R[5] * o[2]), t[2] - (R[6] * o[0] + R[7] * o[1] + R[8] * o[2])];
  return { [`${prefix}X`]: [R[0], R[3], R[6]], [`${prefix}Y`]: [R[1], R[4], R[7]], [`${prefix}Z`]: [R[2], R[5], R[8]], [`${prefix}T`]: T };
}

const T3_MAT_KEYS = ["paper", "face", "top", "shade-0", "shade-1", "shade-2", "shade-3", "lit-top", "lit-shade", "hi", "mid", "lo", "faint", "dot", "lit"];
const T3_MAT_TUBE = ["body", "shine", "shade", "edge"];

const T3_MATERIALS = {
  uhpc: {
    light: ["#b6b7b2","#cbcac3","#e3e0d8","#8e908f","#a3a4a1","#b6b7b2","#cbcac3","#efebe1","#c4c3bd","#2b2f33","#6a6d6e","#949694","#adadaa","#33373b","#000000","#b2b2ae","#ece8df","#7c7e7e","#2b2f33"],
    dark: ["#2c2e30","#343738","#3d4142","#1f2122","#252829","#2c2e30","#343738","#494d4f","#333637","#d0d4d8","#717576","#494d4f","#333638","#d8dce0","#ffffff","#303335","#5b6061","#1a1c1e","#d0d4d8"],
  },
  bench: {
    light: ["#f7f0e4","#fef7eb","#fffcf2","#dcd4c8","#e7dfd2","#f1e9dd","#f9f2e6","#fffcf2","#f2ebdf","#5d5a56","#a39b90","#ccc4b7","#e5ddd0","#6d6a66","#000000","#f2ebdf","#fffcf2","#d2cabc","#5d5a56"],
    dark: ["#d2cabd","#ddd4c8","#efe8dc","#908980","#a9a298","#c0b9ad","#d6cec1","#f9f2e6","#ccc4b8","#3b3936","#6f6a62","#999187","#b7b0a5","#2a2826","#ffffff","#ccc4b8","#f5eee2","#908980","#3b3936"],
  },
  concrete: {
    light: ["#989894","#aaa8a2","#bebab3","#767777","#888886","#989894","#aaa8a2","#c7c3bb","#a4a29d","#2b2f33","#595b5b","#7b7c7b","#90908d","#33373b","#000000","#949491","#c5c0b9","#676969","#2b2f33"],
    dark: ["#242628","#2b2e2f","#333637","#1a1b1c","#1f2122","#242628","#2b2e2f","#3d4042","#2a2d2e","#d0d4d8","#5e6162","#3d4042","#2a2d2f","#d8dce0","#ffffff","#282b2c","#4c4f50","#161718","#d0d4d8"],
  },
  timber: {
    light: ["#af7f49","#be8e5b","#c89b6b","#86592b","#9c6c39","#af7f49","#be8e5b","#cea274","#b98954","#4b3920","#6f4722","#8d5f31","#a17040","#4a381f","#2a1d0c","#aa7742","#ca9d6e","#764c25","#4b3920"],
    dark: ["#342412","#3e2b16","#4b331a","#24180c","#2c1e0f","#342412","#3e2b16","#583d20","#422d16","#e6d2a3","#734f2b","#4e351b","#3a2714","#e6d2a3","#fff3d6","#3e2a15","#74512d","#1f150a","#e6d2a3"],
  },
  solar: {
    light: ["#232a37","#29313f","#313a4a","#181e26","#1d242e","#232a37","#29313f","#384354","#272f3b","#0f1113","#0f1319","#141820","#191e27","#b0b5ba","#000000","#1f2631","#394353","#13171e","#0f1113"],
    dark: ["#0f1319","#12161d","#161b23","#0b0e12","#0d1016","#0f1319","#12161d","#1a202b","#11151c","#a9b0b7","#303847","#1e242f","#161b23","#b8bec4","#ffffff","#10141a","#1e242f","#090b0f","#a9b0b7"],
  },
  render: {
    light: ["#fffef9","#ffffff","#ffffff","#e4e1da","#f0ece6","#faf7f1","#fffffc","#ffffff","#fcf9f3","#5d5a56","#a9a49d","#d4cfc8","#eeeae4","#6d6a66","#000000","#fcf9f3","#ffffff","#dad5ce","#5d5a56"],
    dark: ["#dad5cf","#e5e1da","#f8f6f0","#95918c","#b0aca6","#c8c4bd","#dedad3","#fffffc","#d4cfc9","#3b3936","#74706b","#9f9a94","#bfbab4","#2a2826","#ffffff","#d4cfc9","#fffcf7","#95918c","#3b3936"],
  },
  gold: {
    light: ["#d3bb88", "#e4d2a8", "#f1e5c6", "#a1844f", "#bc9f69", "#d3bb88", "#e4d2a8", "#f8efd8", "#dfcb9c", "#4b3920", "#86693f", "#a98c5b", "#c1a676", "#4a381f", "#2a1d0c", "#cdb07a", "#f3e8cc", "#8e7044", "#4b3920"],
    dark: ["#3f3521", "#4b3f28", "#5a4c31", "#2b2416", "#352c1b", "#3f3521", "#4b3f28", "#6a5a3b", "#4f4329", "#e6d2a3", "#8a7550", "#5e4e33", "#463a26", "#e6d2a3", "#fff3d6", "#4a3e27", "#8c7853", "#251f13", "#e6d2a3"],
  },
  chrome: {
    light: ["#8e959c", "#c3c8cd", "#f7f8f9", "#a2a9b0", "#6f767d", "#454b52", "#cacfd4", "#ffffff", "#bcc2c8", "#202428", "#585e65", "#878d94", "#a9afb5", "#2a2e33", "#000000", "#8b9299", "#fbfcfd", "#3c4248", "#202428"],
    dark: ["#2a2e32", "#4a5056", "#6e757c", "#2e3236", "#24272b", "#1a1d20", "#4a5056", "#848b92", "#3a3f44", "#dfe3e7", "#7c838a", "#4d5359", "#363b40", "#e4e7ea", "#ffffff", "#34393e", "#9aa1a8", "#16191b", "#dfe3e7"],
  },
  steel: {
    light: ["#b8bdc1", "#cdd1d4", "#e5e8ea", "#8f959b", "#a4aaaf", "#b8bdc1", "#cdd1d4", "#f1f3f4", "#c6cacd", "#2b2f33", "#6b7177", "#959ba1", "#aeb3b8", "#33373b", "#000000", "#b3b8bd", "#eef0f2", "#7d8389", "#2b2f33"],
    dark: ["#2c3034", "#34393d", "#3e4348", "#1f2225", "#25292c", "#2c3034", "#34393d", "#4a5056", "#33383c", "#d0d4d8", "#727980", "#4a5056", "#33383d", "#d8dce0", "#ffffff", "#30353a", "#5c6369", "#1a1d20", "#d0d4d8"],
  },
  gunmetal: {
    light: ["#444a51", "#50575e", "#5f666e", "#2f3439", "#393f45", "#444a51", "#50575e", "#6d757d", "#4b5258", "#0f1113", "#1d2125", "#272b30", "#30353a", "#b0b5ba", "#000000", "#3d4349", "#6e757c", "#24282c", "#0f1113"],
    dark: ["#1d2125", "#22272b", "#2a2f34", "#15181b", "#191c20", "#1d2125", "#22272b", "#323840", "#20252a", "#a9b0b7", "#5c636a", "#3a4046", "#2a2f34", "#b8bec4", "#ffffff", "#1f2327", "#3a4046", "#111316", "#a9b0b7"],
  },
  rubber: {
    light: ["#2a2b2e", "#34363a", "#46484d", "#1b1c1e", "#222326", "#2a2b2e", "#34363a", "#55575c", "#2f3134", "#070708", "#111214", "#18191b", "#1f2023", "#6a6c70", "#000000", "#27282b", "#5b5d62", "#121314", "#050506"],
    dark: ["#121213", "#161618", "#1c1c1f", "#0c0c0d", "#0f0f10", "#121213", "#161618", "#232327", "#141416", "#8c8e92", "#4a4c50", "#2c2d30", "#1f2023", "#9a9ca0", "#ffffff", "#131315", "#2b2c30", "#0a0a0b", "#8c8e92"],
  },
  brass: {
    light: ["#bd9646", "#d2ad5b", "#e6c87e", "#8a6a2c", "#a47f38", "#bd9646", "#d2ad5b", "#f0d796", "#c8a252", "#3f2e0e", "#765a24", "#9a7a3c", "#b08c46", "#3a2a0c", "#1f1606", "#b8913f", "#efd795", "#7d5f26", "#3f2e0e"],
    dark: ["#3d3017", "#49391c", "#574523", "#2a210f", "#332813", "#3d3017", "#49391c", "#66522b", "#45371b", "#e9cf8a", "#8e7438", "#5e4c25", "#44371c", "#e9cf8a", "#fff0c8", "#433419", "#8a6f36", "#21190b", "#e9cf8a"],
  },
  copper: {
    light: ["#b3633e", "#c9784f", "#df9670", "#7c4128", "#9a5132", "#b3633e", "#c9784f", "#eaa985", "#be6d46", "#3a1a0c", "#6e3820", "#925037", "#a65d3f", "#3a1a0c", "#1c0b04", "#ad5f3b", "#f0b896", "#6e3720", "#3a1a0c"],
    dark: ["#3d1f13", "#492617", "#582e1c", "#2a160d", "#331a10", "#3d1f13", "#492617", "#673722", "#432215", "#eaa985", "#8f5236", "#5f3624", "#45271a", "#eaa985", "#ffe0cc", "#42221a", "#8a4c31", "#1f0f08", "#eaa985"],
  },
  glass: {
    light: ["#e3eff2", "#eef7f9", "#f7fcfd", "#b9d2d8", "#c8dde2", "#d6e7eb", "#e3eff2", "#ffffff", "#e0eef1", "#1f4954", "#5f8e99", "#97bcc5", "#c3dbe0", "#2a5b66", "#000000", "#d3e6ea", "#ffffff", "#9fbfc7", "#1f4954"],
    dark: ["#0a1519", "#0e1c21", "#1a3640", "#08161b", "#0c1f25", "#112a32", "#17363f", "#2b5a66", "#1b4652", "#9ad7e3", "#4f8b97", "#2a5560", "#173a43", "#c8f0f8", "#ffffff", "#0e2026", "#2b5a66", "#071216", "#9ad7e3"],
  },
  pcb: {
    light: ["#cfe6d5", "#dcefe0", "#e9f6ec", "#9cc7a6", "#acd3b5", "#bddcc4", "#cfe6d5", "#f2fbf4", "#d6ecdb", "#17432a", "#4a8a5d", "#86b994", "#b5d8bd", "#7a6420", "#000000", "#c3e0ca", "#f2fbf4", "#8fbf9b", "#17432a"],
    dark: ["#0c1d12", "#0f2618", "#1b4a2a", "#0a1a0f", "#0d2415", "#12301c", "#173c23", "#2c6a3c", "#1e5230", "#8fe0a5", "#3f8f56", "#2a5c38", "#1a3d25", "#e8d17a", "#ffffff", "#0f2618", "#2c6a3c", "#071209", "#8fe0a5"],
  },
  sensor: {
    light: ["#e4dcf2", "#efe9f8", "#f7f3fc", "#c2b2e0", "#cfc1e8", "#dacfee", "#e4dcf2", "#ffffff", "#e8e1f5", "#3b2366", "#7458a8", "#a893cf", "#cdbfe6", "#3b2366", "#000000", "#dcd2ee", "#ffffff", "#ad9ad1", "#3b2366"],
    dark: ["#170d22", "#1e122d", "#3d2560", "#140b1e", "#1c1029", "#251537", "#2f1b46", "#5a3a8c", "#43296b", "#d2b8ff", "#8a68c4", "#553d80", "#33244f", "#f0e0ff", "#ffffff", "#1e122d", "#5a3a8c", "#0d0614", "#d2b8ff"],
  },
  signal: {
    light: ["#e45a52", "#ec7067", "#f48a80", "#b8352f", "#c9423b", "#d84d46", "#e45a52", "#ff9d94", "#ec7067", "#5e0f0c", "#9e2a25", "#c4524b", "#e08a83", "#5e0f0c", "#000000", "#d84d46", "#ff9d94", "#a3302a", "#5e0f0c"],
    dark: ["#3a0a0c", "#4a0d10", "#7a1a1c", "#2e0709", "#3c0a0c", "#4d0e11", "#5e1316", "#a3282b", "#7a1a1d", "#ff9a96", "#c2484a", "#7a2224", "#4d1214", "#ffd0cc", "#ffffff", "#4a0d10", "#a3282b", "#240405", "#ff9a96"],
  },
  coffee: {
    light: ["#ad784e", "#b47d51", "#b98154", "#936541", "#9d6d46", "#a7734b", "#af7a4f", "#b98154", "#a8754c", "#3b2415", "#65432a", "#855b3a", "#9b6b45", "#442b1a", "#1e0f07", "#a8754c", "#b98154", "#8a5e3d", "#3b2415"],
    dark: ["#765033", "#7d5537", "#8b5f3d", "#4d3320", "#5c3e27", "#6b482e", "#795234", "#926540", "#724d31", "#24160d", "#3c2618", "#523622", "#65442b", "#1e110a", "#9a6a44", "#724d31", "#90633f", "#4d3320", "#24160d"],
  },
  bean: {
    light: ["#66442f", "#6a4731", "#6e4a33", "#543827", "#5b3d2a", "#61412d", "#674530", "#6e4a33", "#62422d", "#1c110c", "#352318", "#4a3122", "#593c29", "#21150e", "#0d0705", "#62422d", "#6e4a33", "#4e3424", "#1c110c"],
    dark: ["#422c1e", "#472f20", "#503524", "#281a12", "#312116", "#3b271a", "#442d1f", "#553927", "#3f2a1d", "#110b07", "#1e130d", "#2b1c13", "#372419", "#0e0906", "#5a3c29", "#3f2a1d", "#533726", "#281a12", "#110b07"],
  },
  milk: {
    light: ["#eee4d5", "#f4eadb", "#f8efe0", "#d7ccbd", "#e0d5c6", "#e8decf", "#f0e6d7", "#f8efe0", "#eae0d0", "#7c695a", "#ab9c8d", "#cabdae", "#ded3c4", "#867565", "#4a3424", "#eae0d0", "#f8efe0", "#cfc3b3", "#7c695a"],
    dark: ["#bdaf9b", "#c6b8a3", "#d5c7b2", "#8d7e6d", "#9f907e", "#b0a28f", "#c0b29e", "#ded0ba", "#b9aa97", "#564739", "#766758", "#938473", "#a99b88", "#4d3d30", "#e6d8c2", "#b9aa97", "#daccb7", "#8d7e6d", "#564739"],
  },
  smoke: {
    light: ["#8f969c", "#959da3", "#9aa2a8", "#767d82", "#80878c", "#899095", "#91989e", "#9aa2a8", "#8a9197", "#272a2c", "#4c5054", "#696f73", "#7e858a", "#2e3134", "#0f1113", "#8a9197", "#9aa2a8", "#6e7478", "#272a2c"],
    dark: ["#4f565b", "#555c61", "#60686e", "#303437", "#3b4144", "#474d51", "#51585d", "#666f74", "#4c5357", "#121416", "#232629", "#34383b", "#42484c", "#0e1011", "#6c757b", "#4c5357", "#646c72", "#303437", "#121416"],
  },
  porcelain: {
    light: ["#f4f3f1", "#fbfaf8", "#ffffff", "#d9d7d3", "#e4e2de", "#eeece9", "#f6f5f3", "#ffffff", "#efeeeb", "#5d5a56", "#a19d98", "#c9c6c1", "#e2e0dc", "#6d6a66", "#000000", "#efeeeb", "#ffffff", "#cfccc7", "#5d5a56"],
    dark: ["#cfccc8", "#dad7d3", "#ecebe8", "#8e8b87", "#a7a4a0", "#bebbb7", "#d3d0cc", "#f6f5f3", "#c9c6c2", "#3b3936", "#6e6b67", "#97938f", "#b5b2ae", "#2a2826", "#ffffff", "#c9c6c2", "#f2f1ef", "#8e8b87", "#3b3936"],
  },
  lavender: {
    light: ["#d9d4e6", "#e3dfee", "#eeebf5", "#a59cc0", "#b5adcc", "#c5bed8", "#d4cee3", "#f4f1fa", "#ddd8eb", "#3b3550", "#7d7596", "#aaa3c2", "#cbc6dc", "#4a4360", "#000000", "#ccc6dc", "#f1eef8", "#a199bd", "#3b3550"],
    dark: ["#8a83a0", "#9690ac", "#c3bdd6", "#5b5470", "#6c6582", "#7e7795", "#9089a8", "#d6d0e6", "#a8a1bf", "#2c2740", "#4f4866", "#6f6888", "#7e7795", "#ffffff", "#ffffff", "#8a83a0", "#c3bdd6", "#4a4360", "#2c2740"],
  },
  knit: {
    light: ["#cfccd6", "#dad7e0", "#e6e4eb", "#a29eae", "#b2aebd", "#c1bdcb", "#cfccd8", "#ece9f0", "#d4d1dc", "#4a4656", "#8b8798", "#b1adbd", "#cac6d3", "#5a5666", "#000000", "#c6c2cf", "#e6e4eb", "#a29eae", "#4a4656"],
    dark: ["#7d7988", "#888494", "#aeaabb", "#55515f", "#64606f", "#736f7f", "#827e8f", "#c1bdcd", "#8f8b9c", "#2e2b38", "#4a4656", "#5d5969", "#6c6878", "#ffffff", "#ffffff", "#7d7988", "#aeaabb", "#4a4656", "#2e2b38"],
  },
};

function t3MaterialCss() {
  const rules = [];
  const block = (values) => T3_MAT_KEYS.map((key, i) => `--anatomy-${key}:${values[i]}`).concat(T3_MAT_TUBE.map((key, i) => `--mat-${key}:${values[T3_MAT_KEYS.length + i]}`)).join(";");
  for (const [name, { light, dark }] of Object.entries(T3_MATERIALS)) {
    rules.push(`[data-mat="${name}"]{${block(dark)}}`);
    rules.push(`.iso[data-theme="light"] [data-mat="${name}"]{${block(light)}}`);
    rules.push(`.iso[data-theme="dark"] [data-mat="${name}"]{${block(dark)}}`);
  }
  rules.push("[data-mat] .tb-body{fill:var(--mat-body)}");
  rules.push("[data-mat] .tb-shine{fill:var(--mat-shine)}");
  rules.push("[data-mat] .tb-shade{fill:var(--mat-shade)}");
  rules.push("[data-mat] .tb-edge{stroke:var(--mat-edge)}");
  return rules.join("\n");
}

function t3Css() {
  const rules = [];
  const ramp = "--tn-0:var(--anatomy-shade-0);--tn-1:var(--anatomy-shade-1);--tn-2:var(--anatomy-shade-2);--tn-3:var(--anatomy-shade-3);--tn-4:var(--anatomy-top)";
  rules.push(`.iso-live{${ramp}}`);
  rules.push(`.iso-live [data-mat]{${ramp}}`);
  rules.push(".iso-live [data-lit]{--tn-0:var(--anatomy-lit-shade);--tn-1:var(--anatomy-lit-shade);--tn-2:var(--anatomy-lit-shade);--tn-3:var(--anatomy-lit-shade);--tn-4:var(--anatomy-lit-top)}");
  const colour = "color-mix(in srgb,var(--ta) calc(100% - var(--f,0) * 100%),var(--tb))";
  rules.push(`.iso-tn{stroke-width:.4;stroke-linejoin:round;--ta:var(--tn-0);--tb:var(--tn-1);fill:${colour};stroke:${colour}}`);
  for (let i = 1; i < 4; i++) rules.push(`.iso-tn[data-b="${i}"]{--ta:var(--tn-${i});--tb:var(--tn-${i + 1})}`);
  rules.push(t3MaterialCss());
  for (const hue of ["red", "green", "blue"]) rules.push(`.tb[data-hue="${hue}"]{--tb-ink:var(--anatomy-${hue})}`);
  rules.push(".tb[data-hue] .tb-body{fill:color-mix(in srgb,var(--tb-ink) 54%,var(--anatomy-shade-2))}");
  rules.push(".tb[data-hue] .tb-shine{fill:color-mix(in srgb,var(--tb-ink) 16%,var(--anatomy-top))}");
  rules.push(".tb[data-hue] .tb-shade{fill:color-mix(in srgb,var(--tb-ink) 30%,var(--anatomy-hi))}");
  rules.push(".tb[data-hue] .tb-edge{stroke:color-mix(in srgb,var(--tb-ink) 38%,var(--anatomy-hi))}");
  rules.push(".tb[data-hue][data-mat] .tb-body{fill:color-mix(in srgb,var(--tb-ink) 62%,var(--mat-body))}");
  rules.push(".tb[data-hue][data-mat] .tb-shine{fill:color-mix(in srgb,var(--tb-ink) 22%,var(--mat-shine))}");
  rules.push(".tb[data-hue][data-mat] .tb-shade{fill:color-mix(in srgb,var(--tb-ink) 46%,var(--mat-shade))}");
  rules.push(".tb[data-hue][data-mat] .tb-edge{stroke:color-mix(in srgb,var(--tb-ink) 30%,var(--mat-edge))}");
  rules.push(".iso-turn{position:relative}");
  rules.push(".iso-turn>.iso-layer{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}");
  return rules.join("\n");
}

const TURN = { materials: Object.keys(T3_MATERIALS), materialCss: t3MaterialCss, rotation: (axis, degrees) => Array.from(t3Rot(axis, degrees)), quat: (q) => Array.from(t3Quat(q)), compose: t3Compose, floorOf: t3FloorOf, anchor: t3Anchor, camera: t3Camera, poses: t3PosesMap, prepare: t3Prepare, emit: t3Emit, order: t3Order, mount: t3Mount, cover: t3Cover, poseUniforms: t3PoseUniforms, css: t3Css, frame: t3Frame, cams: t3Cams, gjk: t3Gjk, hintsOf: (ri, ci, rj, cj, world) => Object.assign([...ri.axes.map((axis) => [axis, ci]), ...rj.axes.map((axis) => [axis, cj]), [[0, 0, 1], world]], { centroids: [ri.centroid, rj.centroid] }), disjoint: t3Disjoint, levels: T3_LEVELS, q: T3_Q, exact: (on) => { t3State.exact = Boolean(on); } };
const TURN_CSS = t3Css();


const EXPLODE = DATA.explode;
function explodeValues(apart, stretch = 0.55) {
  const out = {};
  for (const { name, travel, delay } of EXPLODE) {
    const t = Math.max(0, Math.min(1, (apart - delay * stretch) / (1 - stretch)));
    out[name] = travel * t * t * (3 - 2 * t);
  }
  return out;
}
const mat3 = (a, b) => {
  const o = new Array(9);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) o[r * 3 + c] = a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c];
  return o;
};
const rotAbout = (axis, deg) => {
  const [x, y, z] = axis;
  const a = (deg * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  const t = 1 - c;
  return [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c];
};
const M0 = [-1, 0, 0, 0, 0, 1, 0, 1, 0];
const BV = (() => {
  const { R, D, V } = DATA.basis;
  return [R[0], -D[0], V[0], R[1], -D[1], V[1], R[2], -D[2], V[2]];
})();
function orient(yaw, pitch = 0, roll = 0) {
  let M = mat3(rotAbout([0, 1, 0], yaw), M0);
  M = mat3(rotAbout([1, 0, 0], pitch), M);
  M = mat3(rotAbout([0, 0, 1], roll), M);
  return mat3(BV, M);
}

const FILM = {
  fig: "Fig 1",
  title: "ADU 60 · Integrated Modular Home",
  radius: 7600,
  label:
    "The Opus Forma ADU 60 Integrated Modular Home, a 60 square metre two-bedroom home, turning, seen close on the porch where the hinged entry door opens, the precast UHPC frame and the rooftop solar, then taken apart into its raft slab, UHPC columns and beams, UHPC wall panels and glazing, steel roof trusses, sandwich roof and solar, the factory-built bathroom and laundry module, the kitchen module with its UHPC benchtop, and the services, and put back together.",
  bounds: [
    [-3600, 3600],
    [-5000, 5000],
    [-200, 4900],
  ],
};

const FIGURE = {
  title: "ADU 60 · Integrated Modular Home · anatomy",
  start: { yaw: -35, pitch: 24 },
  label:
    "The ADU 60 Integrated Modular Home, built from {parts} solid parts to the IGO drawing set: a 300 mm raft slab with a set-down for the integrated module, ten precast UHPC columns and a 300 mm UHPC beam frame, UHPC wall panels with aluminium glazing and a hinged glazed entry door, steel roof trusses under a 65 mm ribbed sandwich roof with fluted timber-look gables and ten solar panels, a factory-built bathroom and laundry module, a kitchen module with a 40 mm UHPC benchtop, and services: water, power, split-system air conditioning, an instant hot water unit and box gutters with downpipes. Apart, it opens into {assemblies} assemblies.",
  keys: [
    { mark: "raised", label: "Frame: raft slab, precast UHPC columns and beams, steel trusses" },
    { mark: "lit", label: "Envelope: UHPC wall panels, glazing, sandwich roof, gables, solar" },
    { mark: "edge", label: "Modules and services: bathroom module, kitchen with UHPC benchtop, water, power, air" },
  ],
  caption:
    "{parts} convex parts at real millimetre size, re-projected and re-shaded every frame and painted in an order solved from separating planes. It comes apart the way it goes together, in reverse: the solar and roof lift off, the trusses and the ceiling-void services rise, the UHPC beams lift from the columns, the wall panels and glazing slide out, and the factory-built modules open up: the bathroom module's roof and fittings rise and the UHPC benchtop lifts from the kitchen.",
};

const FEATURE_DEFAULTS = { door: 0 };

const FEATURE_KEYS = [{ key: "d", channel: "door", name: "entry door", unit: "", values: [0, 1], ease: 0.35, verb: "swings the entry door open" }];

const clamp01 = (x) => Math.max(0, Math.min(1, x));

function featureValues(s, values) {
  return { ...values, door: -90 * clamp01(s.door) };
}

function featureTravel(a, b) {
  return Math.abs(b.door - a.door) * 1040;
}

// ADU 60 anatomy viewer for the Opus Forma design canvas.
// The kit's turn runtime projects, shades and orders the parts into a detached SVG tree
// (never attached to the page); this file paints that tree onto a <canvas> each frame.
// Inlined by object/build-canvas.mjs, after DATA, SVG, COLORS, the turn runtime,
// the page helpers (orient, explodeValues) and film.mjs (FIGURE, FEATURE_KEYS, featureValues).

const HEX = (h) => {
  const s = h.replace("#", "");
  const f = s.length === 3 ? s.split("").map((c) => c + c).join("") : s.slice(0, 6);
  return [parseInt(f.slice(0, 2), 16), parseInt(f.slice(2, 4), 16), parseInt(f.slice(4, 6), 16)];
};
const RGB = (c) => `rgb(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])})`;
const MIX = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

const PALETTES = new Map();
function palette(mat, lit) {
  const key = `${mat || ""}|${lit ? 1 : 0}`;
  let p = PALETTES.get(key);
  if (p) return p;
  const v = { ...COLORS.base, ...(mat && COLORS.mats[mat] ? COLORS.mats[mat] : {}) };
  const tn = lit
    ? [v["lit-shade"], v["lit-shade"], v["lit-shade"], v["lit-shade"], v["lit-top"]]
    : [v["shade-0"], v["shade-1"], v["shade-2"], v["shade-3"], v.top];
  p = {
    v,
    tn: tn.map(HEX),
    fill: lit ? v.face : v.paper,
    shade: [0, 1, 2, 3].map((i) => (lit ? v["lit-shade"] : v[`shade-${i}`])),
    top: lit ? v["lit-top"] : v.top,
    tone: (t) => v[t] || v.lo,
  };
  PALETTES.set(key, p);
  return p;
}

const MATRIX = /matrix\(([^)]+)\)/;
const TRANSLATE = /translate\(([^)]+)\)/;
function parseTransform(t) {
  if (!t) return null;
  let m = MATRIX.exec(t);
  if (m) {
    const n = m[1].trim().split(/[\s,]+/).map(Number);
    return new DOMMatrix([n[0], n[1], n[2], n[3], n[4], n[5]]);
  }
  m = TRANSLATE.exec(t);
  if (m) {
    const n = m[1].trim().split(/[\s,]+/).map(Number);
    return new DOMMatrix([1, 0, 0, 1, n[0] || 0, n[1] || 0]);
  }
  return null;
}

const NUM = /-?\d*\.?\d+(?:e-?\d+)?/g;
function growBox(box, d) {
  const n = d.match(NUM);
  if (!n) return;
  for (let i = 0; i + 1 < n.length; i += 2) {
    const x = +n[i];
    const y = +n[i + 1];
    if (x < box[0]) box[0] = x;
    if (y < box[1]) box[1] = y;
    if (x > box[2]) box[2] = x;
    if (y > box[3]) box[3] = y;
  }
}

function mount(canvas, options = {}) {
  const opts = { tour: true, background: null, ...options };
  const doc = new DOMParser().parseFromString(`<div>${SVG}</div>`, "text/html");
  const stage = doc.body.firstElementChild;
  const svg = stage.querySelector("svg[data-live]");
  const parts = svg.querySelector(".iso-parts") || svg;
  const ctl = TURN.mount(stage, DATA.turn, {});
  const ctx = canvas.getContext("2d");
  const still = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  const START = FIGURE.start || { yaw: -35, pitch: 12 };
  const target = { yaw: START.yaw, pitch: START.pitch, apart: 0, ...FEATURE_DEFAULTS };
  const drawn = { ...target };
  const EASES = { yaw: 0.22, pitch: 0.22, apart: 0.45 };
  for (const f of FEATURE_KEYS) EASES[f.channel] = f.ease || 0.25;
  const listeners = new Set();
  const view = { cx: 320, cy: 300, h: 600, y1: 420, w: 300, ready: false };
  let touring = opts.tour && !still.matches;
  let tourClock = 0;
  let idle = 0;
  let frame = 0;
  let last = 0;
  let visible = true;
  let drag = null;
  let cssW = 0;
  let cssH = 0;
  let dpr = 1;
  let dirty = true;
  let dead = false;

  const follow = (from, to, dt, seconds) => to + (from - to) * Math.exp(-dt / seconds);
  const emit = () => {
    const s = state();
    for (const fn of listeners) fn(s);
  };
  const state = () => ({ apart: target.apart > 0.5, door: target.door > 0.5, yaw: drawn.yaw, pitch: drawn.pitch });

  function size() {
    const r = canvas.getBoundingClientRect();
    const nextDpr = Math.min(2.5, window.devicePixelRatio || 1);
    if (r.width === cssW && r.height === cssH && nextDpr === dpr) return false;
    cssW = r.width;
    cssH = r.height;
    dpr = nextDpr;
    canvas.width = Math.max(1, Math.round(cssW * dpr));
    canvas.height = Math.max(1, Math.round(cssH * dpr));
    return true;
  }

  function frameView(dt) {
    const box = [Infinity, Infinity, -Infinity, -Infinity];
    for (const g of parts.children) {
      const fill = g.querySelector('[data-r="fill"]');
      const d = fill && fill.getAttribute("d");
      if (d) growBox(box, d);
    }
    if (!isFinite(box[0]) || !cssW || !cssH) return;
    const bw = box[2] - box[0];
    const bh = box[3] - box[1];
    const aspect = cssW / cssH;
    const narrow = cssW < 560;
    const fitW = narrow ? 0.9 : 0.8;
    const fitH = narrow ? 0.7 : 0.74;
    const goal = {
      h: Math.max(bh / fitH, bw / (fitW * aspect), 600 / 2.2),
      cx: box[0] + bw / 2,
      cy: box[1] + bh / 2,
      y1: box[3],
      w: bw,
    };
    for (const key in goal) view[key] = dt && view.ready ? follow(view[key], goal[key], dt, 0.28) : goal[key];
    view.ready = true;
  }

  function paintPath(el, M, P, seamless, alpha) {
    const d = el.getAttribute("d");
    if (!d) return;
    const op = el.getAttribute("opacity");
    const a = alpha * (op === null ? 1 : +op);
    if (a <= 0.001) return;
    const cls = el.getAttribute("class") || "";
    const path = new Path2D();
    path.addPath(new Path2D(d), M);
    ctx.globalAlpha = a;
    const st = el.style;
    if (cls.includes("iso-fill")) {
      ctx.fillStyle = P.fill;
      ctx.fill(path);
    } else if (cls.includes("iso-tn")) {
      const b = Math.min(3, +(el.getAttribute("data-b") || 0));
      const f = +(st.getPropertyValue("--f") || 0);
      const c = RGB(MIX(P.tn[b], P.tn[b + 1], f));
      ctx.fillStyle = c;
      ctx.fill(path);
      ctx.strokeStyle = c;
      ctx.lineWidth = (parseFloat(st.strokeWidth) || 0.4) * dpr;
      ctx.lineJoin = "round";
      ctx.stroke(path);
    } else if (cls.includes("iso-shade") || cls.includes("iso-top")) {
      const c = cls.includes("iso-top") ? P.top : P.shade[+(el.getAttribute("data-shade") || 0)];
      ctx.fillStyle = c;
      ctx.fill(path);
      if (seamless) {
        ctx.strokeStyle = c;
        ctx.lineWidth = 0.4 * dpr;
        ctx.lineJoin = "round";
        ctx.stroke(path);
      }
    } else if (cls.includes("iso-line")) {
      ctx.strokeStyle = P.tone(el.getAttribute("data-tone") || "lo");
      ctx.lineWidth = (parseFloat(st.strokeWidth) || COLORS.weight) * dpr;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (el.hasAttribute("data-dotted")) {
        ctx.setLineDash([0.01 * dpr, 3.5 * dpr]);
        ctx.lineWidth = dpr;
      } else if (el.hasAttribute("data-dashed")) ctx.setLineDash([3 * dpr, 3 * dpr]);
      ctx.stroke(path);
      ctx.setLineDash([]);
    } else if (st.fill) {
      ctx.fillStyle = st.fill;
      ctx.fill(path, st.fillRule === "evenodd" || /evenodd/.test(el.getAttribute("style") || "") ? "evenodd" : "nonzero");
    }
  }

  function paintText(el, M, P, alpha) {
    const own = parseTransform(el.getAttribute("transform"));
    const T = own ? M.multiply(own) : M;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.setTransform(T.a, T.b, T.c, T.d, T.e, T.f);
    const size = +(el.getAttribute("font-size") || 12);
    const weight = el.getAttribute("font-weight") || "400";
    ctx.font = `${weight} ${size}px Helvetica, Arial, sans-serif`;
    ctx.textAlign = el.getAttribute("text-anchor") === "middle" ? "center" : "left";
    ctx.fillStyle = P.tone(el.getAttribute("data-tone") || "mid");
    ctx.fillText(el.textContent, +(el.getAttribute("x") || 0), +(el.getAttribute("y") || 0));
    ctx.restore();
  }

  function paintGroup(group, M, P, seamless, alpha) {
    for (const el of group.children) {
      const tag = el.tagName.toLowerCase();
      if (tag === "path") paintPath(el, M, P, seamless, alpha);
      else if (tag === "g") {
        const op = el.getAttribute("opacity");
        const a = alpha * (op === null ? 1 : +op);
        if (a <= 0.001) continue;
        const own = parseTransform(el.getAttribute("transform"));
        paintGroup(el, own ? M.multiply(own) : M, P, seamless, a);
      } else if (tag === "text") paintText(el, M, P, alpha);
    }
  }

  function draw() {
    size();
    if (!cssW || !cssH) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (opts.background) {
      ctx.fillStyle = opts.background;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    const s = (cssH / view.h) * dpr;
    const M = new DOMMatrix([s, 0, 0, s, (cssW * dpr) / 2 - view.cx * s, (cssH * dpr) / 2 - view.cy * s]);
    // Halo under the house: a soft ellipse, as the figure page draws it.
    const hx = view.cx;
    const hy = view.y1 + 10 * (view.h / 600) + 4;
    const rx = view.w * 0.36;
    const ry = view.w * 0.05 + 3;
    ctx.save();
    ctx.setTransform(M.a * rx, 0, 0, M.d * ry, M.e + hx * M.a, M.f + hy * M.d);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    const halo = HEX(COLORS.base.halo);
    g.addColorStop(0, `rgba(${halo[0]},${halo[1]},${halo[2]},${COLORS.haloOpacity})`);
    g.addColorStop(0.55, `rgba(${halo[0]},${halo[1]},${halo[2]},${COLORS.haloOpacity * 0.55})`);
    g.addColorStop(1, `rgba(${halo[0]},${halo[1]},${halo[2]},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    for (const part of parts.children) {
      const P = palette(part.getAttribute("data-mat"), part.hasAttribute("data-lit"));
      paintGroup(part, M, P, part.hasAttribute("data-seamless"), 1);
    }
    ctx.globalAlpha = 1;
    if (opts.readout !== false) {
      const text =
        drawn.apart > 0.02
          ? `apart ${Math.round(drawn.apart * 100)}% · ${DATA.parts} parts`
          : `${DATA.parts} parts${drawn.door > 0.02 ? ` · door ${Math.round(drawn.door * 100)}% open` : ""}`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = "10.5px 'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace";
      ctx.textAlign = "right";
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = "rgba(34,30,26,.72)";
      const inset = cssW < 560 ? 26 : 38;
      ctx.fillText(`${text} · ${(((drawn.yaw % 360) + 360) % 360).toFixed(0)}°`, cssW - inset, cssH - inset + 4);
    }
  }

  function paint(dt = 0) {
    ctl.set({ root: { R: orient(drawn.yaw, drawn.pitch, 0) }, ...featureValues(drawn, explodeValues(drawn.apart)) });
    frameView(dt);
    draw();
  }

  function hold() {
    touring = false;
    clearTimeout(idle);
    if (!opts.tour || still.matches) return;
    idle = setTimeout(() => {
      if (drag) return hold();
      touring = true;
      tourClock = 0;
      tourFrom = target.yaw;
      run();
    }, 6000);
  }
  let tourFrom = START.yaw;

  function tick(now) {
    if (dead) return;
    const dt = Math.min(0.05, last ? (now - last) / 1e3 : 0.016);
    last = now;
    if (touring) {
      tourClock += dt;
      target.yaw = tourFrom + tourClock * 12;
    }
    for (const key in target) drawn[key] = follow(drawn[key], target[key], dt, (key === "yaw" || key === "pitch") && drag ? 0.06 : EASES[key]);
    const moving = touring || drag || Object.keys(target).some((k) => Math.abs(drawn[k] - target[k]) > 0.002);
    if (!moving) for (const k in target) drawn[k] = target[k];
    paint(dt);
    dirty = false;
    frame = visible && moving ? requestAnimationFrame(tick) : 0;
    if (!frame) last = 0;
  }
  function run() {
    if (!frame && visible && !dead) frame = requestAnimationFrame(tick);
  }

  const io =
    typeof IntersectionObserver === "function"
      ? new IntersectionObserver((entries) => {
          visible = entries[entries.length - 1].isIntersecting;
          run();
        })
      : null;
  if (io) io.observe(canvas);
  const ro =
    typeof ResizeObserver === "function"
      ? new ResizeObserver(() => {
          if (size()) {
            view.ready = false;
            paint(0);
          }
        })
      : null;
  if (ro) ro.observe(canvas);

  const onDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    hold();
    drag = { x: e.clientX, y: e.clientY, yaw: target.yaw, pitch: target.pitch, id: e.pointerId, moved: false };
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (err) {}
    run();
  };
  const onMove = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const w = cssW || 600;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true;
    target.yaw = drag.yaw + (dx / w) * 300;
    if (e.pointerType !== "touch") target.pitch = Math.max(-60, Math.min(80, drag.pitch - (dy / w) * 200));
    run();
  };
  const onUp = () => {
    drag = null;
    hold();
    run();
  };
  const onDouble = () => api.toggleApart();
  const onKey = (e) => {
    const key = e.key.toLowerCase();
    const feature = FEATURE_KEYS.find((f) => f.key === key);
    if (key === "arrowleft") target.yaw -= 15;
    else if (key === "arrowright") target.yaw += 15;
    else if (key === "arrowup") target.pitch = Math.min(80, target.pitch + 10);
    else if (key === "arrowdown") target.pitch = Math.max(-60, target.pitch - 10);
    else if (key === "a" || key === " ") return void (e.preventDefault(), api.toggleApart());
    else if (feature) return void (e.preventDefault(), api.toggleDoor());
    else return;
    e.preventDefault();
    hold();
    run();
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  canvas.addEventListener("dblclick", onDouble);
  canvas.addEventListener("keydown", onKey);

  const api = {
    get state() {
      return state();
    },
    onChange(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    setApart(on) {
      target.apart = on ? 1 : 0;
      hold();
      run();
      emit();
    },
    toggleApart() {
      api.setApart(target.apart < 0.5);
    },
    setDoor(on) {
      target.door = on ? 1 : 0;
      hold();
      run();
      emit();
    },
    toggleDoor() {
      api.setDoor(target.door < 0.5);
    },
    turn(degrees) {
      target.yaw += degrees;
      hold();
      run();
    },
    reset() {
      Object.assign(target, { yaw: START.yaw, pitch: START.pitch, apart: 0, ...FEATURE_DEFAULTS });
      hold();
      run();
      emit();
    },
    redraw() {
      size();
      paint(0);
    },
    destroy() {
      dead = true;
      if (frame) cancelAnimationFrame(frame);
      clearTimeout(idle);
      if (io) io.disconnect();
      if (ro) ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("dblclick", onDouble);
      canvas.removeEventListener("keydown", onKey);
      listeners.clear();
    },
    _debug: { ctl, target, drawn, view },
  };
  size();
  paint(0);
  if (touring) run();
  return api;
}

window.OpusAnatomyViewer = { mount, parts: DATA.parts, assemblies: DATA.assemblies, version: "2026-12-24" };
})();

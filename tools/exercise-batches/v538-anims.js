// v538: the 6-day gym plan's missing exercises: incline treadmill walk, hack squat, dumbbell walking lunge, machine crunch,
// bench leg raise, cable woodchop, battle ropes, slam ball, bench-supported burpee, fast mountain climbers
const BX={ box: [117.5, 65, 56, 75, 40] };
const K=[
 pose({at:[52,140],t:0,a:0,b:0,u:170,f:175,props:[BX]}),
 pose({at:[52,140],t:35,a:22,b:-20,u:82,f:86,props:[BX]}),
 pose({at:[52,140],t:36,a:23,b:-21,u:66,f:80,props:[BX]}),
 pose({at:[40,138],a:-25.5,b:-25.5,t:25.5,u:64.5,f:64.5,fd:-28,props:[BX]}) ];
module.exports = {
  burpee_bench: { yaw:-40, noKneel:true, period:5200, keys:K },
  mclimb_fast: { ...ANIMS.climber, period: 3600 },
  // (v539: replaced in liftbook.html by a real walking lunge — front leg steps forward, back leg swings through; see the v538 block)
  walk_lunge_db: { ...ANIMS.reverse_lunge_db, alt: true },
  bench_leg_raise: { yaw: -30, ankle: 40, tm: { up: 1.6, down: 2.4 }, period: 5200,
    A: { anchor: "hip", at: [100, 100], t: -90, a: 82, b: 82, fd: 82, a2: 82, b2: 82, fd2: 82, u: 90, f: 90, u2: 90, f2: 90, props: [{ box: [34, 107, 72, 5, 14] }, { benchlegs: [34, 112, 72] }] },
    B: { anchor: "hip", at: [100, 100], t: -90, a: 170, b: 170, fd: 170, a2: 170, b2: 170, fd2: 170, u: 90, f: 90, u2: 90, f2: 90, props: [{ box: [34, 107, 72, 5, 14] }, { benchlegs: [34, 112, 72] }] } },
  mach_crunch: { yaw: -40, noKneel: true, closeGrip: true, hz: 6, tm: { up: 1.6, down: 2.4 }, period: 5200,
    A: { anchor: "hip", at: [85, 111], t: -4, a: 90, b: 0, fd: 0, u: -2, f: 136, props: [{ box: [62, 117, 40, 23, 16] }, { slab: [64, 116, 58, 70, 5, 34] }, { sidecable: [78, 52, 44] }] },
    B: { anchor: "hip", at: [85, 111], t: 38, c: 16, h: 20, a: 90, b: 0, fd: 0, u: -20, f: 112, props: [{ box: [62, 117, 40, 23, 16] }, { slab: [64, 116, 58, 70, 5, 34] }, { sidecable: [78, 52, 44] }] } },
  slam_ball: { yaw: -40, hz: 10, period: 2600,
    A: pose({ at: [95, 140], t: -4, a: 0, b: 0, u: 172, f: 175, props: [{ ball: [11] }] }),
    B: pose({ at: [95, 140], t: 50, a: 78, b: -32, u: 16, f: 22, props: [{ ball: [11] }] }) },
  treadmill_walk: { walk: true, period: 2400, yaw: -35, props: [{ treadmill: [50, 146] }] },
  hack_squat: { yaw: -40, hz: 14, tm: { up: 1.6, down: 2.4 }, period: 5200,
    A: pose({ at: [112, 140], t: -20, a: 36, b: 31, u: 20, f: 160, props: [{ hacksled: [100, 132] }] }),
    B: pose({ at: [112, 140], t: -20, a: 88, b: -12, u: 20, f: 160, props: [{ hacksled: [100, 132] }] }) },
  woodchop: { yaw: -45, hz: 1.5, closeGrip: true, palmIn: true, period: 4400,
    A: pose({ at: [95, 140], t: 2, a: 8, b: -8, u: 150, f: 156, props: [{ sidecable: [100, 22, 64] }] }),
    B: pose({ at: [95, 140], t: 22, a: 34, b: -26, u: 28, f: 30, props: [{ sidecable: [100, 22, 64] }] }) },
  battle_ropes: { yaw: -40, hz: 12, period: 900,
    A: pose({ at: [95, 140], t: 22, a: 42, b: -30, u: 50, f: 80, u2: 8, f2: 40, props: [{ ropes: [250] }] }),
    B: pose({ at: [95, 140], t: 22, a: 42, b: -30, u: 8, f: 40, u2: 50, f2: 80, props: [{ ropes: [250] }] }) },
};

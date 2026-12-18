// v534: three stretches — standing forward fold (soft knees, head and arms hanging), half-kneeling hamstring stretch (front leg
// straight, toes up, hinge from the hips, hands sliding down the shin), behind-the-back chest stretch (hands clasped behind, lifted)
module.exports = {
  fwd_fold: { yaw: -30, tm: { up: 2.5, pause: 4, down: 2.5 }, period: 9400, A: pose({ at: [100, 140], t: 0, a: 0, b: 0, u: 0, f: 0 }), B: pose({ at: [100, 140], t: 100, c: 14, h: 20, a: 28, b: -14, u: 0, f: 0 }) },
  kneel_ham: { yaw: -35, noKneel: true, kneelHold: true, kneeSketch: true, restFoot: true, hz: 5, tm: { up: 2.5, pause: 4, down: 2.5 }, period: 9400,
    A: { anchor: "hip", at: [96, 107], t: 0, a: 72, b: 48, fd: 30, a2: -5, b2: -112, fd2: 180, u: 26, f: 26 },
    B: { anchor: "hip", at: [96, 107], t: 58, c: 6, h: 8, a: 72, b: 48, fd: 30, a2: -5, b2: -112, fd2: 180, u: 14, f: 18 } }, /* (v537: hands reach down the straight leg, narrower; kneeSketch keeps the knee from flipping as the trunk leans) */
  chest_behind: { yaw: -40, closeGrip: true, hz: 3, hzk: .6, tm: { up: 2.5, pause: 4, down: 2.5 }, period: 9400, A: pose({ at: [95, 140], t: 0, a: 0, b: 0, u: -20, f: -20 }), B: pose({ at: [95, 140], t: 4, h: -6, a: 0, b: 0, u: -66, f: -62 }) },
};

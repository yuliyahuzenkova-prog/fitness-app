// v535: seated hamstring stretch on a chair (straight leg, heel down, hinge from the hips) and standing hip flexor
// stretch (long stride, back heel up, hips pushed forward, back-side arm reaching up)
module.exports = {
  chair_ham: { yaw: -40, hipStay: true, fz: 3, tm: { up: 2.5, pause: 4, down: 2.5 }, period: 9400,
    A: { anchor: "hip", at: [84, 110], t: 0, a: 64, b: 60, fd: 40, a2: 90, b2: 0, fd2: 0, u: 30, f: 30, props: [{ box: [62, 116, 40, 24] }, { slab: [66, 115, 66, 84, 5, 34] }] },
    B: { anchor: "hip", at: [84, 110], t: 40, c: 6, h: 8, a: 64, b: 60, fd: 40, a2: 90, b2: 0, fd2: 0, u: 22, f: 22, props: [{ box: [62, 116, 40, 24] }, { slab: [66, 115, 66, 84, 5, 34] }] } },
  hipflex_stand: { yaw: -40, noKneel: true, tm: { up: 2.5, pause: 4, down: 2.5 }, period: 9400,
    A: pose({ at: [122, 140], t: 0, a: 20, b: 2, u: 0, f: 0, a2: -33, b2: -34, fd2: -49, u2: 0, f2: 0 }),
    B: pose({ at: [122, 140], t: -6, h: -4, a: 30, b: -2, u: 0, f: 0, a2: -30, b2: -34, fd2: -45, u2: 165, f2: 170 }) },
};

export const WELCOME = (ref) => {

    // Phase 1: Extend right arm outward, palm up, fingers together (open invitation)
    let animations = []

    // Flat open hand — extend all fingers
    animations.push(["mixamorigRightHandIndex1", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandIndex2", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandIndex3", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandMiddle1", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandMiddle2", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandMiddle3", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandRing1", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandRing2", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandRing3", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandPinky1", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandPinky2", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandPinky3", "rotation", "z", 0, "-"]);

    // Arm out to the side, slightly down, palm facing up
    animations.push(["mixamorigRightArm", "rotation", "x", -Math.PI / 10, "-"]);
    animations.push(["mixamorigRightArm", "rotation", "z", Math.PI / 2, "+"]);
    animations.push(["mixamorigRightArm", "rotation", "y", Math.PI / 6, "+"]);
    animations.push(["mixamorigRightForeArm", "rotation", "x", Math.PI / 10, "+"]);
    animations.push(["mixamorigRightHand", "rotation", "x", Math.PI / 5, "+"]);
    animations.push(["mixamorigRightHand", "rotation", "z", -Math.PI / 6, "-"]);

    ref.animations.push(animations);

    // Phase 2: Sweep arm inward toward body (welcoming gesture)
    animations = []

    animations.push(["mixamorigRightArm", "rotation", "z", Math.PI / 3.5, "-"]);
    animations.push(["mixamorigRightArm", "rotation", "y", 0, "-"]);
    animations.push(["mixamorigRightForeArm", "rotation", "x", Math.PI / 5, "+"]);

    ref.animations.push(animations);

    // Phase 3: Return to rest
    animations = []

    animations.push(["mixamorigRightArm", "rotation", "x", 0, "+"]);
    animations.push(["mixamorigRightArm", "rotation", "z", Math.PI / 3, "-"]);
    animations.push(["mixamorigRightForeArm", "rotation", "x", 0, "-"]);
    animations.push(["mixamorigRightHand", "rotation", "x", 0, "-"]);
    animations.push(["mixamorigRightHand", "rotation", "z", 0, "+"]);

    ref.animations.push(animations);

    if(ref.pending === false){
        ref.pending = true;
        ref.animate();
    }

}

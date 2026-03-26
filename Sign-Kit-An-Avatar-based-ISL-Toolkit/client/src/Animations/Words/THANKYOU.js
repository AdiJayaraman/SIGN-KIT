export const THANKYOU = (ref) => {

    // Phase 1: Raise flat right hand to chin (fingers extended, palm toward face)
    let animations = []

    // Extend all fingers flat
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

    // Raise hand up near chin area — high arm lift
    animations.push(["mixamorigRightArm", "rotation", "x", -Math.PI / 2.5, "-"]);
    animations.push(["mixamorigRightArm", "rotation", "z", Math.PI / 3.5, "+"]);
    animations.push(["mixamorigRightForeArm", "rotation", "x", Math.PI / 5, "+"]);
    animations.push(["mixamorigRightHand", "rotation", "x", -Math.PI / 5, "-"]);
    animations.push(["mixamorigRightHand", "rotation", "z", -Math.PI / 6, "-"]);

    ref.animations.push(animations);

    // Phase 2: Move hand forward/outward (away from face) — the "thank you" motion
    animations = []

    animations.push(["mixamorigRightArm", "rotation", "x", -Math.PI / 5, "+"]);
    animations.push(["mixamorigRightForeArm", "rotation", "x", Math.PI / 4, "+"]);
    animations.push(["mixamorigRightHand", "rotation", "x", Math.PI / 6, "+"]);

    ref.animations.push(animations);

    // Phase 3: Return to rest
    animations = []

    animations.push(["mixamorigRightArm", "rotation", "x", 0, "+"]);
    animations.push(["mixamorigRightArm", "rotation", "z", Math.PI / 3, "-"]);
    animations.push(["mixamorigRightForeArm", "rotation", "x", 0, "-"]);
    animations.push(["mixamorigRightHand", "rotation", "x", 0, "+"]);
    animations.push(["mixamorigRightHand", "rotation", "z", 0, "+"]);

    ref.animations.push(animations);

    if(ref.pending === false){
        ref.pending = true;
        ref.animate();
    }

}

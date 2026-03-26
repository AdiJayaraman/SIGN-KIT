export const OK = (ref) => {

    // Phase 1: Form OK circle - index tip meets thumb tip, other fingers spread up
    let animations = []

    // Curl index finger down to meet thumb
    animations.push(["mixamorigRightHandIndex1", "rotation", "z", Math.PI / 3, "+"]);
    animations.push(["mixamorigRightHandIndex2", "rotation", "z", Math.PI / 3, "+"]);
    animations.push(["mixamorigRightHandIndex3", "rotation", "z", Math.PI / 4, "+"]);

    // Bring thumb up toward index
    animations.push(["mixamorigRightHandThumb1", "rotation", "x", Math.PI / 4, "+"]);
    animations.push(["mixamorigRightHandThumb2", "rotation", "y", -Math.PI / 4, "-"]);

    // Keep middle, ring, pinky extended up
    animations.push(["mixamorigRightHandMiddle1", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandMiddle2", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandRing1", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandRing2", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandPinky1", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandPinky2", "rotation", "z", 0, "-"]);

    // Raise hand to chest height, palm facing out
    animations.push(["mixamorigRightArm", "rotation", "x", -Math.PI / 5, "-"]);
    animations.push(["mixamorigRightArm", "rotation", "z", Math.PI / 3.5, "+"]);
    animations.push(["mixamorigRightForeArm", "rotation", "x", Math.PI / 8, "+"]);
    animations.push(["mixamorigRightHand", "rotation", "x", Math.PI / 8, "+"]);
    animations.push(["mixamorigRightHand", "rotation", "y", Math.PI / 5, "+"]);

    ref.animations.push(animations);

    // Phase 2: Hold briefly then return to rest
    animations = []

    animations.push(["mixamorigRightHandIndex1", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandIndex2", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandIndex3", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandThumb1", "rotation", "x", 0, "-"]);
    animations.push(["mixamorigRightHandThumb2", "rotation", "y", 0, "+"]);

    animations.push(["mixamorigRightArm", "rotation", "x", 0, "+"]);
    animations.push(["mixamorigRightArm", "rotation", "z", Math.PI / 3, "-"]);
    animations.push(["mixamorigRightForeArm", "rotation", "x", 0, "-"]);
    animations.push(["mixamorigRightHand", "rotation", "x", 0, "-"]);
    animations.push(["mixamorigRightHand", "rotation", "y", 0, "-"]);

    ref.animations.push(animations);

    if(ref.pending === false){
        ref.pending = true;
        ref.animate();
    }

}

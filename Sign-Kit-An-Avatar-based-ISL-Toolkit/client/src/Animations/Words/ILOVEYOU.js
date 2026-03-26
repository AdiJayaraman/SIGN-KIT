export const ILOVEYOU = (ref) => {

    // Phase 1: ILY handshape — pinky up, index up, thumb out; middle & ring curled in
    let animations = []

    // Curl middle and ring fingers in
    animations.push(["mixamorigRightHandMiddle1", "rotation", "z", Math.PI / 2, "+"]);
    animations.push(["mixamorigRightHandMiddle2", "rotation", "z", Math.PI / 2, "+"]);
    animations.push(["mixamorigRightHandMiddle3", "rotation", "z", Math.PI / 2, "+"]);
    animations.push(["mixamorigRightHandRing1", "rotation", "z", Math.PI / 2, "+"]);
    animations.push(["mixamorigRightHandRing2", "rotation", "z", Math.PI / 2, "+"]);
    animations.push(["mixamorigRightHandRing3", "rotation", "z", Math.PI / 2, "+"]);

    // Extend index finger up
    animations.push(["mixamorigRightHandIndex1", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandIndex2", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandIndex3", "rotation", "z", 0, "-"]);

    // Extend pinky finger up
    animations.push(["mixamorigRightHandPinky1", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandPinky2", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandPinky3", "rotation", "z", 0, "-"]);

    // Extend thumb out to the side
    animations.push(["mixamorigRightHandThumb1", "rotation", "x", Math.PI / 5, "+"]);
    animations.push(["mixamorigRightHandThumb2", "rotation", "y", -Math.PI / 3, "-"]);

    // Raise arm to chest-shoulder level, facing viewer
    animations.push(["mixamorigRightArm", "rotation", "x", -Math.PI / 6, "-"]);
    animations.push(["mixamorigRightArm", "rotation", "z", Math.PI / 3.5, "+"]);
    animations.push(["mixamorigRightForeArm", "rotation", "x", Math.PI / 8, "+"]);
    animations.push(["mixamorigRightHand", "rotation", "x", Math.PI / 6, "+"]);
    animations.push(["mixamorigRightHand", "rotation", "y", Math.PI / 6, "+"]);

    ref.animations.push(animations);

    // Phase 2: Slight outward shake / hold
    animations = []

    animations.push(["mixamorigRightArm", "rotation", "y", Math.PI / 10, "+"]);

    ref.animations.push(animations);

    animations = []

    animations.push(["mixamorigRightArm", "rotation", "y", 0, "-"]);

    ref.animations.push(animations);

    // Phase 3: Return to rest
    animations = []

    animations.push(["mixamorigRightHandMiddle1", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandMiddle2", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandMiddle3", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandRing1", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandRing2", "rotation", "z", 0, "-"]);
    animations.push(["mixamorigRightHandRing3", "rotation", "z", 0, "-"]);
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

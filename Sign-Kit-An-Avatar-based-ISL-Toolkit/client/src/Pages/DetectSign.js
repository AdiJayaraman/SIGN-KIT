import '../App.css';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import { Hands, HAND_CONNECTIONS } from '@mediapipe/hands';
import { Camera } from '@mediapipe/camera_utils';
import { drawConnectors, drawLandmarks } from '@mediapipe/drawing_utils';
import * as fp from 'fingerpose';

// ThreeJS imports
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import xbotPic from '../Models/xbot/xbot.png';
import ybotPic from '../Models/ybot/ybot.png';
import xbot from '../Models/xbot/xbot.glb';
import ybot from '../Models/ybot/ybot.glb';
import * as words from '../Animations/words';
import * as alphabets from '../Animations/alphabets';
import { defaultPose } from '../Animations/defaultPose';

// ─── Gesture Definitions ─────────────────────────────────────────────────────

// HELLO — all fingers open, pointing up (open palm / wave)
const helloGesture = new fp.GestureDescription('HELLO');
helloGesture.addCurl(fp.Finger.Thumb,  fp.FingerCurl.NoCurl, 0.8);
helloGesture.addCurl(fp.Finger.Index,  fp.FingerCurl.NoCurl, 1.0);
helloGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
helloGesture.addCurl(fp.Finger.Ring,   fp.FingerCurl.NoCurl, 1.0);
helloGesture.addCurl(fp.Finger.Pinky,  fp.FingerCurl.NoCurl, 1.0);
helloGesture.addDirection(fp.Finger.Index,  fp.FingerDirection.VerticalUp, 0.9);
helloGesture.addDirection(fp.Finger.Middle, fp.FingerDirection.VerticalUp, 0.9);
helloGesture.addDirection(fp.Finger.Ring,   fp.FingerDirection.VerticalUp, 0.9);
helloGesture.addDirection(fp.Finger.Pinky,  fp.FingerDirection.VerticalUp, 0.9);

// I LOVE YOU — ILY handshape: pinky + index + thumb out, middle + ring curled
const iloveyouGesture = new fp.GestureDescription('ILOVEYOU');
iloveyouGesture.addCurl(fp.Finger.Thumb,  fp.FingerCurl.NoCurl,   1.0);
iloveyouGesture.addCurl(fp.Finger.Index,  fp.FingerCurl.NoCurl,   1.0);
iloveyouGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.FullCurl, 1.0);
iloveyouGesture.addCurl(fp.Finger.Ring,   fp.FingerCurl.FullCurl, 1.0);
iloveyouGesture.addCurl(fp.Finger.Pinky,  fp.FingerCurl.NoCurl,   1.0);
iloveyouGesture.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);
iloveyouGesture.addDirection(fp.Finger.Pinky, fp.FingerDirection.VerticalUp, 1.0);

// OK — index curled to thumb (O circle), middle/ring/pinky extended
const okGesture = new fp.GestureDescription('OK');
okGesture.addCurl(fp.Finger.Thumb,  fp.FingerCurl.HalfCurl, 1.0);
okGesture.addCurl(fp.Finger.Index,  fp.FingerCurl.FullCurl, 1.0);
okGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl,   1.0);
okGesture.addCurl(fp.Finger.Ring,   fp.FingerCurl.NoCurl,   0.9);
okGesture.addCurl(fp.Finger.Pinky,  fp.FingerCurl.NoCurl,   0.9);

// YOU — pointing index finger forward / horizontally
const youGesture = new fp.GestureDescription('YOU');
youGesture.addCurl(fp.Finger.Thumb,  fp.FingerCurl.HalfCurl, 0.8);
youGesture.addCurl(fp.Finger.Index,  fp.FingerCurl.NoCurl,   1.0);
youGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.FullCurl, 1.0);
youGesture.addCurl(fp.Finger.Ring,   fp.FingerCurl.FullCurl, 1.0);
youGesture.addCurl(fp.Finger.Pinky,  fp.FingerCurl.FullCurl, 1.0);
youGesture.addDirection(fp.Finger.Index, fp.FingerDirection.HorizontalLeft, 0.9);

// V — peace sign: index + middle up, others curled
const vGesture = new fp.GestureDescription('V');
vGesture.addCurl(fp.Finger.Thumb,  fp.FingerCurl.HalfCurl, 0.9);
vGesture.addCurl(fp.Finger.Index,  fp.FingerCurl.NoCurl,   1.0);
vGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl,   1.0);
vGesture.addCurl(fp.Finger.Ring,   fp.FingerCurl.FullCurl, 1.0);
vGesture.addCurl(fp.Finger.Pinky,  fp.FingerCurl.FullCurl, 1.0);
vGesture.addDirection(fp.Finger.Index,  fp.FingerDirection.VerticalUp, 1.0);
vGesture.addDirection(fp.Finger.Middle, fp.FingerDirection.VerticalUp, 1.0);

// L — index up + thumb out sideways
const lGesture = new fp.GestureDescription('L');
lGesture.addCurl(fp.Finger.Thumb,  fp.FingerCurl.NoCurl,   1.0);
lGesture.addCurl(fp.Finger.Index,  fp.FingerCurl.NoCurl,   1.0);
lGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.FullCurl, 1.0);
lGesture.addCurl(fp.Finger.Ring,   fp.FingerCurl.FullCurl, 1.0);
lGesture.addCurl(fp.Finger.Pinky,  fp.FingerCurl.FullCurl, 1.0);
lGesture.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);

// THUMBS UP — thumb up, all fingers fully curled
const thumbsUpGesture = new fp.GestureDescription('THUMBSUP');
thumbsUpGesture.addCurl(fp.Finger.Thumb,  fp.FingerCurl.NoCurl,   1.0);
thumbsUpGesture.addCurl(fp.Finger.Index,  fp.FingerCurl.FullCurl, 1.0);
thumbsUpGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.FullCurl, 1.0);
thumbsUpGesture.addCurl(fp.Finger.Ring,   fp.FingerCurl.FullCurl, 1.0);
thumbsUpGesture.addCurl(fp.Finger.Pinky,  fp.FingerCurl.FullCurl, 1.0);
thumbsUpGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.VerticalUp, 1.0);

// FIST — all fingers fully curled
const fistGesture = new fp.GestureDescription('FIST');
fistGesture.addCurl(fp.Finger.Thumb,  fp.FingerCurl.HalfCurl, 0.9);
fistGesture.addCurl(fp.Finger.Index,  fp.FingerCurl.FullCurl, 1.0);
fistGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.FullCurl, 1.0);
fistGesture.addCurl(fp.Finger.Ring,   fp.FingerCurl.FullCurl, 1.0);
fistGesture.addCurl(fp.Finger.Pinky,  fp.FingerCurl.FullCurl, 1.0);

// SPIDERMAN — index + pinky + thumb out, middle + ring curled slightly different from ILY
const spidermanGesture = new fp.GestureDescription('SPIDERMAN');
spidermanGesture.addCurl(fp.Finger.Thumb,  fp.FingerCurl.NoCurl,   1.0);
spidermanGesture.addCurl(fp.Finger.Index,  fp.FingerCurl.NoCurl,   1.0);
spidermanGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.FullCurl, 1.0);
spidermanGesture.addCurl(fp.Finger.Ring,   fp.FingerCurl.FullCurl, 1.0);
spidermanGesture.addCurl(fp.Finger.Pinky,  fp.FingerCurl.NoCurl,   1.0);
spidermanGesture.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 0.9);

const ALL_GESTURES = [
  iloveyouGesture, // check ILY before HELLO (more specific)
  helloGesture,
  okGesture,
  youGesture,
  vGesture,
  lGesture,
  thumbsUpGesture,
  fistGesture,
  spidermanGesture,
];

// ─── Label & Emoji Map ────────────────────────────────────────────────────────
const GESTURE_INFO = {
  HELLO:      { label: 'HELLO',       emoji: '👋', description: 'Open palm wave'     },
  ILOVEYOU:   { label: 'I LOVE YOU',  emoji: '🤟', description: 'ILY handshape'      },
  OK:         { label: 'OK',          emoji: '👌', description: 'OK circle'          },
  YOU:        { label: 'YOU',         emoji: '👉', description: 'Index point'        },
  V:          { label: 'V',           emoji: '✌️', description: 'Peace / Victory'    },
  L:          { label: 'L',           emoji: '🤙', description: 'L-shape'            },
  THUMBSUP:   { label: 'THUMBS UP',   emoji: '👍', description: 'Thumbs up'         },
  FIST:       { label: 'FIST',        emoji: '✊', description: 'Clenched fist'      },
  SPIDERMAN:  { label: 'SPIDERMAN',   emoji: '🕷️', description: 'Index + middle out' },
};

// ─── Component ────────────────────────────────────────────────────────────────
function DetectSign() {
  const videoRef   = useRef(null);
  const canvasRef  = useRef(null);
  const cameraRef  = useRef(null);
  const handsRef   = useRef(null);
  const lastGestRef  = useRef(null);
  const holdTimerRef = useRef(null);
  const estimatorRef = useRef(new fp.GestureEstimator(ALL_GESTURES));

  const [detectedSign, setDetectedSign] = useState(null);
  const [sentence, setSentence]         = useState([]);
  const [cameraActive, setCameraActive] = useState(false);
  const [loading, setLoading]           = useState(false);
  const [handVisible, setHandVisible]   = useState(false);
  const [confidence, setConfidence]     = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const voiceEnabledRef = useRef(true);

  // Avatar state
  const [bot, setBot] = useState(ybot);
  const [avatarLoading, setAvatarLoading] = useState(true);
  const componentRef = useRef({});
  const { current: ref } = componentRef;
  const speed = 0.15; // Animation speed

  // ── 3D Avatar Setup ──
  useEffect(() => {
    ref.flag = false;
    ref.pending = false;
    ref.animations = [];
    ref.characters = [];

    ref.scene = new THREE.Scene();
    ref.scene.background = new THREE.Color(0x101020);

    const spotLight = new THREE.SpotLight(0xffffff, 2.5);
    spotLight.position.set(0, 5, 5);
    ref.scene.add(spotLight);

    const hemiLight = new THREE.HemisphereLight(0xb0c4de, 0x2a2a40, 0.8);
    ref.scene.add(hemiLight);
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    ref.scene.add(ambientLight);

    ref.renderer = new THREE.WebGLRenderer({ antialias: true });
    ref.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 1000); // aspect=1 initially
    
    // We will resize it via CSS wrapper but let's give it a square base
    ref.renderer.setSize(400, 400); 
    const c = document.getElementById("avatar-canvas");
    if(c) {
      c.innerHTML = "";
      c.appendChild(ref.renderer.domElement);
    }

    ref.camera.position.z = 1.3; // closer for half body
    ref.camera.position.y = 1.5;

    let loader = new GLTFLoader();
    setAvatarLoading(true);
    loader.load(
      bot,
      (gltf) => {
        gltf.scene.traverse((child) => {
          if (child.type === 'SkinnedMesh') child.frustumCulled = false;
        });
        ref.avatar = gltf.scene;
        ref.scene.add(ref.avatar);
        defaultPose(ref);
        setAvatarLoading(false);
      },
      (xhr) => {}
    );
  }, [ref, bot]);

  ref.animate = useCallback(() => {
    if (ref.animations.length === 0) {
      ref.pending = false;
      return;
    }
    requestAnimationFrame(ref.animate);
    if (ref.animations[0].length) {
      if (!ref.flag) {
        if (ref.animations[0][0] === 'add-text') {
          // not used here
          ref.animations.shift();
        } else {
          for (let i = 0; i < ref.animations[0].length;) {
            let [boneName, action, axis, limit, signStr] = ref.animations[0][i];
            let bone = ref.avatar.getObjectByName(boneName);
            if(bone) {
              if (signStr === "+" && bone[action][axis] < limit) {
                bone[action][axis] += speed;
                bone[action][axis] = Math.min(bone[action][axis], limit);
                i++;
              } else if (signStr === "-" && bone[action][axis] > limit) {
                bone[action][axis] -= speed;
                bone[action][axis] = Math.max(bone[action][axis], limit);
                i++;
              } else {
                ref.animations[0].splice(i, 1);
              }
            } else {
              ref.animations[0].splice(i, 1);
            }
          }
        }
      }
    } else {
      ref.flag = true;
      setTimeout(() => { ref.flag = false }, 800);
      ref.animations.shift();
    }
    ref.renderer.render(ref.scene, ref.camera);
  }, [ref, speed]);


  // ── Text-to-Speech ───────────────────────────────────────────────────────
  const speakSign = useCallback((text) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate   = 0.95; 
    utter.pitch  = 1.1;
    utter.volume = 1.0;
    window.speechSynthesis.speak(utter);
  }, []);

  const triggerAvatar = useCallback((gestureName) => {
    let fn = words[gestureName] || alphabets[gestureName];
    if (fn && ref.animations && ref.animations.length === 0) {
      fn(ref);
    }
  }, [ref]);

  // ── Results handler ──────────────────────────────────────────────────────
  const onResults = useCallback((results) => {
    const canvas = canvasRef.current;
    const video  = videoRef.current;
    if (!canvas || !video) return;

    const ctx = canvas.getContext('2d');
    canvas.width  = video.videoWidth  || 640;
    canvas.height = video.videoHeight || 480;

    ctx.save();
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height);
    ctx.restore();

    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
      setHandVisible(true);
      for (const landmarks of results.multiHandLandmarks) {
        const mirrored = landmarks.map(l => ({ x: 1 - l.x, y: l.y, z: l.z }));
        drawConnectors(ctx, mirrored, HAND_CONNECTIONS, { color: '#00d4ff', lineWidth: 3 });
        drawLandmarks(ctx, mirrored, { color: '#ff0077', lineWidth: 1, radius: 5 });
      }

      // Gesture recognition
      const rawLandmarks = results.multiHandLandmarks[0];
      const handpose = rawLandmarks.map(l => [l.x, l.y, l.z]);

      try {
        const est = estimatorRef.current.estimate(handpose, 7.5);
        if (est.gestures.length > 0) {
          const best = est.gestures.reduce((a, b) => b.score > a.score ? b : a);
          setConfidence(Math.round((best.score / 10) * 100));

          if (best.name !== lastGestRef.current) {
            lastGestRef.current = best.name;
            clearTimeout(holdTimerRef.current);
            holdTimerRef.current = setTimeout(() => {
              const info = GESTURE_INFO[best.name];
              if (info) {
                setDetectedSign(info);
                if (voiceEnabledRef.current) speakSign(info.label);
                triggerAvatar(best.name);
              }
            }, 700);
          }
        } else {
          lastGestRef.current = null;
          setConfidence(0);
        }
      } catch (_) {}
    } else {
      setHandVisible(false);
      lastGestRef.current = null;
      setConfidence(0);
    }
  }, [speakSign, triggerAvatar]);

  // ── Start camera ─────────────────────────────────────────────────────────
  const startCamera = useCallback(async () => {
    setLoading(true);
    const hands = new Hands({
      locateFile: (f) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1646424915/${f}`,
    });
    hands.setOptions({ maxNumHands: 1, modelComplexity: 1, minDetectionConfidence: 0.7, minTrackingConfidence: 0.5 });
    hands.onResults(onResults);
    handsRef.current = hands;

    const camera = new Camera(videoRef.current, {
      onFrame: async () => { if (videoRef.current) await hands.send({ image: videoRef.current }); },
      width: 640, height: 480,
    });
    await camera.start();
    cameraRef.current = camera;
    setCameraActive(true);
    setLoading(false);
  }, [onResults]);

  // ── Stop camera ──────────────────────────────────────────────────────────
  const stopCamera = useCallback(() => {
    if (cameraRef.current) { cameraRef.current.stop(); cameraRef.current = null; }
    if (handsRef.current)  { handsRef.current.close(); handsRef.current  = null; }
    clearTimeout(holdTimerRef.current);
    setCameraActive(false);
    setHandVisible(false);
    setDetectedSign(null);
    setConfidence(0);
    lastGestRef.current = null;
  }, []);

  const captureSign = () => {
    if (detectedSign) {
      setSentence(prev => [...prev, detectedSign.label]);
      setDetectedSign(null);
      lastGestRef.current = null;
    }
  };

  const speakSentence = () => {
    if (sentence.length > 0) {
      speakSign(sentence.join(' '));
      // Queue up the 3D avatar animations for each word
      sentence.forEach(word => {
        const gestureKey = word.replace(/\s/g, '').toUpperCase();
        const fn = words[gestureKey] || alphabets[gestureKey];
        if (fn) {
          fn(ref);
        }
      });
    }
  };

  const removeWord = (idx) => setSentence(prev => prev.filter((_, i) => i !== idx));

  useEffect(() => () => stopCamera(), [stopCamera]);

  const confidenceColor = confidence > 70 ? 'var(--green)' : confidence > 40 ? 'var(--amber)' : 'var(--red)';

  return (
    <div className="page-wrapper">
      <div className="container-fluid px-3 px-md-4">
        <div className="row g-3">

          {/* ── Left: Reference Guide (col-3) ── */}
          <div className="col-md-3">
            <div className="ui-card" style={{ height: 'calc(100vh - 120px)', overflowY: 'auto' }}>
              <p className="section-label"><i className="fa fa-list me-2" />Recognizable Signs</p>
              <div className="row g-2">
                {Object.entries(GESTURE_INFO).map(([key, info]) => (
                  <div className="col-12" key={key}>
                    <div style={{
                      background: 'var(--bg-card-2)', borderRadius: '10px', padding: '12px',
                      display: 'flex', alignItems: 'center', gap: '12px',
                      border: detectedSign?.label === info.label ? '1.5px solid var(--accent)' : '1px solid var(--border)',
                      transition: 'all var(--transition)',
                      boxShadow: detectedSign?.label === info.label ? '0 0 16px var(--accent-glow)' : 'none'
                    }}>
                      <span style={{ fontSize: '1.4rem' }}>{info.emoji}</span>
                      <div>
                        <div style={{ color: 'var(--text-primary)', fontSize: '0.82rem', fontWeight: 700 }}>{info.label}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.68rem' }}>{info.description}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Center: Camera Feed & Output (col-5) ── */}
          <div className="col-md-5 d-flex flex-column gap-3">
            <div className="ui-card flex-grow-1" style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <p className="section-label mb-0"><i className="fa fa-video-camera me-2" />Live Camera</p>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    <span className={`status-dot ${cameraActive ? 'on' : 'off'}`}/>
                    {cameraActive ? 'Active' : 'Off'}
                </div>
              </div>

              <video ref={videoRef} style={{ display: 'none' }} playsInline />
              <div style={{ flex: 1, position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden', minHeight: 250, border: '1px solid var(--border)' }}>
                <canvas
                  ref={canvasRef}
                  style={{
                    width: '100%', height: '100%', objectFit: 'cover',
                    display: cameraActive ? 'block' : 'none',
                    boxShadow: handVisible ? 'inset 0 0 0 4px var(--cyan)' : 'none',
                    transition: 'box-shadow 0.3s',
                  }}
                />
                {!cameraActive && (
                  <div style={{ height: '100%', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', background: 'var(--bg-surface)' }}>
                    <i className="fa fa-camera fa-3x mb-3" style={{ opacity: 0.3 }} />
                    <button className="btn-primary-custom" onClick={startCamera} disabled={loading}>
                      {loading ? <><i className="fa fa-spinner fa-spin me-2" />Loading AI…</> : <><i className="fa fa-play me-2" />Enable Camera</>}
                    </button>
                  </div>
                )}
              </div>

              {cameraActive && (
                <div className="d-flex justify-content-between align-items-center mt-3 flex-wrap gap-2">
                  <button className="btn-danger-custom" onClick={stopCamera} style={{ flex: 1 }}><i className="fa fa-stop me-2" />Stop</button>
                  <button className="btn-ghost" onClick={() => {
                        const next = !voiceEnabledRef.current;
                        voiceEnabledRef.current = next;
                        setVoiceEnabled(next);
                        window.speechSynthesis.cancel();
                      }}
                      style={{ color: voiceEnabled ? 'var(--green)' : 'var(--text-muted)', border: voiceEnabled ? '1px solid var(--green)' : '1px solid var(--border)', flex: 1 }}>
                     <i className={`fa ${voiceEnabled ? 'fa-volume-up' : 'fa-volume-off'} me-2`} /> Voice {voiceEnabled ? 'On' : 'Off'}
                  </button>
                </div>
              )}

              {handVisible && cameraActive && (
                <div className="mt-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Confidence</span>
                    <span style={{ fontSize: '0.7rem', color: confidenceColor, fontWeight: 700 }}>{confidence}%</span>
                  </div>
                  <div style={{ background: 'var(--bg-card-2)', borderRadius: 20, height: 4, overflow: 'hidden' }}>
                    <div style={{ width: `${confidence}%`, height: '100%', background: confidenceColor, transition: 'width 0.3s' }} />
                  </div>
                </div>
              )}
            </div>

            {/* Current Detection Small Card */}
            <div className="ui-card" style={{ textAlign: 'center' }}>
                <p className="section-label"><i className="fa fa-eye me-2" />Detected Sign</p>
                {detectedSign ? (
                  <div className="d-flex align-items-center justify-content-center gap-3">
                    <span style={{ fontSize: '3rem', filter: 'drop-shadow(0 0 10px var(--accent-glow))' }}>{detectedSign.emoji}</span>
                    <div className="text-start">
                        <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff' }}>{detectedSign.label}</div>
                        <button className="btn-green-custom mt-1" onClick={captureSign} style={{ padding: '6px 12px', fontSize: '0.7rem' }}>
                            <i className="fa fa-plus me-1" /> Add to Sentence
                        </button>
                    </div>
                  </div>
                ) : (
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)', padding: '10px 0' }}>
                    {cameraActive ? (handVisible ? 'Hold gesture steady...' : 'Show your hand to the camera') : 'Camera is off'}
                  </p>
                )}
            </div>
          </div>

          {/* ── Right: Avatar & Builder (col-4) ── */}
          <div className="col-md-4 d-flex flex-column gap-3">
            
            {/* 3D AVATAR CANVAS */}
            <div className="canvas-wrapper" style={{ height: 300, minHeight: 300 }}>
                {avatarLoading && (
                    <div className="avatar-loading-overlay">
                    <i className="fa fa-spinner fa-spin fa-2x mb-2" />
                    <span style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em' }}>LOADING AVATAR</span>
                    </div>
                )}
                <div id="avatar-canvas" style={{ width: '100%', height: '100%', opacity: avatarLoading ? 0 : 1, transition: 'opacity 0.5s' }} />
                
                {/* Avatar Selection Overlay */}
                <div style={{ position: 'absolute', bottom: 10, right: 10, display: 'flex', gap: 6 }}>
                    <img src={xbotPic} className={`bot-image ${bot !== ybot ? 'selected' : ''}`} onClick={() => setBot(xbot)} style={{ width: 40, height: 40, margin: 0, padding: 2 }} alt="XBOT" />
                    <img src={ybotPic} className={`bot-image ${bot === ybot ? 'selected' : ''}`} onClick={() => setBot(ybot)} style={{ width: 40, height: 40, margin: 0, padding: 2 }} alt="YBOT" />
                </div>
            </div>

            {/* SENTENCE BUILDER */}
            <div className="ui-card flex-grow-1">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <p className="section-label mb-0"><i className="fa fa-microphone me-2" />Sentence Builder</p>
                {sentence.length > 0 && (
                  <button className="btn-ghost" onClick={() => setSentence([])} style={{ padding: '4px 8px', fontSize: '0.7rem' }}>Clear</button>
                )}
              </div>

              <div style={{ background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '16px', minHeight: '120px', border: '1px solid var(--border)' }}>
                {sentence.length > 0 ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {sentence.map((word, idx) => (
                      <div key={idx} style={{ background: 'var(--bg-card-2)', borderRadius: '6px', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid var(--border)', color: 'var(--text-primary)', fontSize: '0.82rem', fontWeight: 600 }}>
                        {word}
                        <button onClick={() => removeWord(idx)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 0 }}><i className="fa fa-times" /></button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textAlign: 'center', paddingTop: 24 }}>
                      Captured signs will appear here.
                  </div>
                )}
              </div>

              {sentence.length > 0 && (
                <div className="mt-3 p-3" style={{ background: 'rgba(124, 58, 237, 0.1)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(124, 58, 237, 0.2)' }}>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Full Sentence</span>
                        <button className="btn-primary-custom" onClick={speakSentence} style={{ padding: '4px 10px', fontSize: '0.7rem' }}><i className="fa fa-volume-up me-1"/> Speak</button>
                    </div>
                    <p style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 600, margin: 0 }}>{sentence.join(' ')}</p>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default DetectSign;

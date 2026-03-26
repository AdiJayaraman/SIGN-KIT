import '../App.css'
import React, { useState, useEffect, useRef } from "react";
import Slider from 'react-input-slider';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';

import xbot from '../Models/xbot/xbot.glb';
import ybot from '../Models/ybot/ybot.glb';
import xbotPic from '../Models/xbot/xbot.png';
import ybotPic from '../Models/ybot/ybot.png';

import * as words from '../Animations/words';
import * as alphabets from '../Animations/alphabets';
import { defaultPose } from '../Animations/defaultPose';

import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

function Convert() {
  const [text, setText] = useState("");
  const [bot, setBot] = useState(ybot);
  const [speed, setSpeed] = useState(0.1);
  const [pause, setPause] = useState(800);
  const [avatarLoading, setAvatarLoading] = useState(true);

  const componentRef = useRef({});
  const { current: ref } = componentRef;

  let textFromAudio = React.createRef();
  let textFromInput = React.createRef();

  const {
    transcript,
    listening,
    resetTranscript,
  } = useSpeechRecognition();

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

    ref.camera = new THREE.PerspectiveCamera(
      30,
      window.innerWidth * 0.57 / (window.innerHeight - 70),
      0.1,
      1000
    )
    ref.renderer.setSize(window.innerWidth * 0.57, window.innerHeight - 70);

    document.getElementById("canvas").innerHTML = "";
    document.getElementById("canvas").appendChild(ref.renderer.domElement);

    ref.camera.position.z = 1.6;
    ref.camera.position.y = 1.4;

    let loader = new GLTFLoader();
    setAvatarLoading(true);
    loader.load(
      bot,
      (gltf) => {
        gltf.scene.traverse((child) => {
          if (child.type === 'SkinnedMesh') {
            child.frustumCulled = false;
          }
        });
        ref.avatar = gltf.scene;
        ref.scene.add(ref.avatar);
        defaultPose(ref);
        setAvatarLoading(false);
      },
      (xhr) => {
        // console.log(xhr);
      }
    );

  }, [ref, bot]);

  ref.animate = () => {
    if (ref.animations.length === 0) {
      ref.pending = false;
      return;
    }
    requestAnimationFrame(ref.animate);
    if (ref.animations[0].length) {
      if (!ref.flag) {
        if (ref.animations[0][0] === 'add-text') {
          setText(text + ref.animations[0][1]);
          ref.animations.shift();
        }
        else {
          for (let i = 0; i < ref.animations[0].length;) {
            let [boneName, action, axis, limit, sign] = ref.animations[0][i]
            if (sign === "+" && ref.avatar.getObjectByName(boneName)[action][axis] < limit) {
              ref.avatar.getObjectByName(boneName)[action][axis] += speed;
              ref.avatar.getObjectByName(boneName)[action][axis] = Math.min(ref.avatar.getObjectByName(boneName)[action][axis], limit);
              i++;
            }
            else if (sign === "-" && ref.avatar.getObjectByName(boneName)[action][axis] > limit) {
              ref.avatar.getObjectByName(boneName)[action][axis] -= speed;
              ref.avatar.getObjectByName(boneName)[action][axis] = Math.max(ref.avatar.getObjectByName(boneName)[action][axis], limit);
              i++;
            }
            else {
              ref.animations[0].splice(i, 1);
            }
          }
        }
      }
    }
    else {
      ref.flag = true;
      setTimeout(() => {
        ref.flag = false
      }, pause);
      ref.animations.shift();
    }
    ref.renderer.render(ref.scene, ref.camera);
  }

  const sign = (inputRef) => {

    var str = inputRef.current.value.toUpperCase();
    var strWords = str.split(' ').filter(w => w.length > 0);
    setText('')

    let i = 0;
    while (i < strWords.length) {
      // Greedy: try longest phrase match first (up to 3 words joined)
      let matched = false;
      for (let len = Math.min(3, strWords.length - i); len >= 1; len--) {
        const phrase = strWords.slice(i, i + len).join('');
        if (words[phrase]) {
          ref.animations.push(['add-text', strWords.slice(i, i + len).join(' ') + ' ']);
          words[phrase](ref);
          i += len;
          matched = true;
          break;
        }
      }
      if (!matched) {
        const word = strWords[i];
        for (const [index, ch] of word.split('').entries()) {
          if (index === word.length - 1)
            ref.animations.push(['add-text', ch + ' ']);
          else
            ref.animations.push(['add-text', ch]);
          if (alphabets[ch]) alphabets[ch](ref);
        }
        i++;
      }
    }
  }

  const startListening = () => {
    SpeechRecognition.startListening({ continuous: true });
  }

  const stopListening = () => {
    SpeechRecognition.stopListening();
  }

  return (
    <div className="page-wrapper">
      <div className="container-fluid px-3 px-md-4">
        <div className="row g-3">

          {/* ── Left: Controls ── */}
          <div className="col-md-3 d-flex flex-column gap-3">

            {/* Processed Text */}
            <div className="ui-card">
              <p className="section-label"><i className="fa fa-align-left me-2" />Processed Text</p>
              <textarea
                rows={3}
                value={text}
                className="ui-textarea"
                readOnly
                placeholder="Signing output will appear here…"
              />
            </div>

            {/* Speech Input */}
            <div className="ui-card">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <p className="section-label mb-0"><i className="fa fa-microphone me-2" />Speech Input</p>
                <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                  <span className={`status-dot ${listening ? 'on' : 'off'}`} />
                  {listening ? 'Listening…' : 'Mic off'}
                </span>
              </div>
              <div className="mic-row mb-2">
                <button className="btn-primary-custom" onClick={startListening} style={{ flex: 1, padding: '8px 10px' }}>
                  <i className="fa fa-microphone me-1" />On
                </button>
                <button className="btn-danger-custom" onClick={stopListening} style={{ flex: 1, padding: '8px 10px', borderRadius: 'var(--radius-md)' }}>
                  <i className="fa fa-microphone-slash me-1" />Off
                </button>
                <button className="btn-ghost" onClick={resetTranscript} style={{ flex: 1 }}>
                  Clear
                </button>
              </div>
              <textarea
                rows={3}
                ref={textFromAudio}
                value={transcript}
                placeholder="Speak and it will appear here…"
                className="ui-textarea"
                readOnly
              />
              <button onClick={() => { sign(textFromAudio); }} className="btn-green-custom">
                <i className="fa fa-play me-2" />Animate Speech
              </button>
            </div>

            {/* Text Input */}
            <div className="ui-card">
              <p className="section-label"><i className="fa fa-keyboard-o me-2" />Text Input</p>
              <textarea
                rows={3}
                ref={textFromInput}
                placeholder="Type a word or sentence…"
                className="ui-textarea"
              />
              <button onClick={() => { sign(textFromInput); }} className="btn-green-custom">
                <i className="fa fa-play me-2" />Animate Text
              </button>
            </div>

          </div>

          {/* ── Centre: 3D Canvas ── */}
          <div className="col-md-7">
            <div className="canvas-wrapper">
              {avatarLoading && (
                <div className="avatar-loading-overlay">
                  <i className="fa fa-spinner fa-spin fa-3x mb-3" />
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.1em' }}>CALIBRATING AVATAR...</span>
                </div>
              )}
              <div id="canvas" style={{ width: '100%', height: '100%', opacity: avatarLoading ? 0 : 1, transition: 'opacity 0.5s' }} />
            </div>
          </div>

          {/* ── Right: Avatar & Settings ── */}
          <div className="col-md-2 d-flex flex-column gap-3">

            {/* Avatar picker */}
            <div className="ui-card">
              <p className="section-label text-center"><i className="fa fa-user me-2" />Select Avatar</p>
              <img
                src={xbotPic}
                className={`bot-image ${bot !== ybot ? 'selected' : ''}`}
                onClick={() => { setBot(xbot); }}
                alt="Avatar 1: XBOT"
              />
              <img
                src={ybotPic}
                className={`bot-image ${bot === ybot ? 'selected' : ''}`}
                onClick={() => { setBot(ybot); }}
                alt="Avatar 2: YBOT"
              />
            </div>

            {/* Speed & Pause */}
            <div className="ui-card">
              <p className="section-label"><i className="fa fa-sliders me-2" />Animation Settings</p>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: 6 }}>
                Speed: <strong style={{ color: 'var(--text-primary)' }}>{Math.round(speed * 100) / 100}</strong>
              </p>
              <Slider
                axis="x" xmin={0.05} xmax={0.50} xstep={0.01}
                x={speed} onChange={({ x }) => setSpeed(x)}
                className="iSlider w-100"
                styles={{
                  track: { background: 'var(--border-2)', width: '100%' },
                  active: { background: 'var(--accent)' },
                  thumb: { background: '#fff', width: 14, height: 14 },
                }}
              />

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: 6, marginTop: 18 }}>
                Pause: <strong style={{ color: 'var(--text-primary)' }}>{pause} ms</strong>
              </p>
              <Slider
                axis="x" xmin={0} xmax={2000} xstep={100}
                x={pause} onChange={({ x }) => setPause(x)}
                className="iSlider w-100"
                styles={{
                  track: { background: 'var(--border-2)', width: '100%' },
                  active: { background: 'var(--accent)' },
                  thumb: { background: '#fff', width: 14, height: 14 },
                }}
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Convert;
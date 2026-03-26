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

function LearnSign() {
  const [bot, setBot] = useState(ybot);
  const [speed, setSpeed] = useState(0.1);
  const [pause, setPause] = useState(800);
  const [avatarLoading, setAvatarLoading] = useState(true);

  // Gamification States
  const [mode, setMode] = useState('dictionary'); // 'dictionary' or 'quiz'
  const [quizTarget, setQuizTarget] = useState(null);
  const [quizOptions, setQuizOptions] = useState([]);
  const [quizFeedback, setQuizFeedback] = useState(null);

  const componentRef = useRef({});
  const { current: ref } = componentRef;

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

    ref.camera = new THREE.PerspectiveCamera(
        30,
        window.innerWidth*0.57 / (window.innerHeight - 70),
        0.1,
        1000
    )

    ref.renderer = new THREE.WebGLRenderer({ antialias: true });
    ref.renderer.setSize(window.innerWidth * 0.57, (window.innerHeight - 70));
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
          if ( child.type === 'SkinnedMesh' ) {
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
    if(ref.animations.length === 0){
        ref.pending = false;
      return ;
    }
    requestAnimationFrame(ref.animate);
    if(ref.animations[0].length){
        if(!ref.flag) {
          for(let i=0;i<ref.animations[0].length;){
            let [boneName, action, axis, limit, sign] = ref.animations[0][i]
            if(sign === "+" && ref.avatar.getObjectByName(boneName)[action][axis] < limit){
                ref.avatar.getObjectByName(boneName)[action][axis] += speed;
                ref.avatar.getObjectByName(boneName)[action][axis] = Math.min(ref.avatar.getObjectByName(boneName)[action][axis], limit);
                i++;
            }
            else if(sign === "-" && ref.avatar.getObjectByName(boneName)[action][axis] > limit){
                ref.avatar.getObjectByName(boneName)[action][axis] -= speed;
                ref.avatar.getObjectByName(boneName)[action][axis] = Math.max(ref.avatar.getObjectByName(boneName)[action][axis], limit);
                i++;
            }
            else{
                ref.animations[0].splice(i, 1);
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

  let alphaButtons = [];
  for (let i = 0; i < 26; i++) {
    alphaButtons.push(
        <button key={i} className='sign-btn' onClick={()=>{
          if(ref.animations.length === 0){
            alphabets[String.fromCharCode(i + 65)](ref);
          }
        }}>
            {String.fromCharCode(i + 65)}
        </button>
    );
  }

  let wordButtons = [];
  for (let i = 0; i < words.wordList.length; i++) {
    wordButtons.push(
        <button key={`word-${i}`} className='sign-btn' onClick={()=>{
          if(ref.animations.length === 0){
            words[words.wordList[i]](ref);
          }
        }}>
            {words.wordList[i]}
        </button>
    );
  }

  // ── Quiz Gamification Logic ──
  const startQuizRound = () => {
    setQuizFeedback(null);
    const allLabels = [...Array.from({length: 26}, (_, i) => String.fromCharCode(i + 65)), ...words.wordList];
    const target = allLabels[Math.floor(Math.random() * allLabels.length)];
    setQuizTarget(target);

    // Generate 3 random wrong options
    let wrongOptions = [];
    while (wrongOptions.length < 3) {
      let rand = allLabels[Math.floor(Math.random() * allLabels.length)];
      if (rand !== target && !wrongOptions.includes(rand)) {
        wrongOptions.push(rand);
      }
    }
    
    // Shuffle Target + Wrongs
    const options = [target, ...wrongOptions].sort(() => Math.random() - 0.5);
    setQuizOptions(options);

    // Play Animation
    if (target.length === 1) {
      alphabets[target](ref);
    } else {
      words[target](ref);
    }
  };

  const handleQuizGuess = (guess) => {
    if (guess === quizTarget) {
      setQuizFeedback({ type: 'success', text: 'Correct! 🎉' });
      setTimeout(startQuizRound, 1500); // Auto next
    } else {
      setQuizFeedback({ type: 'error', text: 'Wrong, try again! ❌' });
    }
  };

  const replayQuizAnimation = () => {
    if (!quizTarget) return;
    if (quizTarget.length === 1) alphabets[quizTarget](ref);
    else words[quizTarget](ref);
  };

  useEffect(() => {
    if (mode === 'quiz' && !quizTarget) {
      startQuizRound();
    }
  }, [mode]);

  return (
    <div className="page-wrapper">
      <div className="container-fluid px-3 px-md-4">
        <div className="row g-3">

          {/* ── Left: Sign buttons or Quiz ── */}
          <div className="col-md-3 flex-column d-flex gap-3">
            
            {/* Mode Switcher */}
            <div className="ui-card p-2 d-flex">
              <button 
                className="btn w-50" 
                style={{ background: mode==='dictionary' ? 'var(--accent)' : 'transparent', color: mode==='dictionary' ? '#fff' : 'var(--text-secondary)', fontWeight: 600, fontSize: '0.85rem' }}
                onClick={() => setMode('dictionary')}>
                Dictionary
              </button>
              <button 
                className="btn w-50" 
                style={{ background: mode==='quiz' ? 'var(--blue)' : 'transparent', color: mode==='quiz' ? '#fff' : 'var(--text-secondary)', fontWeight: 600, fontSize: '0.85rem' }}
                onClick={() => setMode('quiz')}>
                Quiz Mode
              </button>
            </div>

            <div className="ui-card flex-grow-1" style={{ height: 'calc(100vh - 200px)', overflowY: 'auto' }}>
              
              {mode === 'dictionary' ? (
                <>
                  <p className="sign-section-title"><i className="fa fa-font me-2"/>Alphabets</p>
                  <div className="row g-2">
                    {alphaButtons.map((btn, idx) => <div className="col-3" key={idx}>{btn}</div>)}
                  </div>
                  <p className="sign-section-title" style={{ marginTop: 24 }}><i className="fa fa-list me-2"/>Words</p>
                  <div className="row g-2">
                    {wordButtons.map((btn, idx) => <div className="col-6" key={idx}>{btn}</div>)}
                  </div>
                </>
              ) : (
                <div className="d-flex flex-column align-items-center justify-content-center text-center mt-4">
                  <i className="fa fa-gamepad fa-3x mb-3" style={{ color: 'var(--cyan)' }}></i>
                  <h5 style={{ color: 'var(--text-primary)', fontWeight: 700 }}>Guess the Sign!</h5>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Watch the avatar and select the correct option below.</p>
                  
                  <div className="w-100 mt-4 d-flex flex-column gap-2">
                    {quizOptions.map((opt, idx) => (
                       <button key={idx} className="btn" 
                          onClick={() => handleQuizGuess(opt)}
                          style={{
                            background: 'var(--bg-input)', border: '1px solid var(--border)', color: '#fff', borderRadius: '10px', padding: '12px', fontWeight: 600, transition: 'all 0.2s', width: '100%'
                          }}>
                         {opt}
                       </button>
                    ))}
                  </div>

                  {quizFeedback && (
                    <div className="mt-4 p-2 w-100" style={{ background: quizFeedback.type==='success' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)', color: quizFeedback.type==='success' ? 'var(--green)' : 'var(--red)', borderRadius: '10px', fontWeight: 700, border: `1px solid ${quizFeedback.type==='success' ? 'var(--green)' : 'var(--red)'}` }}>
                      {quizFeedback.text}
                    </div>
                  )}

                  <button className="btn-ghost mt-4 w-100" onClick={replayQuizAnimation}>
                    <i className="fa fa-repeat me-2"/>Replay Animation
                  </button>
                </div>
              )}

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

            <div className="ui-card">
              <p className="section-label text-center"><i className="fa fa-user me-2"/>Select Avatar</p>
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

            <div className="ui-card">
              <p className="section-label"><i className="fa fa-sliders me-2"/>Animation Settings</p>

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

export default LearnSign;

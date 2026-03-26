# AI Powered Sign Language Translator
**Project Presentation Documentation**
**Created By:** Adithya Jayaraman and Alister Lal

---

## 1. Project Overview & Objective
The **AI Powered Sign Language Translator** is an advanced web-based application designed to bridge the communication gap between the hearing/speech impaired community and the general public. It provides a real-time, bidirectional translation system:
- **Speech/Text to Sign Language:** Converts spoken English or typed text into a 3D animated avatar performing the corresponding sign gestures.
- **Sign Language to Speech:** Utilizes the user's webcam to track their hands in real-time, recognizes the sign language gesture being performed, and translates it into spoken English audio.

This project sits at the intersection of **Human-Computer Interaction (HCI)**, **Computer Vision**, and **3D Computer Graphics**.

---

## 2. System Architecture & Tech Stack
The project is built entirely on modern web technologies, running directly in the browser without requiring heavy server-side processing for the AI models.

- **Frontend Interface:** Built using **React.js**. We implemented a modern "Glassmorphism" UI with dark themes, ensuring the application is visually accessible and highly responsive.
- **3D Graphics Engine:** **Three.js** (WebGL) handles the rendering, lighting, and skeletal manipulation of the 3D Avatars (`Xbot` and `Ybot`).
- **Computer Vision Pipeline:** **Google's MediaPipe** (`@mediapipe/hands`) handles real-time hand-tracking.
- **Gesture Estimator:** **Fingerpose** (`fingerpose` npm package) is used to classify the tracked hand coordinates into specific known gestures.
- **Native Browser APIs:** The **Web Speech API** is utilized for both Speech-to-Text (converting mic input to text) and Text-to-Speech (reading detected signs out loud).

---

## 3. How the AI Models Work (The "Detection" Pipeline)

When explaining "How the model was trained," it's important to clarify that our system operates via a **two-step pipeline** utilizing a pre-trained Deep Learning model combined with a custom Heuristic/Algorithmic matching model.

### Step A: Hand Tracking (MediaPipe)
Instead of training a neural network from scratch on thousands of images of signs (which is often slow and inaccurate in varying lighting), we rely on **Google's MediaPipe Hands**.
- **How it was trained:** Google trained MediaPipe using supervised learning on a massive dataset of ~30,000 diverse, real-world images with 21 manually annotated 3D hand landmarks, alongside a synthetic 3D hand model.
- **How it works:** When the user turns on the camera, MediaPipe runs a blazing-fast Machine Learning model directly in the browser. It crops the hand from the video feed and outputs **21 precise 3D (x, y, z) spatial coordinates** (landmarks) representing the joints of the hand (e.g., fingertips, knuckles, wrist).

### Step B: Gesture Recognition (Fingerpose)
Once we have the 21 3D coordinates, we need to know what "Sign" they form. Instead of using another dense neural network, we use the **Fingerpose** algorithm for robust, mathematical gesture estimation.
- **How we "Train" our Custom Signs:** Instead of feeding images, we mathematically define the state of each finger for a gesture. We programmatically rule whether a finger is `NoCurl` (straight), `HalfCurl`, or `FullCurl` (bent). We also define the `Direction` (e.g., `VerticalUp`, `HorizontalLeft`).
- **Example - "HELLO":** We tell the algorithm: _"If all 5 fingers are NoCurl (straight) and pointing VerticalUp... that is the HELLO sign."_
- **Example - "FIST":** We tell the algorithm: _"If all 5 fingers are FullCurl (bent)... that is the FIST sign."_
- **Matching:** The `Fingerpose` library analyzes the 21 coordinates from MediaPipe, calculates the angles of the joints, determines the curl/direction of the user's real hand, and scores it against our programmed definitions. If the confidence score is high (above 7.5/10), the application recognizes the sign!

---

## 4. How the 3D Avatar Works (The "Conversion" Pipeline)

When translating text/speech to sign language, we don't play pre-recorded videos. We dynamically render a 3D character.

### 4.1. Skeletal Rigging
The avatars (`Xbot` and `Ybot`) are `.glb` (GLTF) files equipped with a **Mixamo Skeletal Rig**. This means the 3D mesh has invisible "bones" inside it (e.g., `RightArm`, `RightForeArm`, `RightHandIndex1`).

### 4.2. Mathematical Animation Algorithms
To make the avatar sign, we wrote custom JavaScript functions that directly manipulate the rotation of these bones along their X, Y, and Z axes using `Three.js` mathematics (Radians/Euler angles). 
- If the user says "HELLO", the system calls the `HELLO.js` animation script.
- The script uses `requestAnimationFrame` to gradually increase the `Z-axis` rotation of the avatar's shoulder bone over time, raising the arm framing. It then slightly rotates the wrist back and forth to simulate a wave.

In the **Detect Sign** module, we combined both pipelines: when MediaPipe detects a "HELLO" from your webcam, it immediately triggers the Three.js `HELLO.js` animation, causing the Avatar to mirror your movement in real-time.

---

## 5. UI/UX and HCI (Human-Computer Interaction) Considerations
The project was heavily refined for user experience:
- **Sentence Builder:** Recognizing isolating deaf communication, we built an "Action Chip" sentence builder. As the camera detects individual signs, they are added to a visual sentence bar. The user can then click "Speak" to have the entire sentence vocalized at once via the Web Speech API.
- **Confidence Metric Visuals:** The interface provides a live progress bar representing the AI's confidence score (0-100%). This gives the user immediate visual feedback on whether they need to adjust their hand position to the camera.
- **Glassmorphism & Dark Mode:** Specifically designed to reduce eye strain and provide high contrast, ensuring the green/red status indicators and vibrant 3D elements stand out cleanly for users.

---

## Conclusion
This toolkit represents a highly scalable architecture. Because the gesture recognition is mathematically defined rather than image-trained, adding new words to the sign language dictionary does not require thousands of new photos or hours of GPU training time—it simply requires programming the mathematical angles of the new gesture into the database and mapping it to a 3D bone animation.

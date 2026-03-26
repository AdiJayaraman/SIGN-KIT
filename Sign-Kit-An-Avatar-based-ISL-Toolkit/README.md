# AI Powered Sign Language Translator

**Created by: Adithya Jayaraman and Alister Lal**

## Overview
The **AI Powered Sign Language Translator** is a cutting-edge web application designed to bridge the communication gap between the hearing/speech impaired community and the general public. Built with a highly premium, dark-themed "glassmorphism" user interface, the system leverages modern artificial intelligence, 3D graphics, and computer vision technologies to provide real-time, bidirectional sign language translation.

## 🚀 Core Features

### 1. 🎤 Convert (Speech & Text to Sign)
This module acts as a digital interpreter. Users can type English text or use their microphone (Speech-to-Text via Web Speech API) to input sentences. The application processes the text and commands a real-time **3D Avatar** to seamlessly animate and perform the corresponding sign language gestures.

### 2. 📚 Learn Sign (Interactive Dictionary & Gamification)
An extensive, interactive educational module for anyone looking to learn sign language.
- Features a clean, categorized dictionary of alphabets and common words/gestures in a scrollable, modern "Action Chip" interface.
- Clicking any word triggers the 3D Avatar to instantly demonstrate the gesture.
- **New Quiz Mode:** A built-in gamification engine where the 3D Avatar signs a random word and the user must guess the correct sign from a dynamic multiple-choice list to test their knowledge.

### 3. 👁️ Detect Sign (Sign to Speech & Avatar Mirroring)
The "Holy Grail" feature of the application, transforming your webcam into a powerful AI interpreter.
- **Computer Vision Pipeline:** Utilizes Google's `MediaPipe Hands` and `Fingerpose` to actively track 21 3D hand landmarks in real-time from your webcam feed.
- **Instant Gesture Translation:** Detects complex hand signs (e.g., "Hello", "I Love You", "Thumbs Up", "Fist", "Spiderman") instantly with live confidence tracking.
- **Sentence Builder & Vocalization:** As signs are detected, users can capture them into a "Sentence Builder" and use the application's Text-to-Speech engine to speak the sentence out loud.
- **Live Avatar Mirroring:** In addition to speaking the signs, the 3D avatar dynamically mimics and performs the detected gestures in real-time right alongside your camera feed.

## ✨ Design & UI/UX
The UI and UX of this application have been meticulously engineered for a highly premium, modern feel:
- **Deep Dark Glassmorphism:** Replaced generic layouts with sleek, translucent, blurred glass components.
- **Immersive 3D Canvas:** Complete with studio lighting (Hemisphere and Ambient lights) to seamlessly blend the 3D Avatar into the dark application theme.
- **Feedback & Feedback:** Features custom action chips, glowing input boxes, and neon active-states.
- **Cinematic Loading:** High-end loading overlays when calibrating AI tracking models and downloading 3D GLTF avatar assets.

## 🛠️ Technology Stack
- **Frontend Framework:** React.js, React Router
- **3D Graphics & Animation:** Three.js, WebGL (via `GLTFLoader`), Custom Skeletal Animation joint manipulation algorithms.
- **Computer Vision / AI Engine:** MediaPipe (`@mediapipe/hands`, `@mediapipe/camera_utils`), `fingerpose` gesture estimator.
- **Styling UI:** Vanilla CSS3 with Custom Properties (CSS variables) for robust Design System theming, modern typography (`Space Grotesk`, `Inter`), Font Awesome icons, and Bootstrap grid integration.
- **Native Browser APIs:** Web Speech API for Continuous Speech Recognition (Speech-to-Text) and Speech Synthesis (Text-to-Speech).

## 💻 Local Installation & Setup

1. **Prerequisites:** Ensure you have Node.js and NPM installed on your machine.
2. **Navigate to the Client Directory:**
   Open the terminal and move to the `client` folder where the React application lives.
   ```bash
   cd client
   ```
3. **Install Dependencies:**
   ```bash
   npm install
   ```
   *(This installs React, Three.js, MediaPipe, etc.)*
4. **Start the Development Server:**
   ```bash
   npm start
   ```
   *The client app will launch and hot-reload locally on `http://localhost:3000`.*

---
*Created as an advanced AI + HCI solution to make communication universal.*

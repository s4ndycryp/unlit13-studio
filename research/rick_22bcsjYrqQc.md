1. [02:37] **Toolchain & Architecture**: Claude generates a JSON plan (`film.json`) for the entire video (camera movements, acting cues, sound) before any rendering occurs.
2. [03:37] **Two-Stage Production Pipeline**: Stage 1 builds the scene and animations in a browser-based preview (using three.js/vector representation); Stage 2 sends the data to Blender for final rendering.
3. [03:13] **Automated Validation Gates**: Run approximately 42 programmatic checks (e.g., face timing, named object presence, collision detection, camera rest percentage) on the JSON plan; zero fails required before rendering.
4. [02:03] **Pacing & Cuts**: Use long takes (typical shot length ~17.5s, cut frequency ~0.4 cuts per 10 seconds, or <1 cut every 20 seconds).
5. [02:09] **Camera Motion**: Keep the camera moving for ~67.5% of frames (slow, deliberate tracking) while maintaining a wide lens (73° lens height) positioned close to characters.
6. [02:26] **Character Rigidity/Keyframing**: Freeze characters completely once they land (no continuous "breathing" or bouncing loops), and keep characters from blinking while talking.
7. [05:22] **Character Design & Rigging**: Design 150+ custom 2D stick-figure / flat vector characters in code featuring meme faces, dynamic expressions, and lip-syncing.
8. [03:51] **Environment & Lighting**: Implement real material shaders in Blender featuring low-angle sun, long shadows, blue shade tinting, horizon haze, light shafts, and depth-of-field.
9. [03:55] **VFX & Polishing**: Add atmospheric effects (dust, sparks, smoke) during Stage 2 in Blender.
10. [03:58] **Sound Design**: Synchronize audio effects, background atmosphere, and music precisely to individual character actions and key narration words in the JSON plan.
11. [02:39] **Script Structure**: Formulate scripts with a striking, counter-intuitive fact as the very first line (no traditional intro) that builds progressively to a single narrative twist.
12. [03:16] **Text & Caption Anchoring**: Anchor captions word-by-word to the narration audio timestamps, ensuring text appears on screen precisely when spoken.
13. [07:16] **Rendering Infrastructure**: Render locally using Blender and Fish Audio API for voice synthesis, controlled via Claude Code commands.
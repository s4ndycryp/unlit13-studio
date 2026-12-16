1. **[00:58]** **Character Design - Turnaround Sheet**: Define front, three-quarter, side, and back views to establish 3D proportions for 2D-styled animation.
2. **[01:17]** **Character Lighting - Cel Shading**: Render the character's face with a pure white fill, a cel-shaded shadow on one side, and a soft highlight on the edge.
3. **[01:24]** **Dynamic Shading Direction**: Link the shading angle on character faces and clothing to the 3D scene's main light source position.
4. **[01:46]** **Dynamic Facial Expressions**: Avoid static emotion sets; pass reference expression faces to Claude to generate unique, context-appropriate expressions per frame.
5. **[02:08]** **Facial Expression Transitions**: Animate emotion shifts across 10 frames, moving eyebrows first, followed by the mouth, and hiding eye-shape changes inside a blink.
6. **[02:33]** **Clothing Deformation**: Map clothing textures onto an invisible 3D cylindrical body mesh so stripes, buttons, and pockets compress and shift toward the edges when rotating.
7. **[02:49]** **Garment Lighting & Texturing**: Apply scene lighting, soft sheen, edge highlights, and fold lines to clothing, ensuring external shadows cast by objects project onto the fabric.
8. **[03:12]** **Accessory Rotation**: Redraw hats and hair every frame to match the head's tilt angle and apply independent highlights.
9. **[03:21]** **3D Prop Integration**: Insert real 3D objects (e.g., saws, steering wheels) into the scene and pin character hands to their contact points.
10. **[03:48]** **Skeletal Rigging**: Construct an underlying 3D stick-figure skeleton (hips, chest, head, knees, elbows, hands, feet) to drive character movement without sliding feet.
11. **[04:08]** **Per-Frame 2D Redrawing**: Redraw the character's body, arms, legs, clothing, face, and hat in 2D on every single frame to match the underlying 3D skeleton pose.
12. **[04:47]** **Procedural 3D World Generation**: Generate all 3D environment assets (terrain, roads, guardrails, grass, sky, props) procedurally from code using scripts (e.g., `buildworld(scene)`), avoiding pasted models.
13. **[05:01]** **Rigged Object Animation**: Construct 3D environment objects with independent parts (doors, wheels, blades) so they can animate dynamically (e.g., car doors open to show interior seats/pedals, saw blades spin, guardrails bend on impact).
14. **[05:17]** **Texture Detailing**: Apply high-detail textures to all surfaces (cracks and stones on roads, stitching on seats, dirt and bolts on signs).
15. **[05:46]** **Realistic Sun & Shadows**: Implement a directional sun light source that casts real-time object shadows on the ground and soft cloud shadows across fields.
16. **[06:02]** **Time-of-Day Transitions**: Shift scene lighting from daytime to sunset and night, activating vehicle headlights and tail lights while maintaining white, un-muddied character faces.
17. **[06:37]** **Story-Driven Camera Zoom**: Animate smooth camera zooms focused precisely on dialogue subjects or actions (e.g., zooming on a saw cutting or coffee spilling) and ease back out.
18. **[06:52]** **Dynamic Camera Angles**: Use varied camera angles (road-level next to grooves, high-up highway views, side window shots, driver POV) with smooth camera trajectories and zero sudden cuts.
19. **[07:03]** **Synchronized Sound Effects**: Place real audio recordings (saw cutting, car passing, rail crunch, coffee splash) precisely on the frame of screen action.
20. **[07:22]** **Audio Mixing**: Balance background music volume underneath the voiceover track to set the mood without masking speech.
21. **[07:29]** **Pre-Planned Scene Scripting**: Write detailed text prompts specifying camera moves, angles, character actions, and line-by-line scene events before generation.
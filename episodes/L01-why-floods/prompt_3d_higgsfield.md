# Prompt: "Why Do Floods Happen?" as a 3D animated film with the Higgsfield Affan avatar

Paste everything below the line into a new chat.

---

You are producing a 3D animated version of an existing kids' science video for my YouTube channel **The Curious Affan**. Reply to me in Malay with short progress notes. The video itself stays in English.

## The goal

Episode **L01 "Why Do Floods Happen?"** already exists as a simple three.js animation:
- 16:9, 1920×1080, English, 5:15.
- It uses a single take of Affan's narration.

I want the **same episode, same narration, same timing**, re-made as a polished 3D animated film:
- Affan is my **Higgsfield 3D avatar** (reference images below).
- Every shot is generated with Higgsfield: a keyframe image first, then image-to-video.
- Affan's voice must stay exactly the same, so **reuse the existing narration MP3**.
- Do **not** generate new narration.

## Assets

All files are in the public repo `DrAzren/thecuriousaffan`, pinned to commit `4d07be1ebdff53afcc691e89cd77d3abbecc25cb`. Base URL:
`https://raw.githubusercontent.com/DrAzren/thecuriousaffan/4d07be1ebdff53afcc691e89cd77d3abbecc25cb/`

| What | Path (append to the base URL) |
|---|---|
| Affan avatar, front (Higgsfield) | `assets/characters/affan_v2_front.webp` |
| Affan avatar, side (Higgsfield) | `assets/characters/affan_v2_side.webp` |
| **Narration (Affan's voice, final take, 312.3 s)** | `episodes/L01-why-floods/audio/narration.mp3` |
| Word timings of the narration (JSON: text/start/end) | `episodes/L01-why-floods/audio/narration_words.json` |
| Script with emotion tags | `episodes/L01-why-floods/script.md` |
| The existing three.js version (animatic: timing and staging reference) | `episodes/L01-why-floods/output/TheCuriousAffan_L01_Why_Do_Floods_Happen.mp4` |
| The existing thumbnail | `episodes/L01-why-floods/output/thumbnail.jpg` |
| Short description and tags | `episodes/L01-why-floods/output/description.txt`, `episodes/L01-why-floods/meta.json` |

**Voice rule:**
- The narration MP3 is Affan's voice: ElevenLabs voice "Affan Clone" (`SWeRblhHSTbOWopHnsB5`), model `eleven_v4`.
- Use the file as it is.
- If a line ever must be re-recorded, ask me first. Then make exactly **one** ElevenLabs generation with that voice and model, and never retry a generation call.

## Affan: character bible (keep him identical in every shot)

**Age and build**
- A Malaysian boy of about 7.
- Stylised 3D animation look: big head, soft rounded features.

**Face and hair**
- Warm light-brown skin, big brown eyes.
- **Black rectangular glasses** with small blue accents at the hinges.
- Short dark-brown hair with a side-swept fringe and a little tuft on top.
- Friendly closed-mouth smile at rest.

**Outfit (never change it)**
- **Navy zip hoodie, worn open.** Each sleeve has a white band and a coral band, plus a coral cuff with navy-and-white stripes. There is a white band across the chest, and the drawstrings are white.
- Plain **coral T-shirt**.
- Navy jogger trousers.
- White sneakers with coral and blue panels.

**Personality and acting**
- Curious, energetic and warm. He talks straight to the camera like a kids' show host.
- Big expressive reactions: gasps, "wheee!", thinking pose with a finger on his chin, thumbs up.

Create a Higgsfield character/element (Soul ID or reference element) from the front and side images first. Reuse that element in **every** image generation so Affan stays on-model. Do not introduce other recurring characters; Atuk is mentioned but never shown.

## Look and world

- **Style:** bright, high-quality stylised 3D animation, like a modern animated feature for kids. Soft global illumination and saturated but natural colours. Clean and readable, with no text baked into the images.
- **Frame:** always 16:9.
- **Setting:** Malaysia. Atuk's **traditional Malay kampung house on wooden stilts**:
  - plank walls, zinc gable roof, a front verandah with a railing, and a wooden staircase of 7 steps;
  - coconut palms and banana plants around it;
  - during the monsoon, heavy rain and brown floodwater rising up the stilts and the stairs;
  - at the end, sunny again, with the flood gone.
- **Tiny-Affan sequences:** Affan "shrinks smaller than a raindrop" and rides a glowing bubble of water vapour from the sea up into a cloud. Keep the same character at a tiny scale, with a dreamy, wondrous look.

## Shot list (times are from the narration; keep them)

Each row is one clip. Times are in seconds, and the **Narration** column is what Affan says over the clip.
- Make the clip at least as long as its slot, then trim it to the exact slot in the edit.
- Slots up to 10 s can be one generation.
- Split longer slots into the sub-shots listed.
- **Lip-sync** (rows marked LS): Affan is on camera speaking. Use a Higgsfield talking/lip-sync model driven by that exact slice of `narration.mp3`, cut with ffmpeg using the times given.
- **Other rows:** voice-over only. Affan is either not visible or reacting without lip-sync.

### Cold open: the flood at Atuk's house (0 – 15.3)
| # | Time | Narration | Shot |
|---|---|---|---|
| 1 | 0.0–1.7 | "Whoa!" | Wide establishing shot of the kampung house on stilts in pouring rain. Brown floodwater surrounds the house. Affan on the verandah gasps (wow face). Slow push-in. |
| 2 | 1.7–6.4 LS | "It's been raining for three whole days at Atuk's house… and look!" | Medium shot of Affan on the verandah, worried. Rain streaks, wet planks. On "look!" he points down at the stairs. |
| 3 | 6.4–8.9 | "The water is climbing up the stairs!" | Low angle at the staircase: brown water rising step by step, ripples and raindrops. |
| 4 | 8.9–11.3 | "My slipper is floating away!" | A small blue rubber slipper drifts away on the floodwater; Affan reaches out from the verandah in the background. |
| 5 | 11.3–13.6 LS | "Where did ALL this water come from?" | Close-up: Affan in his thinking pose, puzzled. |
| 6 | 13.6–15.3 | "Why do floods happen?" | Pull back to the wide house in the rain; Affan throws both arms up. (Title card added in the edit.) |

### Intro (15.3 – 32.8), bright studio
| # | Time | Narration | Shot |
|---|---|---|---|
| 7 | 15.3–20.4 LS | "Hi, I'm Affan! And today, we're going on a giant adventure." | Bright sky-blue studio with a round stage and soft floating clouds. Affan waves to camera. |
| 8 | 20.4–24.4 | "I'm going to shrink down… smaller than a raindrop…" | Affan shrinks in a swirl of sparkles; the camera dives down to the now-tiny Affan beside a raindrop. |
| 9 | 24.4–30.7 | "…and ride the water all the way from the sea, up into the clouds, and right back to Atuk's front door!" | Wide view of a sunny landscape: sea, beach, a green hill and a river. Tiny Affan in a glowing bubble flies from the sea up towards a cloud. |
| 10 | 30.7–32.8 LS | "Ready? Let's go!" | Close-up: Affan in the studio pumps a fist ("Let's go!"), then a swirl transition. |

### The guess (32.8 – 52.0), studio
| # | Time | Narration | Shot |
|---|---|---|---|
| 11 | 32.8–37.3 LS | "But first, let's guess! Why do you think floods happen?" | Affan, finger on chin, asking the viewer. |
| 12 | 37.3–41.6 | "Think hard… three… two… one!" | Affan thinking hard with question marks floating; a countdown 3-2-1 is added in the edit. |
| 13 | 41.6–45.8 LS | "Did you say, because it rains a lot? That's right!" | Affan smiles, then gives a big thumbs up. |
| 14 | 45.8–52.0 LS | "…but that's not the whole story! There are three secret reasons. Let's find them!" | Affan wags a finger playfully, then three glowing mystery cards with "?" float up beside him. |

### Secret 1: the water comes from the sea (52.0 – 104.5)
| # | Time | Narration | Shot |
|---|---|---|---|
| 15 | 52.0–56.1 | "Secret number one… the water comes from the sea! Look," | Sunlit sea and beach. Tiny Affan floats in his bubble on the waves. |
| 16 | 56.1–63.6 | "the Sun is shining on the ocean. The warm water slowly turns into an invisible gas, called water vapour." | The sun glows over the sea; shimmering wisps of vapour rise from the water. |
| 17 | 63.6–69.3 | "It floats up, up, up into the sky. That's called evaporation!" | Vapour rises in a column; the camera tilts up with it. |
| 18 | 69.3–72.1 | "Wheee! I'm floating up with it!" | Tiny Affan in his bubble rises fast with the vapour, arms up, delighted. |
| 19 | 72.1–79.6 | "High in the sky, the air is cold. The vapour cools down and turns into tiny, tiny water droplets." | High altitude with a cooler blue light. Affan shivers ("brrr"); the vapour condenses into sparkling tiny droplets. |
| 20 | 79.6–85.9 | "Millions of droplets crowd together… and make a cloud! That's called condensation." | Droplets gather into a big fluffy white cloud around tiny Affan. |
| 21 | 85.9–93.6 | "In Malaysia, from November to March, strong winds called the northeast monsoon blow across the South China Sea." | A stylised 3D relief map of Peninsular Malaysia, Borneo and the South China Sea, with wind streams blowing from the north-east. |
| 22 | 93.6–99.6 | "They push huge, dark rain clouds towards the east coast. That's the monsoon season!" | Same map: big dark grey clouds roll over the sea onto the east coast of the peninsula, with rain starting. |
| 23 | 99.6–104.5 | "But wait… these clouds are getting heavier… and darker…" | Tiny Affan inside a cloud that turns dark grey; he looks worried. |

### Secret 2: the ground gets full (104.5 – 155.2)
| # | Time | Narration | Shot |
|---|---|---|---|
| 24 | 104.5–108.3 | "Secret number two… the ground gets full!" | A cut-away diorama: on the left a block of soil with grass and trees (cross-section showing earth layers); on the right a block of town with a road, buildings and a drain. |
| 25 | 108.3–116.9 | "Inside the cloud, tiny droplets bump into each other and join together. They grow bigger and bigger, until they're too heavy to float." | Inside the cloud: glassy droplets merge into one big drop; tiny Affan watches beside it. |
| 26 | 116.9–121.0 | "Then… SPLASH! They fall as rain!" | The big drop falls with a splash, then heavy rain pours from the dark cloud over the landscape. |
| 27 | 121.0–127.4 | "When rain lands on the ground, the soil soaks it up, just like a sponge. Trees and grass drink it too." | Soil cross-section: raindrops sink into the earth; roots drink. |
| 28 | 127.4–134.5 | "But when it rains for days and days, the soil gets completely full. It can't soak up any more!" | Time-lapse: the water level inside the soil rises to the top until it is full. |
| 29 | 134.5–137.7 | "So the water runs over the top of the ground instead." | A sheet of water runs across the soaked ground surface. |
| 30 | 137.7–145.0 | "And in towns, there are roads, car parks and concrete everywhere. Water can't sink into them at all!" | The town block in rain: water pools on roads and car parks. |
| 31 | 145.0–149.9 | "And if the drains are blocked with rubbish, the water has nowhere to go." | Close-up of a drain grate clogged with plastic bottles and wrappers; water rising over the kerb. |
| 32 | 149.9–155.2 | "So where does all that water go? It all flows… to the river!" | Aerial view: little streams of water run across the fields into a river. |

### Secret 3: the river overflows (155.2 – 186.6)
| # | Time | Narration | Shot |
|---|---|---|---|
| 33 | 155.2–159.0 | "Secret number three… the river overflows!" | A river valley with kampung houses, rice fields and palms under a grey sky. |
| 34 | 159.0–163.7 | "A river is like a giant pipe, carrying water from the hills down to the sea." | Drone fly-along the river from green hills down to the sea. |
| 35 | 163.7–169.6 | "But during the monsoon, water pours into the river faster than the river can carry it away." | Heavy rain; side streams pour into the river and it turns brown and fast. |
| 36 | 169.6–175.1 | "The river gets higher… and higher… until it spills over its banks!" | The river rises and spills over its banks onto the fields. |
| 37 | 175.1–183.6 | "And sometimes, the sea has a very high tide. Then the river can't flow out to the sea quickly, so the water backs up even more." | At the river mouth, high-tide waves push in; the water backs up upstream. |
| 38 | 183.6–186.6 | "And that… is a FLOOD!" | Wide aerial: houses and fields under brown floodwater. |

### Back home: houses on stilts (186.6 – 200.6)
| # | Time | Narration | Shot |
|---|---|---|---|
| 39 | 186.6–190.6 LS | "Now I understand why the water reached Atuk's stairs! And guess what?" | Affan (normal size again) on Atuk's verandah, light rain, smiling. |
| 40 | 190.6–194.5 | "Atuk's house stands on tall wooden legs, called stilts." | Low side angle showing the wooden stilts standing in the floodwater. |
| 41 | 194.5–200.6 | "Traditional Malay houses are built up high, so floodwater can flow underneath. Clever, right?" | Wide side view with water flowing under the house; end on Affan's thumbs up ("Clever, right?" can be LS). |

### Experiment at home (200.6 – 231.4)
| # | Time | Narration | Shot |
|---|---|---|---|
| 42 | 200.6–208.2 LS | "Now, let's try an experiment at home! Ask a grown-up to help you. You need a sponge, a plate, and a cup of water." | A cosy kitchen table: a yellow sponge on a tray, a white plate and a blue cup of water. Affan presents them. |
| 43 | 208.2–214.8 | "First, pour a little water onto a dry sponge. See? It soaks it all up, just like the soil!" | Close-up: water pours onto the dry sponge and disappears into it. |
| 44 | 214.8–222.4 | "Now keep pouring… The sponge gets full, and the water starts running off! That's what happens when it rains for days." | The sponge darkens and is full; water runs off onto the tray. |
| 45 | 222.4–231.4 | "Now pour some water onto the plate. The water runs straight off! That's just like the roads and concrete in a town. Easy!" | Water poured on the plate runs straight off. End on Affan: "Easy!" (LS). |

### Safety (231.4 – 256.5)
| # | Time | Narration | Shot |
|---|---|---|---|
| 46 | 231.4–236.8 LS | "But remember, floods can be dangerous. Never play or swim in floodwater." | Affan on the verandah, serious and caring, wagging a finger. |
| 47 | 236.8–244.8 | "The water can flow very fast, and it can hide sharp things, germs, electric wires, and even snakes!" | Fast brown floodwater; hints of a broken branch, a fallen cable and a snake swimming at a safe distance. Keep it gentle, not scary. |
| 48 | 244.8–250.3 LS | "Always stay with your family, listen to the grown-ups, and move to a safe place when they tell you." | Affan in the studio, warm and reassuring. |
| 49 | 250.3–256.5 | "Grown-ups can also pack an emergency bag, with a torch, drinking water, medicine and dry clothes." | An orange backpack; a torch, a water bottle, a first-aid box and folded clothes pop out one by one. |

### Quiz (256.5 – 284.6), studio with game-show energy
| # | Time | Narration | Shot |
|---|---|---|---|
| 50 | 256.5–258.3 LS | "Quiz time!" | Affan jumps with arms up; confetti. |
| 51 | 258.3–266.8 | Q1 "What is the rainy season with strong winds called? … Three… two… one… The monsoon!" | Affan thinking, then a thumbs up at the answer. |
| 52 | 266.8–275.8 | Q2 "Why do towns flood so quickly? … Because roads and concrete can't soak up water!" | Same staging. |
| 53 | 275.8–284.6 | Q3 "Can we play in floodwater? … NO WAY!" | Affan shakes his head and wags a finger at "NO WAY!". |

### Did you know? (284.6 – 295.9)
| # | Time | Narration | Shot |
|---|---|---|---|
| 54 | 284.6–295.9 | "Did you know? Even one small, fluffy cloud can hold water as heavy as about one hundred elephants! That's why heavy rain can bring SO much water!" | A giant balance scale: one fluffy cloud on one pan, a herd of elephants on the other, balanced. Affan stands below, amazed. |

### Wrap-up (295.9 – 312.4)
| # | Time | Narration | Shot |
|---|---|---|---|
| 55 | 295.9–302.8 LS | "Waaah! So floods happen when lots of rain falls, the ground gets full, and the river overflows!" | Atuk's house in bright sunshine, the flood gone. Affan happy on the verandah. |
| 56 | 302.8–305.4 LS | "Little questions… big discoveries!" | Affan, arms wide, sparkles around him. |
| 57 | 305.4–310.1 LS | "Next time, I'm going to shrink down and travel inside my own tummy!" | Affan pats his tummy and grins mischievously. |
| 58 | 310.1–312.4 LS | "What should we wonder about next?" | Affan in his thinking pose, looking at the viewer. |
| 59 | 312.4–315.5 | (music) | Outro: Affan on the left with a glowing ring; the series logo on the right. Take the existing outro from the reference MP4 (last 3.1 s) or recreate it. |

## Production rules

1. **Plan and budget first.** Before generating anything:
   - Check my Higgsfield balance and estimate the cost of every image and video in the shot list.
   - Show me the total and wait for my "OK".
   - If it is too much, propose a cheaper plan, e.g. fewer cuts, reusing keyframes, or shorter clips held with slow zooms.
2. **Character first:** build the Affan element from the two reference images. Make one test keyframe (shot 2) and one test video for me to approve before batching.
3. **Keyframes:**
   - One image per shot, 16:9, always with the Affan element when he appears.
   - Keep the kampung house, the river valley and the studio consistent: reuse the first approved image of each location as a reference.
4. **Video:**
   - Image-to-video for each keyframe, using the camera move written in the shot.
   - Use lip-sync only for LS rows, with the exact narration slice.
   - Never regenerate the narration.
5. **Edit (ffmpeg):**
   - Trim each clip to its slot.
   - Lay the original `narration.mp3` on top from 0 s.
   - Add a soft music bed and rain/river/water effects at low volume under the voice. Use loudness about −14 LUFS.
   - Burn in simple captions from `narration_words.json` (bottom centre, chunks of up to 6 words).
   - Add the key title cards and labels: "WHY DO FLOODS HAPPEN?", "SECRET #1/#2/#3", "EVAPORATION!", "CONDENSATION!", "MONSOON SEASON!", the countdown "3-2-1", and the quiz questions and answers.
6. **Deliver:**
   - `TheCuriousAffan_L01_3D_Why_Do_Floods_Happen.mp4` (1920×1080, 30 fps, H.264, under 100 MB).
   - A new 16:9 thumbnail with the 3D Affan and the title "WHY DO FLOODS HAPPEN?".
   - Send both files to me.
7. **Publishing:**
   - The video is YouTube only, with the title `WHY DO FLOODS HAPPEN? | THE CURIOUS AFFAN` and the short description from `description.txt`.
   - Don't post or schedule anything without asking me.

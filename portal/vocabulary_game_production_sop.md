# 📚 Episode Vocabulary Game Production SOP & Blueprint (Consolidated Edition)

This Standard Operating Procedure (SOP) documents the complete, consolidated end-to-end workflow for batch producing interactive vocabulary games for 7-year-old ESL learners.

---

## 📋 Table of Contents
1. **Phase 1: Video Transcript & CEFR A1/A2 Word Selection Rule**
2. **Phase 2: Concreteness & Abstractness Classification Framework**
3. **Phase 3: 100% Unique 3D Pixar Cartoon & Multi-Panel Comic Rule (Zero Image Reuse)**
4. **Phase 4: Human-in-the-Loop Abstract Review Mechanism**
5. **Phase 5: Game Architecture & Multi-Episode Engine**
6. **Phase 6: Rebranding & Copyright Compliance**
7. **Phase 7: Automated Batch Engine & GitHub Publishing SOP**

---

## 🔬 Phase 1: Video Transcript & CEFR A1/A2 Word Selection Rule

### 🎯 Mandatory Triple Verification Criteria for Every Episode:
1. **Criterion 1 (CEFR A1 / A2 Priority with Max 2 B1 Fallback):** Selected target words MUST be classified as CEFR A1 Starter or A2 Elementary in the Cambridge English Vocabulary Profile for 7-year-old ESL learners. If insufficient unique A1/A2 words remain in the episode transcript, at most **2 B1 words** may be selected per episode. No B2/C1/C2 words allowed.
2. **Criterion 2 (100% Authentic Episode Transcript Verification):** Every selected target word MUST be verified directly against the official video episode dialogue transcript.
3. **Criterion 3 (Zero Duplicates Priority with Max 3 Reused Spoken Word Fallback):** Selected target words MUST be audited against `global_vocabulary_registry.md`. If all unique A1/A2/B1 words in the episode transcript are exhausted, at most **3 words** previously used in earlier episodes may be selected from the transcript to preserve 100% transcript authenticity.


To ensure words are 100% authentic to the video episode while remaining age-appropriate for a 7-year-old ESL student:

1. **Transcript Fetching & Local Persistence:** Fetch episode transcripts using `youtube-transcript-api` or MediaWiki/web API sources in Python, and **save the complete raw transcript text locally** at `transcripts/{ep_id}_transcript.txt` (or `{ep_id}_transcript.txt`) prior to word selection for future auditing, checking, or adjustment.
2. **CEFR A1/A2 Selection (With Max 2 B1 Fallback & Reused Spoken Word Cap):**
   - Filter transcript words to identify those belonging to **CEFR A1** and **CEFR A2**.
   - **CRITICAL RULE:** Pick 15 target words **directly spoken in the episode**. Prioritize A1/A2 words; if unavailable/exhausted, allow at most **2 B1 words** per episode.
   - **100% Transcript Verification:** Verify that 100% of selected target words are directly spoken in the episode dialogue transcript.
   - **Zero Duplicates & Fallback Limit:** Check against `global_vocabulary_registry.md`. If unique transcript words are exhausted, up to **3 words** from earlier episodes are permitted (must still be directly spoken in the transcript).
   - **Automatic Rejection:** Ignore B2, C1, C2 words spoken in the video episode during word selection.
   - **Natural Target Phrase Mandate:** When a target concept forms a multi-word phrasal verb, compound idiom, or fixed collocation where a single word distorts story meaning (e.g., `out of control` instead of `control`, `post box` instead of `post`, `wind up` instead of `wind`, `pop out` instead of `pop`), select the **complete natural phrase** (`out of control`, `wind up`, `pop out`, `post box`).
   - **Mandatory Local Transcript Persistence Mandate:** Ensure that from Episode 23 onwards, the full transcript file `transcripts/{ep_id}_transcript.txt` is created and stored in the repository.
   - **Image Semantic Meaning Audit & Zero-Duplicate Check Mandate (Rule 10):** Every episode's images MUST undergo automated and visual semantic audits before release. Run `python tools/audit_images.py {ep_id}` to verify: (1) no images are byte-identical copies or placeholders borrowed from other episodes/levels, (2) image paths strictly belong to `{ep_id}`, and (3) every image accurately depicts the specific statement and meaning of the level's sentence (e.g. for `table` in *"Put newspaper on the table"*, the image must depict laying newspaper on a table, never a bedroom or unrelated scene; for `brown`, the image must illustrate mixing paints to make brown, not a plain green canvas).

3. **Curate 15 Target Vocabulary Items:**
   - Target Word (CEFR A1/A2 directly from show; max 2 B1 fallback)
   - Full Sentence Statement (authentic to show)
   - Words Array + Distractor Words Array
   - Fill-in-the-Blank Sentence (for Normal mode)
   - Child-friendly emoji and pronunciation guide
   - **Traditional Chinese Multi-Meaning Explanations (`phonicsChineseExplanations[ep_id]`)**: Slash-separated synonyms (e.g., `腳踏車 / 自行車`) for both Phonics and Match stages.
   - **Traditional Chinese Sentence Translations (`orderChineseSentences[ep_id]`)**: Natural, kid-friendly Traditional Chinese sentence translations for all 15 levels (required from Episode 33 onwards for the Order stage).
   - **Pre-Release Heteronym TTS Audit (`python tools/audit_heteronyms.py {ep_id}`)**: Verify all `targetWord`, `words[]`, and `distractors[]` for English heteronyms (`live`/`lives`, `read`, `wind`, `tear`, `bow`, `close`, `lead`, `record`, etc.). Add per-level `ttsOverrides` whenever contextual pronunciation differs from browser TTS isolated defaults or `singleWordTtsMap`.


---

## 🧠 Phase 2: Concreteness & Abstractness Classification Framework

Evaluate all 15 curated A1/A2 words using the **3-Tier Psycholinguistic Concreteness Scale**:

| Tier | Definition | Visual Strategy | Examples |
| :--- | :--- | :--- | :--- |
| **Level 1: Highly Concrete** | Direct physical objects, body actions, or sensory states. | **Single Dedicated 3D Pixar Cartoon PNG** | *Rocket, Crab, Beach, Bucket, Fish, Shell* |
| **Level 2: Semi-Concrete** | Climate, posture, or relative physical properties with sensory cues. | **Single Dedicated 3D Pixar Cartoon PNG** | *Shine, Walk, Stuck, Dig, Grow* |
| **Level 3: Abstract** | Cognitive mental states, preferences, measurements, compound idioms. | **Multi-Panel (2-3 Panel) Comic Strip + Dual-Coding** | *Future, Remember, Pretend, Rescue, Special* |

---

56: ## 🎨 Phase 3: 100% Unique 3D Pixar Cartoon Rule (Zero Image Reuse)
57: 
58: **CRITICAL QUALITY MANDATE:**
59: 1. **Zero Image Reuse:** **NEVER reuse an image across multiple levels or episodes.** Every single target word across every episode must have its OWN unique, 100% dedicated, highly accurate image. Saving API quota by reusing images is **STRICTLY PROHIBITED**.
60: 2. **Visual Accuracy & Story Context:** Every image prompt must accurately reflect the target word within its **full sentence statement** and **video episode storyline context**.
61: 3. **Format:** Use **100% 3D Pixar/Disney style PNG cartoon illustrations** or multi-panel comics for abstract concepts.
62: 4. **Context-Driven Visual Alignment (No Out-of-Context Gadgets):** NEVER visually illustrate words out of context with unrelated literal objects/gadgets (e.g. for `control` in *"Garden out of control"*, NEVER render a remote control gadget; render an overgrown wild garden taking over paths. For `rusty` in *"A bit old and rusty mower"*, render a rusty lawn mower, not a key).


---

## 🔍 Phase 4: Human-in-the-Loop Abstract Review Mechanism

Before revising game source code for an episode:
1. Generate the 4 multi-panel comic strips for Level 3 abstract words.
2. Render a review artifact (`epX_abstract_comics_review.md`) displaying the comic strips and story panel descriptions.
3. Pause for user/parent review and feedback.

---

## 💻 Phase 5: Game Architecture & Multi-Episode Engine

1. **Multi-Episode Database (`app.js`):**
   - Central `episodeData` object containing `ep1`, `ep2`, `ep3`, `ep4`, etc.
   - Dynamic episode selector function (`selectEpisode(epKey)`).
2. **Landing Page Episode Menu (`index.html`):**
   - Interactive Episode Grid with episode cards (`episodeCard1`, `episodeCard2`, etc.).
   - Visual status badges (*Active 🟢* vs *Locked 🔴*).
3. **Interactive Game Stages:**
   - **Order / Easy 🟢 (Enhanced from Episode 33 Onwards):**
     - Sentence unscramble with voice guidance button (`Hear it!`).
     - **Traditional Chinese Sentence Translation (`#orderZhSentence` / `orderChineseSentences`)**: Displayed directly **underneath** the full-width level picture (`【中文句意】 ...`, keeping the image large via vertical `.pic-panel` column layout) immediately on entering each quiz so the child connects sentence meaning rather than matching sounds blindly.
     - **Middle-Slot Hint Mechanism (`#orderHintBtn`, 10 Hints per Episode)**: Prominent golden pill button (`💡 Hint (10 left)`, matching Phonics Hint size/style) that fills and locks the **middle placeholder slot** (`Math.floor(words.length / 2)`) with the exact correct word (`hint-locked`) so the child can visually divide the upper half and lower half of longer sentences. Resets to 10 on episode entry, stage switch, or Play Again (usable once per level).
   - **Listen 🔵 (Anti-Memorization & Word→Sentence Audio from Episode 33 Onwards):**
     - **Shuffled Question Order (`listenOrder`)**: All 15 levels are Fisher-Yates shuffled on every entry and *Play Again*. When returning to the Stage & Level Selector screen in Listen mode on Ep 33+, the ordered 1–15 word grid is hidden and replaced with a **"🎲 Start Shuffled Listen Challenge"** card.
     - **Single Audio Button Playing Word Followed by Sentence (`speakWordThenSentence`)**: Do NOT provide a separate "Hear Sentence" button. Both auto-play and tapping `"Hear Word!"` (`#listenReplayBtn`) speak the target word FIRST, pause ~500ms, and then speak the full sentence (`currentLevel.statement`) so learners practice the isolated word first while still getting sentence context to disambiguate similar pictures.
   - **Match 🧩 (Enhanced from Episode 33 Onwards):**
     - Tap matching word card for 3D picture (with 15-mistake reset rule).
     - **Traditional Chinese Multi-Meaning Explanations**: Upon selecting the correct word card (Ep 33+), display the styled `繁體中文釋義` dialogue box below `"Awesome Match! 🎯"` (visual display only, no Chinese TTS), matching the Phonics stage.
   - **Normal 🟡:** Fill-in-the-blank grammar review.
   - **Phonics 🟠 (Phonics V2 from Ep 23+, Chinese Explanations Ep 24+, Scaffolding Ep 26+):**
     - **Two Letters Emptied:** Exactly 2 audible letters (vowels and/or consonants) are blanked out (`<span class='phonics-blank-slot' data-slot='0'>_</span>` and `data-slot='1'`). Irregular digraphs and silent letters are avoided.
     - **4 Lowercase Letter Choices:** Player picks from 4 choices (2 targets + 2 distractors), all presented in lowercase.
     - **Explicit 'Confirm ✓' Button:** Validates the two selected letters.
     - **Persistent Wrong Highlighting & Tap-to-Clear:** Incorrect answers highlight wrong slot(s) in red (`#e53935` border, `#ffebee` background) accompanied by *"👆 Tap the red letters above (or cards below) to clear them!"*.
     - **Episode Attempt Cap (`20` for Ep 23–35; `25` for Ep 36+):** Mistake counter (`Attempts Left: 25 / 25 ❤️` for Ep 36+ via `getMaxPhonicsErrors()`) caps total mistakes per episode before resetting.
     - **Traditional Chinese Explanations (Ep 24+):** Displays multi-meaning slash-separated `繁體中文釋義` visually upon level completion (no Chinese TTS).
     - **Scaffolding (Ep 26+; Expanded Quotas Ep 36+):** Partial-correct feedback (`"letter {x} is correct! 😊"`, green for right slot / red for wrong slot) and top Hint button eliminating both distractor letter cards (`3` hints/episode for Ep 26–35; **`6` hints/episode for Ep 36+** via `getMaxPhonicsHints()`).
   - **Single-Word Heteronym TTS Protection (All Stages):**
     - Isolated single-word speech routes through `resolveSpokenText()` (checking per-level `ttsOverrides` first, then global `singleWordTtsMap`, e.g., `"live": "Liv"`, `"lives": "Liv's"`, `"read": "reed"`), while full multi-word sentences speak unmodified so browser TTS resolves context naturally.
     - Run `python tools/audit_heteronyms.py {ep_id}` before every release.

---

## ⚖️ Phase 6: Rebranding & Copyright Compliance

1. **Copyright-Safe Episode Naming Mandate:**
   - **NEVER** use exact trademarked show episode titles (e.g. avoid titles like *"Peppa Pig"*, *"George Catches a Cold"*, *"Daddy Pig's Office"*).
   - Transform all episode titles and main menu cards into original, copyright-safe, descriptive titles (e.g., *"Catching a Cold Day"*, *"Fun at the Office"*, *"Pirate Island Voyage"*, *"Garden Tiny Friends"*, *"Indoor Pool Fun"*).
2. **Code Titles & Subtitles:**
   - Use generic code titles (e.g. *Episode 1*, *Episode 2*, *Episode 16*).
   - Replace trademarked subtitles with generic descriptive adventure titles (*Autumn Wind, Time Treasure, Tide Pools, Eco Clean*).
3. **Protected Brand Names Check:**
   - Ensure 0 occurrences of protected brand names exist in `.html`, `.js`, or `.css` files.


---

## 🚀 Phase 7: Automated Batch Engine ("Generate Next 2 Episodes")

When the user triggers **"generate next 2 episodes"**:

1. **Progress Tracker:** Read `episode_tracker.json` to identify the next 2 unbuilt episodes.
2. **Batch Build:**
   - Extract transcript and select 15 CEFR A1/A2 words directly spoken in the episode.
   - Generate **15 dedicated, 100% unique 3D Pixar PNGs** per episode (zero image reuse).
   - Unlock card on `index.html`, update `app.js`, sync `portal/`, and push live to both `main` and `gh-pages` branches on GitHub.


---

## ⏳ Phase 8: Image Quota Management & Automated Scheduling SOP

When generating images for an episode:
1. **Sequential Image Generation:** Generate dedicated 3D Pixar images sequentially using `generate_image`.
2. **Quota Exhaustion Handling:** If an API quota error occurs (`429 Too Many Requests` / `RESOURCE_EXHAUSTED`):
   - Extract the exact `quotaResetTimeStamp` or `quotaResetDelay` from the error response.
   - Immediately schedule a timer using the `schedule` tool for the exact quota reset duration.
   - Do **NOT** poll or loop. Wait for the background timer notification.
3. **Post-Reset Batch Completion:** Upon timer trigger, resume generating the remaining images, then execute python integration scripts, update `global_vocabulary_registry.md`, sync `portal/`, and push live to `main` & `gh-pages` together in a single consolidated step.

window.onMatchAudioClick = function() {
  if (levels && levels[currentLevelIndex]) {
    speak(levels[currentLevelIndex].targetWord);
  }
};

window.onMenuClick = function() {
  try { playSound('click'); } catch (e) {}
  currentLevelIndex = 0;
  const gmContainer = document.getElementById('gameContainer');
  const stScr = document.getElementById('startScreen');
  if (gmContainer) gmContainer.classList.add('hidden');
  if (stScr) stScr.classList.remove('hidden');
  if (typeof renderLevelGrid === 'function') renderLevelGrid();
  if (typeof cancelChainedSpeech === 'function') cancelChainedSpeech();
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
};

window.onNextLevelClick = function() {
  try { playSound('click'); } catch (e) {}
  handleNextLevel();
};

window.onStageTabClick = function(diff) {
  try { playSound('click'); } catch (e) {}
  currentLevelIndex = 0;
  phonicsAttemptsLeft = (typeof getMaxPhonicsErrors === 'function') ? getMaxPhonicsErrors() : 20;
  phonicsHintsLeft = (typeof getMaxPhonicsHints === 'function') ? getMaxPhonicsHints() : 3;
  orderHintsLeft = 10;
  setDifficulty(diff);
  
  // Instant Launch Game for Selected Stage starting at Level 1
  const stScr = document.getElementById('startScreen');
  const gmContainer = document.getElementById('gameContainer');
  if (stScr) stScr.classList.add('hidden');
  if (gmContainer) gmContainer.classList.remove('hidden');
  try {
    initLevel();
  } catch (err) {
    console.error("Error in initLevel on stage tab click:", err);
  }
};


// Global Native OnClick Handlers for Bulletproof Navigation
window.onEpisodeCardClick = function(epKey) {
  try { playSound('click'); } catch (e) {}
  if (episodeData && episodeData[epKey]) {
    selectEpisode(epKey);
    const epScr = document.getElementById('episodeScreen');
    const stScr = document.getElementById('startScreen');
    if (epScr) epScr.classList.add('hidden');
    if (stScr) stScr.classList.remove('hidden');
  }
};

window.onLevelCardClick = function(index) {
  try { playSound('click'); } catch (e) {}
  if (currentDifficulty === 'listen' && typeof isListenEp33Plus === 'function' && isListenEp33Plus()) {
    currentLevelIndex = 0;
    buildListenOrder();
  } else {
    currentLevelIndex = index;
  }
  const stScr = document.getElementById('startScreen');
  const gmContainer = document.getElementById('gameContainer');
  if (stScr) stScr.classList.add('hidden');
  if (gmContainer) gmContainer.classList.remove('hidden');
  try {
    initLevel();
  } catch (err) {
    console.error("Error in initLevel:", err);
  }
};

// Vocabulary Explorer Game Logic - Multi-Episode Database

const episodeData = {
  ep1: {
    title: "Episode 1: Autumn Breezes",
    levels: [
      {
        targetWord: "Autumn",
        statement: "It's Autumn time",
        words: ["It's", "Autumn", "time"],
        distractors: ["summer", "spring"],
        sentenceWithBlank: "It's _______ time.",
        image: "assets/autumn.png",
        emoji: "🍂"
      },
      {
        targetWord: "windy",
        statement: "It is quite windy",
        words: ["It", "is", "quite", "windy"],
        distractors: ["sunny", "calm"],
        sentenceWithBlank: "It is quite _______.",
        image: "assets/windy.png",
        emoji: "🌬️"
      },
      {
        targetWord: "freezing",
        statement: "It's freezing cold",
        words: ["It's", "freezing", "cold"],
        distractors: ["warm", "boiling"],
        sentenceWithBlank: "It's _______ cold!",
        image: "assets/freezing.png",
        emoji: "🥶"
      },
      {
        targetWord: "heating",
        statement: "Turn the heating on",
        words: ["Turn", "the", "heating", "on"],
        distractors: ["cooling", "lights"],
        sentenceWithBlank: "Turn the _______ on.",
        image: "assets/heating.png",
        emoji: "🔥"
      },
      {
        targetWord: "scarf",
        statement: "Wear your warm scarf",
        words: ["Wear", "your", "warm", "scarf"],
        distractors: ["shoes", "t-shirt"],
        sentenceWithBlank: "Wear your warm _______.",
        image: "assets/scarf.png",
        emoji: "🧣"
      },
      {
        targetWord: "paddle", statement: "Paddle in water", words: ["Paddle", "in", "water"], distractors: ["jump", "walk"], sentenceWithBlank: "_______ in water.", image: "assets/ep5_paddle.png",
        emoji: "🏞️"
      },
      {
        targetWord: "wind",
        statement: "Wind makes it go",
        words: ["Wind", "makes", "it", "go"],
        distractors: ["rain", "sun"],
        sentenceWithBlank: "_______ makes it go.",
        image: "assets/ep5_wind.png",
        emoji: "💨"
      },
      {
        targetWord: "fast",
        statement: "It went really fast",
        words: ["It", "went", "really", "fast"],
        distractors: ["slow", "quiet"],
        sentenceWithBlank: "It went really _______.",
        image: "assets/ep5_fast.png",
        emoji: "⚡"
      },
      {
        targetWord: "push",
        statement: "Push this little lever",
        words: ["Push", "this", "little", "lever"],
        distractors: ["pull", "stop"],
        sentenceWithBlank: "_______ this little lever.",
        image: "assets/ep5_push.png",
        emoji: "🎛️"
      },
      {
        targetWord: "race",
        statement: "Let us have a race",
        words: ["Let", "us", "have", "a", "race"],
        distractors: ["sleep", "nap"],
        sentenceWithBlank: "Let us have a _______.",
        image: "assets/ep5_race.png",
        emoji: "🏁"
      },
      {
        targetWord: "breath",
        statement: "Take a deep breath",
        words: ["Take", "a", "deep", "breath"],
        distractors: ["step", "jump"],
        sentenceWithBlank: "Take a deep _______.",
        image: "assets/ep5_breath.png",
        emoji: "🌬️"
      },
      {
        targetWord: "winner",
        statement: "We have a winner",
        words: ["We", "have", "a", "winner"],
        distractors: ["loser", "game"],
        sentenceWithBlank: "We have a _______.",
        image: "assets/ep5_winner.png",
        emoji: "🏆"
      },
      {
        targetWord: "sail", statement: "Sail your boat", words: ["Sail", "your", "boat"], distractors: ["sink", "hold"], sentenceWithBlank: "_______ your boat.", image: "assets/ep5_sail.png",
        emoji: "📄"
      },
      {
        targetWord: "blow",
        statement: "Blow your boat along",
        words: ["Blow", "your", "boat", "along"],
        distractors: ["stop", "hold"],
        sentenceWithBlank: "_______ your boat along.",
        image: "assets/ep5_blow.png",
        emoji: "💨"
      },
      {
        targetWord: "happy",
        statement: "Ducks are very happy",
        words: ["Ducks", "are", "very", "happy"],
        distractors: ["sad", "angry"],
        sentenceWithBlank: "Ducks are very _______.",
        image: "assets/ep5_happy.png",
        emoji: "😊"
      },
      {
        targetWord: "idea",
        statement: "I have a good idea",
        words: ["I", "have", "a", "good", "idea"],
        distractors: ["question", "doubt"],
        sentenceWithBlank: "I have a good _______.",
        image: "assets/ep5_idea.png",
        emoji: "💡"
      },
      {
        targetWord: "wish",
        statement: "I wish I had boat",
        words: ["I", "wish", "I", "had", "boat"],
        distractors: ["fear", "hate"],
        sentenceWithBlank: "I _______ I had boat.",
        image: "assets/ep5_wish.png",
        emoji: "🌟"
      },
      {
        targetWord: "enjoy",
        statement: "Enjoyed the toy boats",
        words: ["Enjoyed", "the", "toy", "boats"],
        distractors: ["disliked", "missed"],
        sentenceWithBlank: "_______ the toy boats.",
        image: "assets/ep5_enjoy.png",
        emoji: "🎉"
      }
    ]
  },
  ep6: {
    title: "Episode 6: City Traffic Jam",
    levels: [
      {
        targetWord: "traffic",
        statement: "Avoids all the traffic",
        words: ["Avoids", "all", "the", "traffic"],
        distractors: ["train", "boat"],
        sentenceWithBlank: "Avoids all the _______.",
        image: "assets/ep6_traffic.png",
        emoji: "🚗"
      },
      {
        targetWord: "jam",
        statement: "Stuck in a traffic jam",
        words: ["Stuck", "in", "a", "traffic", "jam"],
        distractors: ["park", "yard"],
        sentenceWithBlank: "Stuck in a traffic _______.",
        image: "assets/ep6_jam.png",
        emoji: "🚕"
      },
      {
        targetWord: "potato",
        statement: "Plenty of potatoes",
        words: ["Plenty", "of", "potatoes"],
        distractors: ["apples", "carrots"],
        sentenceWithBlank: "Plenty of _______.",
        image: "assets/ep6_potato.png",
        emoji: "🥔"
      },
      {
        targetWord: "lunch",
        statement: "Making lunch for Peppa",
        words: ["Making", "lunch", "for", "Peppa"],
        distractors: ["dinner", "snack"],
        sentenceWithBlank: "Making _______ for Peppa.",
        image: "assets/ep6_lunch.png",
        emoji: "🍱"
      },
      {
        targetWord: "oven",
        statement: "Potatoes in the oven",
        words: ["Potatoes", "in", "the", "oven"],
        distractors: ["fridge", "box"],
        sentenceWithBlank: "Potatoes in the _______.",
        image: "assets/ep6_oven.png",
        emoji: "🔥"
      },
      {
        targetWord: "clock",
        statement: "It is eleven o clock",
        words: ["It", "is", "eleven", "o", "clock"],
        distractors: ["nine", "five"],
        sentenceWithBlank: "It is eleven o _______.",
        image: "assets/ep6_clock.png",
        emoji: "⏰"
      },
      {
        targetWord: "stuck",
        statement: "We are stuck here",
        words: ["We", "are", "stuck", "here"],
        distractors: ["free", "flying"],
        sentenceWithBlank: "We are _______ here.",
        image: "assets/ep6_stuck.png",
        emoji: "🛑"
      },
      {
        targetWord: "road",
        statement: "There is main road",
        words: ["There", "is", "main", "road"],
        distractors: ["river", "ocean"],
        sentenceWithBlank: "There is main _______.",
        image: "assets/ep6_road.png",
        emoji: "🛣️"
      },
      {
        targetWord: "slow",
        statement: "Moving so slowly",
        words: ["Moving", "so", "slowly"],
        distractors: ["fast", "quick"],
        sentenceWithBlank: "Moving so _______.",
        image: "assets/ep6_slow.png",
        emoji: "🐌"
      },
      {
        targetWord: "food",
        statement: "Food is getting cold",
        words: ["Food", "is", "getting", "cold"],
        distractors: ["drink", "water"],
        sentenceWithBlank: "_______ is getting cold.",
        image: "assets/ep6_food.png",
        emoji: "🍲"
      },
      {
        targetWord: "house",
        statement: "Almost at your house",
        words: ["Almost", "at", "your", "house"],
        distractors: ["school", "store"],
        sentenceWithBlank: "Almost at your _______.",
        image: "assets/ep6_house.png",
        emoji: "🏡"
      },
      {
        targetWord: "late",
        statement: "We are running late",
        words: ["We", "are", "running", "late"],
        distractors: ["early", "ready"],
        sentenceWithBlank: "We are running _______.",
        image: "assets/ep6_late.png",
        emoji: "⌛"
      },
      {
        targetWord: "worry",
        statement: "Do not worry now",
        words: ["Do", "not", "worry", "now"],
        distractors: ["laugh", "sing"],
        sentenceWithBlank: "Do not _______ now.",
        image: "assets/ep6_worry.png",
        emoji: "😌"
      },
      {
        targetWord: "shortcut",
        statement: "Taking a shortcut",
        words: ["Taking", "a", "shortcut"],
        distractors: ["highway", "circle"],
        sentenceWithBlank: "Taking a _______.",
        image: "assets/ep6_shortcut.png",
        emoji: "🔀"
      },
      {
        targetWord: "serve",
        statement: "Lunch is served",
        words: ["Lunch", "is", "served"],
        distractors: ["cooked", "hidden"],
        sentenceWithBlank: "Lunch is _______.",
        image: "assets/ep6_serve.png",
        emoji: "🍽️"
      },
      {
        targetWord: "way",
        statement: "Is this the way",
        words: ["Is", "this", "the", "way"],
        distractors: ["road", "path"],
        sentenceWithBlank: "Is this the _______?",
        image: "assets/ep6_way.png",
        emoji: "🛣️"
      },
      {
        targetWord: "different",
        statement: "Take a different road",
        words: ["Take", "a", "different", "road"],
        distractors: ["same", "long"],
        sentenceWithBlank: "Take a _______ road.",
        image: "assets/ep6_different.png",
        emoji: "🔀"
      },
      {
        targetWord: "bumpy",
        statement: "It is very bumpy",
        words: ["It", "is", "very", "bumpy"],
        distractors: ["smooth", "flat"],
        sentenceWithBlank: "It is very _______.",
        image: "assets/ep6_bumpy.png",
        emoji: "〰️"
      },
      {
        targetWord: "always",
        statement: "He always knows way",
        words: ["He", "always", "knows", "way"],
        distractors: ["never", "seldom"],
        sentenceWithBlank: "He _______ knows way.",
        image: "assets/ep6_always.png",
        emoji: "⏱️"
      },
      {
        targetWord: "never",
        statement: "We will never get home",
        words: ["We", "will", "never", "get", "home"],
        distractors: ["always", "forever"],
        sentenceWithBlank: "We will _______ get home.",
        image: "assets/ep6_never.png",
        emoji: "🛑"
      },
      {
        targetWord: "plenty",
        statement: "Plenty of time left",
        words: ["Plenty", "of", "time", "left"],
        distractors: ["little", "no"],
        sentenceWithBlank: "_______ of time left.",
        image: "assets/ep6_plenty.png",
        emoji: "🥔"
      }
    ]
  },
  ep7: {
    title: "Episode 7: Cozy Bedtime Routine",
    levels: [
      {
        targetWord: "bedtime",
        statement: "It is almost bedtime",
        words: ["It", "is", "almost", "bedtime"],
        distractors: ["morning", "playtime"],
        sentenceWithBlank: "It is almost _______.",
        image: "assets/ep7_bedtime.png",
        emoji: "🌙"
      },
      {
        targetWord: "supper",
        statement: "Finishing their supper",
        words: ["Finishing", "their", "supper"],
        distractors: ["lunch", "breakfast"],
        sentenceWithBlank: "Finishing their _______.",
        image: "assets/ep7_supper.png",
        emoji: "🍲"
      },
      {
        targetWord: "bath",
        statement: "Quick into the bath",
        words: ["Quick", "into", "the", "bath"],
        distractors: ["bed", "car"],
        sentenceWithBlank: "Quick into the _______.",
        image: "assets/ep7_bath.png",
        emoji: "🛁"
      },
      {
        targetWord: "pajamas",
        statement: "Into your soft pajamas",
        words: ["Into", "your", "soft", "pajamas"],
        distractors: ["shoes", "coats"],
        sentenceWithBlank: "Into your soft _______.",
        image: "assets/ep7_pajamas.png",
        emoji: "👔"
      },
      {
        targetWord: "teeth",
        statement: "Clean your teeth now",
        words: ["Clean", "your", "teeth", "now"],
        distractors: ["hands", "hair"],
        sentenceWithBlank: "Clean your _______ now.",
        image: "assets/ep7_teeth.png",
        emoji: "🦷"
      },
      {
        targetWord: "brush",
        statement: "Brush their teeth clean",
        words: ["Brush", "their", "teeth", "clean"],
        distractors: ["wash", "comb"],
        sentenceWithBlank: "_______ their teeth clean.",
        image: "assets/ep7_brush.png",
        emoji: "🪥"
      },
      {
        targetWord: "story",
        statement: "Read you a story",
        words: ["Read", "you", "a", "story"],
        distractors: ["song", "game"],
        sentenceWithBlank: "Read you a _______.",
        image: "assets/ep7_story.png",
        emoji: "📖"
      },
      {
        targetWord: "book",
        statement: "Which book do you want",
        words: ["Which", "book", "do", "you", "want"],
        distractors: ["toy", "ball"],
        sentenceWithBlank: "Which _______ do you want?",
        image: "assets/ep7_book.png",
        emoji: "📚"
      },
      {
        targetWord: "monkey",
        statement: "The red monkey book",
        words: ["The", "red", "monkey", "book"],
        distractors: ["tiger", "bear"],
        sentenceWithBlank: "The red _______ book.",
        image: "assets/ep7_monkey.png",
        emoji: "🐒"
      },
      {
        targetWord: "sleepy",
        statement: "We are not sleepy",
        words: ["We", "are", "not", "sleepy"],
        distractors: ["awake", "happy"],
        sentenceWithBlank: "We are not _______.",
        image: "assets/ep7_sleepy.png",
        emoji: "😴"
      },
      {
        targetWord: "asleep",
        statement: "Fell fast asleep now",
        words: ["Fell", "fast", "asleep", "now"],
        distractors: ["running", "jumping"],
        sentenceWithBlank: "Fell fast _______ now.",
        image: "assets/ep7_asleep.png",
        emoji: "💤"
      },
      {
        targetWord: "splash",
        statement: "Peppa likes splashing",
        words: ["Peppa", "likes", "splashing"],
        distractors: ["crying", "sleeping"],
        sentenceWithBlank: "Peppa likes _______.",
        image: "assets/ep7_splash.png",
        emoji: "💦"
      },
      {
        targetWord: "teddy",
        statement: "Tucked up with teddy",
        words: ["Tucked", "up", "with", "teddy"],
        distractors: ["robot", "doll"],
        sentenceWithBlank: "Tucked up with _______.",
        image: "assets/ep7_teddy.png",
        emoji: "🧸"
      },
      {
        targetWord: "night",
        statement: "Good night red monkey",
        words: ["Good", "night", "red", "monkey"],
        distractors: ["morning", "afternoon"],
        sentenceWithBlank: "Good _______ red monkey.",
        image: "assets/ep7_night.png",
        emoji: "✨"
      },
      {
        targetWord: "tired",
        statement: "I am a bit tired",
        words: ["I", "am", "a", "bit", "tired"],
        distractors: ["active", "excited"],
        sentenceWithBlank: "I am a bit _______.",
        image: "assets/ep7_tired.png",
        emoji: "🥱"
      },
      {
        targetWord: "stay",
        statement: "Can they stay over",
        words: ["Can", "they", "stay", "over"],
        distractors: ["leave", "run"],
        sentenceWithBlank: "Can they _______ over?",
        image: "assets/ep7_stay.png",
        emoji: "🏠"
      },
      {
        targetWord: "over",
        statement: "Sleepover for bedtime",
        words: ["Sleepover", "for", "bedtime"],
        distractors: ["morning", "daytime"],
        sentenceWithBlank: "Sleep_______ for bedtime.",
        image: "assets/ep7_over.png",
        emoji: "🌙"
      }
    ]
  },
  ep8: {
    title: "Episode 8: The Eye Checkup",
    levels: [
      {
        targetWord: "glasses",
        statement: "Where are my glasses",
        words: ["Where", "are", "my", "glasses"],
        distractors: ["hat", "shoes"],
        sentenceWithBlank: "Where are my _______?",
        image: "assets/ep8_glasses.png",
        emoji: "👓"
      },
      {
        targetWord: "eye",
        statement: "Give me an eye test",
        words: ["Give", "me", "an", "eye", "test"],
        distractors: ["ear", "hand"],
        sentenceWithBlank: "Give me an _______ test.",
        image: "assets/ep8_eye.png",
        emoji: "👁️"
      },
      {
        targetWord: "look",
        statement: "Look at the chart",
        words: ["Look", "at", "the", "chart"],
        distractors: ["listen", "walk"],
        sentenceWithBlank: "_______ at the chart.",
        image: "assets/ep8_look.png",
        emoji: "👀"
      },
      {
        targetWord: "letters",
        statement: "Read these letters please",
        words: ["Read", "these", "letters", "please"],
        distractors: ["numbers", "words"],
        sentenceWithBlank: "Read these _______ please.",
        image: "assets/ep8_letters.png",
        emoji: "🔤"
      },
      {
        targetWord: "numbers",
        statement: "Now read these numbers",
        words: ["Now", "read", "these", "numbers"],
        distractors: ["letters", "colors"],
        sentenceWithBlank: "Now read these _______.",
        image: "assets/ep8_numbers.png",
        emoji: "🔢"
      },
      {
        targetWord: "chart",
        statement: "Read the eye chart",
        words: ["Read", "the", "eye", "chart"],
        distractors: ["book", "paper"],
        sentenceWithBlank: "Read the eye _______.",
        image: "assets/ep8_chart.png",
        emoji: "👁️"
      },
      {
        targetWord: "blur",
        statement: "Everything looks blurry",
        words: ["Everything", "looks", "blurry"],
        distractors: ["clear", "bright"],
        sentenceWithBlank: "Everything looks _______.",
        image: "assets/ep8_blur.png",
        emoji: "🔍"
      },
      {
        targetWord: "clear",
        statement: "Now it is clear",
        words: ["Now", "it", "is", "clear"],
        distractors: ["dark", "hidden"],
        sentenceWithBlank: "Now it is _______.",
        image: "assets/ep8_clear.png",
        emoji: "✨"
      },
      {
        targetWord: "yellow",
        statement: "Yellow is bright color",
        words: ["Yellow", "is", "bright", "color"],
        distractors: ["dark", "gray"],
        sentenceWithBlank: "_______ is bright color.",
        image: "assets/ep8_yellow.png",
        emoji: "🟨"
      },
      {
        targetWord: "sunny",
        statement: "Hope it is sunny today",
        words: ["Hope", "it", "is", "sunny", "today"],
        distractors: ["rainy", "cold"],
        sentenceWithBlank: "Hope it is _______ today.",
        image: "assets/ep8_sunny.png",
        emoji: "☀️"
      },
      {
        targetWord: "sunglasses",
        statement: "Wear my cool sunglasses",
        words: ["Wear", "my", "cool", "sunglasses"],
        distractors: ["boots", "gloves"],
        sentenceWithBlank: "Wear my cool _______.",
        image: "assets/ep8_sunglasses.png",
        emoji: "🕶️"
      },
      {
        targetWord: "funny",
        statement: "These glasses are funny",
        words: ["These", "glasses", "are", "funny"],
        distractors: ["sad", "boring"],
        sentenceWithBlank: "These glasses are _______.",
        image: "assets/ep8_funny.png",
        emoji: "😄"
      },
      {
        targetWord: "big",
        statement: "They are too big",
        words: ["They", "are", "too", "big"],
        distractors: ["small", "tiny"],
        sentenceWithBlank: "They are too _______.",
        image: "assets/ep8_big.png",
        emoji: "🐘"
      },
      {
        targetWord: "sit",
        statement: "Please sit down here",
        words: ["Please", "sit", "down", "here"],
        distractors: ["stand", "jump"],
        sentenceWithBlank: "Please _______ down here.",
        image: "assets/ep8_sit.png",
        emoji: "🪑"
      },
      {
        targetWord: "read",
        statement: "Can you read this",
        words: ["Can", "you", "read", "this"],
        distractors: ["draw", "write"],
        sentenceWithBlank: "Can you _______ this?",
        image: "assets/ep8_read.png",
        emoji: "📖"
      }
    ]
  },
  ep9: {
    title: "Episode 9: Auto Repair Garage",
    levels: [
      {
        targetWord: "garage",
        statement: "At Granddad dog garage",
        words: ["At", "Granddad", "dog", "garage"],
        distractors: ["house", "park"],
        sentenceWithBlank: "At Granddad dog _______.",
        image: "assets/ep9_garage.png",
        emoji: "🏬"
      },
      {
        targetWord: "petrol",
        statement: "Run out of petrol",
        words: ["Run", "out", "of", "petrol"],
        distractors: ["water", "juice"],
        sentenceWithBlank: "Run out of _______.",
        image: "assets/ep9_petrol.png",
        emoji: "⛽"
      },
      {
        targetWord: "tire",
        statement: "Air for the tires",
        words: ["Air", "for", "the", "tires"],
        distractors: ["doors", "seats"],
        sentenceWithBlank: "Air for the _______.",
        image: "assets/ep9_tire.png",
        emoji: "🛞"
      },
      {
        targetWord: "wash",
        statement: "New automatic car wash",
        words: ["New", "automatic", "car", "wash"],
        distractors: ["drive", "ride"],
        sentenceWithBlank: "New automatic car _______.",
        image: "assets/ep9_wash.png",
        emoji: "🧼"
      },
      {
        targetWord: "ice",
        statement: "Two ice lollies please",
        words: ["Two", "ice", "lollies", "please"],
        distractors: ["hot", "warm"],
        sentenceWithBlank: "Two _______ lollies please.",
        image: "assets/ep9_ice.png",
        emoji: "🍦"
      },
      {
        targetWord: "broken",
        statement: "Our car has broken",
        words: ["Our", "car", "has", "broken"],
        distractors: ["fixed", "new"],
        sentenceWithBlank: "Our car has _______.",
        image: "assets/ep9_broken.png",
        emoji: "🛠️"
      },
      {
        targetWord: "mechanic", statement: "Grandpa is mechanic", words: ["Grandpa", "is", "mechanic"], distractors: ["driver", "doctor"], sentenceWithBlank: "Grandpa is _______.", image: "assets/ep9_mechanic.png",
        emoji: "🛟"
      },
      {
        targetWord: "tow",
        statement: "I will tow you",
        words: ["I", "will", "tow", "you"],
        distractors: ["push", "drop"],
        sentenceWithBlank: "I will _______ you.",
        image: "assets/ep9_tow.png",
        emoji: "🚜"
      },
      {
        targetWord: "air",
        statement: "Fill tire with air",
        words: ["Fill", "tire", "with", "air"],
        distractors: ["sand", "dust"],
        sentenceWithBlank: "Fill tire with _______.",
        image: "assets/ep9_air.png",
        emoji: "💨"
      },
      {
        targetWord: "computer",
        statement: "Run by a computer",
        words: ["Run", "by", "a", "computer"],
        distractors: ["robot", "engine"],
        sentenceWithBlank: "Run by a _______.",
        image: "assets/ep9_computer.png",
        emoji: "💻"
      },
      {
        targetWord: "hose", statement: "Water from the hose", words: ["Water", "from", "the", "hose"], distractors: ["bucket", "cup"], sentenceWithBlank: "Water from the _______.", image: "assets/ep9_hose.png",
        emoji: "💧"
      },
      {
        targetWord: "switch",
        statement: "Switch it off and",
        words: ["Switch", "it", "off", "and"],
        distractors: ["break", "smash"],
        sentenceWithBlank: "_______ it off and on.",
        image: "assets/ep9_switch.png",
        emoji: "🔘"
      },
      {
        targetWord: "stop",
        statement: "The car has stopped",
        words: ["The", "car", "has", "stopped"],
        distractors: ["moved", "flown"],
        sentenceWithBlank: "The car has _______.",
        image: "assets/ep9_stop.png",
        emoji: "🛑"
      },
      {
        targetWord: "engine", statement: "Check car engine", words: ["Check", "car", "engine"], distractors: ["wheel", "door"], sentenceWithBlank: "Check car _______.", image: "assets/ep9_engine.png",
        emoji: "🤝"
      },
      {
        targetWord: "best",
        statement: "He is the best",
        words: ["He", "is", "the", "best"],
        distractors: ["worst", "slowest"],
        sentenceWithBlank: "He is the _______.",
        image: "assets/ep9_best.png",
        emoji: "⭐"
      }
    ]
  },
  ep10: {
    title: "Episode 10: Misty Foggy Day",
    levels: [
      { targetWord: "fog", statement: "It is a foggy day", words: ["It", "is", "a", "foggy", "day"], distractors: ["sunny", "rainy"], sentenceWithBlank: "It is a _______ day.", image: "assets/ep10_fog.png", emoji: "🌫️" },
      { targetWord: "thick", statement: "The fog is very thick", words: ["The", "fog", "is", "very", "thick"], distractors: ["thin", "clear"], sentenceWithBlank: "The fog is very _______.", image: "assets/ep10_thick.png", emoji: "☁️" },
      { targetWord: "white", statement: "Everything looks white", words: ["Everything", "looks", "white"], distractors: ["black", "green"], sentenceWithBlank: "Everything looks _______.", image: "assets/ep10_white.png", emoji: "⚪" },
      { targetWord: "blanket", statement: "Fog like a white blanket", words: ["Fog", "like", "a", "white", "blanket"], distractors: ["towel", "pillow"], sentenceWithBlank: "Fog like a white _______.", image: "assets/ep10_blanket.png", emoji: "🛋️" },
      { targetWord: "cloud", statement: "Cloud on the ground", words: ["Cloud", "on", "the", "ground"], distractors: ["sky", "tree"], sentenceWithBlank: "_______ on the ground.", image: "assets/ep10_cloud.png", emoji: "☁️" },
      { targetWord: "lost", statement: "We are almost lost", words: ["We", "are", "almost", "lost"], distractors: ["found", "home"], sentenceWithBlank: "We are almost _______.", image: "assets/ep10_lost.png", emoji: "❓" },
      { targetWord: "disappear", statement: "The ducks disappear", words: ["The", "ducks", "disappear"], distractors: ["appear", "fly"], sentenceWithBlank: "The ducks _______.", image: "assets/ep10_disappear.png", emoji: "👻" },
      { targetWord: "hide", statement: "Hide in the fog", words: ["Hide", "in", "the", "fog"], distractors: ["seek", "run"], sentenceWithBlank: "_______ in the fog.", image: "assets/ep10_hide.png", emoji: "🙈" },
      { targetWord: "find", statement: "Find our way back", words: ["Find", "our", "way", "back"], distractors: ["lose", "forget"], sentenceWithBlank: "_______ our way back.", image: "assets/ep10_find.png", emoji: "🔍" },
      { targetWord: "path", statement: "Follow the park path", words: ["Follow", "the", "park", "path"], distractors: ["grass", "river"], sentenceWithBlank: "Follow the park _______.", image: "assets/ep10_path.png", emoji: "🛣️" },
      { targetWord: "slide", statement: "Found the playground slide", words: ["Found", "the", "playground", "slide"], distractors: ["swing", "bench"], sentenceWithBlank: "Found the playground _______.", image: "assets/ep10_slide.png", emoji: "🛝" },
      { targetWord: "swing", statement: "Found the park swing", words: ["Found", "the", "park", "swing"], distractors: ["slide", "gate"], sentenceWithBlank: "Found the park _______.", image: "assets/ep10_swing.png", emoji: "🧺" },
      { targetWord: "horn", statement: "Beep the car horn", words: ["Beep", "the", "car", "horn"], distractors: ["bell", "drum"], sentenceWithBlank: "Beep the car _______.", image: "assets/ep10_horn.png", emoji: "📢" },
      { targetWord: "sound", statement: "Listen to the sound", words: ["Listen", "to", "the", "sound"], distractors: ["sight", "smell"], sentenceWithBlank: "Listen to the _______.", image: "assets/ep10_sound.png", emoji: "🔊" },
      { targetWord: "safe", statement: "Safe back at the car", words: ["Safe", "back", "at", "the", "car"], distractors: ["danger", "lost"], sentenceWithBlank: "_______ back at the car.", image: "assets/ep10_safe.png", emoji: "🏡" }
    ]
  },
    ep11: {
    title: "Episode 11: School Jumble Sale",
    levels: [
      { targetWord: "roof", statement: "We need a new roof", words: ["We", "need", "a", "new", "roof"], distractors: ["floor", "door"], sentenceWithBlank: "We need a new _______.", image: "assets/ep11_roof.png", emoji: "🏠" },
      { targetWord: "sale", statement: "Having a jumble sale today", words: ["Having", "a", "jumble", "sale", "today"], distractors: ["party", "concert"], sentenceWithBlank: "Having a jumble _______ today.", image: "assets/ep11_sale.png", emoji: "🛍️" },
      { targetWord: "chair", statement: "Daddy Pig loves his chair", words: ["Daddy", "Pig", "loves", "his", "chair"], distractors: ["sofa", "bed"], sentenceWithBlank: "Daddy Pig loves his _______.", image: "assets/ep11_chair.png", emoji: "🪑" },
      { targetWord: "buy", statement: "I want to buy it back", words: ["I", "want", "to", "buy", "it", "back"], distractors: ["sell", "take"], sentenceWithBlank: "I want to _______ it back.", image: "assets/ep11_buy.png", emoji: "💳" },
      { targetWord: "sell", statement: "We sell things at school", words: ["We", "sell", "things", "at", "school"], distractors: ["buy", "hide"], sentenceWithBlank: "We _______ things at school.", image: "assets/ep11_sell.png", emoji: "🏷️" },
      { targetWord: "money", statement: "To raise money for roof", words: ["To", "raise", "money", "for", "roof"], distractors: ["food", "water"], sentenceWithBlank: "To raise _______ for roof.", image: "assets/ep11_money.png", emoji: "💵" },
      { targetWord: "toy", statement: "Bring an old toy to help", words: ["Bring", "an", "old", "toy", "to", "help"], distractors: ["book", "cup"], sentenceWithBlank: "Bring an old _______ to help.", image: "assets/ep11_toy.png", emoji: "🧸" },
      { targetWord: "give", statement: "I can give my teddy", words: ["I", "can", "give", "my", "teddy"], distractors: ["take", "keep"], sentenceWithBlank: "I can _______ my teddy.", image: "assets/ep11_give.png", emoji: "🎁" },
      { targetWord: "bring", statement: "Everyone brings old things", words: ["Everyone", "brings", "old", "things"], distractors: ["leaves", "breaks"], sentenceWithBlank: "Everyone _______ old things.", image: "assets/ep11_bring.png", emoji: "📦" },
      { targetWord: "old", statement: "Give away our old items", words: ["Give", "away", "our", "old", "items"], distractors: ["new", "fresh"], sentenceWithBlank: "Give away our _______ items.", image: "assets/ep11_old.png", emoji: "🕰️" },
      { targetWord: "cost", statement: "How much does it cost", words: ["How", "much", "does", "it", "cost"], distractors: ["weigh", "look"], sentenceWithBlank: "How much does it _______?", image: "assets/ep11_cost.png", emoji: "🏷️" },
      { targetWord: "penny", statement: "It costs only one penny", words: ["It", "costs", "only", "one", "penny"], distractors: ["dollar", "pound"], sentenceWithBlank: "It costs only one _______.", image: "assets/ep11_penny.png", emoji: "🪙" },
      { targetWord: "fix", statement: "Enough money to fix roof", words: ["Enough", "money", "to", "fix", "roof"], distractors: ["break", "wash"], sentenceWithBlank: "Enough money to _______ roof.", image: "assets/ep11_fix.png", emoji: "🔨" },
      { targetWord: "cup", statement: "George has a toy cup", words: ["George", "has", "a", "toy", "cup"], distractors: ["plate", "fork"], sentenceWithBlank: "George has a toy _______.", image: "assets/ep11_cup.png", emoji: "☕" },
      { targetWord: "coin", statement: "Clinking shiny gold coins", words: ["Clinking", "shiny", "gold", "coins"], distractors: ["paper", "bills"], sentenceWithBlank: "Clinking shiny gold _______.", image: "assets/ep11_coin.png", emoji: "🪙" }
    ]
  },
  ep12: {
    title: "Episode 12: Indoor Pool Fun",
    levels: [
      { targetWord: "swim", statement: "Peppa loves to swim", words: ["Peppa", "loves", "to", "swim"], distractors: ["run", "fly"], sentenceWithBlank: "Peppa loves to _______.", image: "assets/ep12_swim.png", emoji: "🏊" },
      { targetWord: "costume", statement: "Put on swimming costume", words: ["Put", "on", "swimming", "costume"], distractors: ["coat", "boots"], sentenceWithBlank: "Put on swimming _______.", image: "assets/ep12_costume.png", emoji: "🩱" },
      { targetWord: "towel", statement: "Dry with warm towel", words: ["Dry", "with", "warm", "towel"], distractors: ["hat", "sock"], sentenceWithBlank: "Dry with warm _______.", image: "assets/ep12_towel.png", emoji: "🧣" },
      { targetWord: "armbands", statement: "George wears floaty armbands", words: ["George", "wears", "floaty", "armbands"], distractors: ["gloves", "glasses"], sentenceWithBlank: "George wears floaty _______.", image: "assets/ep12_armbands.png", emoji: "🟠" },
      { targetWord: "kick", statement: "Kick your little feet", words: ["Kick", "your", "little", "feet"], distractors: ["clap", "wave"], sentenceWithBlank: "_______ your little feet.", image: "assets/ep12_kick.png", emoji: "💦" },
      { targetWord: "legs", statement: "Kick your swimming legs", words: ["Kick", "your", "swimming", "legs"], distractors: ["arms", "ears"], sentenceWithBlank: "Kick your swimming _______.", image: "assets/ep12_legs.png", emoji: "🦵" },
      { targetWord: "deep", statement: "Water is very deep", words: ["Water", "is", "very", "deep"], distractors: ["high", "dry"], sentenceWithBlank: "Water is very _______.", image: "assets/ep12_deep.png", emoji: "🌊" },
      { targetWord: "shallow", statement: "Stand in shallow water", words: ["Stand", "in", "shallow", "water"], distractors: ["deep", "dark"], sentenceWithBlank: "Stand in _______ water.", image: "assets/ep12_shallow.png", emoji: "🏖️" },
      { targetWord: "dive", statement: "Watch Daddy Pig dive", words: ["Watch", "Daddy", "Pig", "dive"], distractors: ["sleep", "sit"], sentenceWithBlank: "Watch Daddy Pig _______.", image: "assets/ep12_dive.png", emoji: "🤿" },
      { targetWord: "drop", statement: "Do not drop toy", words: ["Do", "not", "drop", "toy"], distractors: ["hold", "catch"], sentenceWithBlank: "Do not _______ toy.", image: "assets/ep12_drop.png", emoji: "💧" },
      { targetWord: "float", statement: "Armbands help you float", words: ["Armbands", "help", "you", "float"], distractors: ["fall", "sink"], sentenceWithBlank: "Armbands help you _______.", image: "assets/ep12_float.png", emoji: "🛟" },
      { targetWord: "feet", statement: "Splashing with your feet", words: ["Splashing", "with", "your", "feet"], distractors: ["nose", "hair"], sentenceWithBlank: "Splashing with your _______.", image: "assets/ep12_feet.png", emoji: "🦶" },
      { targetWord: "can", statement: "Richard watering can dropped", words: ["Richard", "watering", "can", "dropped"], distractors: ["cup", "box"], sentenceWithBlank: "Richard watering _______ dropped.", image: "assets/ep12_can.png", emoji: "🫗" },
      { targetWord: "jump", statement: "Jump into the pool", words: ["Jump", "into", "the", "pool"], distractors: ["walk", "hide"], sentenceWithBlank: "_______ into the pool.", image: "assets/ep12_jump.png", emoji: "🦘" },
      { targetWord: "warm", statement: "Water is lovely warm", words: ["Water", "is", "lovely", "warm"], distractors: ["freezing", "cold"], sentenceWithBlank: "Water is lovely _______.", image: "assets/ep12_warm.png", emoji: "☀️" }
    ]
  },
  ep13: {
    title: "Episode 13: Garden Tiny Friends",
    levels: [
      { targetWord: "snail", statement: "Look at the little snail", words: ["Look", "at", "the", "little", "snail"], distractors: ["frog", "duck"], sentenceWithBlank: "Look at the little _______.", image: "assets/ep13_snail.png", emoji: "🐌" },
      { targetWord: "bee", statement: "A busy buzzing bee", words: ["A", "busy", "buzzing", "bee"], distractors: ["bird", "cat"], sentenceWithBlank: "A busy buzzing _______.", image: "assets/ep13_bee.png", emoji: "🐝" },
      { targetWord: "garden", statement: "Grandpa Pig lovely garden", words: ["Grandpa", "Pig", "lovely", "garden"], distractors: ["bedroom", "kitchen"], sentenceWithBlank: "Grandpa Pig lovely _______.", image: "assets/ep13_garden.png", emoji: "🌻" },
      { targetWord: "flower", statement: "Bee on pretty flower", words: ["Bee", "on", "pretty", "flower"], distractors: ["chair", "table"], sentenceWithBlank: "Bee on pretty _______.", image: "assets/ep13_flower.png", emoji: "🌸" },
      { targetWord: "leaf", statement: "Snail eating green leaf", words: ["Snail", "eating", "green", "leaf"], distractors: ["rock", "sand"], sentenceWithBlank: "Snail eating green _______.", image: "assets/ep13_leaf.png", emoji: "🍃" },
      { targetWord: "buzz", statement: "Bees make a buzz", words: ["Bees", "make", "a", "buzz"], distractors: ["hiss", "bark"], sentenceWithBlank: "Bees make a _______.", image: "assets/ep13_buzz.png", emoji: "⚡" },
      { targetWord: "crawl", statement: "Snails crawl very slowly", words: ["Snails", "crawl", "very", "slowly"], distractors: ["jump", "fly"], sentenceWithBlank: "Snails _______ very slowly.", image: "assets/ep13_crawl.png", emoji: "🐛" },
      { targetWord: "fly", statement: "Bees fly to flowers", words: ["Bees", "fly", "to", "flowers"], distractors: ["swim", "dig"], sentenceWithBlank: "Bees _______ to flowers.", image: "assets/ep13_fly.png", emoji: "🪽" },
      { targetWord: "sweet", statement: "Honey tastes very sweet", words: ["Honey", "tastes", "very", "sweet"], distractors: ["sour", "salty"], sentenceWithBlank: "Honey tastes very _______.", image: "assets/ep13_sweet.png", emoji: "🍯" },
      { targetWord: "shell", statement: "Snail carries its shell", words: ["Snail", "carries", "its", "shell"], distractors: ["hat", "shoe"], sentenceWithBlank: "Snail carries its _______.", image: "assets/ep13_shell.png", emoji: "🐚" },
      { targetWord: "plant", statement: "Grandpa loves each plant", words: ["Grandpa", "loves", "each", "plant"], distractors: ["car", "boat"], sentenceWithBlank: "Grandpa loves each _______.", image: "assets/ep13_plant.png", emoji: "🪴" },
      { targetWord: "ant", statement: "A tiny crawling ant", words: ["A", "tiny", "crawling", "ant"], distractors: ["lion", "horse"], sentenceWithBlank: "A tiny crawling _______.", image: "assets/ep13_ant.png", emoji: "🐜" },
      { targetWord: "worm", statement: "A wiggly earth worm", words: ["A", "wiggly", "earth", "worm"], distractors: ["fish", "bird"], sentenceWithBlank: "A wiggly earth _______.", image: "assets/ep13_worm.png", emoji: "🪱" },
      { targetWord: "bug", statement: "Find a garden bug", words: ["Find", "a", "garden", "bug"], distractors: ["toy", "ball"], sentenceWithBlank: "Find a garden _______.", image: "assets/ep13_bug.png", emoji: "🐞" },
      { targetWord: "tiny", statement: "They are tiny creatures", words: ["They", "are", "tiny", "creatures"], distractors: ["huge", "giant"], sentenceWithBlank: "They are _______ creatures.", image: "assets/ep13_tiny.png", emoji: "🔍" }
    ]
  },
  ep14: {
    title: "Episode 14: Fun at the Office",
    levels: [
      { targetWord: "office", statement: "Visit Daddy Pig office", words: ["Visit", "Daddy", "Pig", "office"], distractors: ["house", "park"], sentenceWithBlank: "Visit Daddy Pig _______.", image: "assets/ep14_office.png", emoji: "🏢" },
      { targetWord: "desk", statement: "Sit at the desk", words: ["Sit", "at", "the", "desk"], distractors: ["bed", "sofa"], sentenceWithBlank: "Sit at the _______.", image: "assets/ep14_desk.png", emoji: "🛋️" },
      { targetWord: "stamp", statement: "Press with rubber stamp", words: ["Press", "with", "rubber", "stamp"], distractors: ["scissor", "glue"], sentenceWithBlank: "Press with rubber _______.", image: "assets/ep14_stamp.png", emoji: "⭐" },
      { targetWord: "ink", statement: "Stamp in red ink", words: ["Stamp", "in", "red", "ink"], distractors: ["milk", "juice"], sentenceWithBlank: "Stamp in red _______.", image: "assets/ep14_ink.png", emoji: "🟦" },
      { targetWord: "draw", statement: "Draw shapes with pens", words: ["Draw", "shapes", "with", "pens"], distractors: ["eat", "sleep"], sentenceWithBlank: "_______ shapes with pens.", image: "assets/ep14_draw.png", emoji: "🎨" },
      { targetWord: "pen", statement: "Color with felt pen", words: ["Color", "with", "felt", "pen"], distractors: ["brush", "stick"], sentenceWithBlank: "Color with felt _______.", image: "assets/ep14_pen.png", emoji: "🖊️" },
      { targetWord: "print", statement: "Print out the paper", words: ["Print", "out", "the", "paper"], distractors: ["hide", "break"], sentenceWithBlank: "_______ out the paper.", image: "assets/ep14_print.png", emoji: "🖨️" },
      { targetWord: "copy", statement: "Make a paper copy", words: ["Make", "a", "paper", "copy"], distractors: ["mess", "tear"], sentenceWithBlank: "Make a paper _______.", image: "assets/ep14_copy.png", emoji: "📑" },
      { targetWord: "work", statement: "Hard at work today", words: ["Hard", "at", "work", "today"], distractors: ["play", "rest"], sentenceWithBlank: "Hard at _______ today.", image: "assets/ep14_work.png", emoji: "💼" },
      { targetWord: "job", statement: "What is your job", words: ["What", "is", "your", "job"], distractors: ["name", "game"], sentenceWithBlank: "What is your _______?", image: "assets/ep14_job.png", emoji: "👔" },
      { targetWord: "pencil", statement: "Sharpen the red pencil", words: ["Sharpen", "the", "red", "pencil"], distractors: ["eraser", "ruler"], sentenceWithBlank: "Sharpen the red _______.", image: "assets/ep14_pencil.png", emoji: "✏️" },
      { targetWord: "shape", statement: "Drawing a triangle shape", words: ["Drawing", "a", "triangle", "shape"], distractors: ["color", "letter"], sentenceWithBlank: "Drawing a triangle _______.", image: "assets/ep14_shape.png", emoji: "🔺" },
      { targetWord: "press", statement: "Press the blue button", words: ["Press", "the", "blue", "button"], distractors: ["pull", "kick"], sentenceWithBlank: "_______ the blue button.", image: "assets/ep14_press.png", emoji: "🔘" },
      { targetWord: "tall", statement: "Office in tall building", words: ["Office", "in", "tall", "building"], distractors: ["short", "tiny"], sentenceWithBlank: "Office in _______ building.", image: "assets/ep14_tall.png", emoji: "🏙️" },
      { targetWord: "busy", statement: "Everyone is very busy", words: ["Everyone", "is", "very", "busy"], distractors: ["lazy", "asleep"], sentenceWithBlank: "Everyone is very _______.", image: "assets/ep14_busy.png", emoji: "⏰" }
    ]
  },
  ep15: {
    title: "Episode 15: Pirate Island Voyage",
    levels: [
      { targetWord: "island", statement: "Sailing to Pirate island", words: ["Sailing", "to", "Pirate", "island"], distractors: ["park", "house"], sentenceWithBlank: "Sailing to Pirate _______.", image: "assets/ep15_island.png", emoji: "🏝️" },
      { targetWord: "pirate", statement: "Grandpa Pig is a pirate", words: ["Grandpa", "Pig", "is", "a", "pirate"], distractors: ["doctor", "baker"], sentenceWithBlank: "Grandpa Pig is a _______.", image: "assets/ep15_pirate.png", emoji: "🏴‍☠️" },
      { targetWord: "ship", statement: "All aboard pirate ship", words: ["All", "aboard", "pirate", "ship"], distractors: ["car", "bus"], sentenceWithBlank: "All aboard pirate _______.", image: "assets/ep15_ship.png", emoji: "⛵" },
      { targetWord: "captain", statement: "Grandpa Pig is captain", words: ["Grandpa", "Pig", "is", "captain"], distractors: ["cook", "sailor"], sentenceWithBlank: "Grandpa Pig is _______.", image: "assets/ep15_captain.png", emoji: "⚓" },
      { targetWord: "map", statement: "Follow the treasure map", words: ["Follow", "the", "treasure", "map"], distractors: ["book", "card"], sentenceWithBlank: "Follow the treasure _______.", image: "assets/ep15_map.png", emoji: "🗺️" },
      { targetWord: "gold", statement: "Chest filled with gold", words: ["Chest", "filled", "with", "gold"], distractors: ["wood", "stone"], sentenceWithBlank: "Chest filled with _______.", image: "assets/ep15_gold.png", emoji: "🪙" },
      { targetWord: "chest", statement: "Bury the treasure chest", words: ["Bury", "the", "treasure", "chest"], distractors: ["box", "bag"], sentenceWithBlank: "Bury the treasure _______.", image: "assets/ep15_chest.png", emoji: "🧰" },
      { targetWord: "spade", statement: "Dig with sand spade", words: ["Dig", "with", "sand", "spade"], distractors: ["fork", "spoon"], sentenceWithBlank: "Dig with sand _______.", image: "assets/ep15_spade.png", emoji: "🏖️" },
      { targetWord: "sea", statement: "Sail across blue sea", words: ["Sail", "across", "blue", "sea"], distractors: ["sky", "grass"], sentenceWithBlank: "Sail across blue _______.", image: "assets/ep15_sea.png", emoji: "🌊" },
      { targetWord: "flag", statement: "Raise the pirate flag", words: ["Raise", "the", "pirate", "flag"], distractors: ["kite", "balloon"], sentenceWithBlank: "Raise the pirate _______.", image: "assets/ep15_flag.png", emoji: "🏴" },
      { targetWord: "hat", statement: "Wear a pirate hat", words: ["Wear", "a", "pirate", "hat"], distractors: ["shoe", "coat"], sentenceWithBlank: "Wear a pirate _______.", image: "assets/ep15_hat.png", emoji: "🎩" },
      { targetWord: "spot", statement: "X marks treasure spot", words: ["X", "marks", "treasure", "spot"], distractors: ["line", "tree"], sentenceWithBlank: "X marks treasure _______.", image: "assets/ep15_spot.png", emoji: "❌" },
      { targetWord: "jelly", statement: "Yummy jelly in chest", words: ["Yummy", "jelly", "in", "chest"], distractors: ["bread", "soup"], sentenceWithBlank: "Yummy _______ in chest.", image: "assets/ep15_jelly.png", emoji: "🍮" },
      { targetWord: "step", statement: "Count ten steps forward", words: ["Count", "ten", "steps", "forward"], distractors: ["jumps", "turns"], sentenceWithBlank: "Count ten _______ forward.", image: "assets/ep15_step.png", emoji: "👣" },
      { targetWord: "wave", statement: "Riding over sea waves", words: ["Riding", "over", "sea", "waves"], distractors: ["clouds", "hills"], sentenceWithBlank: "Riding over sea _______.", image: "assets/ep15_wave.png", emoji: "🌊" }
    ]
  },
  ep16: {
    title: "Episode 16: Catching a Cold Day",
    levels: [
      { targetWord: "cold", statement: "George caught a cold", words: ["George", "caught", "a", "cold"], distractors: ["fever", "cough"], sentenceWithBlank: "George caught a _______.", image: "assets/ep16_cold.png", emoji: "🤒" },
      { targetWord: "rain", statement: "Playing in the rain", words: ["Playing", "in", "the", "rain"], distractors: ["snow", "sun"], sentenceWithBlank: "Playing in the _______.", image: "assets/ep16_rain.png", emoji: "🌧️" },
      { targetWord: "doctor", statement: "Call for the doctor", words: ["Call", "for", "the", "doctor"], distractors: ["pilot", "driver"], sentenceWithBlank: "Call for the _______.", image: "assets/ep16_doctor.png", emoji: "👨‍⚕️" },
      { targetWord: "medicine", statement: "Take your warm medicine", words: ["Take", "your", "warm", "medicine"], distractors: ["candy", "juice"], sentenceWithBlank: "Take your warm _______.", image: "assets/ep16_medicine.png", emoji: "🥄" },
      { targetWord: "sick", statement: "Little George feels sick", words: ["Little", "George", "feels", "sick"], distractors: ["happy", "strong"], sentenceWithBlank: "Little George feels _______.", image: "assets/ep16_sick.png", emoji: "🛏️" },
      { targetWord: "cough", statement: "Hear him cough softly", words: ["Hear", "him", "cough", "softly"], distractors: ["sing", "laugh"], sentenceWithBlank: "Hear him _______ softly.", image: "assets/ep16_cough.png", emoji: "😷" },
      { targetWord: "rest", statement: "Get plenty of rest", words: ["Get", "plenty", "of", "rest"], distractors: ["work", "run"], sentenceWithBlank: "Get plenty of _______.", image: "assets/ep16_rest.png", emoji: "🌙" },
      { targetWord: "throat", statement: "Doctor checks sore throat", words: ["Doctor", "checks", "sore", "throat"], distractors: ["nose", "ear"], sentenceWithBlank: "Doctor checks sore _______.", image: "assets/ep16_throat.png", emoji: "🧣" },
      { targetWord: "tongue", statement: "Say ahh show tongue", words: ["Say", "ahh", "show", "tongue"], distractors: ["teeth", "lips"], sentenceWithBlank: "Say ahh show _______.", image: "assets/ep16_tongue.png", emoji: "👅" },
      { targetWord: "stick", statement: "Doctor holds wooden stick", words: ["Doctor", "holds", "wooden", "stick"], distractors: ["spoon", "fork"], sentenceWithBlank: "Doctor holds wooden _______.", image: "assets/ep16_stick.png", emoji: "🪵" },
      { targetWord: "milk", statement: "Drink a glass of milk", words: ["Drink", "a", "glass", "of", "milk"], distractors: ["soda", "tea"], sentenceWithBlank: "Drink a glass of _______.", image: "assets/ep16_milk.png", emoji: "🥛" },
      { targetWord: "ill", statement: "George is feeling ill", words: ["George", "is", "feeling", "ill"], distractors: ["fine", "great"], sentenceWithBlank: "George is feeling _______.", image: "assets/ep16_ill.png", emoji: "🤒" },
      { targetWord: "wear", statement: "Must wear your rain hat", words: ["Must", "wear", "your", "rain", "hat"], distractors: ["lose", "drop"], sentenceWithBlank: "Must _______ your rain hat.", image: "assets/ep16_wear.png", emoji: "👒" },
      { targetWord: "sneeze", statement: "George makes a big sneeze", words: ["George", "makes", "a", "big", "sneeze"], distractors: ["smile", "shout"], sentenceWithBlank: "George makes a big _______.", image: "assets/ep16_sneeze.png", emoji: "🤧" },
      { targetWord: "cover", statement: "Cover with warm blanket", words: ["Cover", "with", "warm", "blanket"], distractors: ["open", "wash"], sentenceWithBlank: "_______ with warm blanket.", image: "assets/ep16_cover.png", emoji: "🛌" }
    ]
  },
  ep17: {
    title: "Episode 17: Hot Air Balloon Voyage",
    levels: [
      { targetWord: "balloon", statement: "Ride in hot air balloon", words: ["Ride", "in", "hot", "air", "balloon"], distractors: ["rocket", "plane"], sentenceWithBlank: "Ride in hot air _______.", image: "assets/ep17_balloon.png", emoji: "🎈" },
      { targetWord: "basket", statement: "Climb into wicker basket", words: ["Climb", "into", "wicker", "basket"], distractors: ["box", "bag"], sentenceWithBlank: "Climb into wicker _______.", image: "assets/ep17_basket.png", emoji: "🧺" },
      { targetWord: "sky", statement: "Float high into blue sky", words: ["Float", "high", "into", "blue", "sky"], distractors: ["water", "grass"], sentenceWithBlank: "Float high into blue _______.", image: "assets/ep17_sky.png", emoji: "🌤️" },
      { targetWord: "high", statement: "Floating so high up", words: ["Floating", "so", "high", "up"], distractors: ["low", "down"], sentenceWithBlank: "Floating so _______ up.", image: "assets/ep17_high.png", emoji: "☁️" },
      { targetWord: "tree", statement: "Look at green trees below", words: ["Look", "at", "green", "trees", "below"], distractors: ["rocks", "cars"], sentenceWithBlank: "Look at green _______ below.", image: "assets/ep17_tree.png", emoji: "🌳" },
      { targetWord: "view", statement: "What a wonderful view", words: ["What", "a", "wonderful", "view"], distractors: ["sound", "noise"], sentenceWithBlank: "What a wonderful _______.", image: "assets/ep17_view.png", emoji: "🖼️" },
      { targetWord: "above", statement: "Floating above the clouds", words: ["Floating", "above", "the", "clouds"], distractors: ["under", "inside"], sentenceWithBlank: "Floating _______ the clouds.", image: "assets/ep17_above.png", emoji: "☁️" },
      { targetWord: "up", statement: "Going up into sky", words: ["Going", "up", "into", "sky"], distractors: ["down", "back"], sentenceWithBlank: "Going _______ into sky.", image: "assets/ep17_up.png", emoji: "⬆️" },
      { targetWord: "rope", statement: "Untie the balloon rope", words: ["Untie", "the", "balloon", "rope"], distractors: ["string", "ribbon"], sentenceWithBlank: "Untie the balloon _______.", image: "assets/ep17_rope.png", emoji: "🪢" },
      { targetWord: "flame", statement: "Hot air from the flame", words: ["Hot", "air", "from", "the", "flame"], distractors: ["water", "ice"], sentenceWithBlank: "Hot air from the _______.", image: "assets/ep17_flame.png", emoji: "🔥" },
      { targetWord: "prize", statement: "Win a raffle prize", words: ["Win", "a", "raffle", "prize"], distractors: ["loss", "debt"], sentenceWithBlank: "Win a raffle _______.", image: "assets/ep17_prize.png", emoji: "🏆" },
      { targetWord: "ticket", statement: "Hold winning ticket", words: ["Hold", "winning", "ticket"], distractors: ["paper", "card"], sentenceWithBlank: "Hold winning _______.", image: "assets/ep17_ticket.png", emoji: "🎟️" },
      { targetWord: "down", statement: "Look down at houses", words: ["Look", "down", "at", "houses"], distractors: ["up", "ahead"], sentenceWithBlank: "Look _______ at houses.", image: "assets/ep17_down.png", emoji: "⬇️" },
      { targetWord: "far", statement: "We can see very far", words: ["We", "can", "see", "very", "far"], distractors: ["near", "close"], sentenceWithBlank: "We can see very _______.", image: "assets/ep17_far.png", emoji: "🔭" },
      { targetWord: "soft", statement: "A lovely soft landing", words: ["A", "lovely", "soft", "landing"], distractors: ["hard", "rough"], sentenceWithBlank: "A lovely _______ landing.", image: "assets/ep17_soft.png", emoji: "☁️" }
    ]
  },
  ep18: {
    title: "Episode 18: Little Brother's Birthday Party",
    levels: [
      { targetWord: "birthday", statement: "Happy birthday to you", words: ["Happy", "birthday", "to", "you"], distractors: ["holiday", "morning"], sentenceWithBlank: "Happy _______ to you.", image: "assets/ep18_birthday.png", emoji: "🎂" },
      { targetWord: "party", statement: "Welcome to the party", words: ["Welcome", "to", "the", "party"], distractors: ["school", "office"], sentenceWithBlank: "Welcome to the _______.", image: "assets/ep18_party.png", emoji: "🎉" },
      { targetWord: "present", statement: "Open your birthday present", words: ["Open", "your", "birthday", "present"], distractors: ["book", "letter"], sentenceWithBlank: "Open your birthday _______.", image: "assets/ep18_present.png", emoji: "🎁" },
      { targetWord: "cake", statement: "A big chocolate cake", words: ["A", "big", "chocolate", "cake"], distractors: ["bread", "soup"], sentenceWithBlank: "A big chocolate _______.", image: "assets/ep18_cake.png", emoji: "🍰" },
      { targetWord: "candle", statement: "Blow out the candles", words: ["Blow", "out", "the", "candles"], distractors: ["lights", "lamps"], sentenceWithBlank: "Blow out the _______.", image: "assets/ep18_candle.png", emoji: "🕯️" },
      { targetWord: "dinosaur", statement: "A green toy dinosaur", words: ["A", "green", "toy", "dinosaur"], distractors: ["bear", "duck"], sentenceWithBlank: "A green toy _______.", image: "assets/ep18_dinosaur.png", emoji: "🦖" },
      { targetWord: "sing", statement: "Let us sing happy birthday", words: ["Let", "us", "sing", "happy", "birthday"], distractors: ["read", "talk"], sentenceWithBlank: "Let us _______ happy birthday.", image: "assets/ep18_sing.png", emoji: "🎤" },
      { targetWord: "card", statement: "Open your birthday card", words: ["Open", "your", "birthday", "card"], distractors: ["map", "page"], sentenceWithBlank: "Open your birthday _______.", image: "assets/ep18_card.png", emoji: "💌" },
      { targetWord: "game", statement: "Play fun party games", words: ["Play", "fun", "party", "games"], distractors: ["work", "test"], sentenceWithBlank: "Play fun party _______.", image: "assets/ep18_game.png", emoji: "🎈" },
      { targetWord: "song", statement: "Sing a party song", words: ["Sing", "a", "party", "song"], distractors: ["story", "rhyme"], sentenceWithBlank: "Sing a party _______.", image: "assets/ep18_song.png", emoji: "🎵" },
      { targetWord: "ribbon", statement: "Tie a red ribbon", words: ["Tie", "a", "red", "ribbon"], distractors: ["string", "rope"], sentenceWithBlank: "Tie a red _______.", image: "assets/ep18_ribbon.png", emoji: "🎀" },
      { targetWord: "crown", statement: "Wear a party crown", words: ["Wear", "a", "party", "crown"], distractors: ["hat", "cap"], sentenceWithBlank: "Wear a party _______.", image: "assets/ep18_crown.png", emoji: "👑" },
      { targetWord: "fun", statement: "Having so much fun", words: ["Having", "so", "much", "fun"], distractors: ["sadness", "work"], sentenceWithBlank: "Having so much _______.", image: "assets/ep18_fun.png", emoji: "🥳" },
      { targetWord: "surprise", statement: "A lovely birthday surprise", words: ["A", "lovely", "birthday", "surprise"], distractors: ["secret", "mistake"], sentenceWithBlank: "A lovely birthday _______.", image: "assets/ep18_surprise.png", emoji: "🎁" },
      { targetWord: "cheer", statement: "Everyone gives a big cheer", words: ["Everyone", "gives", "a", "big", "cheer"], distractors: ["shout", "cry"], sentenceWithBlank: "Everyone gives a big _______.", image: "assets/ep18_cheer.png", emoji: "📣" }
    ]
  },
  ep19: {
    title: "Episode 19: Meadow Grass Adventure",
    levels: [
      { targetWord: "grass", statement: "The long green grass", words: ["The", "long", "green", "grass"], distractors: ["mud", "water"], sentenceWithBlank: "The long green _______.", image: "assets/ep19_grass.png", emoji: "🌿" },
      { targetWord: "lawn", statement: "Cut the garden lawn", words: ["Cut", "the", "garden", "lawn"], distractors: ["roof", "floor"], sentenceWithBlank: "Cut the garden _______.", image: "assets/ep19_lawn.png", emoji: "🏡" },
      { targetWord: "mower", statement: "Push the lawn mower", words: ["Push", "the", "lawn", "mower"], distractors: ["tractor", "bike"], sentenceWithBlank: "Push the lawn _______.", image: "assets/ep19_mower.png", emoji: "🚜" },
      { targetWord: "cut", statement: "Time to cut the grass", words: ["Time", "to", "cut", "the", "grass"], distractors: ["grow", "plant"], sentenceWithBlank: "Time to _______ the grass.", image: "assets/ep19_cut.png", emoji: "✂️" },
      { targetWord: "ball", statement: "Where is the spotty ball", words: ["Where", "is", "the", "spotty", "ball"], distractors: ["box", "toy"], sentenceWithBlank: "Where is the spotty _______?", image: "assets/ep19_ball.png", emoji: "⚽" },
      { targetWord: "long", statement: "Playing in long grass", words: ["Playing", "in", "long", "grass"], distractors: ["short", "dry"], sentenceWithBlank: "Playing in _______ grass.", image: "assets/ep19_long.png", emoji: "🌱" },
      { targetWord: "short", statement: "Bounces on short grass", words: ["Bounces", "on", "short", "grass"], distractors: ["long", "high"], sentenceWithBlank: "Bounces on _______ grass.", image: "assets/ep19_short.png", emoji: "📐" },
      { targetWord: "newspaper", statement: "Daddy reads his newspaper", words: ["Daddy", "reads", "his", "newspaper"], distractors: ["book", "letter"], sentenceWithBlank: "Daddy reads his _______.", image: "assets/ep19_newspaper.png", emoji: "📰" },
      { targetWord: "wild", statement: "Look at wild garden", words: ["Look", "at", "wild", "garden"], distractors: ["clean", "tidy"], sentenceWithBlank: "Look at _______ garden.", image: "assets/ep19_wild.png", emoji: "🌻" },
      { targetWord: "rusty", statement: "A bit old and rusty", words: ["A", "bit", "old", "and", "rusty"], distractors: ["new", "shiny"], sentenceWithBlank: "A bit old and _______.", image: "assets/ep19_rusty.png", emoji: "⚙️" },
      { targetWord: "borrow", statement: "Borrow his lawn mower", words: ["Borrow", "his", "lawn", "mower"], distractors: ["keep", "buy"], sentenceWithBlank: "_______ his lawn mower.", image: "assets/ep19_borrow.png", emoji: "🤝" },
      { targetWord: "motor", statement: "Grandpa drives motor mower", words: ["Grandpa", "drives", "motor", "mower"], distractors: ["cart", "sled"], sentenceWithBlank: "Grandpa drives _______ mower.", image: "assets/ep19_motor.png", emoji: "🚜" },
      { targetWord: "catch", statement: "Catch the spotty ball", words: ["Catch", "the", "spotty", "ball"], distractors: ["kick", "drop"], sentenceWithBlank: "_______ the spotty ball.", image: "assets/ep19_catch.png", emoji: "🙌" },
      { targetWord: "found", statement: "Found the old mower", words: ["Found", "the", "old", "mower"], distractors: ["lost", "hid"], sentenceWithBlank: "_______ the old mower.", image: "assets/ep19_found.png", emoji: "🔍" },
      { targetWord: "out of control", statement: "Garden out of control", words: ["Garden", "out", "of", "control"], distractors: ["in order", "tidy"], sentenceWithBlank: "Garden _______.", image: "assets/ep19_control.png", emoji: "🌿" }
    ]
  },
  ep20: {
    title: "Episode 20: Friendly Postman Mail",
    levels: [
      { targetWord: "postman", statement: "Mr Zebra is the postman", words: ["Mr", "Zebra", "is", "the", "postman"], distractors: ["baker", "pilot"], sentenceWithBlank: "Mr Zebra is the _______.", image: "assets/ep20_postman.png", emoji: "📫" },
      { targetWord: "letter", statement: "Deliver a letter to Peppa", words: ["Deliver", "a", "letter", "to", "Peppa"], distractors: ["book", "card"], sentenceWithBlank: "Deliver a _______ to Peppa.", image: "assets/ep20_letter.png", emoji: "✉️" },
      { targetWord: "envelope", statement: "What kind of envelope", words: ["What", "kind", "of", "envelope"], distractors: ["box", "bag"], sentenceWithBlank: "What kind of _______.", image: "assets/ep20_envelope.png", emoji: "📨" },
      { targetWord: "deliver", statement: "Deliver letters to houses", words: ["Deliver", "letters", "to", "houses"], distractors: ["throw", "keep"], sentenceWithBlank: "_______ letters to houses.", image: "assets/ep20_deliver.png", emoji: "🚶‍♂️" },
      { targetWord: "door", statement: "Walk over to front door", words: ["Walk", "over", "to", "front", "door"], distractors: ["window", "gate"], sentenceWithBlank: "Walk over to front _______.", image: "assets/ep20_door.png", emoji: "🚪" },
      { targetWord: "van", statement: "Drive the blue post van", words: ["Drive", "the", "blue", "post", "van"], distractors: ["boat", "car"], sentenceWithBlank: "Drive the blue post _______.", image: "assets/ep20_van.png", emoji: "🚐" },
      { targetWord: "post", statement: "When the post arrives", words: ["When", "the", "post", "arrives"], distractors: ["train", "bus"], sentenceWithBlank: "When the _______ arrives.", image: "assets/ep20_post.png", emoji: "📮" },
      { targetWord: "bill", statement: "Pay the telephone bill", words: ["Pay", "the", "telephone", "bill"], distractors: ["gift", "toy"], sentenceWithBlank: "Pay the telephone _______.", image: "assets/ep20_bill.png", emoji: "📑" },
      { targetWord: "telephone", statement: "Pay your telephone bill", words: ["Pay", "your", "telephone", "bill"], distractors: ["radio", "clock"], sentenceWithBlank: "Pay your _______ bill.", image: "assets/ep20_telephone.png", emoji: "☎️" },
      { targetWord: "write", statement: "Write a reply letter", words: ["Write", "a", "reply", "letter"], distractors: ["read", "draw"], sentenceWithBlank: "_______ a reply letter.", image: "assets/ep20_write.png", emoji: "✏️" },
      { targetWord: "reply", statement: "Write a reply to Zoe", words: ["Write", "a", "reply", "to", "Zoe"], distractors: ["song", "story"], sentenceWithBlank: "Write a _______ to Zoe.", image: "assets/ep20_reply.png", emoji: "💌" },
      { targetWord: "boring", statement: "Bills are very boring", words: ["Bills", "are", "very", "boring"], distractors: ["fun", "sweet"], sentenceWithBlank: "Bills are very _______.", image: "assets/ep20_boring.png", emoji: "🥱" },
      { targetWord: "arrive", statement: "When the post arrives", words: ["When", "the", "post", "arrives"], distractors: ["leaves", "stops"], sentenceWithBlank: "When the post _______.", image: "assets/ep20_arrive.png", emoji: "🛬" },
      { targetWord: "pay", statement: "Pay your telephone bill", words: ["Pay", "your", "telephone", "bill"], distractors: ["hide", "lose"], sentenceWithBlank: "_______ your telephone bill.", image: "assets/ep20_pay.png", emoji: "💵" },
      { targetWord: "stamp", statement: "Last of all the stamp", words: ["Last", "of", "all", "the", "stamp"], distractors: ["sticker", "tape"], sentenceWithBlank: "Last of all the _______.", image: "assets/ep20_stamp.png", emoji: "🏷️" }
    ]
  },
  ep21: {
    title: "Episode 21: Art Painting Fun",
    levels: [
      { targetWord: "paint", statement: "Now we can start painting", words: ["Now", "we", "can", "start", "painting"], distractors: ["water", "ink"], sentenceWithBlank: "Now we can start _______.", image: "assets/ep21_paint.png", emoji: "🎨" },
      { targetWord: "picture", statement: "Paint a pretty picture", words: ["Paint", "a", "pretty", "picture"], distractors: ["statue", "poster"], sentenceWithBlank: "Paint a pretty _______.", image: "assets/ep21_picture.png", emoji: "🖼️" },
      { targetWord: "color", statement: "Red is my favorite color", words: ["Red", "is", "my", "favorite", "color"], distractors: ["shape", "size"], sentenceWithBlank: "Red is my favorite _______.", image: "assets/ep21_color.png", emoji: "🖍️" },
      { targetWord: "easel", statement: "It holds canvas on easel", words: ["It", "holds", "canvas", "on", "easel"], distractors: ["desk", "shelf"], sentenceWithBlank: "It holds canvas on _______.", image: "assets/ep21_easel.png", emoji: "🖌️" },
      { targetWord: "mix", statement: "Mix blue and yellow paint", words: ["Mix", "blue", "and", "yellow", "paint"], distractors: ["separate", "pour"], sentenceWithBlank: "_______ blue and yellow paint.", image: "assets/ep21_mix.png", emoji: "🧪" },
      { targetWord: "hand", statement: "Put hands in the paint", words: ["Put", "hands", "in", "the", "paint"], distractors: ["feet", "head"], sentenceWithBlank: "Put _______ in the paint.", image: "assets/ep21_hand.png", emoji: "🖐️" },
      { targetWord: "branch", statement: "Paint trunk and the branches", words: ["Paint", "trunk", "and", "the", "branches"], distractors: ["leaves", "roots"], sentenceWithBlank: "Paint trunk and the _______.", image: "assets/ep21_branch.png", emoji: "🌿" },
      { targetWord: "finger", statement: "Put finger in the paint", words: ["Put", "finger", "in", "the", "paint"], distractors: ["toe", "thumb"], sentenceWithBlank: "Put _______ in the paint.", image: "assets/ep21_finger.png", emoji: "👆" },
      { targetWord: "duck", statement: "Hello to the friendly ducks", words: ["Hello", "to", "the", "friendly", "ducks"], distractors: ["chickens", "birds"], sentenceWithBlank: "Hello to the friendly _______.", image: "assets/ep21_duck.png", emoji: "🦆" },
      { targetWord: "footprint", statement: "Ducks make colorful paint footprints", words: ["Ducks", "make", "colorful", "paint", "footprints"], distractors: ["shadows", "tracks"], sentenceWithBlank: "Ducks make colorful paint _______.", image: "assets/ep21_footprint.png", emoji: "🐾" },
      { targetWord: "red", statement: "Red is my favorite color", words: ["Red", "is", "my", "favorite", "color"], distractors: ["Blue", "Green"], sentenceWithBlank: "_______ is my favorite color.", image: "assets/ep21_red.png", emoji: "🔴" },
      { targetWord: "green", statement: "Mixing blue and yellow makes green", words: ["Mixing", "blue", "and", "yellow", "makes", "green"], distractors: ["purple", "orange"], sentenceWithBlank: "Mixing blue and yellow makes _______.", image: "assets/ep21_green.png", emoji: "🟢" },
      { targetWord: "blue", statement: "Start with the color blue", words: ["Start", "with", "the", "color", "blue"], distractors: ["pink", "black"], sentenceWithBlank: "Start with the color _______.", image: "assets/ep21_blue.png", emoji: "🔵" },
      { targetWord: "brown", statement: "Mixing green and red makes brown", words: ["Mixing", "green", "and", "red", "makes", "brown"], distractors: ["white", "grey"], sentenceWithBlank: "Mixing green and red makes _______.", image: "assets/ep21_brown.png", emoji: "🤎" },
      { targetWord: "table", statement: "Put newspaper on the table", words: ["Put", "newspaper", "on", "the", "table"], distractors: ["floor", "chair"], sentenceWithBlank: "Put newspaper on the _______.", image: "assets/ep21_table.png", emoji: "🛋️" }
    ]
  },
  ep22: {
    title: "Episode 22: Tick-Tock Cuckoo Clock",
    levels: [
      { targetWord: "clock", statement: "Fix the old clock", words: ["Fix", "the", "old", "clock"], distractors: ["watch", "bell"], sentenceWithBlank: "Fix the old _______.", image: "assets/ep22_clock.png", emoji: "⏰" },
      { targetWord: "cuckoo", statement: "The bird in cuckoo clock", words: ["The", "bird", "in", "cuckoo", "clock"], distractors: ["parrot", "owl"], sentenceWithBlank: "The bird in _______ clock.", image: "assets/ep22_cuckoo.png", emoji: "🐦" },
      { targetWord: "bird", statement: "A little wooden bird", words: ["A", "little", "wooden", "bird"], distractors: ["fish", "duck"], sentenceWithBlank: "A little wooden _______.", image: "assets/ep22_bird.png", emoji: "🐥" },
      { targetWord: "time", statement: "Tell the right time", words: ["Tell", "the", "right", "time"], distractors: ["date", "year"], sentenceWithBlank: "Tell the right _______.", image: "assets/ep22_time.png", emoji: "⌛" },
      { targetWord: "early", statement: "Wake up early morning", words: ["Wake", "up", "early", "morning"], distractors: ["late", "night"], sentenceWithBlank: "Wake up _______ morning.", image: "assets/ep22_early.png", emoji: "🌅" },
      { targetWord: "morning", statement: "Sunny early morning time", words: ["Sunny", "early", "morning", "time"], distractors: ["evening", "dusk"], sentenceWithBlank: "Sunny early _______ time.", image: "assets/ep22_morning.png", emoji: "☀️" },
      { targetWord: "mend", statement: "Mend the broken clock", words: ["Mend", "the", "broken", "clock"], distractors: ["break", "drop"], sentenceWithBlank: "_______ the broken clock.", image: "assets/ep22_mend.png", emoji: "🛠️" },
      { targetWord: "wind up", statement: "Wind up the clock key", words: ["Wind", "up", "the", "clock", "key"], distractors: ["stop", "drop"], sentenceWithBlank: "_______ the clock key.", image: "assets/ep22_wind.png", emoji: "🔑" },
      { targetWord: "wooden", statement: "A little wooden clock house", words: ["A", "little", "wooden", "clock", "house"], distractors: ["glass", "metal"], sentenceWithBlank: "A little _______ clock house.", image: "assets/ep22_wooden.png", emoji: "🪵" },
      { targetWord: "wait", statement: "Wait for cuckoo to pop out", words: ["Wait", "for", "cuckoo", "to", "pop", "out"], distractors: ["leave", "run"], sentenceWithBlank: "_______ for cuckoo to pop out.", image: "assets/ep22_wait.png", emoji: "⏳" },
      { targetWord: "wing", statement: "Flaps her little wing", words: ["Flaps", "her", "little", "wing"], distractors: ["tail", "beak"], sentenceWithBlank: "Flaps her little _______.", image: "assets/ep22_wing.png", emoji: "🪶" },
      { targetWord: "hour", statement: "Wait for the next hour", words: ["Wait", "for", "the", "next", "hour"], distractors: ["minute", "second"], sentenceWithBlank: "Wait for the next _______.", image: "assets/ep22_hour.png", emoji: "🕒" },
      { targetWord: "inside", statement: "Bird inside the clock house", words: ["Bird", "inside", "the", "clock", "house"], distractors: ["outside", "above"], sentenceWithBlank: "Bird _______ the clock house.", image: "assets/ep22_inside.png", emoji: "🏠" },
      { targetWord: "nighttime", statement: "It is peaceful nighttime", words: ["It", "is", "peaceful", "nighttime"], distractors: ["daytime", "morning"], sentenceWithBlank: "It is peaceful _______.", image: "assets/ep22_nighttime.png", emoji: "🌙" },
      { targetWord: "asleep", statement: "Piggies are fast asleep", words: ["Piggies", "are", "fast", "asleep"], distractors: ["awake", "running"], sentenceWithBlank: "Piggies are fast _______.", image: "assets/ep22_asleep.png", emoji: "💤" }
    ]
  },
  ep23: {
    title: "Episode 23: Sweet Baby Cousin",
    levels: [
      { targetWord: "cousin", statement: "Meet your new cousin", words: ["Meet", "your", "new", "cousin"], distractors: ["neighbor", "teacher"], sentenceWithBlank: "Meet your new _______.", image: "assets/ep23_cousin.png", emoji: "👋" },
      { targetWord: "baby", statement: "Here is your new baby", words: ["Here", "is", "your", "new", "baby"], distractors: ["puppy", "kitten"], sentenceWithBlank: "Here is your new _______.", image: "assets/ep23_baby.png", emoji: "👶" },
      { targetWord: "boy", statement: "The sweet baby is a boy", words: ["The", "sweet", "baby", "is", "a", "boy"], distractors: ["cat", "dog"], sentenceWithBlank: "The sweet baby is a _______.", image: "assets/ep23_boy.png", emoji: "👦" },
      { targetWord: "girl", statement: "Is it a girl baby", words: ["Is", "it", "a", "girl", "baby"], distractors: ["bird", "bear"], sentenceWithBlank: "Is it a _______ baby.", image: "assets/ep23_girl.png", emoji: "👧" },
      { targetWord: "play", statement: "Wants to play with me", words: ["Wants", "to", "play", "with", "me"], distractors: ["sleep", "cry"], sentenceWithBlank: "Wants to _______ with me.", image: "assets/ep23_play.png", emoji: "⚽" },
      { targetWord: "sleep", statement: "The baby eats and sleeps", words: ["The", "baby", "eats", "and", "sleeps"], distractors: ["jumps", "runs"], sentenceWithBlank: "The baby eats and _______.", image: "assets/ep23_sleep.png", emoji: "💤" },
      { targetWord: "hold", statement: "You can hold the baby", words: ["You", "can", "hold", "the", "baby"], distractors: ["drop", "push"], sentenceWithBlank: "You can _______ the baby.", image: "assets/ep23_hold.png", emoji: "🤲" },
      { targetWord: "careful", statement: "You must be very careful", words: ["You", "must", "be", "very", "careful"], distractors: ["noisy", "rough"], sentenceWithBlank: "You must be very _______.", image: "assets/ep23_careful.png", emoji: "🤫" },
      { targetWord: "brother", statement: "A sweet little baby brother", words: ["A", "sweet", "little", "baby", "brother"], distractors: ["sister", "cousin"], sentenceWithBlank: "A sweet little baby _______.", image: "assets/ep23_brother.png", emoji: "🍼" },
      { targetWord: "pretend", statement: "Pretend to be a baby", words: ["Pretend", "to", "be", "a", "baby"], distractors: ["forget", "refuse"], sentenceWithBlank: "_______ to be a baby.", image: "assets/ep23_pretend.png", emoji: "🎭" },
      { targetWord: "pram", statement: "Ride in the dolls pram", words: ["Ride", "in", "the", "dolls", "pram"], distractors: ["wagon", "sled"], sentenceWithBlank: "Ride in the dolls _______.", image: "assets/ep23_pram.png", emoji: "🛒" },
      { targetWord: "promise", statement: "Promise to be very nice", words: ["Promise", "to", "be", "very", "nice"], distractors: ["yell", "fight"], sentenceWithBlank: "_______ to be very nice.", image: "assets/ep23_promise.png", emoji: "🤝" },
      { targetWord: "toys", statement: "Play with all my toys", words: ["Play", "with", "all", "my", "toys"], distractors: ["books", "tools"], sentenceWithBlank: "Play with all my _______.", image: "assets/ep23_toys.png", emoji: "🧸" },
      { targetWord: "cookie", statement: "Would the baby like a cookie", words: ["Would", "the", "baby", "like", "a", "cookie"], distractors: ["lemon", "onion"], sentenceWithBlank: "Would the baby like a _______.", image: "assets/ep23_cookie.png", emoji: "🍪" },
      { targetWord: "clever", statement: "The little baby is clever", words: ["The", "little", "baby", "is", "clever"], distractors: ["sleepy", "slow"], sentenceWithBlank: "The little baby is _______.", image: "assets/ep23_clever.png", emoji: "💡" }
    ]
  },
  ep24: {
    title: "Episode 24: Miniature Train Ride",
    levels: [
      { targetWord: "train", statement: "A little toy train", words: ["A", "little", "toy", "train"], distractors: ["boat", "plane"], sentenceWithBlank: "A little toy _______.", image: "assets/ep24_train.png", emoji: "🚂" },
      { targetWord: "noise", statement: "What is that noise", words: ["What", "is", "that", "noise"], distractors: ["smell", "taste"], sentenceWithBlank: "What is that _______?", image: "assets/ep24_noise.png", emoji: "🔊" },
      { targetWord: "tracks", statement: "Need railway tracks to run", words: ["Need", "railway", "tracks", "to", "run"], distractors: ["clouds", "waves"], sentenceWithBlank: "Need railway _______ to run.", image: "assets/ep24_tracks.png", emoji: "🛤️" },
      { targetWord: "wheels", statement: "Fitted with car wheels", words: ["Fitted", "with", "car", "wheels"], distractors: ["wings", "sails"], sentenceWithBlank: "Fitted with car _______.", image: "assets/ep24_wheels.png", emoji: "🛞" },
      { targetWord: "ride", statement: "Can we ride on the train", words: ["Can", "we", "ride", "on", "the", "train"], distractors: ["sleep", "swim"], sentenceWithBlank: "Can we _______ on the train?", image: "assets/ep24_ride.png", emoji: "🎟️" },
      { targetWord: "steam", statement: "Hop aboard full steam ahead", words: ["Hop", "aboard", "full", "steam", "ahead"], distractors: ["ice", "sand"], sentenceWithBlank: "Hop aboard full _______ ahead.", image: "assets/ep24_steam.png", emoji: "💨" },
      { targetWord: "lorry", statement: "How is your little lorry", words: ["How", "is", "your", "little", "lorry"], distractors: ["bicycle", "scooter"], sentenceWithBlank: "How is your little _______?", image: "assets/ep24_lorry.png", emoji: "🚛" },
      { targetWord: "truck", statement: "Breakdown truck is a work vehicle", words: ["Breakdown", "truck", "is", "a", "work", "vehicle"], distractors: ["carriage", "pram"], sentenceWithBlank: "Breakdown _______ is a work vehicle.", image: "assets/ep24_truck.png", emoji: "🛻" },
      { targetWord: "bus", statement: "Driving the school bus", words: ["Driving", "the", "school", "bus"], distractors: ["boat", "rocket"], sentenceWithBlank: "Driving the school _______.", image: "assets/ep24_bus.png", emoji: "🚌" },
      { targetWord: "hills", statement: "See some hills with trees", words: ["See", "some", "hills", "with", "trees"], distractors: ["deserts", "oceans"], sentenceWithBlank: "See some _______ with trees.", image: "assets/ep24_hills.png", emoji: "⛰️" },
      { targetWord: "behind", statement: "Follow along behind the train", words: ["Follow", "along", "behind", "the", "train"], distractors: ["under", "inside"], sentenceWithBlank: "Follow along _______ the train.", image: "assets/ep24_behind.png", emoji: "🚌" },
      { targetWord: "mud", statement: "The bus is stuck in mud", words: ["The", "bus", "is", "stuck", "in", "mud"], distractors: ["snow", "leaves"], sentenceWithBlank: "The bus is stuck in _______.", image: "assets/ep24_mud.png", emoji: "🤎" },
      { targetWord: "strong", statement: "Is your truck strong enough", words: ["Is", "your", "truck", "strong", "enough"], distractors: ["weak", "tiny"], sentenceWithBlank: "Is your truck _______ enough?", image: "assets/ep24_strong.png", emoji: "💪" },
      { targetWord: "power", statement: "Need a vehicle with more power", words: ["Need", "a", "vehicle", "with", "more", "power"], distractors: ["paint", "music"], sentenceWithBlank: "Need a vehicle with more _______.", image: "assets/ep24_power.png", emoji: "⚡" },
      { targetWord: "pull", statement: "Pull the bus out of mud", words: ["Pull", "the", "bus", "out", "of", "mud"], distractors: ["push", "drop"], sentenceWithBlank: "_______ the bus out of mud.", image: "assets/ep24_pull.png", emoji: "🪢" }
    ]
  },
  ep25: {
    title: "Episode 25: Country Bicycle Ride",
    levels: [
      { targetWord: "breakfast", statement: "Finishing their morning breakfast", words: ["Finishing", "their", "morning", "breakfast"], distractors: ["dinner", "lunch"], sentenceWithBlank: "Finishing their morning _______.", image: "assets/ep25_breakfast.png", emoji: "🥣" },
      { targetWord: "bicycle", statement: "Ride on your own bicycle", words: ["Ride", "on", "your", "own", "bicycle"], distractors: ["car", "boat"], sentenceWithBlank: "Ride on your own _______.", image: "assets/ep25_bicycle.png", emoji: "🚲" },
      { targetWord: "tricycle", statement: "Little brother rides his tricycle", words: ["Little", "brother", "rides", "his", "tricycle"], distractors: ["bus", "train"], sentenceWithBlank: "Little brother rides his _______.", image: "assets/ep25_tricycle.png", emoji: "🛞" },
      { targetWord: "tandem", statement: "Parents ride a tandem bicycle", words: ["Parents", "ride", "a", "tandem", "bicycle"], distractors: ["wagon", "scooter"], sentenceWithBlank: "Parents ride a _______ bicycle.", image: "assets/ep25_tandem.png", emoji: "🚲" },
      { targetWord: "front", statement: "Driver sits at the front", words: ["Driver", "sits", "at", "the", "front"], distractors: ["back", "middle"], sentenceWithBlank: "Driver sits at the _______.", image: "assets/ep25_front.png", emoji: "⬆️" },
      { targetWord: "back", statement: "Passenger sits at the back", words: ["Passenger", "sits", "at", "the", "back"], distractors: ["front", "side"], sentenceWithBlank: "Passenger sits at the _______.", image: "assets/ep25_back.png", emoji: "⬇️" },
      { targetWord: "seats", statement: "Two little seats on back", words: ["Two", "little", "seats", "on", "back"], distractors: ["wheels", "lights"], sentenceWithBlank: "Two little _______ on back.", image: "assets/ep25_seats.png", emoji: "🪑" },
      { targetWord: "gentle", statement: "Just a gentle bicycle ride", words: ["Just", "a", "gentle", "bicycle", "ride"], distractors: ["wild", "rough"], sentenceWithBlank: "Just a _______ bicycle ride.", image: "assets/ep25_gentle.png", emoji: "🌸" },
      { targetWord: "uphill", statement: "Cycling all the way uphill", words: ["Cycling", "all", "the", "way", "uphill"], distractors: ["downhill", "inside"], sentenceWithBlank: "Cycling all the way _______.", image: "assets/ep25_uphill.png", emoji: "📈" },
      { targetWord: "steep", statement: "The grassy ground is steep", words: ["The", "grassy", "ground", "is", "steep"], distractors: ["flat", "soft"], sentenceWithBlank: "The grassy ground is _______.", image: "assets/ep25_steep.png", emoji: "⛰️" },
      { targetWord: "top", statement: "Reached the top of hill", words: ["Reached", "the", "top", "of", "hill"], distractors: ["bottom", "middle"], sentenceWithBlank: "Reached the _______ of hill.", image: "assets/ep25_top.png", emoji: "🏁" },
      { targetWord: "friends", "statement": "All our happy friends here", words: ["All", "our", "happy", "friends", "here"], distractors: ["strangers", "toys"], sentenceWithBlank: "All our happy _______ here.", image: "assets/ep25_friends.png", emoji: "👫" },
      { targetWord: "downhill", statement: "We love cycling fast downhill", words: ["We", "love", "cycling", "fast", "downhill"], distractors: ["uphill", "slowly"], sentenceWithBlank: "We love cycling fast _______.", image: "assets/ep25_downhill.png", emoji: "📉" },
      { targetWord: "honk", statement: "Honk the loud bicycle horn", words: ["Honk", "the", "loud", "bicycle", "horn"], distractors: ["break", "hide"], sentenceWithBlank: "_______ the loud bicycle horn.", image: "assets/ep25_honk.png", emoji: "🎺" },
      { targetWord: "pedal", statement: "Pedal your bicycle up hill", words: ["Pedal", "your", "bicycle", "up", "hill"], distractors: ["stop", "drop"], sentenceWithBlank: "_______ your bicycle up hill.", image: "assets/ep25_pedal.png", emoji: "🦶" }
    ]
  },
  ep26: {
    title: "Episode 26: Winter Ice Skating",
    levels: [
      { targetWord: "skates", statement: "Everyone wears ice skates", words: ["Everyone", "wears", "ice", "skates"], distractors: ["boots", "socks"], sentenceWithBlank: "Everyone wears ice _______.", image: "assets/ep26_skates.png", emoji: "⛸️" },
      { targetWord: "rink", statement: "Skating at ice rink", words: ["Skating", "at", "ice", "rink"], distractors: ["park", "yard"], sentenceWithBlank: "Skating at ice _______.", image: "assets/ep26_rink.png", emoji: "❄️" },
      { targetWord: "glide", statement: "Push feet and glide", words: ["Push", "feet", "and", "glide"], distractors: ["stop", "jump"], sentenceWithBlank: "Push feet and _______.", image: "assets/ep26_glide.png", emoji: "✨" },
      { targetWord: "fall", statement: "Everyone can fall over", words: ["Everyone", "can", "fall", "over"], distractors: ["fly", "stand"], sentenceWithBlank: "Everyone can _______ over.", image: "assets/ep26_fall.png", emoji: "💫" },
      { targetWord: "lesson", statement: "Your first skating lesson", words: ["Your", "first", "skating", "lesson"], distractors: ["party", "nap"], sentenceWithBlank: "Your first skating _______.", image: "assets/ep26_lesson.png", emoji: "🏅" },
      { targetWord: "family", statement: "The piglet family are going ice skating", words: ["The", "piglet", "family", "are", "going", "ice", "skating"], distractors: ["alone", "party"], sentenceWithBlank: "The piglet _______ are going ice skating.", image: "assets/ep26_family.png", emoji: "👨‍👩‍👧‍👦" },
      { targetWord: "first", statement: "First we need some skates before skating", words: ["First", "we", "need", "some", "skates", "before", "skating"], distractors: ["last", "never"], sentenceWithBlank: "_______ we need some skates before skating.", image: "assets/ep26_first.png", emoji: "🥇" },
      { targetWord: "hire", statement: "We would like to hire some skates", words: ["We", "would", "like", "to", "hire", "some", "skates"], distractors: ["sell", "break"], sentenceWithBlank: "We would like to _______ some skates.", image: "assets/ep26_hire.png", emoji: "🎟️" },
      { targetWord: "teach", statement: "Mummy will teach little piglet to skate", words: ["Mummy", "will", "teach", "little", "piglet", "to", "skate"], distractors: ["forget", "push"], sentenceWithBlank: "Mummy will _______ little piglet to skate.", image: "assets/ep26_teach.png", emoji: "🧑‍🏫" },
      { targetWord: "easy", statement: "Ice skating is easy and fun", words: ["Ice", "skating", "is", "easy", "and", "fun"], distractors: ["hard", "dark"], sentenceWithBlank: "Ice skating is _______ and fun.", image: "assets/ep26_easy.png", emoji: "🎈" },
      { targetWord: "watch", statement: "Watch this trick on the ice", words: ["Watch", "this", "trick", "on", "the", "ice"], distractors: ["hide", "sleep"], sentenceWithBlank: "_______ this trick on the ice.", image: "assets/ep26_watch.png", emoji: "👀" },
      { targetWord: "bump", statement: "Slow down so you do not bump", words: ["Slow", "down", "so", "you", "do", "not", "bump"], distractors: ["jump", "fly"], sentenceWithBlank: "Slow down so you do not _______.", image: "assets/ep26_bump.png", emoji: "💥" },
      { targetWord: "teacher", statement: "Mummy is a very good skating teacher", words: ["Mummy", "is", "a", "very", "good", "skating", "teacher"], distractors: ["driver", "doctor"], sentenceWithBlank: "Mummy is a very good skating _______.", image: "assets/ep26_teacher.png", emoji: "👩‍🏫" },
      { targetWord: "beautiful", statement: "George can skate in beautiful circles", words: ["George", "can", "skate", "in", "beautiful", "circles"], distractors: ["noisy", "broken"], sentenceWithBlank: "George can skate in _______ circles.", image: "assets/ep26_beautiful.png", emoji: "🌟" },
      { targetWord: "fantastic", statement: "You are fantastic at skating on ice", words: ["You", "are", "fantastic", "at", "skating", "on", "ice"], distractors: ["boring", "sad"], sentenceWithBlank: "You are _______ at skating on ice.", image: "assets/ep26_fantastic.png", emoji: "🏆" }
    ]
  },
  ep27: {
    title: "Episode 27: Gentle Dental Checkup",
    levels: [
      { targetWord: "dentist", statement: "Going to visit the dentist", words: ["Going", "to", "visit", "the", "dentist"], distractors: ["baker", "pilot"], sentenceWithBlank: "Going to visit the _______.", image: "assets/ep27_dentist.png", emoji: "🦷" },
      { targetWord: "clean", statement: "Keep teeth clean and bright", words: ["Keep", "teeth", "clean", "and", "bright"], distractors: ["dirty", "messy"], sentenceWithBlank: "Keep teeth _______ and bright.", image: "assets/ep27_clean.png", emoji: "✨" },
      { targetWord: "healthy", statement: "Healthy teeth for a smile", words: ["Healthy", "teeth", "for", "a", "smile"], distractors: ["broken", "weak"], sentenceWithBlank: "_______ teeth for a smile.", image: "assets/ep27_healthy.png", emoji: "🍎" },
      { targetWord: "visit", statement: "Their first visit today", words: ["Their", "first", "visit", "today"], distractors: ["sleep", "race"], sentenceWithBlank: "Their first _______ today.", image: "assets/ep27_visit.png", emoji: "🏥" },
      { targetWord: "magazine", statement: "Reading a magazine while waiting", words: ["Reading", "a", "magazine", "while", "waiting"], distractors: ["pillow", "blanket"], sentenceWithBlank: "Reading a _______ while waiting.", image: "assets/ep27_magazine.png", emoji: "📖" },
      { targetWord: "open", statement: "Open your mouth for checkup", words: ["Open", "your", "mouth", "for", "checkup"], distractors: ["Close", "Lock"], sentenceWithBlank: "_______ your mouth for checkup.", image: "assets/ep27_open.png", emoji: "😮" },
      { targetWord: "wide", statement: "Open wide for the dentist", words: ["Open", "wide", "for", "the", "dentist"], distractors: ["narrow", "tiny"], sentenceWithBlank: "Open _______ for the dentist.", image: "assets/ep27_wide.png", emoji: "🗣️" },
      { targetWord: "mirror", statement: "Dentist uses a little mirror", words: ["Dentist", "uses", "a", "little", "mirror"], distractors: ["hammer", "pencil"], sentenceWithBlank: "Dentist uses a little _______.", image: "assets/ep27_mirror.png", emoji: "🪞" },
      { targetWord: "sweets", statement: "Do not eat too many sweets", words: ["Do", "not", "eat", "too", "many", "sweets"], distractors: ["salads", "carrots"], sentenceWithBlank: "Do not eat too many _______.", image: "assets/ep27_sweets.png", emoji: "🍬" },
      { targetWord: "mouth", statement: "Looking inside the mouth carefully", words: ["Looking", "inside", "the", "mouth", "carefully"], distractors: ["pocket", "shoe"], sentenceWithBlank: "Looking inside the _______ carefully.", image: "assets/ep27_mouth.png", emoji: "👄" },
      { targetWord: "pink", statement: "A cup of pink rinse", words: ["A", "cup", "of", "pink", "rinse"], distractors: ["black", "grey"], sentenceWithBlank: "A cup of _______ rinse.", image: "assets/ep27_pink.png", emoji: "🌸" },
      { targetWord: "drink", statement: "Special pink drink in cup", words: ["Special", "pink", "drink", "in", "cup"], distractors: ["soup", "toast"], sentenceWithBlank: "Special pink _______ in cup.", image: "assets/ep27_drink.png", emoji: "🥤" },
      { targetWord: "spit", statement: "Spit into the little sink", words: ["Spit", "into", "the", "little", "sink"], distractors: ["Swallow", "Drink"], sentenceWithBlank: "_______ into the little sink.", image: "assets/ep27_spit.png", emoji: "💧" },
      { targetWord: "plastic", statement: "Toy dinosaur made of plastic", words: ["Toy", "dinosaur", "made", "of", "plastic"], distractors: ["wood", "glass"], sentenceWithBlank: "Toy dinosaur made of _______.", image: "assets/ep27_plastic.png", emoji: "🦖" },
      { targetWord: "turn", statement: "Now it is your turn", words: ["Now", "it", "is", "your", "turn"], distractors: ["year", "time"], sentenceWithBlank: "Now it is your _______.", image: "assets/ep27_turn.png", emoji: "👋" }
    ]
  },
  ep28: {
    title: "Episode 28: Garden Castle Dens",
    levels: [
      { targetWord: "treehouse", statement: "Play inside the treehouse", words: ["Play", "inside", "the", "treehouse"], distractors: ["submarine", "airplane"], sentenceWithBlank: "Play inside the _______.", image: "assets/ep28_treehouse.png", emoji: "🏡" },
      { targetWord: "castle", statement: "Build a wooden castle", words: ["Build", "a", "wooden", "castle"], distractors: ["cave", "tent"], sentenceWithBlank: "Build a wooden _______.", image: "assets/ep28_castle.png", emoji: "🏰" },
      { targetWord: "den", statement: "Make a cozy den", words: ["Make", "a", "cozy", "den"], distractors: ["factory", "street"], sentenceWithBlank: "Make a cozy _______.", image: "assets/ep28_den.png", emoji: "🛖" },
      { targetWord: "build", statement: "Grandpa will build a fort", words: ["Grandpa", "will", "build", "a", "fort"], distractors: ["break", "forget"], sentenceWithBlank: "Grandpa will _______ a fort.", image: "assets/ep28_build.png", emoji: "🔨" },
      { targetWord: "king", statement: "King of the castle", words: ["King", "of", "the", "castle"], distractors: ["driver", "cook"], sentenceWithBlank: "_______ of the castle.", image: "assets/ep28_king.png", emoji: "👑" },
      { targetWord: "tea", statement: "A fun tea party", words: ["A", "fun", "tea", "party"], distractors: ["mud", "sleep"], sentenceWithBlank: "A fun _______ party.", image: "assets/ep28_tea.png", emoji: "🫖" },
      { targetWord: "noisy", statement: "Boys are very noisy", words: ["Boys", "are", "very", "noisy"], distractors: ["silent", "asleep"], sentenceWithBlank: "Boys are very _______.", image: "assets/ep28_noisy.png", emoji: "📢" },
      { targetWord: "spoil", statement: "Do not spoil the fun", words: ["Do", "not", "spoil", "the", "fun"], distractors: ["enjoy", "help"], sentenceWithBlank: "Do not _______ the fun.", image: "assets/ep28_spoil.png", emoji: "💥" },
      { targetWord: "dress", statement: "A pretty dress for flag", words: ["A", "pretty", "dress", "for", "flag"], distractors: ["shoe", "hat"], sentenceWithBlank: "A pretty _______ for flag.", image: "assets/ep28_dress.png", emoji: "👗" },
      { targetWord: "pretty", statement: "A pretty pink flag", words: ["A", "pretty", "pink", "flag"], distractors: ["ugly", "dark"], sentenceWithBlank: "A _______ pink flag.", image: "assets/ep28_pretty.png", emoji: "✨" },
      { targetWord: "string", statement: "Keep the string tight", words: ["Keep", "the", "string", "tight"], distractors: ["rock", "branch"], sentenceWithBlank: "Keep the _______ tight.", image: "assets/ep28_string.png", emoji: "🧵" },
      { targetWord: "tight", statement: "Hold the string tight", words: ["Hold", "the", "string", "tight"], distractors: ["loose", "broken"], sentenceWithBlank: "Hold the string _______.", image: "assets/ep28_tight.png", emoji: "🪢" },
      { targetWord: "talk", statement: "Talk on tin cans", words: ["Talk", "on", "tin", "cans"], distractors: ["Sleep", "Hide"], sentenceWithBlank: "_______ on tin cans.", image: "assets/ep28_talk.png", emoji: "🗣️" },
      { targetWord: "fair", statement: "It is not fair", words: ["It", "is", "not", "fair"], distractors: ["cold", "sour"], sentenceWithBlank: "It is not _______.", image: "assets/ep28_fair.png", emoji: "⚖️" },
      { targetWord: "puddle", statement: "Jump in muddy puddle", words: ["Jump", "in", "muddy", "puddle"], distractors: ["cloud", "basket"], sentenceWithBlank: "Jump in muddy _______.", image: "assets/ep28_puddle.png", emoji: "💦" }
    ]
  },
  ep29: {
    title: "Episode 29: Playful Pretend Friend",
    levels: [
      {
        targetWord: "lion",
        statement: "This is my new friend Leo Lion",
        words: ["This", "is", "my", "new", "friend", "Leo", "Lion"],
        distractors: ["tiger", "bear"],
        sentenceWithBlank: "This is my new friend Leo _______.",
        image: "assets/ep29_lion.png",
        emoji: "🦁"
      },
      {
        targetWord: "roar",
        statement: "He likes to roar",
        words: ["He", "likes", "to", "roar"],
        distractors: ["sing", "whistle"],
        sentenceWithBlank: "He likes to _______.",
        image: "assets/ep29_roar.png",
        emoji: "📢"
      },
      {
        targetWord: "head",
        statement: "He is nodding his head",
        words: ["He", "is", "nodding", "his", "head"],
        distractors: ["hand", "foot"],
        sentenceWithBlank: "He is nodding his _______.",
        image: "assets/ep29_head.png",
        emoji: "👤"
      },
      {
        targetWord: "slice",
        statement: "Would you like a slice of fruit cake",
        words: ["Would", "you", "like", "a", "slice", "of", "fruit", "cake"],
        distractors: ["cup", "bowl"],
        sentenceWithBlank: "Would you like a _______ of fruit cake?",
        image: "assets/ep29_slice.png",
        emoji: "🍰"
      },
      {
        targetWord: "cherries",
        statement: "Leo loves cake with lots of cherries",
        words: ["Leo", "loves", "cake", "with", "lots", "of", "cherries"],
        distractors: ["apples", "oranges"],
        sentenceWithBlank: "Leo loves cake with lots of _______.",
        image: "assets/ep29_cherries.png",
        emoji: "🍒"
      },
      {
        targetWord: "visitor",
        statement: "You have a very special visitor",
        words: ["You", "have", "a", "very", "special", "visitor"],
        distractors: ["teacher", "doctor"],
        sentenceWithBlank: "You have a very special _______.",
        image: "assets/ep29_visitor.png",
        emoji: "🚪"
      },
      {
        targetWord: "golden",
        statement: "What a fine golden mane you have",
        words: ["What", "a", "fine", "golden", "mane", "you", "have"],
        distractors: ["silver", "spotted"],
        sentenceWithBlank: "What a fine _______ mane you have!",
        image: "assets/ep29_golden.png",
        emoji: "✨"
      },
      {
        targetWord: "trousers",
        statement: "He is wearing his best red trousers",
        words: ["He", "is", "wearing", "his", "best", "red", "trousers"],
        distractors: ["socks", "gloves"],
        sentenceWithBlank: "He is wearing his best red _______.",
        image: "assets/ep29_trousers.png",
        emoji: "👖"
      },
      {
        targetWord: "jumper",
        statement: "And his warm blue jumper",
        words: ["And", "his", "warm", "blue", "jumper"],
        distractors: ["jacket", "scarf"],
        sentenceWithBlank: "And his warm blue _______.",
        image: "assets/ep29_jumper.png",
        emoji: "🧶"
      },
      {
        targetWord: "shirt",
        statement: "He is wearing his best green shirt",
        words: ["He", "is", "wearing", "his", "best", "green", "shirt"],
        distractors: ["coat", "vest"],
        sentenceWithBlank: "He is wearing his best green _______.",
        image: "assets/ep29_shirt.png",
        emoji: "👕"
      },
      {
        targetWord: "fairy",
        statement: "Peppa is going to be a fairy",
        words: ["Peppa", "is", "going", "to", "be", "a", "fairy"],
        distractors: ["clown", "witch"],
        sentenceWithBlank: "Peppa is going to be a _______.",
        image: "assets/ep29_fairy.png",
        emoji: "🧚"
      },
      {
        targetWord: "queen",
        statement: "My wish is to be Queen Suzy",
        words: ["My", "wish", "is", "to", "be", "Queen", "Suzy"],
        distractors: ["nurse", "pilot"],
        sentenceWithBlank: "My wish is to be _______ Suzy.",
        image: "assets/ep29_queen.png",
        emoji: "👑"
      },
      {
        targetWord: "goodbye",
        statement: "Goodbye Leo see you tomorrow",
        words: ["Goodbye", "Leo", "see", "you", "tomorrow"],
        distractors: ["welcome", "hello"],
        sentenceWithBlank: "_______ Leo, see you tomorrow.",
        image: "assets/ep29_goodbye.png",
        emoji: "👋"
      },
      {
        targetWord: "tomorrow",
        statement: "We can play together again tomorrow",
        words: ["We", "can", "play", "together", "again", "tomorrow"],
        distractors: ["yesterday", "tonight"],
        sentenceWithBlank: "We can play together again _______.",
        image: "assets/ep29_tomorrow.png",
        emoji: "📅"
      },
      {
        targetWord: "boots",
        statement: "Leo is wearing his puddle boots as well",
        words: ["Leo", "is", "wearing", "his", "puddle", "boots", "as", "well"],
        distractors: ["slippers", "sandals"],
        sentenceWithBlank: "Leo is wearing his puddle _______ as well.",
        image: "assets/ep29_boots.png",
        emoji: "🥾"
      }
    ]
  },
  ep30: {
    title: "Episode 30: Mountain Bus Adventure",
    levels: [
      {
        targetWord: "school",
        statement: "We are going on a school bus trip",
        words: ["We", "are", "going", "on", "a", "school", "bus", "trip"],
        distractors: ["market", "train"],
        sentenceWithBlank: "We are going on a _______ bus trip.",
        image: "assets/ep30_school.png",
        emoji: "🏫"
      },
      {
        targetWord: "trip",
        statement: "Today we go on a trip to mountains",
        words: ["Today", "we", "go", "on", "a", "trip", "to", "mountains"],
        distractors: ["sleep", "rest"],
        sentenceWithBlank: "Today we go on a _______ to mountains.",
        image: "assets/ep30_trip.png",
        emoji: "🚌"
      },
      {
        targetWord: "children",
        statement: "Children please pay attention",
        words: ["Children", "please", "pay", "attention"],
        distractors: ["Drivers", "Parents"],
        sentenceWithBlank: "_______, please pay attention.",
        image: "assets/ep30_children.png",
        emoji: "🧒"
      },
      {
        targetWord: "hungry",
        statement: "I am very hungry today",
        words: ["I", "am", "very", "hungry", "today"],
        distractors: ["thirsty", "tired"],
        sentenceWithBlank: "I am very _______ today.",
        image: "assets/ep30_hungry.png",
        emoji: "😋"
      },
      {
        targetWord: "apple",
        statement: "I have got a red apple",
        words: ["I", "have", "got", "a", "red", "apple"],
        distractors: ["orange", "banana"],
        sentenceWithBlank: "I have got a red _______.",
        image: "assets/ep30_apple.png",
        emoji: "🍎"
      },
      {
        targetWord: "swap",
        statement: "Let us swap our apples",
        words: ["Let", "us", "swap", "our", "apples"],
        distractors: ["hide", "drop"],
        sentenceWithBlank: "Let us _______ our apples.",
        image: "assets/ep30_swap.png",
        emoji: "🔄"
      },
      {
        targetWord: "mountain",
        statement: "The bus climbs up the steep mountain",
        words: ["The", "bus", "climbs", "up", "the", "steep", "mountain"],
        distractors: ["river", "tunnel"],
        sentenceWithBlank: "The bus climbs up the steep _______.",
        image: "assets/ep30_mountain.png",
        emoji: "⛰️"
      },
      {
        targetWord: "speak",
        statement: "You speak loudly in the mountains",
        words: ["You", "speak", "loudly", "in", "the", "mountains"],
        distractors: ["sleep", "jump"],
        sentenceWithBlank: "You _______ loudly in the mountains.",
        image: "assets/ep30_speak.png",
        emoji: "🗣️"
      },
      {
        targetWord: "loudly",
        statement: "She can shout loudly outside",
        words: ["She", "can", "shout", "loudly", "outside"],
        distractors: ["softly", "slowly"],
        sentenceWithBlank: "She can shout _______ outside.",
        image: "assets/ep30_loudly.png",
        emoji: "📢"
      },
      {
        targetWord: "echo",
        statement: "The valley makes a loud echo",
        words: ["The", "valley", "makes", "a", "loud", "echo"],
        distractors: ["shadow", "rainbow"],
        sentenceWithBlank: "The valley makes a loud _______.",
        image: "assets/ep30_echo.png",
        emoji: "🔊"
      },
      {
        targetWord: "hear",
        statement: "We can hear our own voice",
        words: ["We", "can", "hear", "our", "own", "voice"],
        distractors: ["smell", "taste"],
        sentenceWithBlank: "We can _______ our own voice.",
        image: "assets/ep30_hear.png",
        emoji: "👂"
      },
      {
        targetWord: "picnic",
        statement: "Time for a lovely outdoor picnic",
        words: ["Time", "for", "a", "lovely", "outdoor", "picnic"],
        distractors: ["bath", "nap"],
        sentenceWithBlank: "Time for a lovely outdoor _______.",
        image: "assets/ep30_picnic.png",
        emoji: "🧺"
      },
      {
        targetWord: "bread",
        statement: "The ducks would like some bread",
        words: ["The", "ducks", "would", "like", "some", "bread"],
        distractors: ["milk", "soup"],
        sentenceWithBlank: "The ducks would like some _______.",
        image: "assets/ep30_bread.png",
        emoji: "🍞"
      },
      {
        targetWord: "lucky",
        statement: "The ducks are very lucky today",
        words: ["The", "ducks", "are", "very", "lucky", "today"],
        distractors: ["angry", "sad"],
        sentenceWithBlank: "The ducks are very _______ today.",
        image: "assets/ep30_lucky.png",
        emoji: "🍀"
      },
      {
        targetWord: "quickly",
        statement: "The ducks eat their bread quickly",
        words: ["The", "ducks", "eat", "their", "bread", "quickly"],
        distractors: ["slowly", "quietly"],
        sentenceWithBlank: "The ducks eat their bread _______.",
        image: "assets/ep30_quickly.png",
        emoji: "⚡"
      }
    ]
  },
  ep31: {
    title: "Episode 31: Cozy Bunny Burrow",
    levels: [
      {
        targetWord: "rabbit",
        statement: "Playing with our friend Rebecca Rabbit",
        words: ["Playing", "with", "our", "friend", "Rebecca", "Rabbit"],
        distractors: ["puppy", "kitten"],
        sentenceWithBlank: "Playing with our friend Rebecca _______.",
        image: "assets/ep31_rabbit.png",
        emoji: "🐰"
      },
      {
        targetWord: "stairs",
        statement: "We do not have stairs at home",
        words: ["We", "do", "not", "have", "stairs", "at", "home"],
        distractors: ["doors", "chairs"],
        sentenceWithBlank: "We do not have _______ at home.",
        image: "assets/ep31_stairs.png",
        emoji: "🪜"
      },
      {
        targetWord: "scared",
        statement: "He is a bit scared of height",
        words: ["He", "is", "a", "bit", "scared", "of", "height"],
        distractors: ["proud", "sleepy"],
        sentenceWithBlank: "He is a bit _______ of height.",
        image: "assets/ep31_scared.png",
        emoji: "😨"
      },
      {
        targetWord: "downstairs",
        statement: "Mummy carries him downstairs safely",
        words: ["Mummy", "carries", "him", "downstairs", "safely"],
        distractors: ["outside", "backward"],
        sentenceWithBlank: "Mummy carries him _______ safely.",
        image: "assets/ep31_downstairs.png",
        emoji: "🏠"
      },
      {
        targetWord: "drive",
        statement: "Mummy can drive the car today",
        words: ["Mummy", "can", "drive", "the", "car", "today"],
        distractors: ["paint", "wash"],
        sentenceWithBlank: "Mummy can _______ the car today.",
        image: "assets/ep31_drive.png",
        emoji: "🚗"
      },
      {
        targetWord: "excited",
        statement: "The children are very excited today",
        words: ["The", "children", "are", "very", "excited", "today"],
        distractors: ["bored", "angry"],
        sentenceWithBlank: "The children are very _______ today.",
        image: "assets/ep31_excited.png",
        emoji: "🤩"
      },
      {
        targetWord: "carrot",
        statement: "A sunny garden full of carrot plants",
        words: ["A", "sunny", "garden", "full", "of", "carrot", "plants"],
        distractors: ["potato", "flower"],
        sentenceWithBlank: "A sunny garden full of _______ plants.",
        image: "assets/ep31_carrot.png",
        emoji: "🥕"
      },
      {
        targetWord: "burrow",
        statement: "The grassy hill is a rabbit burrow",
        words: ["The", "grassy", "hill", "is", "a", "rabbit", "burrow"],
        distractors: ["castle", "tower"],
        sentenceWithBlank: "The grassy hill is a rabbit _______.",
        image: "assets/ep31_burrow.png",
        emoji: "🏡"
      },
      {
        targetWord: "tunnels",
        statement: "Rabbits run through cozy underground tunnels",
        words: ["Rabbits", "run", "through", "cozy", "underground", "tunnels"],
        distractors: ["rivers", "bridges"],
        sentenceWithBlank: "Rabbits run through cozy underground _______.",
        image: "assets/ep31_tunnels.png",
        emoji: "🚇"
      },
      {
        targetWord: "bedroom",
        statement: "Welcome to our cozy underground bedroom",
        words: ["Welcome", "to", "our", "cozy", "underground", "bedroom"],
        distractors: ["garage", "kitchen"],
        sentenceWithBlank: "Welcome to our cozy underground _______.",
        image: "assets/ep31_bedroom.png",
        emoji: "🛏️"
      },
      {
        targetWord: "window",
        statement: "Sunlight streams through the round window",
        words: ["Sunlight", "streams", "through", "the", "round", "window"],
        distractors: ["carpet", "pillow"],
        sentenceWithBlank: "Sunlight streams through the round _______.",
        image: "assets/ep31_window.png",
        emoji: "🪟"
      },
      {
        targetWord: "nose",
        statement: "Twitch your little nose like a rabbit",
        words: ["Twitch", "your", "little", "nose", "like", "a", "rabbit"],
        distractors: ["elbow", "knee"],
        sentenceWithBlank: "Twitch your little _______ like a rabbit.",
        image: "assets/ep31_nose.png",
        emoji: "👃"
      },
      {
        targetWord: "eat",
        statement: "Rabbits love to eat crunchy vegetables",
        words: ["Rabbits", "love", "to", "eat", "crunchy", "vegetables"],
        distractors: ["bake", "throw"],
        sentenceWithBlank: "Rabbits love to _______ crunchy vegetables.",
        image: "assets/ep31_eat.png",
        emoji: "🍽️"
      },
      {
        targetWord: "delicious",
        statement: "The fresh sweet carrots taste delicious",
        words: ["The", "fresh", "sweet", "carrots", "taste", "delicious"],
        distractors: ["sour", "bitter"],
        sentenceWithBlank: "The fresh sweet carrots taste _______.",
        image: "assets/ep31_delicious.png",
        emoji: "😋"
      },
      {
        targetWord: "favorite",
        statement: "Carrot cake is their favorite dessert",
        words: ["Carrot", "cake", "is", "their", "favorite", "dessert"],
        distractors: ["worst", "boring"],
        sentenceWithBlank: "Carrot cake is their _______ dessert.",
        image: "assets/ep31_favorite.png",
        emoji: "🎂"
      }
    ]
  },
  ep32: {
    title: "Episode 32: Woodland Nature Trail",
    levels: [
      {
        targetWord: "countryside",
        statement: "Driving our car into the sunny countryside",
        words: ["Driving", "our", "car", "into", "the", "sunny", "countryside"],
        distractors: ["airport", "station"],
        sentenceWithBlank: "Driving our car into the sunny _______.",
        image: "assets/ep32_countryside.png",
        emoji: "🌄"
      },
      {
        targetWord: "nature",
        statement: "Walking along the lovely nature trail",
        words: ["Walking", "along", "the", "lovely", "nature", "trail"],
        distractors: ["city", "street"],
        sentenceWithBlank: "Walking along the lovely _______ trail.",
        image: "assets/ep32_nature.png",
        emoji: "🌿"
      },
      {
        targetWord: "trail",
        statement: "Following the quiet woodland trail today",
        words: ["Following", "the", "quiet", "woodland", "trail", "today"],
        distractors: ["bridge", "ladder"],
        sentenceWithBlank: "Following the quiet woodland _______ today.",
        image: "assets/ep32_trail.png",
        emoji: "🌲"
      },
      {
        targetWord: "start",
        statement: "A wooden sign marks the trail start",
        words: ["A", "wooden", "sign", "marks", "the", "trail", "start"],
        distractors: ["finish", "corner"],
        sentenceWithBlank: "A wooden sign marks the trail _______.",
        image: "assets/ep32_start.png",
        emoji: "🏁"
      },
      {
        targetWord: "sign",
        statement: "Looking closely at the trail guide sign",
        words: ["Looking", "closely", "at", "the", "trail", "guide", "sign"],
        distractors: ["lamp", "fence"],
        sentenceWithBlank: "Looking closely at the trail guide _______.",
        image: "assets/ep32_sign.png",
        emoji: "🪧"
      },
      {
        targetWord: "forget",
        statement: "Do not forget the tasty picnic lunch",
        words: ["Do", "not", "forget", "the", "tasty", "picnic", "lunch"],
        distractors: ["borrow", "drop"],
        sentenceWithBlank: "Do not _______ the tasty picnic lunch.",
        image: "assets/ep32_forget.png",
        emoji: "🧺"
      },
      {
        targetWord: "car",
        statement: "The picnic basket is still in the car",
        words: ["The", "picnic", "basket", "is", "still", "in", "the", "car"],
        distractors: ["boat", "plane"],
        sentenceWithBlank: "The picnic basket is still in the _______.",
        image: "assets/ep32_car.png",
        emoji: "🚗"
      },
      {
        targetWord: "interesting",
        statement: "What interesting things can you spot outside",
        words: ["What", "interesting", "things", "can", "you", "spot", "outside"],
        distractors: ["sleepy", "boring"],
        sentenceWithBlank: "What _______ things can you spot outside.",
        image: "assets/ep32_interesting.png",
        emoji: "🔍"
      },
      {
        targetWord: "follow",
        statement: "Follow the tiny animal tracks through woods",
        words: ["Follow", "the", "tiny", "animal", "tracks", "through", "woods"],
        distractors: ["throw", "hide"],
        sentenceWithBlank: "_______ the tiny animal tracks through woods.",
        image: "assets/ep32_follow.png",
        emoji: "🐾"
      },
      {
        targetWord: "quiet",
        statement: "We must be very quiet near the birds",
        words: ["We", "must", "be", "very", "quiet", "near", "the", "birds"],
        distractors: ["loud", "wild"],
        sentenceWithBlank: "We must be very _______ near the birds.",
        image: "assets/ep32_quiet.png",
        emoji: "🤫"
      },
      {
        targetWord: "binoculars",
        statement: "Peppa looks through the shiny binoculars",
        words: ["Peppa", "looks", "through", "the", "shiny", "binoculars"],
        distractors: ["compass", "whistle"],
        sentenceWithBlank: "Peppa looks through the shiny _______.",
        image: "assets/ep32_binoculars.png",
        emoji: "🔭"
      },
      {
        targetWord: "disgusting",
        statement: "Eating wiggly worms seems very disgusting",
        words: ["Eating", "wiggly", "worms", "seems", "very", "disgusting"],
        distractors: ["delicious", "sweet"],
        sentenceWithBlank: "Eating wiggly worms seems very _______.",
        image: "assets/ep32_disgusting.png",
        emoji: "🪱"
      },
      {
        targetWord: "collect",
        statement: "Busy ants collect fresh green leaves",
        words: ["Busy", "ants", "collect", "fresh", "green", "leaves"],
        distractors: ["waste", "lose"],
        sentenceWithBlank: "Busy ants _______ fresh green leaves.",
        image: "assets/ep32_collect.png",
        emoji: "🐜"
      },
      {
        targetWord: "salad",
        statement: "The hungry ants eat crunchy green salad",
        words: ["The", "hungry", "ants", "eat", "crunchy", "green", "salad"],
        distractors: ["pancake", "biscuit"],
        sentenceWithBlank: "The hungry ants eat crunchy green _______.",
        image: "assets/ep32_salad.png",
        emoji: "🥗"
      },
      {
        targetWord: "umbrella",
        statement: "Mummy Pig opens a bright red umbrella",
        words: ["Mummy", "Pig", "opens", "a", "bright", "red", "umbrella"],
        distractors: ["raincoat", "scarf"],
        sentenceWithBlank: "Mummy Pig opens a bright red _______.",
        image: "assets/ep32_umbrella.png",
        emoji: "☂️"
      }
    ]
  },
  ep33: {
    title: "Episode 33: Friendly Pen Pal Letter",
    levels: [
      {
        targetWord: "playgroup",
        statement: "Children gather happily at their playgroup",
        words: ["Children", "gather", "happily", "at", "their", "playgroup"],
        distractors: ["bedroom", "garage"],
        sentenceWithBlank: "Children gather happily at their _______.",
        image: "assets/ep33_playgroup.png",
        emoji: "🏫"
      },
      {
        targetWord: "pal",
        statement: "Writing a nice letter to a pen pal",
        words: ["Writing", "a", "nice", "letter", "to", "a", "pen", "pal"],
        distractors: ["monster", "robot"],
        sentenceWithBlank: "Writing a nice letter to a pen _______.",
        image: "assets/ep33_pal.png",
        emoji: "✉️"
      },
      {
        targetWord: "france",
        statement: "Her friendly pen pal lives in France",
        words: ["Her", "friendly", "pen", "pal", "lives", "in", "France"],
        distractors: ["ocean", "forest"],
        sentenceWithBlank: "Her friendly pen pal lives in _______.",
        image: "assets/ep33_france.png",
        emoji: "🇫🇷"
      },
      {
        targetWord: "donkey",
        statement: "Her new friend is Delphine Donkey",
        words: ["Her", "new", "friend", "is", "Delphine", "Donkey"],
        distractors: ["kitten", "monkey"],
        sentenceWithBlank: "Her new friend is Delphine _______.",
        image: "assets/ep33_donkey.png",
        emoji: "🫏"
      },
      {
        targetWord: "zebra",
        statement: "Mr Zebra brings mail in the morning",
        words: ["Mr", "Zebra", "brings", "mail", "in", "the", "morning"],
        distractors: ["Lion", "Tiger"],
        sentenceWithBlank: "Mr _______ brings mail in the morning.",
        image: "assets/ep33_zebra.png",
        emoji: "🦓"
      },
      {
        targetWord: "address",
        statement: "The letter has Peppa's home address",
        words: ["The", "letter", "has", "Peppa's", "home", "address"],
        distractors: ["kitchen", "blanket"],
        sentenceWithBlank: "The letter has Peppa's home _______.",
        image: "assets/ep33_address.png",
        emoji: "📫"
      },
      {
        targetWord: "french",
        statement: "Delphine wrote the message in French",
        words: ["Delphine", "wrote", "the", "message", "in", "French"],
        distractors: ["pencil", "colors"],
        sentenceWithBlank: "Delphine wrote the message in _______.",
        image: "assets/ep33_french.png",
        emoji: "🗣️"
      },
      {
        targetWord: "expert",
        statement: "Daddy Pig thinks he is a language expert",
        words: ["Daddy", "Pig", "thinks", "he", "is", "a", "language", "expert"],
        distractors: ["stranger", "beginner"],
        sentenceWithBlank: "Daddy Pig thinks he is a language _______.",
        image: "assets/ep33_expert.png",
        emoji: "👓"
      },
      {
        targetWord: "mean",
        statement: "What do these friendly French words mean",
        words: ["What", "do", "these", "friendly", "French", "words", "mean"],
        distractors: ["break", "forget"],
        sentenceWithBlank: "What do these friendly French words _______.",
        image: "assets/ep33_mean.png",
        emoji: "❓"
      },
      {
        targetWord: "princess",
        statement: "Delphine likes playing as a fairy princess",
        words: ["Delphine", "likes", "playing", "as", "a", "fairy", "princess"],
        distractors: ["captain", "doctor"],
        sentenceWithBlank: "Delphine likes playing as a fairy _______.",
        image: "assets/ep33_princess.png",
        emoji: "👑"
      },
      {
        targetWord: "phone",
        statement: "Mummy Pig calls Delphine on the phone",
        words: ["Mummy", "Pig", "calls", "Delphine", "on", "the", "phone"],
        distractors: ["radio", "drum"],
        sentenceWithBlank: "Mummy Pig calls Delphine on the _______.",
        image: "assets/ep33_phone.png",
        emoji: "☎️"
      },
      {
        targetWord: "number",
        statement: "Delphine's phone number is on the letter",
        words: ["Delphine's", "phone", "number", "is", "on", "the", "letter"],
        distractors: ["clock", "stamp"],
        sentenceWithBlank: "Delphine's phone _______ is on the letter.",
        image: "assets/ep33_number.png",
        emoji: "🔢"
      },
      {
        targetWord: "words",
        statement: "Peppa practices learning new French words",
        words: ["Peppa", "practices", "learning", "new", "French", "words"],
        distractors: ["shoes", "dishes"],
        sentenceWithBlank: "Peppa practices learning new French _______.",
        image: "assets/ep33_words.png",
        emoji: "💬"
      },
      {
        targetWord: "understand",
        statement: "Soon the two friends understand each other",
        words: ["Soon", "the", "two", "friends", "understand", "each", "other"],
        distractors: ["frighten", "scare"],
        sentenceWithBlank: "Soon the two friends _______ each other.",
        image: "assets/ep33_understand.png",
        emoji: "🤝"
      },
      {
        targetWord: "show",
        statement: "Delphine wants to show her favorite game",
        words: ["Delphine", "wants", "to", "show", "her", "favorite", "game"],
        distractors: ["hide", "lose"],
        sentenceWithBlank: "Delphine wants to _______ her favorite game.",
        image: "assets/ep33_show.png",
        emoji: "✨"
      }
    ]
  },
  ep34: {
    title: "Episode 34: Cozy Attic Treasures",
    levels: [
      {
        targetWord: "voice",
        statement: "Peppa hears Granny's cheerful voice upstairs",
        words: ["Peppa", "hears", "Granny's", "cheerful", "voice", "upstairs"],
        distractors: ["guitar", "whistle"],
        sentenceWithBlank: "Peppa hears Granny's cheerful _______ upstairs.",
        image: "assets/ep34_voice.png",
        emoji: "🗣️"
      },
      {
        targetWord: "tidying",
        statement: "Granny and Grandpa are tidying up",
        words: ["Granny", "and", "Grandpa", "are", "tidying", "up"],
        distractors: ["sleeping", "hiding"],
        sentenceWithBlank: "Granny and Grandpa are _______ up.",
        image: "assets/ep34_tidying.png",
        emoji: "🧹"
      },
      {
        targetWord: "attic",
        statement: "A cozy room in the attic",
        words: ["A", "cozy", "room", "in", "the", "attic"],
        distractors: ["garden", "kitchen"],
        sentenceWithBlank: "A cozy room in the _______.",
        image: "assets/ep34_attic.png",
        emoji: "🏚️"
      },
      {
        targetWord: "keep",
        statement: "Grandparents keep old treasures up here",
        words: ["Grandparents", "keep", "old", "treasures", "up", "here"],
        distractors: ["break", "forget"],
        sentenceWithBlank: "Grandparents _______ old treasures up here.",
        image: "assets/ep34_keep.png",
        emoji: "💝"
      },
      {
        targetWord: "help",
        statement: "The children come upstairs to help",
        words: ["The", "children", "come", "upstairs", "to", "help"],
        distractors: ["sleep", "cry"],
        sentenceWithBlank: "The children come upstairs to _______.",
        image: "assets/ep34_help.png",
        emoji: "🤝"
      },
      {
        targetWord: "ladder",
        statement: "Granny pulls down a wooden ladder",
        words: ["Granny", "pulls", "down", "a", "wooden", "ladder"],
        distractors: ["pillow", "carpet"],
        sentenceWithBlank: "Granny pulls down a wooden _______.",
        image: "assets/ep34_ladder.png",
        emoji: "🪜"
      },
      {
        targetWord: "full",
        statement: "The cozy attic is very full",
        words: ["The", "cozy", "attic", "is", "very", "full"],
        distractors: ["empty", "cold"],
        sentenceWithBlank: "The cozy attic is very _______.",
        image: "assets/ep34_full.png",
        emoji: "📦"
      },
      {
        targetWord: "box",
        statement: "Grandpa opens a big cardboard box",
        words: ["Grandpa", "opens", "a", "big", "cardboard", "box"],
        distractors: ["cup", "spoon"],
        sentenceWithBlank: "Grandpa opens a big cardboard _______.",
        image: "assets/ep34_box.png",
        emoji: "🗃️"
      },
      {
        targetWord: "bottle",
        statement: "A tiny ship inside a bottle",
        words: ["A", "tiny", "ship", "inside", "a", "bottle"],
        distractors: ["plate", "basket"],
        sentenceWithBlank: "A tiny ship inside a _______.",
        image: "assets/ep34_bottle.png",
        emoji: "🍾"
      },
      {
        targetWord: "need",
        statement: "Grandpa says I need them all",
        words: ["Grandpa", "says", "I", "need", "them", "all"],
        distractors: ["drop", "sell"],
        sentenceWithBlank: "Grandpa says I _______ them all.",
        image: "assets/ep34_need.png",
        emoji: "⛵"
      },
      {
        targetWord: "decide",
        statement: "The children help decide what stays",
        words: ["The", "children", "help", "decide", "what", "stays"],
        distractors: ["paint", "bake"],
        sentenceWithBlank: "The children help _______ what stays.",
        image: "assets/ep34_decide.png",
        emoji: "🤔"
      },
      {
        targetWord: "case",
        statement: "Grandpa opens the old music case",
        words: ["Grandpa", "opens", "the", "old", "music", "case"],
        distractors: ["table", "curtain"],
        sentenceWithBlank: "Grandpa opens the old music _______.",
        image: "assets/ep34_case.png",
        emoji: "🧳"
      },
      {
        targetWord: "record",
        statement: "Playing a classic round music record",
        words: ["Playing", "a", "classic", "round", "music", "record"],
        distractors: ["pencil", "ribbon"],
        sentenceWithBlank: "Playing a classic round music _______.",
        image: "assets/ep34_record.png",
        emoji: "💿"
      },
      {
        targetWord: "dancing",
        statement: "Everyone is dancing to happy music",
        words: ["Everyone", "is", "dancing", "to", "happy", "music"],
        distractors: ["crying", "yawning"],
        sentenceWithBlank: "Everyone is _______ to happy music.",
        image: "assets/ep34_dancing.png",
        emoji: "💃"
      },
      {
        targetWord: "dog",
        statement: "The funny song has a barking dog",
        words: ["The", "funny", "song", "has", "a", "barking", "dog"],
        distractors: ["fish", "frog"],
        sentenceWithBlank: "The funny song has a barking _______.",
        image: "assets/ep34_dog.png",
        emoji: "🐶"
      }
    ]
  },
  ep35: {
    title: "Episode 35: Best Friends Make Up",
    levels: [
      {
        targetWord: "sheep",
        statement: "Peppa plays cards with Suzy Sheep",
        words: ["Peppa", "plays", "cards", "with", "Suzy", "Sheep"],
        distractors: ["Bear", "Duck"],
        sentenceWithBlank: "Peppa plays cards with Suzy _______.",
        image: "assets/ep35_sheep.png",
        emoji: "🐑"
      },
      {
        targetWord: "win",
        statement: "Suzy cheers when she can win",
        words: ["Suzy", "cheers", "when", "she", "can", "win"],
        distractors: ["sleep", "fall"],
        sentenceWithBlank: "Suzy cheers when she can _______.",
        image: "assets/ep35_win.png",
        emoji: "🏆"
      },
      {
        targetWord: "again",
        statement: "Suzy wins the card game again",
        words: ["Suzy", "wins", "the", "card", "game", "again"],
        distractors: ["never", "under"],
        sentenceWithBlank: "Suzy wins the card game _______.",
        image: "assets/ep35_again.png",
        emoji: "🔁"
      },
      {
        targetWord: "cheat",
        statement: "Friends should never cheat at games",
        words: ["Friends", "should", "never", "cheat", "at", "games"],
        distractors: ["smile", "laugh"],
        sentenceWithBlank: "Friends should never _______ at games.",
        image: "assets/ep35_cheat.png",
        emoji: "👀"
      },
      {
        targetWord: "spaghetti",
        statement: "Daddy Pig cooks yummy warm spaghetti",
        words: ["Daddy", "Pig", "cooks", "yummy", "warm", "spaghetti"],
        distractors: ["icecream", "apple"],
        sentenceWithBlank: "Daddy Pig cooks yummy warm _______.",
        image: "assets/ep35_spaghetti.png",
        emoji: "🍝"
      },
      {
        targetWord: "miss",
        statement: "Peppa starts to miss her friend",
        words: ["Peppa", "starts", "to", "miss", "her", "friend"],
        distractors: ["push", "drop"],
        sentenceWithBlank: "Peppa starts to _______ her friend.",
        image: "assets/ep35_miss.png",
        emoji: "💭"
      },
      {
        targetWord: "call",
        statement: "Mummy helps make a phone call",
        words: ["Mummy", "helps", "make", "a", "phone", "call"],
        distractors: ["cake", "hat"],
        sentenceWithBlank: "Mummy helps make a phone _______.",
        image: "assets/ep35_call.png",
        emoji: "📞"
      },
      {
        targetWord: "sorry",
        statement: "Good friends know to say sorry",
        words: ["Good", "friends", "know", "to", "say", "sorry"],
        distractors: ["angry", "noisy"],
        sentenceWithBlank: "Good friends know to say _______.",
        image: "assets/ep35_sorry.png",
        emoji: "💐"
      },
      {
        targetWord: "playground",
        statement: "All the children play at the playground",
        words: ["All", "the", "children", "play", "at", "the", "playground"],
        distractors: ["bedroom", "kitchen"],
        sentenceWithBlank: "All the children play at the _______.",
        image: "assets/ep35_playground.png",
        emoji: "🛝"
      },
      {
        targetWord: "pony",
        statement: "Pedro Pony rides the spinning roundabout",
        words: ["Pedro", "Pony", "rides", "the", "spinning", "roundabout"],
        distractors: ["Turtle", "Frog"],
        sentenceWithBlank: "Pedro _______ rides the spinning roundabout.",
        image: "assets/ep35_pony.png",
        emoji: "🐴"
      },
      {
        targetWord: "seesaw",
        statement: "George plays on the wooden seesaw",
        words: ["George", "plays", "on", "the", "wooden", "seesaw"],
        distractors: ["pillow", "carpet"],
        sentenceWithBlank: "George plays on the wooden _______.",
        image: "assets/ep35_seesaw.png",
        emoji: "⚖️"
      },
      {
        targetWord: "golf",
        statement: "Peppa plays mini golf by herself",
        words: ["Peppa", "plays", "mini", "golf", "by", "herself"],
        distractors: ["drum", "flute"],
        sentenceWithBlank: "Peppa plays mini _______ by herself.",
        image: "assets/ep35_golf.png",
        emoji: "⛳"
      },
      {
        targetWord: "elephant",
        statement: "Emily Elephant arrives at the park",
        words: ["Emily", "Elephant", "arrives", "at", "the", "park"],
        distractors: ["Kitten", "Mouse"],
        sentenceWithBlank: "Emily _______ arrives at the park.",
        image: "assets/ep35_elephant.png",
        emoji: "🐘"
      },
      {
        targetWord: "count",
        statement: "Mummy starts to count to three",
        words: ["Mummy", "starts", "to", "count", "to", "three"],
        distractors: ["climb", "paint"],
        sentenceWithBlank: "Mummy starts to _______ to three.",
        image: "assets/ep35_count.png",
        emoji: "🔢"
      },
      {
        targetWord: "together",
        statement: "Best friends love playing together happily",
        words: ["Best", "friends", "love", "playing", "together", "happily"],
        distractors: ["alone", "sadly"],
        sentenceWithBlank: "Best friends love playing _______ happily.",
        image: "assets/ep35_together.png",
        emoji: "🤝"
      }
    ]
  }
};


// Phonics Stage Mappings & Helper
const phonicsDataMap = {
  // Episode 1
  "autumn": { target: "au", display: "<span class='phonics-blank-slot'>_ _</span>t u m n", distractors: ["ou", "ea"] },
  "windy": { target: "i", display: "w <span class='phonics-blank-slot'>_</span> n d y", distractors: ["e", "u"] },
  "freezing": { target: "ee", display: "f r <span class='phonics-blank-slot'>_ _</span> z i n g", distractors: ["ea", "oo"] },
  "heating": { target: "ea", display: "h <span class='phonics-blank-slot'>_ _</span> t i n g", distractors: ["ee", "oa"] },
  "scarf": { target: "ar", display: "s c <span class='phonics-blank-slot'>_ _</span> f", distractors: ["or", "er"] },
  "pond": { target: "o", display: "p <span class='phonics-blank-slot'>_</span> n d", distractors: ["a", "u"] },
  "muddy": { target: "u", display: "m <span class='phonics-blank-slot'>_</span> d d y", distractors: ["a", "o"] },
  "shake": { target: "sh", display: "<span class='phonics-blank-slot'>_ _</span> a k e", distractors: ["ch", "th"] },
  "lean": { target: "ea", display: "l <span class='phonics-blank-slot'>_ _</span> a n", distractors: ["ee", "oa"] },
  "suppose": { target: "pp", display: "s u <span class='phonics-blank-slot'>_ _</span> o s e", distractors: ["bb", "tt"] },
  "thin": { target: "th", display: "<span class='phonics-blank-slot'>_ _</span> i n", distractors: ["sh", "ch"] },
  "heavy": { target: "ea", display: "h <span class='phonics-blank-slot'>_ _</span> v y", distractors: ["ee", "ou"] },
  "weight": { target: "ei", display: "w <span class='phonics-blank-slot'>_ _</span> g h t", distractors: ["ai", "ea"] },
  "favorite": { target: "or", display: "f a v <span class='phonics-blank-slot'>_ _</span> i t e", distractors: ["er", "ar"] },
  "luck": { target: "ck", display: "l u <span class='phonics-blank-slot'>_ _</span>", distractors: ["ch", "sh"] },

  // Episode 2
  "rocket": { target: "ck", display: "r o <span class='phonics-blank-slot'>_ _</span> e t", distractors: ["ch", "sh"] },
  "dig": { target: "i", display: "d <span class='phonics-blank-slot'>_</span> g", distractors: ["a", "u"] },
  "bury": { target: "u", display: "b <span class='phonics-blank-slot'>_</span> r y", distractors: ["a", "e"] },
  "grow": { target: "gr", display: "<span class='phonics-blank-slot'>_ _</span> o w", distractors: ["cl", "br"] },
  "squeaky": { target: "ea", display: "s q u <span class='phonics-blank-slot'>_ _</span> k y", distractors: ["ee", "oo"] },
  "arrive": { target: "rr", display: "a <span class='phonics-blank-slot'>_ _</span> i v e", distractors: ["tt", "pp"] },
  "treasure": { target: "ea", display: "t r <span class='phonics-blank-slot'>_ _</span> s u r e", distractors: ["ee", "oa"] },
  "wait": { target: "ai", display: "w <span class='phonics-blank-slot'>_ _</span> t", distractors: ["ay", "ee"] },
  "record": { target: "or", display: "r e c <span class='phonics-blank-slot'>_ _</span> d", distractors: ["er", "ar"] },
  "holiday": { target: "ay", display: "h o l i d <span class='phonics-blank-slot'>_ _</span>", distractors: ["ai", "ee"] },
  "remain": { target: "ai", display: "r e m <span class='phonics-blank-slot'>_ _</span> n", distractors: ["ay", "ee"] },
  "future": { target: "u", display: "f <span class='phonics-blank-slot'>_</span> t u r e", distractors: ["a", "o"] },
  "remember": { target: "er", display: "r e m e m b <span class='phonics-blank-slot'>_ _</span>", distractors: ["ar", "or"] },
  "daily": { target: "ai", display: "d <span class='phonics-blank-slot'>_ _</span> l y", distractors: ["ay", "ee"] },
  "choice": { target: "oi", display: "c h <span class='phonics-blank-slot'>_ _</span> c e", distractors: ["ou", "ea"] },

  // Episode 3
  "seaside": { target: "ea", display: "s <span class='phonics-blank-slot'>_ _</span> a s i d e", distractors: ["ee", "oa"] },
  "beach": { target: "ch", display: "b e a <span class='phonics-blank-slot'>_ _</span>", distractors: ["sh", "th"] },
  "pool": { target: "oo", display: "p <span class='phonics-blank-slot'>_ _</span> l", distractors: ["ee", "oa"] },
  "glitter": { target: "tt", display: "g l i <span class='phonics-blank-slot'>_ _</span> e r", distractors: ["ss", "pp"] },
  "collection": { target: "ct", display: "c o l l e <span class='phonics-blank-slot'>_ _</span> i o n", distractors: ["st", "pt"] },
  "bucket": { target: "ck", display: "b u <span class='phonics-blank-slot'>_ _</span> e t", distractors: ["ch", "sh"] },
  "crab": { target: "a", display: "c r <span class='phonics-blank-slot'>_</span> b", distractors: ["e", "o"] },
  "pinch": { target: "ch", display: "p i n <span class='phonics-blank-slot'>_ _</span>", distractors: ["sh", "th"] },
  "ear": { target: "ear", display: "<span class='phonics-blank-slot'>_ _ _</span>", distractors: ["air", "eer"] },
  "seashell": { target: "sh", display: "s e a <span class='phonics-blank-slot'>_ _</span> e l l", distractors: ["ch", "th"] },
  "rocky": { target: "ck", display: "r o <span class='phonics-blank-slot'>_ _</span> y", distractors: ["ch", "sh"] },
  "rescue": { target: "sc", display: "r e <span class='phonics-blank-slot'>_ _</span> u e", distractors: ["st", "sp"] },
  "pretend": { target: "pr", display: "<span class='phonics-blank-slot'>_ _</span> e t e n d", distractors: ["tr", "br"] },
  "special": { target: "sp", display: "<span class='phonics-blank-slot'>_ _</span> e c i a l", distractors: ["st", "cl"] },
  "sand": { target: "a", display: "s <span class='phonics-blank-slot'>_</span> n d", distractors: ["e", "u"] },

  // Episode 4
  "bottle": { target: "tt", display: "b o <span class='phonics-blank-slot'>_ _</span> l e", distractors: ["bb", "pp"] },
  "box": { target: "o", display: "b <span class='phonics-blank-slot'>_</span> x", distractors: ["a", "i"] },
  "paper": { target: "er", display: "p a p <span class='phonics-blank-slot'>_ _</span>", distractors: ["ar", "or"] },
  "clean": { target: "l", display: "c <span class='phonics-blank-slot'>_</span> e a n", distractors: ["r", "t"] },
  "quiet": { target: "qu", display: "<span class='phonics-blank-slot'>_ _</span> i e t", distractors: ["kw", "ch"] },
  "morning": { target: "or", display: "m <span class='phonics-blank-slot'>_ _</span> n i n g", distractors: ["ar", "er"] },
  "empty": { target: "p", display: "e m <span class='phonics-blank-slot'>_</span> t y", distractors: ["b", "t"] },
  "green": { target: "ee", display: "g r <span class='phonics-blank-slot'>_ _</span> n", distractors: ["ea", "oo"] },
  "blue": { target: "ue", display: "b l <span class='phonics-blank-slot'>_ _</span>", distractors: ["ew", "oo"] },
  "red": { target: "e", display: "r <span class='phonics-blank-slot'>_</span> d", distractors: ["a", "i"] },
  "car": { target: "ar", display: "c <span class='phonics-blank-slot'>_ _</span>", distractors: ["or", "er"] },
  "ready": { target: "ea", display: "r <span class='phonics-blank-slot'>_ _</span> d y", distractors: ["ee", "oa"] },
  "recycle": { target: "c", display: "r e <span class='phonics-blank-slot'>_</span> y c l e", distractors: ["k", "s"] },
  "help": { target: "e", display: "h <span class='phonics-blank-slot'>_</span> l p", distractors: ["a", "u"] },
  "finish": { target: "sh", display: "f i n i <span class='phonics-blank-slot'>_ _</span>", distractors: ["ch", "th"] },

  // Episode 5
  "boat": { target: "oa", display: "b <span class='phonics-blank-slot'>_ _</span> t", distractors: ["ou", "ee"] },
  "duck": { target: "ck", display: "d u <span class='phonics-blank-slot'>_ _</span>", distractors: ["ch", "sh"] },
  "fast": { target: "st", display: "f a <span class='phonics-blank-slot'>_ _</span>", distractors: ["sk", "sp"] },
  "push": { target: "sh", display: "p u <span class='phonics-blank-slot'>_ _</span>", distractors: ["ch", "th"] },
  "race": { target: "a", display: "r <span class='phonics-blank-slot'>_</span> c e", distractors: ["e", "o"] },
  "breath": { target: "ea", display: "b r <span class='phonics-blank-slot'>_ _</span> t h", distractors: ["ee", "oo"] },
  "winner": { target: "nn", display: "w i <span class='phonics-blank-slot'>_ _</span> e r", distractors: ["mm", "tt"] },
  "blow": { target: "ow", display: "b l <span class='phonics-blank-slot'>_ _</span>", distractors: ["ou", "ee"] },
  "happy": { target: "pp", display: "h a <span class='phonics-blank-slot'>_ _</span> y", distractors: ["bb", "tt"] },
  "idea": { target: "ea", display: "i d <span class='phonics-blank-slot'>_ _</span>", distractors: ["ee", "oa"] },
  "wish": { target: "sh", display: "w i <span class='phonics-blank-slot'>_ _</span>", distractors: ["ch", "th"] },
  "enjoy": { target: "oy", display: "e n j <span class='phonics-blank-slot'>_ _</span>", distractors: ["oi", "ay"] },

  // Episode 6
  "traffic": { target: "ff", display: "t r a <span class='phonics-blank-slot'>_ _</span> i c", distractors: ["tt", "pp"] },
  "jam": { target: "a", display: "j <span class='phonics-blank-slot'>_</span> m", distractors: ["u", "e"] },
  "potato": { target: "o", display: "p o t a t <span class='phonics-blank-slot'>_</span>", distractors: ["a", "e"] },
  "lunch": { target: "ch", display: "l u n <span class='phonics-blank-slot'>_ _</span>", distractors: ["sh", "ck"] },
  "oven": { target: "o", display: "<span class='phonics-blank-slot'>_</span> v e n", distractors: ["u", "a"] },
  "clock": { target: "o", display: "c l <span class='phonics-blank-slot'>_</span> c k", distractors: ["a", "u"] },
  "stuck": { target: "st", display: "<span class='phonics-blank-slot'>_ _</span> u c k", distractors: ["sp", "sk"] },
  "road": { target: "oa", display: "r <span class='phonics-blank-slot'>_ _</span> d", distractors: ["ou", "ee"] },
  "slow": { target: "ow", display: "s l <span class='phonics-blank-slot'>_ _</span>", distractors: ["ou", "ee"] },
  "food": { target: "oo", display: "f <span class='phonics-blank-slot'>_ _</span> d", distractors: ["ee", "oa"] },
  "house": { target: "ou", display: "h <span class='phonics-blank-slot'>_ _</span> s e", distractors: ["ow", "ee"] },
  "late": { target: "a", display: "l <span class='phonics-blank-slot'>_</span> t e", distractors: ["o", "i"] },
  "worry": { target: "rr", display: "w o <span class='phonics-blank-slot'>_ _</span> y", distractors: ["ll", "tt"] },
  "shortcut": { target: "sh", display: "<span class='phonics-blank-slot'>_ _</span> o r t c u t", distractors: ["ch", "th"] },
  "serve": { target: "er", display: "s <span class='phonics-blank-slot'>_ _</span> v e", distractors: ["ar", "or"] },
  "way": { target: "ay", display: "w <span class='phonics-blank-slot'>_ _</span>", distractors: ["ai", "ee"] },
  "different": { target: "er", display: "d i <span class='phonics-blank-slot'>_ _</span> e r e n t", distractors: ["ar", "or"] },
  "bumpy": { target: "u", display: "b <span class='phonics-blank-slot'>_</span> m p y", distractors: ["a", "o"] },
  "always": { target: "al", display: "<span class='phonics-blank-slot'>_ _</span> w a y s", distractors: ["el", "ol"] },
  "never": { target: "er", display: "n e v <span class='phonics-blank-slot'>_ _</span>", distractors: ["ar", "or"] },
  "plenty": { target: "y", display: "p l e n t <span class='phonics-blank-slot'>_</span>", distractors: ["e", "i"] },

  // Episode 7
  "bedtime": { target: "e", display: "b <span class='phonics-blank-slot'>_</span> d t i m e", distractors: ["a", "i"] },
  "supper": { target: "pp", display: "s u <span class='phonics-blank-slot'>_ _</span> e r", distractors: ["bb", "tt"] },
  "bath": { target: "th", display: "b a <span class='phonics-blank-slot'>_ _</span>", distractors: ["sh", "ch"] },
  "pajamas": { target: "a", display: "p <span class='phonics-blank-slot'>_</span> j a m a s", distractors: ["e", "u"] },
  "teeth": { target: "th", display: "t e e <span class='phonics-blank-slot'>_ _</span>", distractors: ["sh", "ch"] },
  "brush": { target: "sh", display: "b r u <span class='phonics-blank-slot'>_ _</span>", distractors: ["ch", "th"] },
  "story": { target: "or", display: "s t <span class='phonics-blank-slot'>_ _</span> y", distractors: ["ar", "er"] },
  "book": { target: "oo", display: "b <span class='phonics-blank-slot'>_ _</span> k", distractors: ["ee", "oa"] },
  "monkey": { target: "ey", display: "m o n k <span class='phonics-blank-slot'>_ _</span>", distractors: ["ay", "ee"] },
  "sleepy": { target: "ee", display: "s l <span class='phonics-blank-slot'>_ _</span> p y", distractors: ["ea", "oo"] },
  "asleep": { target: "ee", display: "a s l <span class='phonics-blank-slot'>_ _</span> p", distractors: ["ea", "oo"] },
  "splash": { target: "sh", display: "s p l a <span class='phonics-blank-slot'>_ _</span>", distractors: ["ch", "ck"] },
  "teddy": { target: "dd", display: "t e <span class='phonics-blank-slot'>_ _</span> y", distractors: ["bb", "tt"] },
  "night": { target: "ight", display: "n <span class='phonics-blank-slot'>_ _ _ _</span>", distractors: ["ite", "ate"] },
  "tired": { target: "i", display: "t <span class='phonics-blank-slot'>_</span> r e d", distractors: ["a", "o"] },
  "stay": { target: "ay", display: "s t <span class='phonics-blank-slot'>_ _</span>", distractors: ["ai", "ee"] },
  "over": { target: "er", display: "o v <span class='phonics-blank-slot'>_ _</span>", distractors: ["ar", "or"] },

  // Episode 8
  "glasses": { target: "ss", display: "g l a <span class='phonics-blank-slot'>_ _</span> e s", distractors: ["tt", "pp"] },
  "eye": { target: "y", display: "e <span class='phonics-blank-slot'>_</span> e", distractors: ["i", "a"] },
  "look": { target: "oo", display: "l <span class='phonics-blank-slot'>_ _</span> k", distractors: ["ee", "oa"] },
  "letters": { target: "tt", display: "l e <span class='phonics-blank-slot'>_ _</span> e r s", distractors: ["dd", "pp"] },
  "numbers": { target: "er", display: "n u m b <span class='phonics-blank-slot'>_ _</span> s", distractors: ["ar", "or"] },
  "blue": { target: "ue", display: "b l <span class='phonics-blank-slot'>_ _</span>", distractors: ["ew", "oo"] },
  "yellow": { target: "ll", display: "y e <span class='phonics-blank-slot'>_ _</span> o w", distractors: ["rr", "tt"] },
  "sunny": { target: "nn", display: "s u <span class='phonics-blank-slot'>_ _</span> y", distractors: ["mm", "tt"] },
  "sunglasses": { target: "ss", display: "s u n g l a <span class='phonics-blank-slot'>_ _</span> e s", distractors: ["tt", "pp"] },
  "funny": { target: "nn", display: "f u <span class='phonics-blank-slot'>_ _</span> y", distractors: ["mm", "tt"] },
  "big": { target: "i", display: "b <span class='phonics-blank-slot'>_</span> g", distractors: ["a", "u"] },
  "sit": { target: "i", display: "s <span class='phonics-blank-slot'>_</span> t", distractors: ["a", "o"] },
  "read": { target: "ea", display: "r <span class='phonics-blank-slot'>_ _</span> a d", distractors: ["ee", "oa"] },

  // Episode 9
  "garage": { target: "ar", display: "g <span class='phonics-blank-slot'>_ _</span> a g e", distractors: ["or", "er"] },

  // Episode 10
  "fog": { target: "o", display: "f <span class='phonics-blank-slot'>_</span> g", distractors: ["a", "u"] },
  "thick": { target: "th", display: "<span class='phonics-blank-slot'>_ _</span> i c k", distractors: ["ch", "sh"] },
  "white": { target: "i", display: "w h <span class='phonics-blank-slot'>_</span> t e", distractors: ["a", "o"] },
  "blanket": { target: "an", display: "b l <span class='phonics-blank-slot'>_ _</span> k e t", distractors: ["on", "en"] },
  "cloud": { target: "ou", display: "c l <span class='phonics-blank-slot'>_ _</span> d", distractors: ["ow", "oo"] },
  "lost": { target: "o", display: "l <span class='phonics-blank-slot'>_</span> s t", distractors: ["a", "u"] },
  "disappear": { target: "ear", display: "d i s a p p <span class='phonics-blank-slot'>_ _ _</span>", distractors: ["eer", "air"] },
  "hide": { target: "i", display: "h <span class='phonics-blank-slot'>_</span> d e", distractors: ["a", "o"] },
  "find": { target: "ind", display: "f <span class='phonics-blank-slot'>_ _ _</span>", distractors: ["end", "ond"] },
  "path": { target: "th", display: "p a <span class='phonics-blank-slot'>_ _</span>", distractors: ["sh", "ch"] },
  "slide": { target: "sl", display: "<span class='phonics-blank-slot'>_ _</span> i d e", distractors: ["cl", "fl"] },
  "swing": { target: "sw", display: "<span class='phonics-blank-slot'>_ _</span> i n g", distractors: ["st", "sp"] },
  "horn": { target: "or", display: "h <span class='phonics-blank-slot'>_ _</span> n", distractors: ["ar", "er"] },
  "sound": { target: "ou", display: "s <span class='phonics-blank-slot'>_ _</span> n d", distractors: ["ow", "oo"] },
  "safe": { target: "a", display: "s <span class='phonics-blank-slot'>_</span> f e", distractors: ["e", "o"] },

    // Episode 11 (Strict A1/A2 Authentic Dialogue)
  "roof": { target: "oo", display: "r <span class='phonics-blank-slot'>_ _</span> f", distractors: ["ee", "oa"] },
  "sale": { target: "a", display: "s <span class='phonics-blank-slot'>_</span> l e", distractors: ["e", "o"] },
  "chair": { target: "ch", display: "<span class='phonics-blank-slot'>_ _</span> a i r", distractors: ["sh", "th"] },
  "buy": { target: "uy", display: "b <span class='phonics-blank-slot'>_ _</span>", distractors: ["ay", "ey"] },
  "sell": { target: "ll", display: "s e <span class='phonics-blank-slot'>_ _</span>", distractors: ["ss", "tt"] },
  "money": { target: "ey", display: "m o n <span class='phonics-blank-slot'>_ _</span>", distractors: ["ay", "ee"] },
  "toy": { target: "oy", display: "t <span class='phonics-blank-slot'>_ _</span>", distractors: ["oi", "ay"] },
  "give": { target: "i", display: "g <span class='phonics-blank-slot'>_</span> v e", distractors: ["a", "o"] },
  "bring": { target: "br", display: "<span class='phonics-blank-slot'>_ _</span> i n g", distractors: ["cr", "dr"] },
  "old": { target: "o", display: "<span class='phonics-blank-slot'>_</span> l d", distractors: ["a", "u"] },
  "cost": { target: "o", display: "c <span class='phonics-blank-slot'>_</span> s t", distractors: ["a", "u"] },
  "penny": { target: "nn", display: "p e <span class='phonics-blank-slot'>_ _</span> y", distractors: ["mm", "pp"] },
  "fix": { target: "i", display: "f <span class='phonics-blank-slot'>_</span> x", distractors: ["a", "o"] },
  "cup": { target: "u", display: "c <span class='phonics-blank-slot'>_</span> p", distractors: ["a", "o"] },
  "coin": { target: "oi", display: "c <span class='phonics-blank-slot'>_ _</span> n", distractors: ["ou", "ea"] },

  // Episode 12 (PP S2 E20: Swimming)
  "swim": { target: "sw", display: "<span class='phonics-blank-slot'>_ _</span> i m", distractors: ["st", "sp"] },
  "costume": { target: "u", display: "c o s t <span class='phonics-blank-slot'>_</span> m e", distractors: ["a", "o"] },
  "towel": { target: "ow", display: "t <span class='phonics-blank-slot'>_ _</span> e l", distractors: ["ou", "aw"] },
  "armbands": { target: "ar", display: "<span class='phonics-blank-slot'>_ _</span> m b a n d s", distractors: ["or", "er"] },
  "kick": { target: "ck", display: "k i <span class='phonics-blank-slot'>_ _</span>", distractors: ["ch", "sh"] },
  "legs": { target: "e", display: "l <span class='phonics-blank-slot'>_</span> g s", distractors: ["a", "i"] },
  "deep": { target: "ee", display: "d <span class='phonics-blank-slot'>_ _</span> p", distractors: ["ea", "oo"] },
  "shallow": { target: "sh", display: "<span class='phonics-blank-slot'>_ _</span> a l l o w", distractors: ["ch", "th"] },
  "dive": { target: "i", display: "d <span class='phonics-blank-slot'>_</span> v e", distractors: ["a", "o"] },
  "drop": { target: "dr", display: "<span class='phonics-blank-slot'>_ _</span> o p", distractors: ["tr", "br"] },
  "float": { target: "oa", display: "f l <span class='phonics-blank-slot'>_ _</span> t", distractors: ["ou", "ee"] },
  "feet": { target: "ee", display: "f <span class='phonics-blank-slot'>_ _</span> t", distractors: ["ea", "oo"] },
  "can": { target: "a", display: "c <span class='phonics-blank-slot'>_</span> n", distractors: ["e", "o"] },
  "jump": { target: "j", display: "<span class='phonics-blank-slot'>_</span> u m p", distractors: ["g", "ch"] },
  "warm": { target: "ar", display: "w <span class='phonics-blank-slot'>_ _</span> m", distractors: ["or", "er"] },

  // Episode 13 (PP S2 E21: Tiny Creatures)
  "snail": { target: "ai", display: "s n <span class='phonics-blank-slot'>_ _</span> l", distractors: ["ay", "ee"] },
  "bee": { target: "ee", display: "b <span class='phonics-blank-slot'>_ _</span>", distractors: ["ea", "oo"] },
  "garden": { target: "ar", display: "g <span class='phonics-blank-slot'>_ _</span> d e n", distractors: ["or", "er"] },
  "flower": { target: "ow", display: "f l <span class='phonics-blank-slot'>_ _</span> e r", distractors: ["ou", "aw"] },
  "leaf": { target: "ea", display: "l <span class='phonics-blank-slot'>_ _</span> f", distractors: ["ee", "oa"] },
  "buzz": { target: "zz", display: "b u <span class='phonics-blank-slot'>_ _</span>", distractors: ["ss", "ff"] },
  "crawl": { target: "aw", display: "c r <span class='phonics-blank-slot'>_ _</span> l", distractors: ["ow", "ou"] },
  "fly": { target: "y", display: "f l <span class='phonics-blank-slot'>_</span>", distractors: ["i", "e"] },
  "sweet": { target: "ee", display: "s w <span class='phonics-blank-slot'>_ _</span> t", distractors: ["ea", "oo"] },
  "shell": { target: "sh", display: "<span class='phonics-blank-slot'>_ _</span> e l l", distractors: ["ch", "th"] },
  "plant": { target: "an", display: "p l <span class='phonics-blank-slot'>_ _</span> t", distractors: ["on", "en"] },
  "ant": { target: "a", display: "<span class='phonics-blank-slot'>_</span> n t", distractors: ["e", "o"] },
  "worm": { target: "or", display: "w <span class='phonics-blank-slot'>_ _</span> m", distractors: ["ar", "er"] },
  "bug": { target: "u", display: "b <span class='phonics-blank-slot'>_</span> g", distractors: ["a", "o"] },
  "tiny": { target: "y", display: "t i n <span class='phonics-blank-slot'>_</span>", distractors: ["e", "i"] },

  // Episode 14 (PP S2 E22: Daddy Pig's Office)
  "office": { target: "ff", display: "o <span class='phonics-blank-slot'>_ _</span> i c e", distractors: ["ss", "tt"] },
  "desk": { target: "e", display: "d <span class='phonics-blank-slot'>_</span> s k", distractors: ["a", "i"] },
  "stamp": { target: "st", display: "<span class='phonics-blank-slot'>_ _</span> a m p", distractors: ["sp", "sw"] },
  "ink": { target: "nk", display: "i <span class='phonics-blank-slot'>_ _</span>", distractors: ["ng", "nd"] },
  "draw": { target: "aw", display: "d r <span class='phonics-blank-slot'>_ _</span>", distractors: ["ow", "ou"] },
  "pen": { target: "e", display: "p <span class='phonics-blank-slot'>_</span> n", distractors: ["a", "u"] },
  "print": { target: "pr", display: "<span class='phonics-blank-slot'>_ _</span> i n t", distractors: ["tr", "br"] },
  "copy": { target: "o", display: "c <span class='phonics-blank-slot'>_</span> p y", distractors: ["a", "u"] },
  "work": { target: "or", display: "w <span class='phonics-blank-slot'>_ _</span> k", distractors: ["ar", "er"] },
  "job": { target: "j", display: "<span class='phonics-blank-slot'>_</span> o b", distractors: ["g", "ch"] },
  "pencil": { target: "en", display: "p <span class='phonics-blank-slot'>_ _</span> c i l", distractors: ["on", "an"] },
  "shape": { target: "sh", display: "<span class='phonics-blank-slot'>_ _</span> a p e", distractors: ["ch", "th"] },
  "press": { target: "ss", display: "p r e <span class='phonics-blank-slot'>_ _</span>", distractors: ["ff", "ll"] },
  "tall": { target: "all", display: "t <span class='phonics-blank-slot'>_ _ _</span>", distractors: ["oll", "ell"] },
  "busy": { target: "u", display: "b <span class='phonics-blank-slot'>_</span> s y", distractors: ["i", "e"] },

  // Episode 15 (PP S2 E23: Pirate Island)
  "island": { target: "is", display: "<span class='phonics-blank-slot'>_ _</span> l a n d", distractors: ["es", "as"] },
  "pirate": { target: "ar", display: "p i <span class='phonics-blank-slot'>_ _</span> t e", distractors: ["er", "or"] },
  "ship": { target: "sh", display: "<span class='phonics-blank-slot'>_ _</span> i p", distractors: ["ch", "th"] },
  "captain": { target: "ai", display: "c a p t <span class='phonics-blank-slot'>_ _</span> n", distractors: ["ay", "ee"] },
  "map": { target: "a", display: "m <span class='phonics-blank-slot'>_</span> p", distractors: ["e", "o"] },
  "gold": { target: "old", display: "g <span class='phonics-blank-slot'>_ _ _</span>", distractors: ["old", "ild"] },
  "chest": { target: "ch", display: "<span class='phonics-blank-slot'>_ _</span> e s t", distractors: ["sh", "th"] },
  "spade": { target: "sp", display: "<span class='phonics-blank-slot'>_ _</span> a d e", distractors: ["st", "sw"] },
  "sea": { target: "ea", display: "s <span class='phonics-blank-slot'>_ _</span>", distractors: ["ee", "oa"] },
  "flag": { target: "fl", display: "<span class='phonics-blank-slot'>_ _</span> a g", distractors: ["pl", "cl"] },
  "hat": { target: "a", display: "h <span class='phonics-blank-slot'>_</span> t", distractors: ["e", "o"] },
  "spot": { target: "sp", display: "<span class='phonics-blank-slot'>_ _</span> o t", distractors: ["st", "sw"] },
  "jelly": { target: "ll", display: "j e <span class='phonics-blank-slot'>_ _</span> y", distractors: ["ff", "ss"] },
  "step": { target: "st", display: "<span class='phonics-blank-slot'>_ _</span> e p", distractors: ["sp", "sw"] },
  "wave": { target: "a", display: "w <span class='phonics-blank-slot'>_</span> v e", distractors: ["o", "e"] },

  // Episode 23 (Phonics V2: 2 letters emptied, 4 choices in lowercase)
  "cousin": { version: 2, targets: ["o", "i"], displayTemplate: "c <span class='phonics-blank-slot' data-slot='0'>_</span> u s <span class='phonics-blank-slot' data-slot='1'>_</span> n", distractors: ["a", "e"] },
  "baby": { version: 2, targets: ["a", "y"], displayTemplate: "b <span class='phonics-blank-slot' data-slot='0'>_</span> b <span class='phonics-blank-slot' data-slot='1'>_</span>", distractors: ["e", "i"] },
  "boy": { version: 2, targets: ["b", "o"], displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> y", distractors: ["d", "a"] },
  "girl": { version: 2, targets: ["g", "i"], displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> r l", distractors: ["b", "e"] },
  "play": { version: 2, targets: ["a", "y"], displayTemplate: "p l <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span>", distractors: ["e", "i"] },
  "sleep": { version: 2, targets: ["l", "p"], displayTemplate: "s <span class='phonics-blank-slot' data-slot='0'>_</span> e e <span class='phonics-blank-slot' data-slot='1'>_</span>", distractors: ["t", "m"] },
  "hold": { version: 2, targets: ["o", "d"], displayTemplate: "h <span class='phonics-blank-slot' data-slot='0'>_</span> l <span class='phonics-blank-slot' data-slot='1'>_</span>", distractors: ["a", "t"] },
  "careful": { version: 2, targets: ["a", "u"], displayTemplate: "c <span class='phonics-blank-slot' data-slot='0'>_</span> r e f <span class='phonics-blank-slot' data-slot='1'>_</span> l", distractors: ["o", "i"] },
  "brother": { version: 2, targets: ["b", "o"], displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> r <span class='phonics-blank-slot' data-slot='1'>_</span> t h e r", distractors: ["d", "a"] },
  "pretend": { version: 2, targets: ["p", "e"], displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> r e t <span class='phonics-blank-slot' data-slot='1'>_</span> n d", distractors: ["b", "a"] },
  "pram": { version: 2, targets: ["p", "a"], displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> r <span class='phonics-blank-slot' data-slot='1'>_</span> m", distractors: ["t", "o"] },
  "promise": { version: 2, targets: ["o", "i"], displayTemplate: "p r <span class='phonics-blank-slot' data-slot='0'>_</span> m <span class='phonics-blank-slot' data-slot='1'>_</span> s e", distractors: ["a", "e"] },
  "toys": { version: 2, targets: ["t", "o"], displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> y s", distractors: ["b", "a"] },
  "cookie": { version: 2, targets: ["o", "i"], displayTemplate: "c o <span class='phonics-blank-slot' data-slot='0'>_</span> k <span class='phonics-blank-slot' data-slot='1'>_</span> e", distractors: ["a", "u"] },
  "clever": { version: 2, targets: ["c", "e"], displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> l <span class='phonics-blank-slot' data-slot='1'>_</span> v e r", distractors: ["k", "a"] },

  // Episode 24 (Phonics V2: 2 letters emptied, 4 choices in lowercase)
  "train": { version: 2, targets: ["a", "i"], displayTemplate: "t r <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> n", distractors: ["e", "o"] },
  "noise": { version: 2, targets: ["o", "i"], displayTemplate: "n <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> s e", distractors: ["a", "u"] },
  "tracks": { version: 2, targets: ["a", "k"], displayTemplate: "t r <span class='phonics-blank-slot' data-slot='0'>_</span> c <span class='phonics-blank-slot' data-slot='1'>_</span> s", distractors: ["o", "t"] },
  "wheels": { version: 2, targets: ["e", "l"], displayTemplate: "w h <span class='phonics-blank-slot' data-slot='0'>_</span> e <span class='phonics-blank-slot' data-slot='1'>_</span> s", distractors: ["a", "r"] },
  "ride": { version: 2, targets: ["i", "e"], displayTemplate: "r <span class='phonics-blank-slot' data-slot='0'>_</span> d <span class='phonics-blank-slot' data-slot='1'>_</span>", distractors: ["a", "o"] },
  "steam": { version: 2, targets: ["e", "a"], displayTemplate: "s t <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> m", distractors: ["o", "i"] },
  "lorry": { version: 2, targets: ["o", "y"], displayTemplate: "l <span class='phonics-blank-slot' data-slot='0'>_</span> r r <span class='phonics-blank-slot' data-slot='1'>_</span>", distractors: ["a", "i"] },
  "truck": { version: 2, targets: ["u", "k"], displayTemplate: "t r <span class='phonics-blank-slot' data-slot='0'>_</span> c <span class='phonics-blank-slot' data-slot='1'>_</span>", distractors: ["a", "t"] },
  "bus": { version: 2, targets: ["b", "u"], displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> s", distractors: ["d", "a"] },
  "hills": { version: 2, targets: ["i", "l"], displayTemplate: "h <span class='phonics-blank-slot' data-slot='0'>_</span> l <span class='phonics-blank-slot' data-slot='1'>_</span> s", distractors: ["e", "t"] },
  "behind": { version: 2, targets: ["e", "i"], displayTemplate: "b <span class='phonics-blank-slot' data-slot='0'>_</span> h <span class='phonics-blank-slot' data-slot='1'>_</span> n d", distractors: ["a", "o"] },
  "mud": { version: 2, targets: ["m", "u"], displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> d", distractors: ["n", "a"] },
  "strong": { version: 2, targets: ["r", "g"], displayTemplate: "s t <span class='phonics-blank-slot' data-slot='0'>_</span> o n <span class='phonics-blank-slot' data-slot='1'>_</span>", distractors: ["l", "d"] },
  "power": { version: 2, targets: ["o", "e"], displayTemplate: "p <span class='phonics-blank-slot' data-slot='0'>_</span> w <span class='phonics-blank-slot' data-slot='1'>_</span> r", distractors: ["a", "i"] },
  "pull": { version: 2, targets: ["u", "l"], displayTemplate: "p <span class='phonics-blank-slot' data-slot='0'>_</span> l <span class='phonics-blank-slot' data-slot='1'>_</span>", distractors: ["a", "t"] },

  // Episode 25 (Phonics V2: 2 letters emptied, 4 choices in lowercase)
  "breakfast": { version: 2, targets: ["e", "a"], displayTemplate: "b r <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> k f a s t", distractors: ["o", "i"] },
  "bicycle": { version: 2, targets: ["i", "e"], displayTemplate: "b <span class='phonics-blank-slot' data-slot='0'>_</span> c y c l <span class='phonics-blank-slot' data-slot='1'>_</span>", distractors: ["a", "o"] },
  "tricycle": { version: 2, targets: ["i", "e"], displayTemplate: "t r <span class='phonics-blank-slot' data-slot='0'>_</span> c y c l <span class='phonics-blank-slot' data-slot='1'>_</span>", distractors: ["a", "o"] },
  "tandem": { version: 2, targets: ["a", "e"], displayTemplate: "t <span class='phonics-blank-slot' data-slot='0'>_</span> n d <span class='phonics-blank-slot' data-slot='1'>_</span> m", distractors: ["o", "i"] },
  "front": { version: 2, targets: ["f", "o"], displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> r <span class='phonics-blank-slot' data-slot='1'>_</span> n t", distractors: ["p", "a"] },
  "back": { version: 2, targets: ["a", "k"], displayTemplate: "b <span class='phonics-blank-slot' data-slot='0'>_</span> c <span class='phonics-blank-slot' data-slot='1'>_</span>", distractors: ["e", "t"] },
  "seats": { version: 2, targets: ["e", "a"], displayTemplate: "s <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> t s", distractors: ["i", "o"] },
  "gentle": { version: 2, targets: ["g", "e"], displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> n t l e", distractors: ["j", "a"] },
  "uphill": { version: 2, targets: ["u", "i"], displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> p h <span class='phonics-blank-slot' data-slot='1'>_</span> l l", distractors: ["a", "e"] },
  "steep": { version: 2, targets: ["t", "e"], displayTemplate: "s <span class='phonics-blank-slot' data-slot='0'>_</span> e <span class='phonics-blank-slot' data-slot='1'>_</span> p", distractors: ["p", "a"] },
  "top": { version: 2, targets: ["t", "o"], displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> p", distractors: ["d", "a"] },
  "friends": { version: 2, targets: ["i", "e"], displayTemplate: "f r <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> n d s", distractors: ["a", "o"] },
  "downhill": { version: 2, targets: ["o", "i"], displayTemplate: "d <span class='phonics-blank-slot' data-slot='0'>_</span> w n h <span class='phonics-blank-slot' data-slot='1'>_</span> l l", distractors: ["a", "e"] },
  "honk": { version: 2, targets: ["o", "k"], displayTemplate: "h <span class='phonics-blank-slot' data-slot='0'>_</span> n <span class='phonics-blank-slot' data-slot='1'>_</span>", distractors: ["a", "t"] },
  "pedal": { version: 2, targets: ["e", "a"], displayTemplate: "p <span class='phonics-blank-slot' data-slot='0'>_</span> d <span class='phonics-blank-slot' data-slot='1'>_</span> l", distractors: ["i", "o"] },

  // Episode 26 (Phonics V2: 2 letters emptied including vowels, 4 choices in lowercase)
  "skates": {
    version: 2,
    targets: ["a", "e"],
    displayTemplate: "s k <span class='phonics-blank-slot' data-slot='0'>_</span> t <span class='phonics-blank-slot' data-slot='1'>_</span> s",
    distractors: ["o", "i"]
  },
  "rink": {
    version: 2,
    targets: ["r", "i"],
    displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> n k",
    distractors: ["l", "e"]
  },
  "glide": {
    version: 2,
    targets: ["g", "i"],
    displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> l <span class='phonics-blank-slot' data-slot='1'>_</span> d e",
    distractors: ["b", "o"]
  },
  "fall": {
    version: 2,
    targets: ["f", "a"],
    displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> l l",
    distractors: ["t", "o"]
  },
  "lesson": {
    version: 2,
    targets: ["e", "o"],
    displayTemplate: "l <span class='phonics-blank-slot' data-slot='0'>_</span> s s <span class='phonics-blank-slot' data-slot='1'>_</span> n",
    distractors: ["a", "u"]
  },
  "family": {
    version: 2,
    targets: ["a", "i"],
    displayTemplate: "f <span class='phonics-blank-slot' data-slot='0'>_</span> m <span class='phonics-blank-slot' data-slot='1'>_</span> l y",
    distractors: ["e", "o"]
  },
  "first": {
    version: 2,
    targets: ["i", "t"],
    displayTemplate: "f <span class='phonics-blank-slot' data-slot='0'>_</span> r s <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["e", "d"]
  },
  "hire": {
    version: 2,
    targets: ["i", "e"],
    displayTemplate: "h <span class='phonics-blank-slot' data-slot='0'>_</span> r <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "o"]
  },
  "teach": {
    version: 2,
    targets: ["e", "a"],
    displayTemplate: "t <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> c h",
    distractors: ["o", "i"]
  },
  "easy": {
    version: 2,
    targets: ["a", "y"],
    displayTemplate: "e <span class='phonics-blank-slot' data-slot='0'>_</span> s <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["e", "i"]
  },
  "watch": {
    version: 2,
    targets: ["a", "h"],
    displayTemplate: "w <span class='phonics-blank-slot' data-slot='0'>_</span> t c <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["o", "k"]
  },
  "bump": {
    version: 2,
    targets: ["b", "u"],
    displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> m p",
    distractors: ["d", "a"]
  },
  "teacher": {
    version: 2,
    targets: ["e", "a"],
    displayTemplate: "t <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> c h e r",
    distractors: ["o", "i"]
  },
  "beautiful": {
    version: 2,
    targets: ["e", "a"],
    displayTemplate: "b <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> u t i f u l",
    distractors: ["o", "i"]
  },
  "fantastic": {
    version: 2,
    targets: ["a", "t"],
    displayTemplate: "f <span class='phonics-blank-slot' data-slot='0'>_</span> n <span class='phonics-blank-slot' data-slot='1'>_</span> a s t i c",
    distractors: ["o", "d"]
  },

  // Episode 27 (Phonics V2: 2 letters emptied including vowels, 4 choices in lowercase)
  "dentist": {
    version: 2,
    targets: ["e", "i"],
    displayTemplate: "d <span class='phonics-blank-slot' data-slot='0'>_</span> n t <span class='phonics-blank-slot' data-slot='1'>_</span> s t",
    distractors: ["a", "o"]
  },
  "clean": {
    version: 2,
    targets: ["e", "a"],
    displayTemplate: "c l <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> n",
    distractors: ["i", "o"]
  },
  "healthy": {
    version: 2,
    targets: ["e", "a"],
    displayTemplate: "h <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> l t h y",
    distractors: ["o", "i"]
  },
  "visit": {
    version: 2,
    targets: ["i", "s"],
    displayTemplate: "v <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> i t",
    distractors: ["e", "c"]
  },
  "magazine": {
    version: 2,
    targets: ["a", "i"],
    displayTemplate: "m <span class='phonics-blank-slot' data-slot='0'>_</span> g a z <span class='phonics-blank-slot' data-slot='1'>_</span> n e",
    distractors: ["o", "e"]
  },
  "open": {
    version: 2,
    targets: ["o", "e"],
    displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> p <span class='phonics-blank-slot' data-slot='1'>_</span> n",
    distractors: ["a", "i"]
  },
  "wide": {
    version: 2,
    targets: ["i", "e"],
    displayTemplate: "w <span class='phonics-blank-slot' data-slot='0'>_</span> d <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "o"]
  },
  "mirror": {
    version: 2,
    targets: ["i", "o"],
    displayTemplate: "m <span class='phonics-blank-slot' data-slot='0'>_</span> r r <span class='phonics-blank-slot' data-slot='1'>_</span> r",
    distractors: ["e", "u"]
  },
  "sweets": {
    version: 2,
    targets: ["w", "t"],
    displayTemplate: "s <span class='phonics-blank-slot' data-slot='0'>_</span> e e <span class='phonics-blank-slot' data-slot='1'>_</span> s",
    distractors: ["m", "p"]
  },
  "mouth": {
    version: 2,
    targets: ["o", "u"],
    displayTemplate: "m <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> t h",
    distractors: ["a", "e"]
  },
  "pink": {
    version: 2,
    targets: ["i", "n"],
    displayTemplate: "p <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> k",
    distractors: ["e", "m"]
  },
  "drink": {
    version: 2,
    targets: ["i", "k"],
    displayTemplate: "d r <span class='phonics-blank-slot' data-slot='0'>_</span> n <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["e", "t"]
  },
  "spit": {
    version: 2,
    targets: ["p", "i"],
    displayTemplate: "s <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> t",
    distractors: ["b", "e"]
  },
  "plastic": {
    version: 2,
    targets: ["a", "i"],
    displayTemplate: "p l <span class='phonics-blank-slot' data-slot='0'>_</span> s t <span class='phonics-blank-slot' data-slot='1'>_</span> c",
    distractors: ["o", "e"]
  },
  "turn": {
    version: 2,
    targets: ["u", "r"],
    displayTemplate: "t <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> n",
    distractors: ["a", "l"]
  },

  // Episode 28 (Phonics V2: 2 letters emptied including vowels, 4 choices in lowercase)
  "treehouse": {
    version: 2,
    targets: ["e", "o"],
    displayTemplate: "t r <span class='phonics-blank-slot' data-slot='0'>_</span> e h <span class='phonics-blank-slot' data-slot='1'>_</span> u s e",
    distractors: ["a", "i"]
  },
  "castle": {
    version: 2,
    targets: ["a", "t"],
    displayTemplate: "c <span class='phonics-blank-slot' data-slot='0'>_</span> s <span class='phonics-blank-slot' data-slot='1'>_</span> l e",
    distractors: ["o", "p"]
  },
  "den": {
    version: 2,
    targets: ["d", "e"],
    displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> n",
    distractors: ["b", "a"]
  },
  "build": {
    version: 2,
    targets: ["u", "i"],
    displayTemplate: "b <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> l d",
    distractors: ["o", "e"]
  },
  "king": {
    version: 2,
    targets: ["i", "g"],
    displayTemplate: "k <span class='phonics-blank-slot' data-slot='0'>_</span> n <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["e", "d"]
  },
  "tea": {
    version: 2,
    targets: ["e", "a"],
    displayTemplate: "t <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["o", "i"]
  },
  "noisy": {
    version: 2,
    targets: ["o", "i"],
    displayTemplate: "n <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> s y",
    distractors: ["a", "e"]
  },
  "spoil": {
    version: 2,
    targets: ["o", "i"],
    displayTemplate: "s p <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> l",
    distractors: ["a", "e"]
  },
  "dress": {
    version: 2,
    targets: ["e", "s"],
    displayTemplate: "d r <span class='phonics-blank-slot' data-slot='0'>_</span> s <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "t"]
  },
  "pretty": {
    version: 2,
    targets: ["e", "t"],
    displayTemplate: "p r <span class='phonics-blank-slot' data-slot='0'>_</span> t <span class='phonics-blank-slot' data-slot='1'>_</span> y",
    distractors: ["a", "l"]
  },
  "string": {
    version: 2,
    targets: ["t", "i"],
    displayTemplate: "s <span class='phonics-blank-slot' data-slot='0'>_</span> r <span class='phonics-blank-slot' data-slot='1'>_</span> n g",
    distractors: ["p", "e"]
  },
  "tight": {
    version: 2,
    targets: ["i", "t"],
    displayTemplate: "t <span class='phonics-blank-slot' data-slot='0'>_</span> g h <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["e", "d"]
  },
  "talk": {
    version: 2,
    targets: ["a", "k"],
    displayTemplate: "t <span class='phonics-blank-slot' data-slot='0'>_</span> l <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["o", "t"]
  },
  "fair": {
    version: 2,
    targets: ["a", "i"],
    displayTemplate: "f <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> r",
    distractors: ["e", "o"]
  },
  "puddle": {
    version: 2,
    targets: ["u", "d"],
    displayTemplate: "p <span class='phonics-blank-slot' data-slot='0'>_</span> d <span class='phonics-blank-slot' data-slot='1'>_</span> l e",
    distractors: ["o", "b"]
  },

  // Episode 29 (Phonics V2: 2 letters emptied including vowels, 4 choices in lowercase)
  "lion": {
    version: 2,
    targets: ["i", "o"],
    displayTemplate: "l <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> n",
    distractors: ["e", "a"]
  },
  "roar": {
    version: 2,
    targets: ["o", "a"],
    displayTemplate: "r <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> r",
    distractors: ["e", "u"]
  },
  "head": {
    version: 2,
    targets: ["e", "a"],
    displayTemplate: "h <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> d",
    distractors: ["o", "i"]
  },
  "slice": {
    version: 2,
    targets: ["i", "e"],
    displayTemplate: "s l <span class='phonics-blank-slot' data-slot='0'>_</span> c <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "o"]
  },
  "cherries": {
    version: 2,
    targets: ["e", "i"],
    displayTemplate: "c h <span class='phonics-blank-slot' data-slot='0'>_</span> r r <span class='phonics-blank-slot' data-slot='1'>_</span> e s",
    distractors: ["a", "o"]
  },
  "visitor": {
    version: 2,
    targets: ["i", "o"],
    displayTemplate: "v <span class='phonics-blank-slot' data-slot='0'>_</span> s i t <span class='phonics-blank-slot' data-slot='1'>_</span> r",
    distractors: ["e", "u"]
  },
  "golden": {
    version: 2,
    targets: ["o", "e"],
    displayTemplate: "g <span class='phonics-blank-slot' data-slot='0'>_</span> l d <span class='phonics-blank-slot' data-slot='1'>_</span> n",
    distractors: ["a", "i"]
  },
  "trousers": {
    version: 2,
    targets: ["o", "u"],
    displayTemplate: "t r <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> s e r s",
    distractors: ["a", "e"]
  },
  "jumper": {
    version: 2,
    targets: ["u", "e"],
    displayTemplate: "j <span class='phonics-blank-slot' data-slot='0'>_</span> m p <span class='phonics-blank-slot' data-slot='1'>_</span> r",
    distractors: ["o", "a"]
  },
  "shirt": {
    version: 2,
    targets: ["i", "r"],
    displayTemplate: "s h <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> t",
    distractors: ["e", "l"]
  },
  "fairy": {
    version: 2,
    targets: ["a", "i"],
    displayTemplate: "f <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> r y",
    distractors: ["e", "o"]
  },
  "queen": {
    version: 2,
    targets: ["u", "e"],
    displayTemplate: "q <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> e n",
    distractors: ["o", "a"]
  },
  "goodbye": {
    version: 2,
    targets: ["o", "e"],
    displayTemplate: "g <span class='phonics-blank-slot' data-slot='0'>_</span> o d b y <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "i"]
  },
  "tomorrow": {
    version: 2,
    targets: ["o", "r"],
    displayTemplate: "t <span class='phonics-blank-slot' data-slot='0'>_</span> m o <span class='phonics-blank-slot' data-slot='1'>_</span> r o w",
    distractors: ["a", "l"]
  },
  "boots": {
    version: 2,
    targets: ["o", "t"],
    displayTemplate: "b o <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> s",
    distractors: ["a", "p"]
  },

  // Episode 30 (Phonics V2: 2 letters emptied including vowels, 4 choices in lowercase)
  "school": {
    version: 2,
    targets: ["o", "l"],
    displayTemplate: "s c h <span class='phonics-blank-slot' data-slot='0'>_</span> o <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "d"]
  },
  "trip": {
    version: 2,
    targets: ["r", "p"],
    displayTemplate: "t <span class='phonics-blank-slot' data-slot='0'>_</span> i <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["l", "b"]
  },
  "children": {
    version: 2,
    targets: ["i", "e"],
    displayTemplate: "c h <span class='phonics-blank-slot' data-slot='0'>_</span> l d r <span class='phonics-blank-slot' data-slot='1'>_</span> n",
    distractors: ["o", "a"]
  },
  "hungry": {
    version: 2,
    targets: ["u", "g"],
    displayTemplate: "h <span class='phonics-blank-slot' data-slot='0'>_</span> n <span class='phonics-blank-slot' data-slot='1'>_</span> r y",
    distractors: ["a", "d"]
  },
  "apple": {
    version: 2,
    targets: ["p", "e"],
    displayTemplate: "a <span class='phonics-blank-slot' data-slot='0'>_</span> p l <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["b", "i"]
  },
  "swap": {
    version: 2,
    targets: ["w", "p"],
    displayTemplate: "s <span class='phonics-blank-slot' data-slot='0'>_</span> a <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["m", "t"]
  },
  "mountain": {
    version: 2,
    targets: ["o", "u"],
    displayTemplate: "m <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> n t a i n",
    distractors: ["a", "e"]
  },
  "speak": {
    version: 2,
    targets: ["e", "a"],
    displayTemplate: "s p <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> k",
    distractors: ["o", "i"]
  },
  "loudly": {
    version: 2,
    targets: ["o", "u"],
    displayTemplate: "l <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> d l y",
    distractors: ["a", "e"]
  },
  "echo": {
    version: 2,
    targets: ["c", "o"],
    displayTemplate: "e <span class='phonics-blank-slot' data-slot='0'>_</span> h <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["k", "a"]
  },
  "hear": {
    version: 2,
    targets: ["e", "a"],
    displayTemplate: "h <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> r",
    distractors: ["o", "i"]
  },
  "picnic": {
    version: 2,
    targets: ["i", "c"],
    displayTemplate: "p <span class='phonics-blank-slot' data-slot='0'>_</span> c n i <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["e", "k"]
  },
  "bread": {
    version: 2,
    targets: ["e", "a"],
    displayTemplate: "b r <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> d",
    distractors: ["o", "u"]
  },
  "lucky": {
    version: 2,
    targets: ["u", "c"],
    displayTemplate: "l <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> k y",
    distractors: ["o", "t"]
  },
  "quickly": {
    version: 2,
    targets: ["u", "k"],
    displayTemplate: "q <span class='phonics-blank-slot' data-slot='0'>_</span> i c <span class='phonics-blank-slot' data-slot='1'>_</span> l y",
    distractors: ["a", "t"]
  },
  "rabbit": {
    version: 2,
    targets: ["a", "b"],
    displayTemplate: "r <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> b i t",
    distractors: ["o", "d"]
  },
  "stairs": {
    version: 2,
    targets: ["a", "i"],
    displayTemplate: "s t <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> r s",
    distractors: ["e", "o"]
  },
  "scared": {
    version: 2,
    targets: ["a", "e"],
    displayTemplate: "s c <span class='phonics-blank-slot' data-slot='0'>_</span> r <span class='phonics-blank-slot' data-slot='1'>_</span> d",
    distractors: ["o", "i"]
  },
  "downstairs": {
    version: 2,
    targets: ["o", "a"],
    displayTemplate: "d <span class='phonics-blank-slot' data-slot='0'>_</span> w n s t <span class='phonics-blank-slot' data-slot='1'>_</span> i r s",
    distractors: ["u", "e"]
  },
  "drive": {
    version: 2,
    targets: ["i", "e"],
    displayTemplate: "d r <span class='phonics-blank-slot' data-slot='0'>_</span> v <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "o"]
  },
  "excited": {
    version: 2,
    targets: ["i", "e"],
    displayTemplate: "e x c <span class='phonics-blank-slot' data-slot='0'>_</span> t <span class='phonics-blank-slot' data-slot='1'>_</span> d",
    distractors: ["a", "o"]
  },
  "carrot": {
    version: 2,
    targets: ["a", "o"],
    displayTemplate: "c <span class='phonics-blank-slot' data-slot='0'>_</span> r r <span class='phonics-blank-slot' data-slot='1'>_</span> t",
    distractors: ["e", "u"]
  },
  "burrow": {
    version: 2,
    targets: ["u", "o"],
    displayTemplate: "b <span class='phonics-blank-slot' data-slot='0'>_</span> r r <span class='phonics-blank-slot' data-slot='1'>_</span> w",
    distractors: ["a", "e"]
  },
  "tunnels": {
    version: 2,
    targets: ["u", "e"],
    displayTemplate: "t <span class='phonics-blank-slot' data-slot='0'>_</span> n n <span class='phonics-blank-slot' data-slot='1'>_</span> l s",
    distractors: ["o", "a"]
  },
  "bedroom": {
    version: 2,
    targets: ["e", "o"],
    displayTemplate: "b <span class='phonics-blank-slot' data-slot='0'>_</span> d r <span class='phonics-blank-slot' data-slot='1'>_</span> o m",
    distractors: ["a", "u"]
  },
  "window": {
    version: 2,
    targets: ["i", "o"],
    displayTemplate: "w <span class='phonics-blank-slot' data-slot='0'>_</span> n d <span class='phonics-blank-slot' data-slot='1'>_</span> w",
    distractors: ["e", "a"]
  },
  "nose": {
    version: 2,
    targets: ["o", "e"],
    displayTemplate: "n <span class='phonics-blank-slot' data-slot='0'>_</span> s <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "i"]
  },
  "eat": {
    version: 2,
    targets: ["e", "a"],
    displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> t",
    distractors: ["o", "i"]
  },
  "delicious": {
    version: 2,
    targets: ["e", "i"],
    displayTemplate: "d <span class='phonics-blank-slot' data-slot='0'>_</span> l <span class='phonics-blank-slot' data-slot='1'>_</span> c i o u s",
    distractors: ["a", "o"]
  },
  "favorite": {
    version: 2,
    targets: ["a", "i"],
    displayTemplate: "f <span class='phonics-blank-slot' data-slot='0'>_</span> v o r <span class='phonics-blank-slot' data-slot='1'>_</span> t e",
    distractors: ["e", "u"]
  },
  "countryside": {
    version: 2,
    targets: ["o", "u"],
    displayTemplate: "c <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> n t r y s i d e",
    distractors: ["a", "e"]
  },
  "nature": {
    version: 2,
    targets: ["a", "u"],
    displayTemplate: "n <span class='phonics-blank-slot' data-slot='0'>_</span> t <span class='phonics-blank-slot' data-slot='1'>_</span> r e",
    distractors: ["o", "i"]
  },
  "trail": {
    version: 2,
    targets: ["a", "i"],
    displayTemplate: "t r <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> l",
    distractors: ["e", "o"]
  },
  "start": {
    version: 2,
    targets: ["a", "r"],
    displayTemplate: "s t <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> t",
    distractors: ["o", "p"]
  },
  "sign": {
    version: 2,
    targets: ["i", "g"],
    displayTemplate: "s <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> n",
    distractors: ["e", "o"]
  },
  "forget": {
    version: 2,
    targets: ["o", "e"],
    displayTemplate: "f <span class='phonics-blank-slot' data-slot='0'>_</span> r g <span class='phonics-blank-slot' data-slot='1'>_</span> t",
    distractors: ["a", "i"]
  },
  "car": {
    version: 2,
    targets: ["a", "r"],
    displayTemplate: "c <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["o", "p"]
  },
  "interesting": {
    version: 2,
    targets: ["e", "i"],
    displayTemplate: "i n t <span class='phonics-blank-slot' data-slot='0'>_</span> r e s t <span class='phonics-blank-slot' data-slot='1'>_</span> n g",
    distractors: ["a", "o"]
  },
  "follow": {
    version: 2,
    targets: ["o", "w"],
    displayTemplate: "f o l l <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "m"]
  },
  "quiet": {
    version: 2,
    targets: ["u", "e"],
    displayTemplate: "q <span class='phonics-blank-slot' data-slot='0'>_</span> i <span class='phonics-blank-slot' data-slot='1'>_</span> t",
    distractors: ["o", "a"]
  },
  "binoculars": {
    version: 2,
    targets: ["i", "o"],
    displayTemplate: "b <span class='phonics-blank-slot' data-slot='0'>_</span> n <span class='phonics-blank-slot' data-slot='1'>_</span> c u l a r s",
    distractors: ["e", "u"]
  },
  "disgusting": {
    version: 2,
    targets: ["i", "u"],
    displayTemplate: "d <span class='phonics-blank-slot' data-slot='0'>_</span> s g <span class='phonics-blank-slot' data-slot='1'>_</span> s t i n g",
    distractors: ["e", "a"]
  },
  "collect": {
    version: 2,
    targets: ["o", "e"],
    displayTemplate: "c <span class='phonics-blank-slot' data-slot='0'>_</span> l l <span class='phonics-blank-slot' data-slot='1'>_</span> c t",
    distractors: ["a", "i"]
  },
  "salad": {
    version: 2,
    targets: ["a", "a"],
    displayTemplate: "s <span class='phonics-blank-slot' data-slot='0'>_</span> l <span class='phonics-blank-slot' data-slot='1'>_</span> d",
    distractors: ["e", "o"]
  },
  "umbrella": {
    version: 2,
    targets: ["u", "e"],
    displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> m b r <span class='phonics-blank-slot' data-slot='1'>_</span> l l a",
    distractors: ["o", "i"]
  },
  "playgroup": {
    version: 2,
    targets: ["a", "u"],
    displayTemplate: "p l <span class='phonics-blank-slot' data-slot='0'>_</span> y g r o <span class='phonics-blank-slot' data-slot='1'>_</span> p",
    distractors: ["e", "i"]
  },
  "pal": {
    version: 2,
    targets: ["a", "l"],
    displayTemplate: "p <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["e", "d"]
  },
  "france": {
    version: 2,
    targets: ["a", "e"],
    displayTemplate: "f r <span class='phonics-blank-slot' data-slot='0'>_</span> n c <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["o", "i"]
  },
  "donkey": {
    version: 2,
    targets: ["o", "e"],
    displayTemplate: "d <span class='phonics-blank-slot' data-slot='0'>_</span> n k <span class='phonics-blank-slot' data-slot='1'>_</span> y",
    distractors: ["a", "i"]
  },
  "zebra": {
    version: 2,
    targets: ["e", "a"],
    displayTemplate: "z <span class='phonics-blank-slot' data-slot='0'>_</span> b r <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["i", "o"]
  },
  "address": {
    version: 2,
    targets: ["d", "s"],
    displayTemplate: "a <span class='phonics-blank-slot' data-slot='0'>_</span> d r e <span class='phonics-blank-slot' data-slot='1'>_</span> s",
    distractors: ["b", "t"]
  },
  "french": {
    version: 2,
    targets: ["e", "c"],
    displayTemplate: "f r <span class='phonics-blank-slot' data-slot='0'>_</span> n <span class='phonics-blank-slot' data-slot='1'>_</span> h",
    distractors: ["a", "k"]
  },
  "expert": {
    version: 2,
    targets: ["e", "p"],
    displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> x <span class='phonics-blank-slot' data-slot='1'>_</span> e r t",
    distractors: ["i", "b"]
  },
  "mean": {
    version: 2,
    targets: ["e", "a"],
    displayTemplate: "m <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> n",
    distractors: ["o", "i"]
  },
  "princess": {
    version: 2,
    targets: ["i", "e"],
    displayTemplate: "p r <span class='phonics-blank-slot' data-slot='0'>_</span> n c <span class='phonics-blank-slot' data-slot='1'>_</span> s s",
    distractors: ["a", "o"]
  },
  "phone": {
    version: 2,
    targets: ["o", "e"],
    displayTemplate: "p h <span class='phonics-blank-slot' data-slot='0'>_</span> n <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "i"]
  },
  "number": {
    version: 2,
    targets: ["u", "e"],
    displayTemplate: "n <span class='phonics-blank-slot' data-slot='0'>_</span> m b <span class='phonics-blank-slot' data-slot='1'>_</span> r",
    distractors: ["o", "a"]
  },
  "words": {
    version: 2,
    targets: ["o", "d"],
    displayTemplate: "w <span class='phonics-blank-slot' data-slot='0'>_</span> r <span class='phonics-blank-slot' data-slot='1'>_</span> s",
    distractors: ["a", "b"]
  },
  "understand": {
    version: 2,
    targets: ["e", "a"],
    displayTemplate: "u n d <span class='phonics-blank-slot' data-slot='0'>_</span> r s t <span class='phonics-blank-slot' data-slot='1'>_</span> n d",
    distractors: ["i", "o"]
  },
  "show": {
    version: 2,
    targets: ["o", "w"],
    displayTemplate: "s h <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "m"]
  },
  "voice": {
    version: 2,
    targets: ["o", "i"],
    displayTemplate: "v <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> c e",
    distractors: ["a", "u"]
  },
  "tidying": {
    version: 2,
    targets: ["i", "y"],
    displayTemplate: "t <span class='phonics-blank-slot' data-slot='0'>_</span> d <span class='phonics-blank-slot' data-slot='1'>_</span> i n g",
    distractors: ["e", "a"]
  },
  "attic": {
    version: 2,
    targets: ["a", "i"],
    displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> t t <span class='phonics-blank-slot' data-slot='1'>_</span> c",
    distractors: ["e", "o"]
  },
  "keep": {
    version: 2,
    targets: ["e", "p"],
    displayTemplate: "k <span class='phonics-blank-slot' data-slot='0'>_</span> e <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "b"]
  },
  "help": {
    version: 2,
    targets: ["e", "p"],
    displayTemplate: "h <span class='phonics-blank-slot' data-slot='0'>_</span> l <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "b"]
  },
  "ladder": {
    version: 2,
    targets: ["a", "e"],
    displayTemplate: "l <span class='phonics-blank-slot' data-slot='0'>_</span> d d <span class='phonics-blank-slot' data-slot='1'>_</span> r",
    distractors: ["o", "i"]
  },
  "full": {
    version: 2,
    targets: ["u", "l"],
    displayTemplate: "f <span class='phonics-blank-slot' data-slot='0'>_</span> l <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["o", "t"]
  },
  "box": {
    version: 2,
    targets: ["o", "x"],
    displayTemplate: "b <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "k"]
  },
  "bottle": {
    version: 2,
    targets: ["o", "e"],
    displayTemplate: "b <span class='phonics-blank-slot' data-slot='0'>_</span> t t l <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "i"]
  },
  "need": {
    version: 2,
    targets: ["e", "d"],
    displayTemplate: "n <span class='phonics-blank-slot' data-slot='0'>_</span> e <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "b"]
  },
  "decide": {
    version: 2,
    targets: ["e", "i"],
    displayTemplate: "d <span class='phonics-blank-slot' data-slot='0'>_</span> c <span class='phonics-blank-slot' data-slot='1'>_</span> d e",
    distractors: ["a", "o"]
  },
  "case": {
    version: 2,
    targets: ["a", "e"],
    displayTemplate: "c <span class='phonics-blank-slot' data-slot='0'>_</span> s <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["o", "i"]
  },
  "record": {
    version: 2,
    targets: ["e", "o"],
    displayTemplate: "r <span class='phonics-blank-slot' data-slot='0'>_</span> c <span class='phonics-blank-slot' data-slot='1'>_</span> r d",
    distractors: ["a", "u"]
  },
  "dancing": {
    version: 2,
    targets: ["a", "i"],
    displayTemplate: "d <span class='phonics-blank-slot' data-slot='0'>_</span> n c <span class='phonics-blank-slot' data-slot='1'>_</span> n g",
    distractors: ["o", "e"]
  },
  "dog": {
    version: 2,
    targets: ["o", "g"],
    displayTemplate: "d <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "t"]
  },
  "sheep": {
    version: 2,
    targets: ["e", "p"],
    displayTemplate: "s h <span class='phonics-blank-slot' data-slot='0'>_</span> e <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "b"]
  },
  "win": {
    version: 2,
    targets: ["i", "n"],
    displayTemplate: "w <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["e", "m"]
  },
  "again": {
    version: 2,
    targets: ["a", "i"],
    displayTemplate: "a g <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> n",
    distractors: ["e", "o"]
  },
  "cheat": {
    version: 2,
    targets: ["e", "a"],
    displayTemplate: "c h <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> t",
    distractors: ["o", "i"]
  },
  "spaghetti": {
    version: 2,
    targets: ["a", "e"],
    displayTemplate: "s p <span class='phonics-blank-slot' data-slot='0'>_</span> g h <span class='phonics-blank-slot' data-slot='1'>_</span> t t i",
    distractors: ["o", "u"]
  },
  "miss": {
    version: 2,
    targets: ["i", "s"],
    displayTemplate: "m <span class='phonics-blank-slot' data-slot='0'>_</span> s <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "t"]
  },
  "call": {
    version: 2,
    targets: ["a", "l"],
    displayTemplate: "c <span class='phonics-blank-slot' data-slot='0'>_</span> l <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["o", "t"]
  },
  "sorry": {
    version: 2,
    targets: ["o", "y"],
    displayTemplate: "s <span class='phonics-blank-slot' data-slot='0'>_</span> r r <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "e"]
  },
  "playground": {
    version: 2,
    targets: ["a", "o"],
    displayTemplate: "p l <span class='phonics-blank-slot' data-slot='0'>_</span> y g r <span class='phonics-blank-slot' data-slot='1'>_</span> u n d",
    distractors: ["e", "i"]
  },
  "pony": {
    version: 2,
    targets: ["o", "y"],
    displayTemplate: "p <span class='phonics-blank-slot' data-slot='0'>_</span> n <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "e"]
  },
  "seesaw": {
    version: 2,
    targets: ["e", "a"],
    displayTemplate: "s <span class='phonics-blank-slot' data-slot='0'>_</span> e s <span class='phonics-blank-slot' data-slot='1'>_</span> w",
    distractors: ["o", "i"]
  },
  "golf": {
    version: 2,
    targets: ["o", "f"],
    displayTemplate: "g <span class='phonics-blank-slot' data-slot='0'>_</span> l <span class='phonics-blank-slot' data-slot='1'>_</span>",
    distractors: ["a", "p"]
  },
  "elephant": {
    version: 2,
    targets: ["e", "a"],
    displayTemplate: "<span class='phonics-blank-slot' data-slot='0'>_</span> l e p h <span class='phonics-blank-slot' data-slot='1'>_</span> n t",
    distractors: ["o", "i"]
  },
  "count": {
    version: 2,
    targets: ["o", "u"],
    displayTemplate: "c <span class='phonics-blank-slot' data-slot='0'>_</span> <span class='phonics-blank-slot' data-slot='1'>_</span> n t",
    distractors: ["a", "e"]
  },
  "together": {
    version: 2,
    targets: ["o", "e"],
    displayTemplate: "t <span class='phonics-blank-slot' data-slot='0'>_</span> g <span class='phonics-blank-slot' data-slot='1'>_</span> t h e r",
    distractors: ["a", "i"]
  }
};

function getPhonicsInfo(word) {
  if (!word) return { target: "a", display: "<span class='phonics-blank-slot'>_</span>", distractors: ["e", "i"] };
  const cleanWord = word.toLowerCase().trim();
  if (phonicsDataMap[cleanWord]) {
    return phonicsDataMap[cleanWord];
  }
  if (cleanWord.length > 2) {
    const mid = Math.floor(cleanWord.length / 2);
    const char = cleanWord[mid];
    const display = cleanWord.substring(0, mid) + "<span class='phonics-blank-slot'>_</span>" + cleanWord.substring(mid + 1);
    return { target: char, display: display, distractors: ["a", "e"] };
  }
  return { target: cleanWord[0], display: "<span class='phonics-blank-slot'>_</span>" + cleanWord.substring(1), distractors: ["b", "s"] };
}

// Game State
let currentEpisodeKey = 'ep1';
let levels = episodeData.ep1.levels;
let currentLevelIndex = 0;
let score = 0;
let selectedWords = [];
let soundMuted = false;
let isCurrentLevelSolved = false;
let currentDifficulty = 'easy';
let matchMistakeCount = 0;
const MAX_MATCH_MISTAKES = 15;
let phonicsAttemptsLeft = 20;
const MAX_PHONICS_ERRORS = 20;
let phonicsHintsLeft = 3;
const MAX_PHONICS_HINTS = 3;
let listenChoicesMemo = [];
let levelChoicesMemo = [];

// Audio Context for sound synthesis
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

// Play synthesized sound effects
function playSound(type) {
  if (soundMuted) return;
  try {
    initAudio();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    
    const now = audioCtx.currentTime;
    
    switch (type) {
      case 'click': {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.08);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.08);
        break;
      }
      case 'correct': {
        const notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, index) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0, now + index * 0.08);
          gain.gain.linearRampToValueAtTime(0.1, now + index * 0.08 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.08 + 0.3);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + index * 0.08);
          osc.stop(now + index * 0.08 + 0.3);
        });
        break;
      }
      case 'incorrect': {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(130, now + 0.25);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.3);
        break;
      }
      case 'victory': {
        const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50, 1318.51];
        notes.forEach((freq, index) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0, now + index * 0.06);
          gain.gain.linearRampToValueAtTime(0.15, now + index * 0.06 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.06 + 0.4);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + index * 0.06);
          osc.stop(now + index * 0.06 + 0.4);
        });
        break;
      }
    }
  } catch (e) {
    console.error("Audio Synthesis error: ", e);
  }
}

// Text-to-Speech synthesis
let listenSentenceTimer = null;
let speechSequenceToken = 0;

// Single-word TTS pronunciation overrides for English heteronyms (Rule 17).
// Applied ONLY when speaking an isolated single word, never to full multi-word sentences
// where browser TTS resolves context automatically. Per-level `ttsOverrides` take precedence.
const singleWordTtsMap = {
  "live": "Liv",      // verb /lɪv/ (prevents TTS defaulting to adjective /laɪv/)
  "lives": "Liv's",   // verb /lɪvz/ (e.g., "lives in France" — prevents TTS defaulting to noun /laɪvz/)
  "read": "reed"      // present /riːd/ (override with ttsOverrides: { read: "red" } for past tense /rɛd/)
};

function resolveSpokenText(text) {
  if (!text || typeof text !== 'string') return text;
  const trimmed = text.trim();
  if (!trimmed || trimmed.includes(' ')) return text;

  const lower = trimmed.toLowerCase();
  const activeIdx = (typeof getActiveLevelIndex === 'function') ? getActiveLevelIndex() : currentLevelIndex;
  const activeLevel = (levels && levels[activeIdx]) ? levels[activeIdx] : null;
  if (activeLevel && activeLevel.ttsOverrides && Object.prototype.hasOwnProperty.call(activeLevel.ttsOverrides, lower)) {
    return activeLevel.ttsOverrides[lower];
  }
  if (Object.prototype.hasOwnProperty.call(singleWordTtsMap, lower)) {
    return singleWordTtsMap[lower];
  }
  return text;
}

function cancelChainedSpeech() {
  speechSequenceToken++;
  if (listenSentenceTimer) {
    clearTimeout(listenSentenceTimer);
    listenSentenceTimer = null;
  }
}

function createEnglishUtterance(text, slow = false) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = slow ? 0.65 : 0.8;
  utterance.pitch = 1.1;

  const voices = window.speechSynthesis.getVoices();
  const englishVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Google')) ||
                       voices.find(v => v.lang.startsWith('en') && v.name.includes('Natural')) ||
                       voices.find(v => v.lang.startsWith('en'));
  if (englishVoice) {
    utterance.voice = englishVoice;
  }
  return utterance;
}

function speak(text, slow = false) {
  cancelChainedSpeech();
  if (soundMuted) return;
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const spokenText = resolveSpokenText(text);
    const utterance = createEnglishUtterance(spokenText, slow);
    window.speechSynthesis.speak(utterance);
  }
}

function speakWordThenSentence(word, statement) {
  cancelChainedSpeech();
  if (soundMuted) return;
  if (!('speechSynthesis' in window)) return;

  const myToken = speechSequenceToken;
  window.speechSynthesis.cancel();
  const wordUtterance = createEnglishUtterance(resolveSpokenText(word), false);

  if (statement && statement.trim()) {
    let sentenceQueued = false;
    const queueSentence = () => {
      if (sentenceQueued || myToken !== speechSequenceToken || soundMuted) return;
      sentenceQueued = true;
      listenSentenceTimer = setTimeout(() => {
        if (myToken !== speechSequenceToken || soundMuted) return;
        const sentenceUtterance = createEnglishUtterance(statement, false);
        window.speechSynthesis.speak(sentenceUtterance);
      }, 500);
    };
    wordUtterance.onend = queueSentence;
    wordUtterance.onerror = queueSentence;
  }

  window.speechSynthesis.speak(wordUtterance);
}

if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {};
}

// Confetti Particle System
const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');
let confettiActive = false;
let confettiParticles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class ConfettiParticle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * -canvas.height - 20;
    this.size = Math.random() * 12 + 10;
    const colors = [
      `hsl(${Math.random() * 20 + 10}, 95%, 55%)`,
      `hsl(${Math.random() * 15 + 40}, 95%, 50%)`,
      `hsl(${Math.random() * 10 + 0}, 90%, 50%)`,
      `hsl(${Math.random() * 25 + 90}, 80%, 45%)`
    ];
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 6 - 3;
    this.speedX = Math.random() * 4 - 2;
    this.speedY = Math.random() * 5 + 4;
    this.shape = Math.random() > 0.4 ? 'rect' : 'circle';
  }

  update() {
    this.x += this.x > canvas.width || this.x < 0 ? -this.speedX : this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotationSpeed;
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.fillStyle = this.color;
    
    if (this.shape === 'rect') {
      ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function startConfetti() {
  confettiParticles = [];
  for (let i = 0; i < 120; i++) {
    confettiParticles.push(new ConfettiParticle());
  }
  confettiActive = true;
  animateConfetti();
  setTimeout(() => {
    confettiActive = false;
  }, 1600);
}

function animateConfetti() {
  if (!confettiActive && confettiParticles.length === 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    return;
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  confettiParticles.forEach((p, index) => {
    p.update();
    p.draw();
    if (p.y > canvas.height) {
      if (confettiActive) {
        confettiParticles[index] = new ConfettiParticle();
      } else {
        confettiParticles.splice(index, 1);
      }
    }
  });
  
  requestAnimationFrame(animateConfetti);
}

// DOM Elements
const episodeScreen = document.getElementById('episodeScreen');
const episodeCard1 = document.getElementById('episodeCard1');
const episodeCard2 = document.getElementById('episodeCard2');
const episodeCard3 = document.getElementById('episodeCard3');
const episodeCard4 = document.getElementById('episodeCard4');
const episodeCard5 = document.getElementById('episodeCard5');
const episodeCard6 = document.getElementById('episodeCard6');
const episodeCard7 = document.getElementById('episodeCard7');
const episodeCard8 = document.getElementById('episodeCard8');
const episodeCard9 = document.getElementById('episodeCard9');
const selectedEpisodeTitle = document.getElementById('selectedEpisodeTitle');
const startScreen = document.getElementById('startScreen');
const backToEpisodesBtn = document.getElementById('backToEpisodesBtn');
const levelGrid = document.getElementById('levelGrid');
const gameContainer = document.getElementById('gameContainer');
const menuBtn = document.getElementById('menuBtn');
const victoryMenuBtn = document.getElementById('victoryMenuBtn');

const vocabImage = document.getElementById('vocabImage');
const speakPhraseBtn = document.getElementById('speakPhraseBtn');
const slotsTray = document.getElementById('slotsTray');
const wordDeck = document.getElementById('wordDeck');
const messageBanner = document.getElementById('messageBanner');
const messageText = document.getElementById('messageText');
const nextLevelBtn = document.getElementById('nextLevelBtn');
const scoreValue = document.getElementById('scoreValue');
const progressFill = document.getElementById('progressFill');
const levelIndicator = document.getElementById('levelIndicator');
const soundToggle = document.getElementById('soundToggle');
const soundOnIcon = document.getElementById('soundOnIcon');
const soundOffIcon = document.getElementById('soundOffIcon');
const victoryModal = document.getElementById('victoryModal');
const playAgainBtn = document.getElementById('playAgainBtn');
const interactionTitle = document.getElementById('interactionTitle');

// Listen Mode DOM Elements
const listenMain = document.getElementById('listenMain');
const listenGrid = document.getElementById('listenGrid');
const listenReplayBtn = document.getElementById('listenReplayBtn');
const listenReplayLabel = document.getElementById('listenReplayLabel');
const listenMessageBanner = document.getElementById('listenMessageBanner');
const listenMessageText = document.getElementById('listenMessageText');
const listenNextLevelBtn = document.getElementById('listenNextLevelBtn');

// Listen Stage Shuffled Order State (Episode 33+)
let listenOrder = [];
let listenAutoSpeakTimer = null;

// Order Stage Hint & Translation State (Episode 33+)
const MAX_ORDER_HINTS = 10;
let orderHintsLeft = MAX_ORDER_HINTS;
let orderLockedSlots = new Set();
let orderHintUsedInCurrentLevel = false;
const orderHintBtn = document.getElementById('orderHintBtn');
const orderZhSentence = document.getElementById('orderZhSentence');

function isListenEp33Plus() {
  const num = parseInt((currentEpisodeKey || '').replace('ep', ''), 10);
  return !isNaN(num) && num >= 33;
}

function updateOrderHintButton() {
  if (!orderHintBtn) return;
  if (currentDifficulty === 'easy' && isListenEp33Plus()) {
    orderHintBtn.classList.remove('hidden');
    orderHintBtn.textContent = `💡 Hint (${orderHintsLeft} left)`;
    orderHintBtn.disabled = (orderHintsLeft <= 0 || orderHintUsedInCurrentLevel || isCurrentLevelSolved);
  } else {
    orderHintBtn.classList.add('hidden');
  }
}

function buildListenOrder() {
  const indices = levels.map((_, i) => i);
  listenOrder = shuffle(indices);
}

function getActiveLevelIndex() {
  if (currentDifficulty === 'listen' && isListenEp33Plus()) {
    if (listenOrder.length !== levels.length) {
      buildListenOrder();
    }
    return listenOrder[currentLevelIndex] !== undefined ? listenOrder[currentLevelIndex] : currentLevelIndex;
  }
  return currentLevelIndex;
}
const diffMatch = document.getElementById('diffMatch');
const matchMain = document.getElementById('matchMain');
const matchMistakesBadge = document.getElementById('matchMistakesBadge');
const matchPicImg = document.getElementById('matchPicImg');
const matchWordGrid = document.getElementById('matchWordGrid');
const matchMessageBanner = document.getElementById('matchMessageBanner');
const matchMessageText = document.getElementById('matchMessageText');
const matchNextLevelBtn = document.getElementById('matchNextLevelBtn');

// Phonics Stage DOM Elements
const phonicsMain = document.getElementById('phonicsMain');
const phonicsPicImg = document.getElementById('phonicsPicImg');
const phonicsWordDisplay = document.getElementById('phonicsWordDisplay');
const phonicsOptionGrid = document.getElementById('phonicsOptionGrid');
const phonicsReplayBtn = document.getElementById('phonicsReplayBtn');
const phonicsMessageBanner = document.getElementById('phonicsMessageBanner');
const phonicsMessageText = document.getElementById('phonicsMessageText');
const phonicsNextLevelBtn = document.getElementById('phonicsNextLevelBtn');
const phonicsConfirmBtn = document.getElementById('phonicsConfirmBtn');
const phonicsAttemptsBadge = document.getElementById('phonicsAttemptsBadge');
const phonicsHintBtn = document.getElementById('phonicsHintBtn');

function isPhonicsEp26Plus() {
  const num = parseInt((currentEpisodeKey || '').replace('ep', ''), 10);
  return !isNaN(num) && num >= 26;
}

function isPhonicsEp36Plus() {
  const num = parseInt((currentEpisodeKey || '').replace('ep', ''), 10);
  return !isNaN(num) && num >= 36;
}

function getMaxPhonicsErrors() {
  return isPhonicsEp36Plus() ? 25 : MAX_PHONICS_ERRORS;
}

function getMaxPhonicsHints() {
  return isPhonicsEp36Plus() ? 6 : MAX_PHONICS_HINTS;
}

function updatePhonicsAttemptsBadge(isV2) {
  if (phonicsAttemptsBadge) {
    if (isV2) {
      phonicsAttemptsBadge.style.display = 'inline-flex';
      phonicsAttemptsBadge.textContent = `Attempts Left: ${phonicsAttemptsLeft} / ${getMaxPhonicsErrors()} ❤️`;
    } else {
      phonicsAttemptsBadge.style.display = 'none';
    }
  }
}

function updatePhonicsHintButton(isV2, disabledForLevel = false) {
  if (!phonicsHintBtn) return;
  if (isV2 && isPhonicsEp26Plus()) {
    phonicsHintBtn.style.display = 'inline-flex';
    phonicsHintBtn.textContent = `💡 Hint (${phonicsHintsLeft} left)`;
    if (phonicsHintsLeft <= 0 || disabledForLevel) {
      phonicsHintBtn.disabled = true;
      phonicsHintBtn.style.background = '#eeeeee';
      phonicsHintBtn.style.color = '#9e9e9e';
      phonicsHintBtn.style.borderColor = '#bdbdbd';
      phonicsHintBtn.style.cursor = 'not-allowed';
      phonicsHintBtn.style.opacity = '0.65';
    } else {
      phonicsHintBtn.disabled = false;
      phonicsHintBtn.style.background = '#fff8e1';
      phonicsHintBtn.style.color = '#f57f17';
      phonicsHintBtn.style.borderColor = '#ffd54f';
      phonicsHintBtn.style.cursor = 'pointer';
      phonicsHintBtn.style.opacity = '1';
    }
  } else {
    phonicsHintBtn.style.display = 'none';
  }
}
const matchFailModal = document.getElementById('matchFailModal');
const matchRestartBtn = document.getElementById('matchRestartBtn');

// Fisher-Yates Shuffle
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Select Episode Function
function selectEpisode(epKey) {
  currentEpisodeKey = epKey;
  levels = episodeData[epKey].levels;
  listenOrder = [];
  selectedEpisodeTitle.textContent = episodeData[epKey].title;
  phonicsAttemptsLeft = getMaxPhonicsErrors();
  phonicsHintsLeft = getMaxPhonicsHints();
  orderHintsLeft = MAX_ORDER_HINTS;
  renderLevelGrid();
}

// Generate the level selector grid dynamically
function renderLevelGrid() {
  if (!levelGrid) return;
  levelGrid.innerHTML = '';

  // Episode 33+ Listen Stage: hide ordered word list to prevent sequence memorization
  if (currentDifficulty === 'listen' && isListenEp33Plus()) {
    const shuffleCard = document.createElement('button');
    shuffleCard.className = 'listen-shuffle-card';
    shuffleCard.setAttribute('aria-label', 'Start Shuffled Listen Challenge');
    shuffleCard.innerHTML = `
      <span style="font-size: 40px;">🎲🎧</span>
      <span class="listen-shuffle-title">Start Shuffled Listen Challenge</span>
      <span class="listen-shuffle-desc">All ${levels.length} words play in a fresh random order every time!</span>
    `;
    shuffleCard.addEventListener('click', () => {
      onLevelCardClick(0);
    });
    levelGrid.appendChild(shuffleCard);
    return;
  }

  levels.forEach((level, index) => {
    const card = document.createElement('button');
    card.className = 'level-card';
    card.setAttribute('aria-label', `Play level ${index + 1}: ${level.targetWord}`);
    card.setAttribute('onclick', `onLevelCardClick(${index})`);
    
    card.innerHTML = `
      <span class="level-card-icon">${level.emoji}</span>
      <span class="level-card-title">${level.targetWord}</span>
      <span class="level-card-num">${index + 1}</span>
    `;
    
    card.addEventListener('click', (e) => {
      onLevelCardClick(index);
    });
    
    levelGrid.appendChild(card);
  });
}

// Get unique distractors for Normal mode
function getRandomNormalDistractors(correctWord) {
  const others = [];
  levels.forEach(lvl => {
    if (lvl.targetWord !== correctWord && !others.includes(lvl.targetWord)) {
      others.push(lvl.targetWord);
    }
  });
  return shuffle(others).slice(0, 3);
}

// Get 2 unique random level indices as distractors for Listen mode
function getRandomListenDistractors(correctIndex) {
  const otherIndices = [];
  for (let i = 0; i < levels.length; i++) {
    if (i !== correctIndex) {
      otherIndices.push(i);
    }
  }
  const shuffled = shuffle(otherIndices);
  return [shuffled[0], shuffled[1]];
}

// Render Listen & Match Stage pictures

// Render Match Stage (Image-to-Word Card Matching with Mistake Limit)
function renderMatchStage() {
  const currentLevel = levels[currentLevelIndex];
  isCurrentLevelSolved = false;
  
  if (matchPicImg) {
    matchPicImg.src = currentLevel.image;
    matchPicImg.alt = currentLevel.targetWord;
  }
  
  if (matchMistakesBadge) {
    matchMistakesBadge.textContent = `Mistakes: ${matchMistakeCount} / ${MAX_MATCH_MISTAKES} ⚠️`;
  }
  
  if (matchMessageBanner) matchMessageBanner.classList.add('hidden');
  if (matchNextLevelBtn) matchNextLevelBtn.classList.add('hidden');
  
  const correctWord = currentLevel.targetWord;
  const otherLevels = levels.filter((l, idx) => idx !== currentLevelIndex);
  
  const shuffledOther = [...otherLevels].sort(() => 0.5 - Math.random());
  const distractor1 = shuffledOther[0] ? shuffledOther[0].targetWord : "run";
  const distractor2 = shuffledOther[1] ? shuffledOther[1].targetWord : "play";
  
  const choices = [correctWord, distractor1, distractor2].sort(() => 0.5 - Math.random());
  
  if (matchWordGrid) {
    matchWordGrid.innerHTML = '';
    choices.forEach(word => {
      const card = document.createElement('button');
      card.className = 'match-word-card';
      card.textContent = word;
      
      card.addEventListener('click', () => {
        if (isCurrentLevelSolved) return;
        
        if (word.toLowerCase() === correctWord.toLowerCase()) {
          isCurrentLevelSolved = true;
          card.classList.add('correct');
          score += 10;
          scoreValue.textContent = score;
          
          playSound('correct');
          speak(correctWord);
          startConfetti();
          
          const targetLower = (correctWord || '').toLowerCase().trim();
          const epDict = phonicsChineseExplanations[currentEpisodeKey];
          const zhExplanation = (isListenEp33Plus() && epDict) ? epDict[targetLower] : null;
          if (zhExplanation) {
            matchMessageText.innerHTML = `
              <div style="display: flex; flex-direction: column; gap: 6px; align-items: flex-start;">
                <div>Awesome Match! 🎯</div>
                <div class="phonics-zh-dialogue" style="display: inline-flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                  <span class="phonics-zh-tag" style="background: #e8f5e9; color: #2e7d32; border: 1.5px solid #a5d6a7; border-radius: 6px; padding: 2px 8px; font-size: 13px; font-weight: 800; letter-spacing: 0.5px;">繁體中文釋義</span>
                  <span class="phonics-zh-word" style="font-size: 18px; font-weight: 800; color: #1b5e20;">${zhExplanation}</span>
                </div>
              </div>
            `;
          } else {
            matchMessageText.textContent = "Awesome Match! 🎯";
          }
          matchMessageBanner.classList.remove('hidden');
          matchNextLevelBtn.classList.remove('hidden');
        } else {
          card.classList.add('wrong');
          playSound('incorrect');
          matchMistakeCount++;
          if (matchMistakesBadge) {
            matchMistakesBadge.textContent = `Mistakes: ${matchMistakeCount} / ${MAX_MATCH_MISTAKES} ⚠️`;
          }
          
          if (matchMistakeCount > MAX_MATCH_MISTAKES) {
            playSound('incorrect');
            if (matchFailModal) matchFailModal.classList.remove('hidden');
          }
        }
      });
      
      matchWordGrid.appendChild(card);
    });
  }
}

function renderListenStage() {
  const activeIdx = getActiveLevelIndex();
  const currentLevel = levels[activeIdx];
  listenGrid.innerHTML = '';
  
  listenMessageBanner.classList.add('hidden');
  listenNextLevelBtn.classList.add('hidden');
  
  listenChoicesMemo.forEach(lvlIndex => {
    const optLevel = levels[lvlIndex];
    
    const card = document.createElement('button');
    card.className = 'listen-pic-card';
    card.setAttribute('aria-label', `Choose picture for: ${optLevel.targetWord}`);
    
    const img = document.createElement('img');
    img.src = optLevel.image;
    img.alt = `Illustration choice`;
    img.className = 'listen-pic-img';
    img.draggable = false;
    
    const fallback = document.createElement('div');
    fallback.className = 'listen-pic-fallback hidden';
    fallback.innerHTML = `<span class="fallback-emoji-small">${optLevel.emoji}</span>`;
    
    img.onerror = () => {
      img.classList.add('hidden');
      fallback.classList.remove('hidden');
    };
    
    card.appendChild(img);
    card.appendChild(fallback);
    
    card.addEventListener('click', () => {
      if (isCurrentLevelSolved) return;
      
      if (lvlIndex === activeIdx) {
        // Correct choice!
        isCurrentLevelSolved = true;
        cancelChainedSpeech();
        score += 10;
        scoreValue.textContent = score;
        card.classList.add('correct');
        playSound('correct');
        startConfetti();
        
        setTimeout(() => {
          speak(currentLevel.targetWord);
        }, 400);
        
        const congratsMessages = [
          "Excellent job! 🎉",
          "Fantastic! You got it! 🌟",
          "Super star! ⭐",
          "You are amazing! 🎈",
          "Wow! Spot on! 🌈"
        ];
        listenMessageText.textContent = congratsMessages[Math.floor(Math.random() * congratsMessages.length)];
        listenMessageBanner.classList.remove('hidden');
        listenNextLevelBtn.classList.remove('hidden');
      } else {
        // Incorrect choice!
        card.classList.add('incorrect');
        playSound('incorrect');
        
        listenMessageText.textContent = "Oops! Try again. 💡";
        listenMessageBanner.classList.remove('hidden');
        
        setTimeout(() => {
          card.classList.remove('incorrect');
        }, 800);
      }
    });
    
    listenGrid.appendChild(card);
  });
}

// Initialize Level
function initLevel() {
  if (!levels || !levels[currentLevelIndex]) return;
  const activeIdx = getActiveLevelIndex();
  const currentLevel = levels[activeIdx];
  isCurrentLevelSolved = false;
  selectedWords = [];
  
  // Hide UI elements from previous solved level
  if (messageBanner) messageBanner.classList.add('hidden');
  if (nextLevelBtn) nextLevelBtn.classList.add('hidden');
  if (listenMessageBanner) listenMessageBanner.classList.add('hidden');
  if (listenNextLevelBtn) listenNextLevelBtn.classList.add('hidden');
  if (slotsTray) slotsTray.classList.remove('correct', 'incorrect');
  
  // Update indicators
  if (levelIndicator) levelIndicator.textContent = `Level ${currentLevelIndex + 1} of ${levels.length}`;
  if (progressFill) progressFill.style.width = `${((currentLevelIndex) / levels.length) * 100}%`;
  if (scoreValue) scoreValue.textContent = score;

  const gameMain = document.getElementById('gameMain');

  if (currentDifficulty === 'listen') {
    if (gameMain) gameMain.classList.add('hidden');
    if (matchMain) matchMain.classList.add('hidden');
    if (phonicsMain) phonicsMain.classList.add('hidden');
    if (listenMain) listenMain.classList.remove('hidden');

    if (listenReplayLabel) {
      listenReplayLabel.textContent = isListenEp33Plus() ? "Hear Word!" : "Hear It!";
    }
    
    const distractors = getRandomListenDistractors(activeIdx);
    listenChoicesMemo = shuffle([activeIdx, ...distractors]);
    
    renderListenStage();
    
    if (listenAutoSpeakTimer) clearTimeout(listenAutoSpeakTimer);
    listenAutoSpeakTimer = setTimeout(() => {
      if (isListenEp33Plus()) {
        speakWordThenSentence(currentLevel.targetWord, currentLevel.statement);
      } else {
        speak(currentLevel.targetWord);
      }
    }, 500);
  } else if (currentDifficulty === 'match') {
    if (gameMain) gameMain.classList.add('hidden');
    if (listenMain) listenMain.classList.add('hidden');
    if (phonicsMain) phonicsMain.classList.add('hidden');
    if (matchMain) matchMain.classList.remove('hidden');
    
    renderMatchStage();
  } else if (currentDifficulty === 'phonics') {
    if (gameMain) gameMain.classList.add('hidden');
    if (listenMain) listenMain.classList.add('hidden');
    if (matchMain) matchMain.classList.add('hidden');
    if (phonicsMain) phonicsMain.classList.remove('hidden');
    
    renderPhonicsStage();
    
    setTimeout(() => {
      speak(currentLevel.targetWord);
    }, 500);
  } else {
    if (gameMain) gameMain.classList.remove('hidden');
    if (listenMain) listenMain.classList.add('hidden');
    if (matchMain) matchMain.classList.add('hidden');
    if (phonicsMain) phonicsMain.classList.add('hidden');
    
    // Reset fallback image state
    if (vocabImage) vocabImage.classList.remove('hidden');
    const imageFallback = document.getElementById('imageFallback');
    if (imageFallback) imageFallback.classList.add('hidden');
    
    if (vocabImage) {
      vocabImage.src = currentLevel.image;
      vocabImage.alt = `Illustration for: ${currentLevel.targetWord}`;
    }
    
    // Voice helper button, Chinese sentence, and Hint button visibility
    orderLockedSlots = new Set();
    orderHintUsedInCurrentLevel = false;

    if (currentDifficulty === 'easy') {
      if (speakPhraseBtn) speakPhraseBtn.classList.remove('hidden');
      selectedWords = new Array(currentLevel.words.length).fill(null);

      // Episode 33+: Show Traditional Chinese translated sentence below the picture
      const targetLower = (currentLevel.targetWord || '').toLowerCase().trim();
      const zhMap = orderChineseSentences[currentEpisodeKey];
      const zhSentence = (isListenEp33Plus() && zhMap) ? zhMap[targetLower] : null;
      if (orderZhSentence) {
        if (zhSentence) {
          orderZhSentence.innerHTML = `<span class="order-zh-tag">【中文句意】</span><span>${zhSentence}</span>`;
          orderZhSentence.classList.remove('hidden');
        } else {
          orderZhSentence.classList.add('hidden');
        }
      }
      updateOrderHintButton();
    } else {
      if (speakPhraseBtn) speakPhraseBtn.classList.add('hidden');
      if (orderZhSentence) orderZhSentence.classList.add('hidden');
      if (orderHintBtn) orderHintBtn.classList.add('hidden');
      selectedWords = [];
    }

    // Set up choices based on difficulty
    if (currentDifficulty === 'normal') {
      if (interactionTitle) interactionTitle.textContent = "Fill in the blank:";
      const dists = getRandomNormalDistractors(currentLevel.targetWord);
      levelChoicesMemo = shuffle([currentLevel.targetWord, ...dists]);
    } else {
      if (interactionTitle) interactionTitle.textContent = "Put the words in order:";
      levelChoicesMemo = shuffle([...currentLevel.words, ...currentLevel.distractors]);
    }

    renderSlotsTray();
    renderWordDeck(levelChoicesMemo);
  }
}

// Render slots tray
function renderSlotsTray() {
  slotsTray.innerHTML = '';
  const currentLevel = levels[currentLevelIndex];
  
  if (currentDifficulty === 'normal') {
    // Fill-in-the-blank style slots rendering
    const parts = currentLevel.sentenceWithBlank.split("_______");
    
    // Render first text part
    if (parts[0]) {
      const textSpan = document.createElement('span');
      textSpan.className = 'static-sentence-text';
      textSpan.textContent = parts[0];
      slotsTray.appendChild(textSpan);
    }
    
    // Render slot
    const slot = document.createElement('div');
    slot.className = 'slot-placeholder';
    if (selectedWords[0]) {
      const card = document.createElement('div');
      card.className = 'word-card';
      card.textContent = selectedWords[0];
      card.addEventListener('click', () => {
        if (isCurrentLevelSolved) return;
        playSound('click');
        selectedWords = [];
        updateGameFlow();
      });
      slot.appendChild(card);
    } else {
      slot.textContent = '?';
    }
    slotsTray.appendChild(slot);
    
    // Render second text part
    if (parts[1]) {
      const textSpan = document.createElement('span');
      textSpan.className = 'static-sentence-text';
      textSpan.textContent = parts[1];
      slotsTray.appendChild(textSpan);
    }
  } else {
    // Normal sentence ordering slots rendering (supports middle-slot locked hints)
    const slotsCount = currentLevel.words.length;
    for (let i = 0; i < slotsCount; i++) {
      const slot = document.createElement('div');
      slot.className = 'slot-placeholder';
      
      if (selectedWords[i]) {
        const card = document.createElement('div');
        const isLocked = orderLockedSlots.has(i);
        card.className = isLocked ? 'word-card hint-locked' : 'word-card';
        card.textContent = isLocked ? `💡 ${selectedWords[i]}` : selectedWords[i];
        if (!isLocked) {
          card.addEventListener('click', () => {
            if (isCurrentLevelSolved) return;
            playSound('click');
            selectedWords[i] = null;
            updateGameFlow();
          });
        }
        slot.appendChild(card);
      } else {
        slot.textContent = '?';
      }
      slotsTray.appendChild(slot);
    }
  }
}

// Render word pool deck
function renderWordDeck(availableChoices) {
  wordDeck.innerHTML = '';
  let tempSelected = selectedWords.filter(w => w !== null && w !== undefined);
  const remainingChoices = [];
  
  availableChoices.forEach(choice => {
    const index = tempSelected.indexOf(choice);
    if (index > -1) {
      tempSelected.splice(index, 1);
    } else {
      remainingChoices.push(choice);
    }
  });

  remainingChoices.forEach(word => {
    const card = document.createElement('button');
    card.className = 'word-card';
    card.textContent = word;
    
    card.addEventListener('click', () => {
      if (isCurrentLevelSolved) return;
      const currentLevel = levels[currentLevelIndex];
      
      if (currentDifficulty === 'normal') {
        if (selectedWords.length < 1) {
          playSound('click');
          speak(word);
          selectedWords.push(word);
          updateGameFlow();
        }
      } else {
        const emptyIdx = selectedWords.indexOf(null);
        if (emptyIdx !== -1) {
          playSound('click');
          speak(word);
          selectedWords[emptyIdx] = word;
          updateGameFlow();
        }
      }
    });
    
    wordDeck.appendChild(card);
  });
}

// Update game flow when card is selected or deselected
function updateGameFlow() {
  renderSlotsTray();
  const choices = getLevelChoices();
  renderWordDeck(choices);
  
  slotsTray.classList.remove('correct', 'incorrect');
  messageBanner.classList.add('hidden');
  
  const isComplete = currentDifficulty === 'normal'
    ? (selectedWords.length === 1)
    : (selectedWords.length === levels[currentLevelIndex].words.length && selectedWords.every(w => w !== null));
  if (isComplete) {
    checkAnswer();
  }
}

function getLevelChoices() {
  return levelChoicesMemo;
}

// Check Answer
function checkAnswer() {
  const currentLevel = levels[currentLevelIndex];
  let isCorrect = false;
  
  if (currentDifficulty === 'normal') {
    isCorrect = (selectedWords[0].toLowerCase() === currentLevel.targetWord.toLowerCase());
  } else {
    isCorrect = (selectedWords.join(' ').toLowerCase() === currentLevel.statement.toLowerCase());
  }
  
  if (isCorrect) {
    isCurrentLevelSolved = true;
    score += 10;
    scoreValue.textContent = score;
    slotsTray.classList.add('correct');
    
    playSound('correct');
    startConfetti();
    setTimeout(() => {
      speak(currentDifficulty === 'normal' ? currentLevel.targetWord : currentLevel.statement);
    }, 400);

    const congratsMessages = [
      "Excellent job! 🎉",
      "Fantastic! You got it! 🌟",
      "Super star! ⭐",
      "You are amazing! 🎈",
      "Wow! Spot on! 🌈"
    ];
    messageText.textContent = congratsMessages[Math.floor(Math.random() * congratsMessages.length)];
    messageBanner.classList.remove('hidden');
    nextLevelBtn.classList.remove('hidden');
    updateOrderHintButton();
  } else {
    slotsTray.classList.add('incorrect');
    playSound('incorrect');
    
    if (currentDifficulty === 'normal') {
      messageText.textContent = "Oops! Try another card. 💡";
    } else {
      messageText.textContent = "Oops! Try arranging the cards again. 💡";
    }
    messageBanner.classList.remove('hidden');
  }
}

// Event Listeners
speakPhraseBtn.addEventListener('click', () => {
  playSound('click');
  const currentLevel = levels[currentLevelIndex];
  speak(currentLevel.statement);
});

if (orderHintBtn) {
  orderHintBtn.addEventListener('click', () => {
    if (isCurrentLevelSolved || orderHintUsedInCurrentLevel || orderHintsLeft <= 0 || currentDifficulty !== 'easy' || !isListenEp33Plus()) return;
    const currentLevel = levels[currentLevelIndex];
    if (!currentLevel || !currentLevel.words || currentLevel.words.length === 0) return;

    const midIdx = Math.floor(currentLevel.words.length / 2);
    const targetMidWord = currentLevel.words[midIdx];

    if (selectedWords[midIdx] !== targetMidWord) {
      const totalAvail = levelChoicesMemo.filter(w => w === targetMidWord).length;
      const placedCount = selectedWords.filter(w => w === targetMidWord).length;
      if (placedCount >= totalAvail) {
        const otherIdx = selectedWords.findIndex((w, idx) => idx !== midIdx && !orderLockedSlots.has(idx) && w === targetMidWord);
        if (otherIdx !== -1) {
          selectedWords[otherIdx] = null;
        }
      }
      selectedWords[midIdx] = targetMidWord;
    }

    orderLockedSlots.add(midIdx);
    orderHintsLeft--;
    orderHintUsedInCurrentLevel = true;
    playSound('click');
    speak(targetMidWord);
    updateOrderHintButton();
    updateGameFlow();
  });
}

listenReplayBtn.addEventListener('click', () => {
  playSound('click');
  const currentLevel = levels[getActiveLevelIndex()];
  if (isListenEp33Plus()) {
    speakWordThenSentence(currentLevel.targetWord, currentLevel.statement);
  } else {
    speak(currentLevel.targetWord);
  }
});


// Traditional Chinese Explanations (繁體中文釋義) for Phonics Stage (Episode 24 onwards)
const phonicsChineseExplanations = {
  ep24: {
    train: "火車 / 列車",
    noise: "聲響 / 聲音",
    tracks: "軌道 / 鐵軌",
    wheels: "車輪 / 輪子",
    ride: "搭乘 / 乘坐",
    steam: "蒸汽 / 水蒸氣",
    lorry: "大卡車 / 貨車",
    truck: "拖吊車 / 卡車",
    bus: "公車 / 巴士",
    hills: "山丘 / 丘陵",
    behind: "在後面 / 背後",
    mud: "泥巴 / 泥濘",
    strong: "強壯的 / 有力的",
    power: "動力 / 力量",
    pull: "拉動 / 拖拉"
  },
  ep25: {
    breakfast: "早餐 / 早點",
    bicycle: "腳踏車 / 自行車",
    tricycle: "三輪車 / 幼童三輪車",
    tandem: "雙人腳踏車 / 協力車",
    front: "前面 / 前方",
    back: "後面 / 後方",
    seats: "座位 / 坐墊",
    gentle: "平緩的 / 輕柔舒適的",
    uphill: "上坡 / 往上爬坡",
    steep: "陡峭的 / 很斜難爬的",
    top: "山頂 / 最高處",
    friends: "朋友 / 好夥伴",
    downhill: "下坡 / 順坡滑下",
    honk: "按喇叭 / 鳴響喇叭",
    pedal: "踩踏板 / 腳踏板"
  },
  ep26: {
    skates: "溜冰鞋 / 冰刀鞋",
    rink: "溜冰場 / 滑冰場",
    glide: "滑行 / 順暢滑動",
    fall: "跌倒 / 摔倒",
    lesson: "課程 / 練習課",
    family: "家人 / 家庭",
    first: "首先 / 第一步",
    hire: "租借 / 借用",
    teach: "教導 / 指導",
    easy: "容易的 / 簡單輕鬆的",
    watch: "注視 / 觀看",
    bump: "碰撞 / 撞到",
    teacher: "老師 / 教練",
    beautiful: "美麗的 / 優美的",
    fantastic: "極棒的 / 太精彩了"
  },
  ep27: {
    dentist: "牙醫 / 牙科醫生",
    clean: "乾淨的 / 清潔整齊的",
    healthy: "健康的 / 強健完好的",
    visit: "拜訪 / 看診檢查",
    magazine: "雜誌 / 圖文期刊",
    open: "張開 / 打開",
    wide: "寬寬地 / 大大張開",
    mirror: "鏡子 / 牙科小口鏡",
    sweets: "糖果 / 甜食點心",
    mouth: "嘴巴 / 口部",
    pink: "粉紅色的 / 粉紅色",
    drink: "飲料 / 漱口液",
    spit: "吐出 / 吐水",
    plastic: "塑膠的 / 塑膠製玩具",
    turn: "輪流 / 輪到下一位"
  },
  ep28: {
    treehouse: "樹屋 / 樹上木屋",
    castle: "城堡 / 堡壘",
    den: "秘密基地 / 遊戲小屋",
    build: "建造 / 搭建",
    king: "國王 / 君王",
    tea: "茶會 / 茶水",
    noisy: "熱鬧吵雜的 / 大聲喧鬧的",
    spoil: "破壞 / 弄糟",
    dress: "洋裝 / 洋裝裙",
    pretty: "漂亮的 / 好看的",
    string: "細繩 / 線繩",
    tight: "緊繃的 / 拉緊的",
    talk: "談話 / 說話通話",
    fair: "公平的 / 合理公正的",
    puddle: "水坑 / 泥巴水窪"
  },
  ep29: {
    lion: "獅子 / 萬獸之王",
    roar: "吼叫 / 大聲吼叫",
    head: "頭部 / 腦袋",
    slice: "薄片 / 切片一塊",
    cherries: "櫻桃 / 甜櫻桃",
    visitor: "訪客 / 參觀客人",
    golden: "金黃色的 / 金色的",
    trousers: "長褲 / 褲子",
    jumper: "毛衣 / 針織衫",
    shirt: "襯衫 / 襯衣",
    fairy: "小仙女 / 精靈仙子",
    queen: "女王 / 王后",
    goodbye: "再見 / 道別告辭",
    tomorrow: "明天 / 明日",
    boots: "靴子 / 雨靴"
  },
  ep30: {
    school: "學校 / 校園",
    trip: "旅行 / 短途郊遊",
    children: "孩子們 / 兒童學童",
    hungry: "飢餓的 / 肚子餓的",
    apple: "蘋果 / 鮮甜蘋果",
    swap: "交換 / 互相替換",
    mountain: "高山 / 群山山脈",
    speak: "說話 / 開口說話",
    loudly: "大聲地 / 響亮地",
    echo: "回音 / 回聲反響",
    hear: "聽見 / 聽到聲音",
    picnic: "野餐 / 戶外野餐",
    bread: "麵包 / 麵包片",
    lucky: "幸運的 / 好運氣的",
    quickly: "飛快地 / 迅速快速地"
  },
  ep31: {
    rabbit: "兔子 / 小白兔",
    stairs: "樓梯 / 階梯",
    scared: "害怕的 / 膽小受驚的",
    downstairs: "往樓下 / 在樓下",
    drive: "開車 / 駕駛行車",
    excited: "興奮的 / 雀躍期待的",
    carrot: "胡蘿蔔 / 紅蘿蔔",
    burrow: "兔穴 / 兔子地洞家園",
    tunnels: "地道 / 地底隧道",
    bedroom: "臥室 / 寢室臥房",
    window: "窗戶 / 採光窗",
    nose: "鼻子 / 小鼻頭",
    eat: "吃 / 品嚐進食",
    delicious: "美味的 / 可口好吃的",
    favorite: "最喜愛的 / 最喜歡的"
  },
  ep32: {
    countryside: "鄉村 / 郊外鄉間",
    nature: "大自然 / 自然生態",
    trail: "步道 / 林間小徑",
    start: "起點 / 開始出發",
    sign: "標誌 / 指示看板",
    forget: "忘記 / 遺漏落下",
    car: "汽車 / 家用車",
    interesting: "有趣的 / 引人入勝的",
    follow: "跟隨 / 順著前行",
    quiet: "安靜的 / 輕聲無聲的",
    binoculars: "雙筒望遠鏡 / 望遠鏡",
    disgusting: "令人討厭的 / 噁心的",
    collect: "收集 / 採集運送",
    salad: "沙拉 / 蔬菜沙拉",
    umbrella: "雨傘 / 遮雨傘"
  },
  ep33: {
    playgroup: "遊戲班 / 幼兒遊戲組",
    pal: "筆友 / 好夥伴",
    france: "法國 / 法蘭西",
    donkey: "驢子 / 小驢",
    zebra: "斑馬 / 斑馬先生",
    address: "住址 / 信件地址",
    french: "法語 / 法國的",
    expert: "專家 / 行家高手",
    mean: "意思是 / 表示意味著",
    princess: "公主 / 王國公主",
    phone: "電話 / 電話機",
    number: "號碼 / 數字號碼",
    words: "單字 / 話語字詞",
    understand: "理解 / 聽懂明白",
    show: "展示 / 表現給人看"
  },
  ep34: {
    voice: "聲音 / 嗓音說話聲",
    tidying: "整理 / 收拾打掃",
    attic: "閣樓 / 頂樓儲藏室",
    keep: "保留 / 保存留著",
    help: "幫忙 / 協助幫助",
    ladder: "梯子 / 木梯階梯",
    full: "滿滿的 / 裝滿塞滿的",
    box: "箱子 / 盒子紙箱",
    bottle: "瓶子 / 玻璃瓶",
    need: "需要 / 必須留著",
    decide: "決定 / 挑選做決定",
    case: "箱盒 / 手提盒外箱",
    record: "唱片 / 黑膠唱片",
    dancing: "跳舞 / 隨音樂起舞",
    dog: "小狗 / 狗狗犬隻"
  },
  ep35: {
    sheep: "綿羊 / 小綿羊",
    win: "獲勝 / 贏得比賽",
    again: "再一次 / 又再次",
    cheat: "作弊 / 耍賴不守規矩",
    spaghetti: "義大利麵 / 長條麵",
    miss: "想念 / 思念懷念",
    call: "打電話 / 電話通話",
    sorry: "對不起 / 抱歉賠不是",
    playground: "遊樂場 / 兒童遊戲區",
    pony: "小馬 / 矮種小馬",
    seesaw: "蹺蹺板 / 翹翹板",
    golf: "高爾夫球 / 迷你高爾夫",
    elephant: "大象 / 小象",
    count: "數數 / 計算數字",
    together: "一起 / 共同結伴"
  }
};

// Traditional Chinese Translated Sentences for Order Stage (Episode 33 onwards)
const orderChineseSentences = {
  ep33: {
    playgroup: "孩子們開心地聚在遊戲班裡。",
    pal: "寫一封親切的信給筆友。",
    france: "她友善的筆友住在法國。",
    donkey: "她的新朋友是小驢黛芬。",
    zebra: "斑馬先生在早上送來信件。",
    address: "信上寫著佩佩家的住址。",
    french: "黛芬用法語寫了這封信。",
    expert: "豬爸爸覺得自己是語言專家。",
    mean: "這些親切的法語單字是什麼意思呢？",
    princess: "黛芬喜歡扮成仙女公主玩遊戲。",
    phone: "豬媽媽打電話給黛芬。",
    number: "信上寫著黛芬的電話號碼。",
    words: "佩佩正在練習學習新的法語單字。",
    understand: "很快地，兩個好朋友彼此聽懂了。",
    show: "黛芬想要展示她最喜歡的遊戲。"
  },
  ep34: {
    voice: "佩佩聽到樓上傳來奶奶開心的聲音。",
    tidying: "奶奶和爺爺正在整理收拾。",
    attic: "閣樓裡一間溫馨舒適的房間。",
    keep: "爺爺奶奶把古老的寶物都保存在這裡。",
    help: "孩子們來到樓上幫忙。",
    ladder: "奶奶拉下一架木梯。",
    full: "溫馨的閣樓裝得滿滿的。",
    box: "爺爺打開一個大紙箱。",
    bottle: "瓶子裡面有一艘小帆船。",
    need: "爺爺說我全部都需要留著。",
    decide: "孩子們幫忙決定要留下哪些東西。",
    case: "爺爺打開這個古老的音樂提箱。",
    record: "正在播放一張經典的圓形音樂唱片。",
    dancing: "大家隨著歡樂的音樂跳起舞來。",
    dog: "這首有趣的歌裡有一隻汪汪叫的小狗。"
  },
  ep35: {
    sheep: "佩佩和小羊蘇西一起玩紙牌。",
    win: "蘇西贏得遊戲時開心地歡呼。",
    again: "蘇西又再一次贏了紙牌遊戲。",
    cheat: "朋友玩遊戲時絕對不可以作弊。",
    spaghetti: "豬爸爸煮了美味又熱騰騰的義大利麵。",
    miss: "佩佩開始想念她的好朋友了。",
    call: "媽媽幫忙打一通電話。",
    sorry: "好朋友懂得說對不起。",
    playground: "所有的孩子都在遊樂場玩耍。",
    pony: "小馬佩德羅正坐著旋轉木馬轉盤。",
    seesaw: "喬治正在玩木頭蹺蹺板。",
    golf: "佩佩自己一個人在玩迷你高爾夫球。",
    elephant: "小象艾蜜莉來到公園了。",
    count: "媽媽開始數到三。",
    together: "最要好的朋友最喜歡開心地一起玩。"
  }
};

function showPhonicsSuccessPrompt(currentLevel) {
  const targetLower = (currentLevel.targetWord || '').toLowerCase().trim();
  const epDict = phonicsChineseExplanations[currentEpisodeKey];
  const zhExplanation = epDict ? epDict[targetLower] : null;

  if (zhExplanation) {
    if (phonicsMessageText) {
      phonicsMessageText.innerHTML = `
        <div class="phonics-zh-dialogue" style="display: inline-flex; align-items: center; gap: 8px; flex-wrap: wrap; justify-content: center; max-width: 95%; margin: 0 auto;">
          <span class="phonics-zh-tag" style="background: #e8f5e9; color: #2e7d32; border: 1.5px solid #a5d6a7; border-radius: 6px; padding: 2px 8px; font-size: 13px; font-weight: 800; letter-spacing: 0.5px;">繁體中文釋義</span>
          <span class="phonics-zh-word" style="font-size: 18px; font-weight: 800; color: #1b5e20;">${zhExplanation}</span>
        </div>
      `;
    }
    if (phonicsMessageBanner) phonicsMessageBanner.classList.remove('hidden');

    // Pronounce English target word only (no Chinese sound)
    setTimeout(() => {
      speak(targetLower);
    }, 300);
  } else {
    // Default celebration message for other episodes
    if (phonicsMessageText) phonicsMessageText.textContent = "Awesome phonics skill! Both letters are correct! 🌟";
    if (phonicsMessageBanner) phonicsMessageBanner.classList.remove('hidden');
    setTimeout(() => {
      speak(targetLower);
    }, 300);
  }
}

// Render Phonics Stage
function renderPhonicsStage() {
  if (!levels || !levels[currentLevelIndex]) return;
  const currentLevel = levels[currentLevelIndex];
  if (phonicsMessageBanner) phonicsMessageBanner.classList.add('hidden');
  if (phonicsNextLevelBtn) phonicsNextLevelBtn.classList.add('hidden');
  if (phonicsConfirmBtn) phonicsConfirmBtn.classList.add('hidden');
  
  if (phonicsPicImg) {
    phonicsPicImg.src = currentLevel.image;
    phonicsPicImg.alt = `Illustration for: ${currentLevel.targetWord}`;
  }
  
  const info = getPhonicsInfo(currentLevel.targetWord);
  const isV2 = (info && info.version === 2);
  updatePhonicsAttemptsBadge(isV2);
  updatePhonicsHintButton(isV2, false);

  if (isV2) {
    renderPhonicsV2(currentLevel, info);
  } else {
    renderPhonicsV1(currentLevel, info);
  }
}

function renderPhonicsV1(currentLevel, info) {
  if (phonicsConfirmBtn) phonicsConfirmBtn.classList.add('hidden');
  if (phonicsOptionGrid) {
    phonicsOptionGrid.classList.remove('v2-grid');
    phonicsOptionGrid.innerHTML = '';
  }

  if (phonicsWordDisplay) {
    phonicsWordDisplay.style.fontSize = "26px";
    phonicsWordDisplay.style.fontWeight = "800";
    phonicsWordDisplay.style.letterSpacing = "6px";
    phonicsWordDisplay.style.color = "#263238";
    phonicsWordDisplay.innerHTML = info.display;
  }
  
  const choices = shuffle([info.target, ...info.distractors]);
  if (phonicsOptionGrid) {
    choices.forEach(optionText => {
      const card = document.createElement('button');
      card.className = 'match-word-card';
      card.textContent = optionText.toLowerCase();
      
      card.addEventListener('click', () => {
        if (isCurrentLevelSolved) return;
        playSound('click');
        
        if (optionText.toLowerCase() === info.target.toLowerCase()) {
          isCurrentLevelSolved = true;
          card.classList.add('correct');
          score += 10;
          if (scoreValue) scoreValue.textContent = score;
          playSound('correct');
          startConfetti();
          
          if (phonicsWordDisplay) phonicsWordDisplay.innerHTML = currentLevel.targetWord.toLowerCase();
          
          if (phonicsNextLevelBtn) phonicsNextLevelBtn.classList.remove('hidden');
          showPhonicsSuccessPrompt(currentLevel);
        } else {
          card.classList.add('wrong');
          playSound('incorrect');
          if (phonicsMessageText) phonicsMessageText.textContent = "Oops! Try another sound. 💡";
          if (phonicsMessageBanner) phonicsMessageBanner.classList.remove('hidden');
          setTimeout(() => {
            card.classList.remove('wrong');
          }, 600);
        }
      });
      
      phonicsOptionGrid.appendChild(card);
    });
  }
}

function renderPhonicsV2(currentLevel, info) {
  if (phonicsNextLevelBtn) phonicsNextLevelBtn.classList.add('hidden');
  if (phonicsConfirmBtn) {
    phonicsConfirmBtn.classList.remove('hidden');
    phonicsConfirmBtn.textContent = 'Confirm ✓';
  }

  const hintEl = document.getElementById('phonicsHintText');
  if (hintEl) hintEl.style.display = 'none';

  if (phonicsOptionGrid) {
    phonicsOptionGrid.classList.add('v2-grid');
    phonicsOptionGrid.innerHTML = '';
  }

  if (phonicsWordDisplay) {
    phonicsWordDisplay.style.fontSize = "28px";
    phonicsWordDisplay.style.fontWeight = "800";
    phonicsWordDisplay.style.letterSpacing = "6px";
    phonicsWordDisplay.style.color = "#263238";
    phonicsWordDisplay.innerHTML = info.displayTemplate;
  }

  const slot0 = phonicsWordDisplay ? phonicsWordDisplay.querySelector('[data-slot="0"]') : null;
  const slot1 = phonicsWordDisplay ? phonicsWordDisplay.querySelector('[data-slot="1"]') : null;

  function updateSlotVisual(slotEl, state, text) {
    if (!slotEl) return;
    if (text !== undefined) slotEl.textContent = text;

    if (state === 'empty') {
      slotEl.className = 'phonics-blank-slot';
      slotEl.style.cssText = "display: inline-flex !important; justify-content: center !important; align-items: center !important; min-width: 44px !important; height: 48px !important; padding: 0 8px !important; margin: 0 4px !important; border: 3px dashed #ff7043 !important; background: #fff8e1 !important; border-radius: 10px !important; color: #e65100 !important; font-weight: 800 !important; font-size: 28px !important; vertical-align: middle !important; cursor: pointer !important; box-shadow: 0 3px 0 #ffe082 !important;";
    } else if (state === 'filled') {
      slotEl.className = 'phonics-blank-slot filled';
      slotEl.style.cssText = "display: inline-flex !important; justify-content: center !important; align-items: center !important; min-width: 44px !important; height: 48px !important; padding: 0 8px !important; margin: 0 4px !important; border: 3px solid #2196f3 !important; background: #e3f2fd !important; border-radius: 10px !important; color: #1565c0 !important; font-weight: 800 !important; font-size: 28px !important; vertical-align: middle !important; cursor: pointer !important; box-shadow: 0 4px 0 #90caf9 !important;";
    } else if (state === 'wrong') {
      slotEl.className = 'phonics-blank-slot wrong';
      slotEl.style.cssText = "display: inline-flex !important; justify-content: center !important; align-items: center !important; min-width: 44px !important; height: 48px !important; padding: 0 8px !important; margin: 0 4px !important; border: 3px solid #e53935 !important; background: #ffebee !important; border-radius: 10px !important; color: #c62828 !important; font-weight: 800 !important; font-size: 28px !important; vertical-align: middle !important; cursor: pointer !important; box-shadow: 0 4px 0 #ef9a9a !important; animation: shake 0.4s ease-in-out !important;";
    } else if (state === 'correct') {
      slotEl.className = 'phonics-blank-slot correct';
      slotEl.style.cssText = "display: inline-flex !important; justify-content: center !important; align-items: center !important; min-width: 44px !important; height: 48px !important; padding: 0 8px !important; margin: 0 4px !important; border: 3px solid #4caf50 !important; background: #e8f5e9 !important; border-radius: 10px !important; color: #2e7d32 !important; font-weight: 800 !important; font-size: 28px !important; vertical-align: middle !important; box-shadow: 0 4px 0 #a5d6a7 !important;";
    }
  }

  // Initialize both slots with prominent empty style
  updateSlotVisual(slot0, 'empty', '_');
  updateSlotVisual(slot1, 'empty', '_');

  const selectedLetters = [null, null];
  const selectedCards = [null, null];
  const distractorCards = [];
  let hintUsedInCurrentLevel = false;

  // Helper to clear a slot
  function clearSlot(idx) {
    if (selectedCards[idx]) {
      selectedCards[idx].classList.remove('selected', 'wrong');
      selectedCards[idx] = null;
    }
    selectedLetters[idx] = null;
    const targetSlot = (idx === 0) ? slot0 : slot1;
    updateSlotVisual(targetSlot, 'empty', '_');

    if (hintEl && !selectedLetters[0] && !selectedLetters[1]) {
      hintEl.style.display = 'none';
    }
  }

  // Tapping slots in the word directly clears them
  if (slot0) slot0.onclick = () => { if (!isCurrentLevelSolved && selectedLetters[0]) { clearSlot(0); playSound('click'); } };
  if (slot1) slot1.onclick = () => { if (!isCurrentLevelSolved && selectedLetters[1]) { clearSlot(1); playSound('click'); } };

  const targetLetters = info.targets;
  const choiceItems = shuffle([
    ...targetLetters.map(l => ({ letter: l.toLowerCase(), isDistractor: false })),
    ...info.distractors.map(l => ({ letter: l.toLowerCase(), isDistractor: true }))
  ]);

  choiceItems.forEach(item => {
    const card = document.createElement('button');
    card.className = 'match-word-card';
    const optLower = item.letter;
    card.textContent = optLower;
    if (item.isDistractor) {
      distractorCards.push(card);
    }

    card.addEventListener('click', () => {
      if (isCurrentLevelSolved || card.disabled || card.classList.contains('hint-eliminated')) return;
      playSound('click');

      // If clicked card is already chosen in slot 0, deselect it
      if (selectedCards[0] === card) {
        clearSlot(0);
        return;
      }
      // If clicked card is already chosen in slot 1, deselect it
      if (selectedCards[1] === card) {
        clearSlot(1);
        return;
      }

      // Assign to first empty slot
      if (selectedLetters[0] === null) {
        selectedLetters[0] = optLower;
        selectedCards[0] = card;
        card.classList.add('selected');
        updateSlotVisual(slot0, 'filled', optLower);
      } else if (selectedLetters[1] === null) {
        selectedLetters[1] = optLower;
        selectedCards[1] = card;
        card.classList.add('selected');
        updateSlotVisual(slot1, 'filled', optLower);
      } else {
        // Both full: if slot 0 is marked wrong and slot 1 is not wrong, replace slot 0; otherwise replace slot 1
        const replaceIdx = (slot0 && slot0.classList.contains('wrong') && (!slot1 || !slot1.classList.contains('wrong'))) ? 0 : 1;
        clearSlot(replaceIdx);
        selectedLetters[replaceIdx] = optLower;
        selectedCards[replaceIdx] = card;
        card.classList.add('selected');
        updateSlotVisual(replaceIdx === 0 ? slot0 : slot1, 'filled', optLower);
      }
    });

    phonicsOptionGrid.appendChild(card);
  });

  // Top Hint button handler (Episode 26+: 3 hints per episode, eliminates 2 distractor letters)
  if (phonicsHintBtn) {
    phonicsHintBtn.onclick = () => {
      if (isCurrentLevelSolved || hintUsedInCurrentLevel || phonicsHintsLeft <= 0 || !isPhonicsEp26Plus()) return;
      playSound('click');
      phonicsHintsLeft--;
      hintUsedInCurrentLevel = true;
      updatePhonicsHintButton(true, true);

      // Clear any slot that currently holds one of the eliminated distractor cards
      if (selectedCards[0] && distractorCards.includes(selectedCards[0])) {
        clearSlot(0);
      }
      if (selectedCards[1] && distractorCards.includes(selectedCards[1])) {
        clearSlot(1);
      }

      // Eliminate the 2 distractor letter cards (become gray & unclickable)
      distractorCards.forEach(dCard => {
        dCard.disabled = true;
        dCard.classList.remove('selected', 'wrong');
        dCard.classList.add('hint-eliminated');
        dCard.style.cssText = "background: #e0e0e0 !important; color: #9e9e9e !important; border-color: #bdbdbd !important; box-shadow: none !important; opacity: 0.45 !important; cursor: not-allowed !important; pointer-events: none !important; text-decoration: line-through !important; transform: none !important;";
      });

      if (phonicsMessageText) {
        phonicsMessageText.textContent = `💡 Hint used! 2 letters eliminated (${phonicsHintsLeft} hint${phonicsHintsLeft === 1 ? '' : 's'} left).`;
      }
      if (phonicsMessageBanner) phonicsMessageBanner.classList.remove('hidden');
    };
  }

  // Confirm button validation handler
  if (phonicsConfirmBtn) {
    phonicsConfirmBtn.onclick = () => {
      if (isCurrentLevelSolved) return;
      playSound('click');

      if (!selectedLetters[0] || !selectedLetters[1]) {
        if (phonicsMessageText) phonicsMessageText.textContent = "Please choose 2 letters first! 💡";
        if (phonicsMessageBanner) phonicsMessageBanner.classList.remove('hidden');
        return;
      }

      const target0 = targetLetters[0].toLowerCase();
      const target1 = targetLetters[1].toLowerCase();
      const is0Right = (selectedLetters[0] === target0);
      const is1Right = (selectedLetters[1] === target1);
      const isCorrect = (is0Right && is1Right);

      if (isCorrect) {
        isCurrentLevelSolved = true;
        score += 10;
        if (scoreValue) scoreValue.textContent = score;
        playSound('correct');
        startConfetti();

        if (selectedCards[0]) selectedCards[0].classList.add('correct');
        if (selectedCards[1]) selectedCards[1].classList.add('correct');
        updateSlotVisual(slot0, 'correct');
        updateSlotVisual(slot1, 'correct');
        updatePhonicsHintButton(true, true);

        if (hintEl) hintEl.style.display = 'none';

        // Reveal word in all lowercase
        if (phonicsWordDisplay) phonicsWordDisplay.innerHTML = currentLevel.targetWord.toLowerCase();

        if (phonicsConfirmBtn) phonicsConfirmBtn.classList.add('hidden');
        if (phonicsNextLevelBtn) phonicsNextLevelBtn.classList.remove('hidden');
        showPhonicsSuccessPrompt(currentLevel);
      } else {
        playSound('incorrect');

        phonicsAttemptsLeft--;
        updatePhonicsAttemptsBadge(true);

        if (isPhonicsEp26Plus() && (is0Right || is1Right)) {
          // Partial correct feedback (Episode 26+): 1 letter is right, the other is not
          const rightLetter = is0Right ? selectedLetters[0] : selectedLetters[1];
          if (is0Right) {
            updateSlotVisual(slot0, 'correct');
            updateSlotVisual(slot1, 'wrong');
            if (selectedCards[1]) selectedCards[1].classList.add('wrong');
          } else {
            updateSlotVisual(slot0, 'wrong');
            updateSlotVisual(slot1, 'correct');
            if (selectedCards[0]) selectedCards[0].classList.add('wrong');
          }

          if (hintEl) {
            hintEl.textContent = "👆 Tap the red letter above (or card below) to change it!";
            hintEl.style.display = "block";
          }

          if (phonicsMessageText) {
            phonicsMessageText.textContent = `letter ${rightLetter} is correct! 😊`;
          }
          if (phonicsMessageBanner) phonicsMessageBanner.classList.remove('hidden');
        } else {
          if (selectedCards[0]) selectedCards[0].classList.add('wrong');
          if (selectedCards[1]) selectedCards[1].classList.add('wrong');

          // PERSISTENT HIGHLIGHT: Keep slot0 and slot1 marked in red so the user can clearly see and tap to clear!
          updateSlotVisual(slot0, 'wrong');
          updateSlotVisual(slot1, 'wrong');

          if (hintEl) {
            hintEl.textContent = "👆 Tap the red letters above (or cards below) to clear them!";
            hintEl.style.display = "block";
          }

          if (phonicsMessageText) phonicsMessageText.textContent = `Not quite right! Tap the red letters to clear them. (${phonicsAttemptsLeft} attempts left) 💡`;
          if (phonicsMessageBanner) phonicsMessageBanner.classList.remove('hidden');
        }

        setTimeout(() => {
          if (selectedCards[0]) selectedCards[0].classList.remove('wrong');
          if (selectedCards[1]) selectedCards[1].classList.remove('wrong');
        }, 700);

        if (phonicsAttemptsLeft <= 0) {
          setTimeout(() => {
            alert(`Oh no! You've used all ${getMaxPhonicsErrors()} attempts. Restarting Episode Phonics challenge! 💪`);
            phonicsAttemptsLeft = getMaxPhonicsErrors();
            phonicsHintsLeft = getMaxPhonicsHints();
            currentLevelIndex = 0;
            initLevel();
          }, 400);
        }
      }
    };
  }
}

let isNavigatingNextLevel = false;

function handleNextLevel() {
  if (isNavigatingNextLevel) return;
  isNavigatingNextLevel = true;
  setTimeout(() => { isNavigatingNextLevel = false; }, 400);

  cancelChainedSpeech();
  playSound('click');
  currentLevelIndex++;
  
  if (currentLevelIndex < levels.length) {
    initLevel();
  } else {
    // Completed all levels! Show Victory Modal
    if (progressFill) progressFill.style.width = '100%';
    playSound('victory');
    startConfetti();
    if (victoryModal) victoryModal.classList.remove('hidden');
  }
}

nextLevelBtn.addEventListener('click', handleNextLevel);
listenNextLevelBtn.addEventListener('click', handleNextLevel);

if (phonicsReplayBtn) {
  phonicsReplayBtn.addEventListener('click', () => {
    playSound('click');
    const currentLevel = levels[currentLevelIndex];
    speak(currentLevel.targetWord);
  });
}

if (phonicsNextLevelBtn) {
  phonicsNextLevelBtn.addEventListener('click', handleNextLevel);
}

if (matchNextLevelBtn) {
  matchNextLevelBtn.addEventListener('click', handleNextLevel);
}

if (matchRestartBtn) {
  matchRestartBtn.addEventListener('click', () => {
    playSound('click');
    matchMistakeCount = 0;
    if (matchFailModal) matchFailModal.classList.add('hidden');
    currentLevelIndex = 0;
    score = 0;
    scoreValue.textContent = score;
    initLevel();
  });
}

// Sound Volume Mute Control
soundToggle.addEventListener('click', () => {
  soundMuted = !soundMuted;
  if (soundMuted) {
    soundOnIcon.classList.add('hidden');
    soundOffIcon.classList.remove('hidden');
    cancelChainedSpeech();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } else {
    soundOnIcon.classList.remove('hidden');
    soundOffIcon.classList.add('hidden');
    playSound('click');
  }
});


// Global Episode Card Click Handler for Main Menu
function onEpisodeCardClick(epKey) {
  if (typeof playSound === 'function') playSound('click');
  if (typeof episodeData !== 'undefined' && episodeData[epKey]) {
    selectEpisode(epKey);
    if (typeof episodeScreen !== 'undefined' && episodeScreen) episodeScreen.classList.add('hidden');
    if (typeof startScreen !== 'undefined' && startScreen) startScreen.classList.remove('hidden');
  }
}
window.onEpisodeCardClick = onEpisodeCardClick;

// Landing Page & Level Selector Transitions (Bulletproof Dynamic Handler)
const allEpisodeCards = document.querySelectorAll('.episode-card');
allEpisodeCards.forEach((card, index) => {
  card.addEventListener('click', (e) => {
    e.preventDefault();
    playSound('click');
    const epNum = index + 1;
    const epKey = `ep${epNum}`;
    if (episodeData[epKey]) {
      selectEpisode(epKey);
      if (episodeScreen) episodeScreen.classList.add('hidden');
      if (startScreen) startScreen.classList.remove('hidden');
    }
  });
});

backToEpisodesBtn.addEventListener('click', () => {
  playSound('click');
  startScreen.classList.add('hidden');
  episodeScreen.classList.remove('hidden');
});

// Navigation Back to Menu Click Bindings
menuBtn.addEventListener('click', () => {
  playSound('click');
  gameContainer.classList.add('hidden');
  startScreen.classList.remove('hidden');
  renderLevelGrid();
  cancelChainedSpeech();
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
});

victoryMenuBtn.addEventListener('click', () => {
  playSound('click');
  victoryModal.classList.add('hidden');
  gameContainer.classList.add('hidden');
  episodeScreen.classList.remove('hidden');
});

// Reset Game
function resetGame() {
  matchMistakeCount = 0;
  phonicsAttemptsLeft = getMaxPhonicsErrors();
  phonicsHintsLeft = getMaxPhonicsHints();
  orderHintsLeft = MAX_ORDER_HINTS;
  currentLevelIndex = 0;
  score = 0;
  if (currentDifficulty === 'listen' && isListenEp33Plus()) {
    buildListenOrder();
  }
  victoryModal.classList.add('hidden');
  initLevel();
  
  startScreen.classList.add('hidden');
  gameContainer.classList.remove('hidden');
}

playAgainBtn.addEventListener('click', () => {
  playSound('click');
  resetGame();
});

// Difficulty Tab Switcher (Bulletproof Inline DOM Highlighting)
function setDifficulty(diff) {
  currentDifficulty = diff;
  if (diff === 'listen' && isListenEp33Plus()) {
    buildListenOrder();
  }
  renderLevelGrid();
  
  const stageStyles = {
    easy: { bg: "#e8f8f5", border: "#2ecc71", color: "#27ae60", shadow: "0 4px 0 #2ecc71" },
    listen: { bg: "#ebf5fb", border: "#3498db", color: "#2980b9", shadow: "0 4px 0 #3498db" },
    match: { bg: "#f3e5f5", border: "#ab47bc", color: "#7b1fa2", shadow: "0 4px 0 #ab47bc" },
    phonics: { bg: "#fbe9e7", border: "#ff7043", color: "#d84315", shadow: "0 4px 0 #ff7043" },
    normal: { bg: "#fef9e7", border: "#f1c40f", color: "#d4ac0d", shadow: "0 4px 0 #f1c40f" }
  };
  
  const tabs = document.querySelectorAll('.diff-tab');
  tabs.forEach(t => {
    const tabDiff = t.dataset.diff || t.getAttribute('data-diff') || (t.id ? t.id.replace('diff', '').toLowerCase() : '');
    if (tabDiff === diff) {
      t.classList.add('active');
      const style = stageStyles[diff] || stageStyles.easy;
      t.style.background = style.bg;
      t.style.borderColor = style.border;
      t.style.color = style.color;
      t.style.boxShadow = style.shadow;
    } else {
      t.classList.remove('active');
      t.style.background = "#ffffff";
      t.style.borderColor = "#e8ded4";
      t.style.color = "#555555";
      t.style.boxShadow = "none";
    }
  });

  if (gameContainer && !gameContainer.classList.contains('hidden')) {
    initLevel();
  }
}

function initDifficultySelector() {
  const tabs = document.querySelectorAll('.diff-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      playSound('click');
      const diff = tab.dataset.diff || tab.getAttribute('data-diff');
      setDifficulty(diff);
      
      // Auto launch game for selected difficulty stage immediately!
      if (startScreen) startScreen.classList.add('hidden');
      if (gameContainer) gameContainer.classList.remove('hidden');
      try {
        initLevel();
      } catch (err) {
        console.error("Error in initLevel from tab:", err);
      }
    });
  });
}

// Bootstrap game initialization
window.addEventListener('load', () => {
  initDifficultySelector();
  scoreValue.textContent = score;
});

// Image load error handler
function handleImageError() {
  const currentLevel = levels[currentLevelIndex];
  const imageFallback = document.getElementById('imageFallback');
  const fallbackEmoji = document.getElementById('fallbackEmoji');
  
  vocabImage.classList.add('hidden');
  imageFallback.classList.remove('hidden');
  fallbackEmoji.textContent = currentLevel.emoji;
}


if (nextLevelBtn) {
  nextLevelBtn.addEventListener('click', handleNextLevel);
}
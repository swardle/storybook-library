(() => {
  "use strict";

  /* ========================================================================
     1. Complete 14-Spread Book Data (Cover through Page 26 in exact order)
        With authentic Japanese sound words + animated storytelling prosody beats
     ======================================================================== */
  const SPREADS = [
    {
      label: "Cover",
      img: "images/spread-00-cover.jpg",
      jp: "ふみきり かんかん かーん",
      romaji: "Fumikiri kankan kaan!",
      en: "Fumikiri — kan, kan, kaaan!",
      note: "Papa Bear, Little Bear, Fox, Rabbits, and Giraffes wait at the crossing as the blue express arrives.",
      gate: "down",
      arrow: "left",
      sound: "bellBurst",
      jpBeats: [
        { t: "ふみきり！", rate: 0.96, pitch: 1.18, pause: 140 },
        { t: "かん、かん、かーん！", rate: 0.9, pitch: 1.32, pause: 0 },
      ],
      enBeats: [
        { t: "Foo-mee-kee-ree!", rate: 0.96, pitch: 1.16, pause: 150 },
        { t: "Kahn, kahn, kaaahn!", rate: 0.88, pitch: 1.32, pause: 0 },
      ],
    },
    {
      label: "Pages 2–3",
      img: "images/spread-01-p2-3.jpg",
      jp: "カンカンカン。うぃーん、しゃだんきが おりてきます。でんしゃが くるよ。",
      romaji: "Kankan-kan! Wiiin, shadanki ga orite kimasu. Densha ga kuru yo.",
      en: "Kan, kan, kan! Wiiiin — the crossing gates are coming down. Here comes a train!",
      note: "Stop at the yellow line! Never cross after the alarm starts ringing.",
      gate: "lowering",
      arrow: "left",
      sound: "gatesDown",
      jpBeats: [
        { t: "かん、かん、かん！", rate: 1.12, pitch: 1.34, pause: 160 },
        { t: "うぃーん。", rate: 0.72, pitch: 0.92, pause: 120 },
        { t: "しゃだんきが おりてきます。", rate: 0.94, pitch: 1.06, pause: 180 },
        { t: "でんしゃが くるよ！", rate: 1.04, pitch: 1.28, pause: 0 },
      ],
      enBeats: [
        { t: "Kahn, kahn, kahn!", rate: 1.12, pitch: 1.32, pause: 150 },
        { t: "Weeeeen!", rate: 0.72, pitch: 0.94, pause: 120 },
        { t: "The crossing gates are coming down.", rate: 0.94, pitch: 1.04, pause: 170 },
        { t: "Here comes a train!", rate: 1.08, pitch: 1.28, pause: 0 },
      ],
    },
    {
      label: "Pages 4–5",
      img: "images/spread-02-p4-5.jpg",
      jp: "たたん、たたん、たたん。あおい かいそくれっしゃだ！",
      romaji: "Tatan, tatan, tatan! Aoi kaisoku ressha da!",
      en: "Ta-tan, ta-tan, ta-tan! It's a blue rapid express train!",
      note: "Look in the front cab window—the bird driver waves as the blue commuter train zooms past!",
      gate: "down",
      arrow: "left",
      sound: "rapidExpress",
      jpBeats: [
        { t: "たたん！たたん！たたん！", rate: 1.18, pitch: 1.22, pause: 150 },
        { t: "あおい かいそくれっしゃだ！", rate: 1.02, pitch: 1.3, pause: 0 },
      ],
      enBeats: [
        { t: "Tah-tahn! Tah-tahn! Tah-tahn!", rate: 1.18, pitch: 1.22, pause: 150 },
        { t: "It's a blue rapid express train!", rate: 1.05, pitch: 1.3, pause: 0 },
      ],
    },
    {
      label: "Pages 6–7",
      img: "images/spread-03-p6-7.jpg",
      jp: "うぃーん、うぃーん、しゃだんきが あがります。かん、かん、かん、かん！けいほうが なりだしました。でんしゃが くるよ。",
      romaji: "Wiin, wiin, shadanki ga agarimasu. Kan, kan, kan, kan! Keihou ga naridashimashita. Densha ga kuru yo.",
      en: "Wiin, wiin — the crossing gates go up! Kan, kan, kan, kan! The alarm started ringing again — here comes a train!",
      note: "Fox dashes across just in time, and now the red arrow points right!",
      gate: "raising",
      arrow: "right",
      sound: "gatesUpThenBell",
      jpBeats: [
        { t: "うぃーん、うぃーん。", rate: 0.78, pitch: 1.14, pause: 120 },
        { t: "しゃだんきが あがります。", rate: 0.95, pitch: 1.08, pause: 240 },
        { t: "かん、かん、かん、かん！", rate: 1.16, pitch: 1.36, pause: 140 },
        { t: "けいほうが なりだしました。", rate: 1.02, pitch: 1.16, pause: 140 },
        { t: "でんしゃが くるよ！", rate: 1.08, pitch: 1.3, pause: 0 },
      ],
      enBeats: [
        { t: "Weeen, weeen!", rate: 0.78, pitch: 1.16, pause: 120 },
        { t: "The crossing gates go up!", rate: 0.98, pitch: 1.14, pause: 240 },
        { t: "Kahn, kahn, kahn, kahn!", rate: 1.18, pitch: 1.36, pause: 140 },
        { t: "The alarm started ringing again!", rate: 1.04, pitch: 1.18, pause: 140 },
        { t: "Here comes a train!", rate: 1.08, pitch: 1.3, pause: 0 },
      ],
    },
    {
      label: "Pages 8–9",
      img: "images/spread-04-p8-9.jpg",
      jp: "ととん、ととん、どどん、ととん、ととん、どどん。あかい きゅうこうれっしゃが きたー！",
      romaji: "Toton, toton, dodon, toton, toton, dodon! Akai kyuukou ressha ga kitaa!",
      en: "To-ton, to-ton, do-don! To-ton, to-ton, do-don! Here comes the red express train!",
      note: "Look inside the bright red express cars—bears, rabbits, and friends wave as it zooms from left to right!",
      gate: "down",
      arrow: "right",
      sound: "redExpress",
      jpBeats: [
        { t: "ととん、ととん、", rate: 1.16, pitch: 1.2, pause: 60 },
        { t: "どどん！", rate: 0.92, pitch: 0.86, pause: 100 },
        { t: "ととん、ととん、", rate: 1.16, pitch: 1.2, pause: 60 },
        { t: "どどん！", rate: 0.92, pitch: 0.86, pause: 160 },
        { t: "あかい きゅうこうれっしゃが きたー！", rate: 1.04, pitch: 1.32, pause: 0 },
      ],
      enBeats: [
        { t: "Toh-tohn, toh-tohn,", rate: 1.16, pitch: 1.2, pause: 60 },
        { t: "doh-dohn!", rate: 0.9, pitch: 0.85, pause: 100 },
        { t: "Toh-tohn, toh-tohn,", rate: 1.16, pitch: 1.2, pause: 60 },
        { t: "doh-dohn!", rate: 0.9, pitch: 0.85, pause: 160 },
        { t: "Here comes the red express train!", rate: 1.08, pitch: 1.32, pause: 0 },
      ],
    },
    {
      label: "Pages 10–11",
      img: "images/spread-05-p10-11.jpg",
      jp: "かん、かん、かん、かん！また けいほうが なりだしました。",
      romaji: "Kan, kan, kan, kan! Mata keihou ga naridashimashita.",
      en: "Kan, kan, kan, kan! The alarm started ringing again — and both arrows are flashing!",
      note: "When both left and right arrows glow at once, trains are coming from both directions!",
      gate: "down",
      arrow: "both",
      sound: "bellBurst",
      jpBeats: [
        { t: "かん、かん、かん、かん！", rate: 1.18, pitch: 1.38, pause: 150 },
        { t: "また けいほうが なりだしました！", rate: 1.02, pitch: 1.22, pause: 0 },
      ],
      enBeats: [
        { t: "Kahn, kahn, kahn, kahn!", rate: 1.18, pitch: 1.38, pause: 150 },
        { t: "The alarm started ringing again — and both arrows are flashing!", rate: 1.04, pitch: 1.22, pause: 0 },
      ],
    },
    {
      label: "Pages 12–13",
      img: "images/spread-06-p12-13.jpg",
      jp: "たったーん、たったーん、みどりの かくえきていしゃ。ととん、ととん、ととん、おれんじの つうきんかいそく。すれちがいます、ぼしゅっ！",
      romaji: "Tattaan, tattaan, midori no kakueki teisha. Toton, toton, toton, orenji no tsuukin kaisoku. Surechigaimasu—boshu!",
      en: "Ta-ttaan, ta-ttaan — the green local train! To-ton, to-ton, to-ton — the orange commuter rapid! Passing right by each other — bo-shuu!",
      note: "Hear the wind swoosh as two trains cross paths right in front of Papa and Little Bear!",
      gate: "down",
      arrow: "both",
      sound: "twoTrainsPass",
      jpBeats: [
        { t: "たったーん、たったーん。", rate: 0.88, pitch: 1.06, pause: 110 },
        { t: "みどりの かくえきていしゃ。", rate: 0.94, pitch: 1.14, pause: 160 },
        { t: "ととん、ととん、ととん！", rate: 1.22, pitch: 1.24, pause: 110 },
        { t: "おれんじの つうきんかいそく！", rate: 1.06, pitch: 1.26, pause: 160 },
        { t: "すれちがいます…", rate: 0.94, pitch: 1.12, pause: 120 },
        { t: "ぼしゅっ！", rate: 1.25, pitch: 1.38, pause: 0 },
      ],
      enBeats: [
        { t: "Tah-taaahn, tah-taaahn.", rate: 0.86, pitch: 1.04, pause: 110 },
        { t: "The green local train!", rate: 0.96, pitch: 1.14, pause: 160 },
        { t: "Toh-tohn, toh-tohn, toh-tohn!", rate: 1.22, pitch: 1.24, pause: 110 },
        { t: "The orange commuter rapid!", rate: 1.08, pitch: 1.26, pause: 160 },
        { t: "Passing right by each other —", rate: 0.96, pitch: 1.12, pause: 110 },
        { t: "boh-shooo!", rate: 1.24, pitch: 1.38, pause: 0 },
      ],
    },
    {
      label: "Pages 14–15",
      img: "images/spread-07-p14-15.jpg",
      jp: "うぃーいーん、しゃだんきが あがりました。どうぶつや くるまが ふみきりを わたります。",
      romaji: "Wiiiin, shadanki ga agarimashita. Doubutsu ya kuruma ga fumikiri wo watarimasu.",
      en: "Wiii-iiin — the crossing gates are up! Animals and cars cross the fumikiri!",
      note: "Spot the elephant on a scooter, the panda on a bike, and the rainbow kindergarten bus!",
      gate: "up",
      arrow: "none",
      sound: "vehiclesCross",
      jpBeats: [
        { t: "うぃーいーん！", rate: 0.72, pitch: 1.18, pause: 140 },
        { t: "しゃだんきが あがりました。", rate: 0.96, pitch: 1.16, pause: 160 },
        { t: "どうぶつや くるまが ふみきりを わたります。", rate: 1.0, pitch: 1.22, pause: 0 },
      ],
      enBeats: [
        { t: "Weeee-eeeen!", rate: 0.72, pitch: 1.2, pause: 140 },
        { t: "The crossing gates are up!", rate: 1.02, pitch: 1.2, pause: 160 },
        { t: "Animals and cars cross the foo-mee-kee-ree!", rate: 1.02, pitch: 1.22, pause: 0 },
      ],
    },
    {
      label: "Pages 16–17",
      img: "images/spread-08-p16-17.jpg",
      jp: "きゅうかい かんかん、きゅうかんちょう。どんな でんしゃが くるのかな？",
      romaji: "Kyuukai kankan, kyuukanchou. Donna densha ga kuru no kana?",
      en: "Nine times kan-kan, says the myna bird! What kind of train is coming next?",
      note: "A playful Japanese wordplay: kyuukai (nine times) and kyuukanchou (myna bird perched on the signal)!",
      gate: "down",
      arrow: "left",
      sound: "nineBells",
      jpBeats: [
        { t: "きゅうかい かんかん、きゅうかんちょう！", rate: 1.02, pitch: 1.28, pause: 200 },
        { t: "どんな でんしゃが くるのかな？", rate: 0.92, pitch: 1.22, pause: 0 },
      ],
      enBeats: [
        { t: "Nine times kahn-kahn, says the myna bird!", rate: 1.02, pitch: 1.26, pause: 200 },
        { t: "What kind of train is coming next?", rate: 0.94, pitch: 1.24, pause: 0 },
      ],
    },
    {
      label: "Pages 18–19",
      img: "images/spread-09-p18-19.jpg",
      jp: "たったん たたーん、たったん たたーん。ゆっくり、ゆっくり、とっきゅうれっしゃが ふみきり つうか。",
      romaji: "Tattan tataan, tattan tataan. Yukkuri, yukkuri, tokkyuu ressha ga fumikiri tsuuka.",
      en: "Ta-ttan ta-taan, ta-ttan ta-taan. Slowly, slowly, the limited express train glides past the crossing.",
      note: "Can you spot the bear, crocodile, and lion looking out the cozy passenger windows?",
      gate: "down",
      arrow: "left",
      sound: "limitedExpress",
      jpBeats: [
        { t: "たったん たたーん、たったん たたーん。", rate: 0.84, pitch: 0.96, pause: 180 },
        { t: "ゆっくり、ゆっくり、", rate: 0.72, pitch: 0.94, pause: 140 },
        { t: "とっきゅうれっしゃが ふみきり つうか！", rate: 0.94, pitch: 1.16, pause: 0 },
      ],
      enBeats: [
        { t: "Tah-tahn tah-taaahn, tah-tahn tah-taaahn.", rate: 0.84, pitch: 0.96, pause: 180 },
        { t: "Slowly, slowly,", rate: 0.72, pitch: 0.94, pause: 140 },
        { t: "the limited express train glides past the crossing!", rate: 0.96, pitch: 1.16, pause: 0 },
      ],
    },
    {
      label: "Pages 20–21",
      img: "images/spread-10-p20-21.jpg",
      jp: "こんどは しんかんせん！ことん ことんこ、とんこ とんこ。でんしゃ いっぱい みたね。そろそろ おうちに かえろうか。",
      romaji: "Kondo wa Shinkansen! Koton kotonko, tonko tonko. Densha ippai mita ne. Sorosoro ouchi ni kaerou ka.",
      en: "Now it's the Shinkansen! Ko-ton ko-ton-ko, ton-ko ton-ko! We saw so many trains — shall we head home soon?",
      note: "Look up high too: the green Hayabusa and red Komachi bullet trains are coupled together on the viaduct!",
      gate: "down",
      arrow: "right",
      sound: "shinkansen",
      jpBeats: [
        { t: "こんどは しんかんせん！", rate: 1.06, pitch: 1.34, pause: 150 },
        { t: "ことん ことんこ、とんこ とんこ！", rate: 1.24, pitch: 1.24, pause: 220 },
        { t: "でんしゃ いっぱい みたね。", rate: 0.92, pitch: 1.14, pause: 160 },
        { t: "そろそろ おうちに かえろうか。", rate: 0.86, pitch: 1.08, pause: 0 },
      ],
      enBeats: [
        { t: "Now it's the Shinkansen!", rate: 1.06, pitch: 1.34, pause: 150 },
        { t: "Koh-tohn koh-tohn-koh, tohn-koh tohn-koh!", rate: 1.24, pitch: 1.24, pause: 220 },
        { t: "We saw so many trains today!", rate: 0.96, pitch: 1.14, pause: 160 },
        { t: "Shall we head home soon?", rate: 0.88, pitch: 1.1, pause: 0 },
      ],
    },
    {
      label: "Pages 22–23",
      img: "images/spread-11-p22-23.jpg",
      jp: "ばす、しょうぼうしゃ、おーとばい、きっちんかー、ようちえんばす、たくしーも、ふみきりを わたります。",
      romaji: "Basu, shoubousha, ootobai, kicchinkaa, youchien basu, takushii mo, fumikiri wo watarimasu.",
      en: "Bus, fire engine, motorbike, food truck, kindergarten bus, and taxi too — everyone crosses the fumikiri!",
      note: "A joyful parade of every favorite vehicle rolling safely across the open tracks.",
      gate: "up",
      arrow: "none",
      sound: "vehiclesCross",
      jpBeats: [
        { t: "ばす！しょうぼうしゃ！おーとばい！", rate: 1.06, pitch: 1.24, pause: 140 },
        { t: "きっちんかー！ようちえんばす！", rate: 1.06, pitch: 1.28, pause: 140 },
        { t: "たくしーも、ふみきりを わたります！", rate: 0.98, pitch: 1.18, pause: 0 },
      ],
      enBeats: [
        { t: "Bus! Fire engine! Motorbike!", rate: 1.08, pitch: 1.24, pause: 140 },
        { t: "Food truck! Kindergarten bus!", rate: 1.08, pitch: 1.28, pause: 140 },
        { t: "And taxi too — everyone crosses the foo-mee-kee-ree!", rate: 1.0, pitch: 1.2, pause: 0 },
      ],
    },
    {
      label: "Pages 24–25",
      img: "images/spread-12-p24-25.jpg",
      jp: "かん、かん、かん、かん！しゃだんきが おりると、でんしゃが ふみきりを つうかします。しんかんせん、かもつれっしゃ、えきに ていしゃちゅうの でんしゃ、きいろい ほせんしゃりょうも みえます。",
      romaji: "Kan, kan, kan, kan! Shadanki ga oriru to, densha ga fumikiri wo tsuuka shimasu. Shinkansen, kamotsu ressha, eki ni teishachuu no densha, kiiroi hosen sharyou mo miemasu.",
      en: "Kan, kan, kan, kan! When the gates come down, the trains roll through — Shinkansen, freight train, a train stopped at the station, and even the yellow track-inspection train!",
      note: "Panoramic bridge view looking down over all six tracks at once!",
      gate: "down",
      arrow: "both",
      sound: "trainYard",
      jpBeats: [
        { t: "かん、かん、かん、かん！", rate: 1.16, pitch: 1.34, pause: 140 },
        { t: "しゃだんきが おりると、でんしゃが ふみきりを つうかします。", rate: 0.98, pitch: 1.12, pause: 180 },
        { t: "しんかんせん！かもつれっしゃ！", rate: 1.06, pitch: 1.26, pause: 140 },
        { t: "えきに ていしゃちゅうの でんしゃ、きいろい ほせんしゃりょうも みえます！", rate: 0.98, pitch: 1.2, pause: 0 },
      ],
      enBeats: [
        { t: "Kahn, kahn, kahn, kahn!", rate: 1.16, pitch: 1.34, pause: 140 },
        { t: "When the gates come down, the trains roll through!", rate: 1.0, pitch: 1.14, pause: 170 },
        { t: "Shinkansen! Freight train! A train stopped at the station!", rate: 1.06, pitch: 1.26, pause: 140 },
        { t: "And even the yellow track-inspection train!", rate: 1.02, pitch: 1.28, pause: 0 },
      ],
    },
    {
      label: "Page 26",
      img: "images/spread-13-p26-sunset.jpg",
      jp: "ふみきりさん、ばいばーい。また あした！",
      romaji: "Fumikiri-san, baibaai! Mata ashita!",
      en: "Fumikiri-san, bye-bye! See you tomorrow!",
      note: "Golden evening sky, crows flying home, and one last glowing commuter train rolling into dusk.",
      gate: "down",
      arrow: "right",
      sound: "sunsetTrain",
      jpBeats: [
        { t: "ふみきりさん、ばいばーい。", rate: 0.82, pitch: 1.14, pause: 220 },
        { t: "また あした！", rate: 0.88, pitch: 1.24, pause: 0 },
      ],
      enBeats: [
        { t: "Foo-mee-kee-ree sahn, bye-bye!", rate: 0.84, pitch: 1.14, pause: 220 },
        { t: "See you tomorrow!", rate: 0.9, pitch: 1.26, pause: 0 },
      ],
    },
  ];

  /* ========================================================================
     2. Realistic Web Audio Train & Japanese Fumikiri Sound Engine
     ======================================================================== */
  class TrainSoundEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.noiseBuf = null;
      this.bellTimer = null;
      this.bellOn = false;
      this.activeNodes = new Set();
      this.flashPhase = false;
      this.onBellPulse = null;
      this.onStatus = null;
    }

    ensureContext() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!this.ctx) {
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.82;
        this.master.connect(this.ctx.destination);
        this.noiseBuf = this.buildNoiseBuffer(this.ctx, 4.0);
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      return this.ctx;
    }

    buildNoiseBuffer(ctx, seconds) {
      const len = Math.floor(ctx.sampleRate * seconds);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      // Warm pink-brown hybrid noise for rich steel rail & air-rush acoustics
      let b0 = 0, b1 = 0, b2 = 0, last = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        last = (last + 0.03 * white) / 1.03;
        data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + last * 1.4) * 1.8));
      }
      return buf;
    }

    track(node) {
      this.activeNodes.add(node);
      if (typeof node.addEventListener === "function") {
        node.addEventListener("ended", () => this.activeNodes.delete(node));
      }
      return node;
    }

    setStatus(msg) {
      if (this.onStatus) this.onStatus(msg);
    }

    stopBell() {
      if (this.bellTimer) {
        clearInterval(this.bellTimer);
        this.bellTimer = null;
      }
      this.bellOn = false;
      if (this.onBellPulse) this.onBellPulse(false, false);
    }

    stopAll() {
      this.stopBell();
      this.activeNodes.forEach((node) => {
        try { node.stop(); } catch (_) {}
        try { node.disconnect(); } catch (_) {}
      });
      this.activeNodes.clear();
      this.setStatus("Sounds stopped");
    }

    /* Authentic Japanese Fumikiri Dual-Tone Electronic Bell ("Kan! Kan! Kan!") */
    ringBellStrike(atTime, volume = 0.24) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const t = atTime ?? ctx.currentTime;

      // Iconic Japanese JR crossing dual-beating frequency (~700 Hz & ~742 Hz + metallic harmonics)
      const partials = [
        { f: 700, g: 1.0, dec: 0.34 },
        { f: 742, g: 0.92, dec: 0.34 },
        { f: 1404, g: 0.32, dec: 0.19 },
        { f: 2110, g: 0.14, dec: 0.11 },
      ];

      partials.forEach(({ f, g, dec }) => {
        const osc = this.track(ctx.createOscillator());
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, t);

        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(volume * g, t + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + dec);

        osc.connect(gain);
        gain.connect(this.master);
        osc.start(t);
        osc.stop(t + dec + 0.02);
      });
    }

    toggleContinuousBell() {
      this.ensureContext();
      if (this.bellOn) {
        this.stopBell();
        this.setStatus("Crossing bell off");
        return false;
      }
      this.bellOn = true;
      this.flashPhase = false;
      const pulse = () => {
        if (!this.bellOn) return;
        this.ringBellStrike(this.ctx.currentTime, 0.22);
        this.flashPhase = !this.flashPhase;
        if (this.onBellPulse) this.onBellPulse(true, this.flashPhase);
      };
      pulse();
      this.bellTimer = setInterval(pulse, 520);
      this.setStatus("🔔 カン・カン・カン! Crossing bell ringing");
      return true;
    }

    playBellBurst(count = 6, tempoMs = 500) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      this.setStatus("🔔 カン・カン・カン! Crossing alarm ringing");
      const now = ctx.currentTime;
      for (let i = 0; i < count; i++) {
        this.ringBellStrike(now + (i * tempoMs) / 1000, 0.22);
        setTimeout(() => {
          this.flashPhase = !this.flashPhase;
          if (this.onBellPulse) this.onBellPulse(true, this.flashPhase);
        }, i * tempoMs);
      }
      setTimeout(() => {
        if (!this.bellOn && this.onBellPulse) this.onBellPulse(false, false);
      }, count * tempoMs + 180);
    }

    /* Electric Crossing Gate Motor ("Wiiiin") */
    playGateMotor(direction = "down", delaySec = 0.2) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const t = ctx.currentTime + delaySec;
      const osc = this.track(ctx.createOscillator());
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      const startF = direction === "down" ? 195 : 155;
      const endF = direction === "down" ? 155 : 215;
      osc.frequency.setValueAtTime(startF, t);
      osc.frequency.linearRampToValueAtTime(endF, t + 1.35);

      filter.type = "lowpass";
      filter.frequency.value = 420;

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.08, t + 0.15);
      gain.gain.setValueAtTime(0.075, t + 1.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.45);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      osc.start(t);
      osc.stop(t + 1.5);
    }

    /* Steel Wheel-on-Rail Bogie Clack Pair ("Ta-tan!") */
    scheduleRailClack(atTime, intensity = 0.32, pitchHz = 185, pan = 0) {
      const ctx = this.ctx;
      if (!ctx || !this.noiseBuf) return;

      const makeHit = (hitTime, gainScale) => {
        // Metallic click burst
        const src = this.track(ctx.createBufferSource());
        src.buffer = this.noiseBuf;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(pitchHz * 4.5, hitTime);
        bp.Q.value = 2.4;

        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, hitTime);
        g.gain.linearRampToValueAtTime(intensity * gainScale, hitTime + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, hitTime + 0.068);

        // Low steel thud
        const thud = this.track(ctx.createOscillator());
        thud.type = "triangle";
        thud.frequency.setValueAtTime(pitchHz, hitTime);
        thud.frequency.exponentialRampToValueAtTime(52, hitTime + 0.065);
        const tg = ctx.createGain();
        tg.gain.setValueAtTime(0.0001, hitTime);
        tg.gain.linearRampToValueAtTime(intensity * 0.85 * gainScale, hitTime + 0.004);
        tg.gain.exponentialRampToValueAtTime(0.0001, hitTime + 0.07);

        let dest = this.master;
        if (typeof ctx.createStereoPanner === "function") {
          const panner = ctx.createStereoPanner();
          panner.pan.setValueAtTime(Math.max(-1, Math.min(1, pan)), hitTime);
          panner.connect(this.master);
          dest = panner;
        }

        src.connect(bp);
        bp.connect(g);
        g.connect(dest);
        thud.connect(tg);
        tg.connect(dest);

        src.start(hitTime, Math.random() * 1.5, 0.09);
        thud.start(hitTime);
        thud.stop(hitTime + 0.08);
      };

      // Front axle + rear axle of one bogie: authentic "ta-TAN"
      makeHit(atTime, 0.88);
      makeHit(atTime + 0.095, 1.0);
    }

    /* Core Physical Train Pass-By Generator (Doppler rumble + motor + rail joints) */
    playTrainPass({
      label = "Train passing",
      duration = 5.4,
      panFrom = 0.85,
      panTo = -0.85,
      rumbleFreqStart = 170,
      rumbleFreqPeak = 520,
      rumbleFreqEnd = 135,
      clackInterval = 0.34,
      clackPitch = 175,
      vvvfStart = 310,
      vvvfEnd = 220,
      vvvfGain = 0.055,
      rumbleGain = 0.52,
      withBell = true,
      delay = 0,
    }) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const t0 = ctx.currentTime + delay;
      const peakT = t0 + duration * 0.48;
      const endT = t0 + duration;

      this.setStatus(label);

      // Stereo panner for left-to-right or right-to-left motion
      let outNode = this.master;
      if (typeof ctx.createStereoPanner === "function") {
        const panner = ctx.createStereoPanner();
        panner.pan.setValueAtTime(panFrom, t0);
        panner.pan.linearRampToValueAtTime(panTo, endT);
        panner.connect(this.master);
        outNode = panner;
      }

      // 1. Steel wheel rolling roar + Doppler bandpass sweep
      const roar = this.track(ctx.createBufferSource());
      roar.buffer = this.noiseBuf;
      roar.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 0.9;
      bp.frequency.setValueAtTime(rumbleFreqStart, t0);
      bp.frequency.exponentialRampToValueAtTime(rumbleFreqPeak, peakT);
      bp.frequency.exponentialRampToValueAtTime(rumbleFreqEnd, endT);

      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(1600, t0);

      const rg = ctx.createGain();
      rg.gain.setValueAtTime(0.0001, t0);
      rg.gain.exponentialRampToValueAtTime(rumbleGain, peakT);
      rg.gain.exponentialRampToValueAtTime(0.0001, endT);

      roar.connect(bp);
      bp.connect(lp);
      lp.connect(rg);
      rg.connect(outNode);
      roar.start(t0);
      roar.stop(endT + 0.05);

      // 2. Deep sub-bass track vibration
      const sub = this.track(ctx.createOscillator());
      sub.type = "sine";
      sub.frequency.setValueAtTime(58, t0);
      sub.frequency.linearRampToValueAtTime(44, endT);
      const sg = ctx.createGain();
      sg.gain.setValueAtTime(0.0001, t0);
      sg.gain.linearRampToValueAtTime(0.16, peakT);
      sg.gain.exponentialRampToValueAtTime(0.0001, endT);
      sub.connect(sg);
      sg.connect(outNode);
      sub.start(t0);
      sub.stop(endT + 0.05);

      // 3. Japanese Electric Train VVVF / Traction Motor Hum
      if (vvvfGain > 0) {
        const motor = this.track(ctx.createOscillator());
        motor.type = "sawtooth";
        motor.frequency.setValueAtTime(vvvfStart, t0);
        motor.frequency.exponentialRampToValueAtTime(vvvfEnd, endT);
        const mf = ctx.createBiquadFilter();
        mf.type = "bandpass";
        mf.frequency.value = 520;
        mf.Q.value = 3.2;
        const mg = ctx.createGain();
        mg.gain.setValueAtTime(0.0001, t0);
        mg.gain.linearRampToValueAtTime(vvvfGain, peakT);
        mg.gain.exponentialRampToValueAtTime(0.0001, endT);
        motor.connect(mf);
        mf.connect(mg);
        mg.connect(outNode);
        motor.start(t0);
        motor.stop(endT + 0.05);
      }

      // 4. Rhythmic paired steel-rail clacks ("ta-tan, ta-tan") synced with Doppler envelope
      for (let dt = 0.25; dt < duration - 0.35; dt += clackInterval) {
        const norm = dt / duration;
        const env = Math.sin(norm * Math.PI);
        const pan = panFrom + (panTo - panFrom) * norm;
        this.scheduleRailClack(t0 + dt, 0.09 + env * 0.34, clackPitch, pan);
      }

      // 5. Optional Fumikiri crossing bell ringing underneath!
      if (withBell && !this.bellOn) {
        const bellCount = Math.max(4, Math.floor(duration / 0.52));
        for (let i = 0; i < bellCount; i++) {
          this.ringBellStrike(t0 + i * 0.52, 0.14);
          setTimeout(() => {
            this.flashPhase = !this.flashPhase;
            if (this.onBellPulse) this.onBellPulse(true, this.flashPhase);
          }, Math.floor((delay + i * 0.52) * 1000));
        }
        setTimeout(() => {
          if (!this.bellOn && this.onBellPulse) this.onBellPulse(false, false);
        }, Math.floor((delay + bellCount * 0.52) * 1000) + 180);
      }
    }

    /* Warm Japanese Two-Tone Train Horn ("Puwaaaan!") */
    playTrainHorn(delaySec = 0) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      this.setStatus("📣 ぷわーん! Japanese train horn");
      const t = ctx.currentTime + delaySec;
      // Classic JR electric train musical chord horn (B3 + D#4 + F#4 subtle brassy timbre)
      [246.94, 311.13, 369.99].forEach((freq, idx) => {
        const osc = this.track(ctx.createOscillator());
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, t);
        const flt = ctx.createBiquadFilter();
        flt.type = "lowpass";
        flt.frequency.setValueAtTime(980, t);
        const g = ctx.createGain();
        const peak = idx === 0 ? 0.09 : 0.065;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(peak, t + 0.08);
        g.gain.setValueAtTime(peak, t + 0.85);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.25);

        osc.connect(flt);
        flt.connect(g);
        g.connect(this.master);
        osc.start(t);
        osc.stop(t + 1.3);
      });
    }

    /* Dramatic Air-Pressure Whoosh when Two Trains Pass ("Boshu!") */
    playAirWhoosh(delaySec = 1.9) {
      const ctx = this.ensureContext();
      if (!ctx || !this.noiseBuf) return;
      const t = ctx.currentTime + delaySec;
      const src = this.track(ctx.createBufferSource());
      src.buffer = this.noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(950, t);
      bp.frequency.exponentialRampToValueAtTime(190, t + 0.55);
      bp.Q.value = 0.7;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.75, t + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.62);
      src.connect(bp);
      bp.connect(g);
      g.connect(this.master);
      src.start(t);
      src.stop(t + 0.68);
    }

    /* Named Scene Sound Effects */
    playNamed(name) {
      this.ensureContext();
      switch (name) {
        case "bellToggle":
          return this.toggleContinuousBell();
        case "bellBurst":
          this.playBellBurst(6, 500);
          return;
        case "nineBells":
          this.playBellBurst(9, 460);
          this.setStatus("🔔 きゅうかい カンカン! Nine rings of the bell!");
          return;
        case "gatesDown":
          this.playBellBurst(6, 510);
          this.playGateMotor("down", 0.35);
          this.setStatus("🚧 うぃーん! Crossing gates lowering");
          return;
        case "gatesUpThenBell":
          this.playGateMotor("up", 0.05);
          setTimeout(() => this.playBellBurst(5, 490), 1550);
          this.setStatus("🚧 Gates rising... then 🔔 alarm rings again!");
          return;
        case "rapidExpress":
          this.playTrainHorn(0.1);
          this.playTrainPass({
            label: "🚆 たたん たたん! Blue Rapid Express passing!",
            duration: 5.0,
            panFrom: 0.9,
            panTo: -0.9,
            rumbleFreqStart: 190,
            rumbleFreqPeak: 620,
            rumbleFreqEnd: 150,
            clackInterval: 0.31,
            clackPitch: 190,
            vvvfStart: 390,
            vvvfEnd: 240,
            vvvfGain: 0.065,
            rumbleGain: 0.55,
            withBell: true,
          });
          return;
        case "redExpress":
          this.playTrainHorn(0.08);
          this.playTrainPass({
            label: "🚆 ととん どどん! Red Express Train rushing past!",
            duration: 5.2,
            panFrom: -0.9,
            panTo: 0.9,
            rumbleFreqStart: 175,
            rumbleFreqPeak: 660,
            rumbleFreqEnd: 140,
            clackInterval: 0.28,
            clackPitch: 170,
            vvvfStart: 360,
            vvvfEnd: 230,
            vvvfGain: 0.065,
            rumbleGain: 0.58,
            withBell: true,
          });
          return;
        case "twoTrainsPass":
          this.playTrainPass({
            label: "⇄ すれちがい ぼしゅっ! Two trains passing each other!",
            duration: 5.2,
            panFrom: -0.9,
            panTo: 0.9,
            rumbleFreqStart: 160,
            rumbleFreqPeak: 500,
            rumbleFreqEnd: 130,
            clackInterval: 0.37,
            clackPitch: 165,
            vvvfStart: 280,
            vvvfEnd: 205,
            vvvfGain: 0.045,
            rumbleGain: 0.42,
            withBell: true,
          });
          this.playTrainPass({
            label: "⇄ すれちがい ぼしゅっ! Two trains passing each other!",
            duration: 4.5,
            panFrom: 0.9,
            panTo: -0.9,
            rumbleFreqStart: 230,
            rumbleFreqPeak: 740,
            rumbleFreqEnd: 170,
            clackInterval: 0.25,
            clackPitch: 210,
            vvvfStart: 440,
            vvvfEnd: 290,
            vvvfGain: 0.05,
            rumbleGain: 0.45,
            withBell: false,
            delay: 0.5,
          });
          this.playAirWhoosh(2.2);
          return;
        case "limitedExpress":
          this.playTrainHorn(0.15);
          this.playTrainPass({
            label: "🚂 たったん たたーん! Limited Express gliding past!",
            duration: 6.2,
            panFrom: 0.85,
            panTo: -0.85,
            rumbleFreqStart: 145,
            rumbleFreqPeak: 430,
            rumbleFreqEnd: 120,
            clackInterval: 0.44,
            clackPitch: 150,
            vvvfStart: 250,
            vvvfEnd: 185,
            vvvfGain: 0.055,
            rumbleGain: 0.52,
            withBell: true,
          });
          return;
        case "shinkansen": {
          // Bright 3-note Shinkansen departure chime + high-speed aerodynamic pass!
          const ctx = this.ctx;
          const now = ctx.currentTime;
          [587.33, 739.99, 880].forEach((freq, i) => {
            const osc = this.track(ctx.createOscillator());
            const g = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + i * 0.14);
            g.gain.setValueAtTime(0.0001, now + i * 0.14);
            g.gain.linearRampToValueAtTime(0.11, now + i * 0.14 + 0.015);
            g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.14 + 0.42);
            osc.connect(g);
            g.connect(this.master);
            osc.start(now + i * 0.14);
            osc.stop(now + i * 0.14 + 0.45);
          });
          this.playTrainPass({
            label: "🚄 ことん ことんこ! Shinkansen bullet train zooming by!",
            duration: 4.4,
            panFrom: -0.95,
            panTo: 0.95,
            rumbleFreqStart: 280,
            rumbleFreqPeak: 1180,
            rumbleFreqEnd: 210,
            clackInterval: 0.19,
            clackPitch: 240,
            vvvfStart: 580,
            vvvfEnd: 340,
            vvvfGain: 0.05,
            rumbleGain: 0.62,
            withBell: true,
            delay: 0.35,
          });
          return;
        }
        case "trainYard":
          this.playTrainHorn(0.08);
          this.playTrainPass({
            label: "🚂 Shinkansen, freight train & Doctor Yellow passing!",
            duration: 6.4,
            panFrom: -0.85,
            panTo: 0.85,
            rumbleFreqStart: 130,
            rumbleFreqPeak: 480,
            rumbleFreqEnd: 115,
            clackInterval: 0.36,
            clackPitch: 140,
            vvvfStart: 210,
            vvvfEnd: 165,
            vvvfGain: 0.045,
            rumbleGain: 0.58,
            withBell: true,
          });
          return;
        case "vehiclesCross": {
          this.playGateMotor("up", 0.02);
          // Friendly little bus beep-beep + cheerful fire-truck bell!
          const ctx = this.ctx;
          const t = ctx.currentTime + 1.0;
          [0, 0.24].forEach((offset) => {
            const osc = this.track(ctx.createOscillator());
            const g = ctx.createGain();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(440, t + offset);
            g.gain.setValueAtTime(0.0001, t + offset);
            g.gain.linearRampToValueAtTime(0.11, t + offset + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, t + offset + 0.16);
            osc.connect(g);
            g.connect(this.master);
            osc.start(t + offset);
            osc.stop(t + offset + 0.18);
          });
          this.setStatus("🚌 Gates open! Buses, fire engine & bikes crossing!");
          return;
        }
        case "sunsetTrain":
          this.playTrainPass({
            label: "🌇 Bye-bye Mr. Crossing! Evening train rolling home...",
            duration: 5.5,
            panFrom: -0.75,
            panTo: 0.75,
            rumbleFreqStart: 130,
            rumbleFreqPeak: 340,
            rumbleFreqEnd: 105,
            clackInterval: 0.45,
            clackPitch: 145,
            vvvfStart: 220,
            vvvfEnd: 170,
            vvvfGain: 0.035,
            rumbleGain: 0.36,
            withBell: true,
          });
          return;
        case "trainHorn":
          this.playTrainHorn(0);
          return;
        case "stopAll":
          this.stopAll();
          return;
      }
    }
  }

  /* ========================================================================
     3. Mobile-Resilient Bilingual SpeechSynthesis Narrator (JP + EN)
     ======================================================================== */
  class BilingualReader {
    constructor() {
      this.voices = [];
      this.token = 0;
      this.activeUtterances = [];
      this.cancelTimer = null;
      this.onStatus = null;
      this.loadVoices();
      if ("speechSynthesis" in window) {
        window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
      }
    }

    loadVoices() {
      if (!("speechSynthesis" in window)) return;
      const list = window.speechSynthesis.getVoices();
      if (list && list.length) this.voices = list;
    }

    pickVoice(langPrefix) {
      if (!this.voices.length) this.loadVoices();
      const target = langPrefix.toLowerCase();
      const norm = (v) => (v.lang || "").replace("_", "-").toLowerCase();
      const matches = this.voices.filter((v) => norm(v).startsWith(target));
      if (!matches.length) return null;

      // Prefer warm, natural, expressive voices over robotic defaults
      const preferredNames =
        target === "ja"
          ? ["nanami", "kyoko", "o-ren", "haruka", "google 日本語", "natural", "enhanced", "premium"]
          : ["aria", "jenny", "samantha", "karen", "google us english", "natural", "enhanced", "premium"];

      for (const hint of preferredNames) {
        const hit = matches.find((v) => (v.name || "").toLowerCase().includes(hint));
        if (hit) return hit;
      }

      return (
        matches.find((v) => norm(v) === (target === "ja" ? "ja-jp" : "en-us") && v.localService) ||
        matches.find((v) => v.localService) ||
        matches[0]
      );
    }

    stop() {
      this.token += 1;
      if (this.cancelTimer) {
        clearTimeout(this.cancelTimer);
        this.cancelTimer = null;
      }
      this.activeUtterances = [];
      if ("speechSynthesis" in window) {
        const synth = window.speechSynthesis;
        if (synth.speaking || synth.pending || synth.paused) {
          try { synth.cancel(); } catch (_) {}
        }
      }
    }

    speakQueue(items, onAllDone) {
      if (!("speechSynthesis" in window)) {
        if (this.onStatus) this.onStatus("Speech not supported in this browser — try Chrome or Safari");
        if (onAllDone) onAllDone();
        return;
      }

      const synth = window.speechSynthesis;
      const wasActive = synth.speaking || synth.pending || synth.paused;
      this.stop();
      const myToken = this.token;

      const startQueue = () => {
        if (myToken !== this.token) return;
        let idx = 0;

        const playNext = () => {
          if (myToken !== this.token) return;
          if (idx >= items.length) {
            this.activeUtterances = [];
            if (onAllDone) onAllDone();
            return;
          }

          const item = items[idx++];
          const utter = new SpeechSynthesisUtterance(item.text);
          const prefix = item.lang.slice(0, 2);
          const voice = this.pickVoice(prefix);

          utter.lang = voice ? voice.lang.replace("_", "-") : item.lang;
          if (voice) utter.voice = voice;
          utter.rate = item.rate ?? (prefix === "ja" ? 0.96 : 1.0);
          utter.pitch = item.pitch ?? 1.14;
          utter.volume = 1.0;

          // Keep strong reference so mobile Chrome/Safari never GC the utterance mid-read
          this.activeUtterances.push(utter);

          let finished = false;
          const finish = () => {
            if (finished) return;
            finished = true;
            if (item.onEnd) item.onEnd();
            if (myToken !== this.token) return;
            const gapMs = item.pause !== undefined ? item.pause : (idx < items.length ? 220 : 0);
            if (gapMs > 0) {
              this.cancelTimer = setTimeout(playNext, gapMs);
            } else {
              playNext();
            }
          };

          utter.onstart = () => {
            if (myToken !== this.token) return;
            if (this.onStatus) {
              this.onStatus(prefix === "ja" ? "🗣️ 日本語をよんでいます..." : "🗣️ Reading in English...");
            }
            if (item.onStart) item.onStart();
          };
          utter.onend = finish;
          utter.onerror = (ev) => {
            if (ev && ev.error && ev.error !== "interrupted" && ev.error !== "canceled") {
              if (this.onStatus) {
                this.onStatus("Voice blocked — open in Chrome or Safari if silent");
              }
            }
            finish();
          };

          try {
            if (synth.paused) synth.resume();
            synth.speak(utter);
            if (synth.paused) synth.resume();
          } catch (_) {
            finish();
          }
        };

        playNext();
      };

      if (wasActive) {
        this.cancelTimer = setTimeout(startQueue, 120);
      } else {
        startQueue();
      }
    }
  }

  /* ========================================================================
     4. App State & UI Wiring
     ======================================================================== */
  const engine = new TrainSoundEngine();
  const reader = new BilingualReader();

  const liveSignal = document.getElementById("live-signal");
  const arrowTxt = document.getElementById("signal-arrow-txt");
  const audioStatus = document.getElementById("audio-status");
  const bellBtn = document.getElementById("snd-bell");

  const bookView = document.getElementById("book-view");
  const scrollView = document.getElementById("scroll-view");
  const scrollList = document.getElementById("scroll-list");
  const btnViewMode = document.getElementById("btn-view-mode");
  const viewModeLabel = document.getElementById("view-mode-label");
  const btnRomaji = document.getElementById("btn-romaji-toggle");

  const pageCounter = document.getElementById("page-counter");
  const pageDots = document.getElementById("page-dots");
  const activeImg = document.getElementById("active-img");
  const activeJp = document.getElementById("active-jp");
  const activeRomaji = document.getElementById("active-romaji");
  const activeEn = document.getElementById("active-en");
  const activeNote = document.getElementById("active-note");
  const btnPrev = document.getElementById("btn-prev-page");
  const btnNext = document.getElementById("btn-next-page");
  const btnReadBoth = document.getElementById("btn-read-both");
  const btnReadJp = document.getElementById("btn-read-jp");
  const btnReadEn = document.getElementById("btn-read-en");
  const btnPageSound = document.getElementById("btn-page-sound");
  const btnAutoPlay = document.getElementById("btn-auto-play");
  const swipeZone = document.getElementById("swipe-zone");
  const activeZoomBtn = document.getElementById("active-zoom-btn");

  let currentIndex = 0;
  let autoStoryOn = false;
  let autoTimer = null;
  let scrollMode = false;

  engine.onStatus = (msg) => {
    if (audioStatus) audioStatus.textContent = msg;
  };
  reader.onStatus = (msg) => {
    if (audioStatus) audioStatus.textContent = msg;
  };

  engine.onBellPulse = (isOn, phase) => {
    if (!liveSignal) return;
    liveSignal.classList.toggle("is-flashing-a", isOn && phase);
    liveSignal.classList.toggle("is-flashing-b", isOn && !phase);
  };

  function updateSignalVisual(spread) {
    if (!liveSignal || !arrowTxt) return;
    liveSignal.setAttribute("data-state", spread.gate || "down");
    liveSignal.setAttribute("data-arrow", spread.arrow || "left");
    const map = { left: "←", right: "→", both: "⇄", none: "•" };
    arrowTxt.textContent = map[spread.arrow] || "←";
  }

  function clearHighlights() {
    activeJp?.classList.remove("is-speaking");
    activeEn?.classList.remove("is-speaking");
  }

  function stopAutoStory() {
    autoStoryOn = false;
    if (autoTimer) {
      clearTimeout(autoTimer);
      autoTimer = null;
    }
    if (btnAutoPlay) {
      btnAutoPlay.classList.remove("is-on");
      btnAutoPlay.setAttribute("aria-pressed", "false");
      btnAutoPlay.textContent = "▶ Auto Story";
    }
  }

  function renderPage(index) {
    currentIndex = Math.max(0, Math.min(SPREADS.length - 1, index));
    const s = SPREADS[currentIndex];
    if (pageCounter) pageCounter.textContent = `${s.label} • ${currentIndex + 1} / ${SPREADS.length}`;
    if (activeImg) {
      activeImg.src = s.img;
      activeImg.alt = `${s.label}: ${s.en}`;
    }
    if (activeJp) activeJp.textContent = s.jp;
    if (activeRomaji) activeRomaji.textContent = s.romaji;
    if (activeEn) activeEn.textContent = s.en;
    if (activeNote) activeNote.textContent = s.note;
    if (btnPrev) btnPrev.disabled = currentIndex === 0;
    if (btnNext) btnNext.disabled = currentIndex === SPREADS.length - 1;
    updateSignalVisual(s);
    clearHighlights();

    Array.from(pageDots?.children || []).forEach((dot, i) => {
      dot.classList.toggle("is-active", i === currentIndex);
      dot.setAttribute("aria-selected", i === currentIndex ? "true" : "false");
    });
  }

  function readSpread(index, mode = "both", onDone) {
    const s = SPREADS[index];
    engine.stopAll();
    bellBtn?.classList.remove("is-active");
    clearHighlights();

    const queue = [];

    if (mode === "jp" || mode === "both") {
      const beats = s.jpBeats && s.jpBeats.length ? s.jpBeats : [{ t: s.jp, rate: 0.96, pitch: 1.14, pause: 0 }];
      beats.forEach((b, bi) => {
        const isLast = bi === beats.length - 1;
        queue.push({
          text: b.t,
          lang: "ja-JP",
          rate: b.rate,
          pitch: b.pitch,
          pause: isLast ? (mode === "both" ? 320 : 0) : b.pause,
          onStart: () => { if (index === currentIndex) activeJp?.classList.add("is-speaking"); },
          onEnd: isLast ? () => { activeJp?.classList.remove("is-speaking"); } : null,
        });
      });
    }

    if (mode === "en" || mode === "both") {
      const beats = s.enBeats && s.enBeats.length ? s.enBeats : [{ t: s.en, rate: 1.0, pitch: 1.14, pause: 0 }];
      beats.forEach((b, bi) => {
        const isLast = bi === beats.length - 1;
        queue.push({
          text: b.t,
          lang: "en-US",
          rate: b.rate,
          pitch: b.pitch,
          pause: isLast ? 0 : b.pause,
          onStart: () => { if (index === currentIndex) activeEn?.classList.add("is-speaking"); },
          onEnd: isLast ? () => { activeEn?.classList.remove("is-speaking"); } : null,
        });
      });
    }

    reader.speakQueue(queue, () => {
      clearHighlights();
      if (onDone) onDone();
    });
  }

  function runAutoStep() {
    if (!autoStoryOn) return;
    const s = SPREADS[currentIndex];
    // Read Japanese + English cleanly first, then play the page's train sound before turning the page!
    readSpread(currentIndex, "both", () => {
      if (!autoStoryOn) return;
      engine.playNamed(s.sound);
      if (currentIndex < SPREADS.length - 1) {
        autoTimer = setTimeout(() => {
          if (!autoStoryOn) return;
          engine.stopAll();
          renderPage(currentIndex + 1);
          runAutoStep();
        }, 3200);
      } else {
        autoTimer = setTimeout(() => stopAutoStory(), 3200);
      }
    });
  }

  /* Build Page Dots */
  if (pageDots) {
    SPREADS.forEach((s, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dot-btn" + (i === 0 ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-label", `Go to ${s.label}`);
      btn.addEventListener("click", () => {
        stopAutoStory();
        reader.stop();
        renderPage(i);
      });
      pageDots.appendChild(btn);
    });
  }

  /* Build All-Pages Continuous Scroll View */
  function buildScrollView() {
    if (!scrollList || scrollList.children.length) return;
    SPREADS.forEach((s, i) => {
      const card = document.createElement("article");
      card.className = "spread-card";
      card.innerHTML = `
        <div class="scroll-item-head">
          <span class="scroll-badge">${s.label}</span>
        </div>
        <div class="spread-photo-wrap">
          <button type="button" class="photo-zoom-btn" data-scroll-zoom="${i}" aria-label="Zoom ${s.label}">
            <img src="${s.img}" alt="${s.label}: ${s.en}" loading="lazy" />
            <span class="zoom-tip" aria-hidden="true">Tap to zoom</span>
          </button>
        </div>
        <div class="read-controls">
          <button type="button" class="read-btn read-btn--primary" data-scroll-read="${i}" data-lang="both">&#128266; Read JP + EN</button>
          <button type="button" class="read-btn read-btn--jp notranslate" translate="no" data-scroll-read="${i}" data-lang="jp">&#127471;&#127477; 日本語</button>
          <button type="button" class="read-btn read-btn--en" data-scroll-read="${i}" data-lang="en">&#127482;&#127480; English</button>
          <button type="button" class="read-btn read-btn--train" data-scroll-snd="${i}">&#128642; Train Sound</button>
        </div>
        <div class="text-panel">
          <p class="story-jp notranslate" lang="ja" translate="no">${s.jp}</p>
          <p class="story-romaji notranslate" translate="no">${s.romaji}</p>
          <p class="story-en" lang="en">${s.en}</p>
          <p class="story-note">${s.note}</p>
        </div>
      `;
      scrollList.appendChild(card);
    });

    scrollList.addEventListener("click", (e) => {
      const zoomBtn = e.target.closest("[data-scroll-zoom]");
      if (zoomBtn) {
        openLightbox(Number(zoomBtn.dataset.scrollZoom));
        return;
      }
      const readBtn = e.target.closest("[data-scroll-read]");
      if (readBtn) {
        const idx = Number(readBtn.dataset.scrollRead);
        updateSignalVisual(SPREADS[idx]);
        readSpread(idx, readBtn.dataset.lang);
        return;
      }
      const sndBtn = e.target.closest("[data-scroll-snd]");
      if (sndBtn) {
        const idx = Number(sndBtn.dataset.scrollSnd);
        reader.stop();
        updateSignalVisual(SPREADS[idx]);
        engine.playNamed(SPREADS[idx].sound);
      }
    });
  }

  /* Soundboard Buttons */
  document.querySelectorAll("[data-sound]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.sound;
      if (action === "stopAll") {
        stopAutoStory();
        reader.stop();
        clearHighlights();
        engine.stopAll();
        bellBtn?.classList.remove("is-active");
        return;
      }
      reader.stop();
      clearHighlights();
      if (action === "bellToggle") {
        const on = engine.playNamed("bellToggle");
        bellBtn?.classList.toggle("is-active", Boolean(on));
        return;
      }
      btn.classList.add("is-playing");
      setTimeout(() => btn.classList.remove("is-playing"), 1200);
      engine.playNamed(action);
    });
  });

  /* Book Controls */
  btnPrev?.addEventListener("click", () => {
    stopAutoStory();
    reader.stop();
    renderPage(currentIndex - 1);
  });

  btnNext?.addEventListener("click", () => {
    stopAutoStory();
    reader.stop();
    renderPage(currentIndex + 1);
  });

  btnReadBoth?.addEventListener("click", () => {
    stopAutoStory();
    readSpread(currentIndex, "both");
  });

  btnReadJp?.addEventListener("click", () => {
    stopAutoStory();
    readSpread(currentIndex, "jp");
  });

  btnReadEn?.addEventListener("click", () => {
    stopAutoStory();
    readSpread(currentIndex, "en");
  });

  btnPageSound?.addEventListener("click", () => {
    reader.stop();
    clearHighlights();
    engine.playNamed(SPREADS[currentIndex].sound);
  });

  btnAutoPlay?.addEventListener("click", () => {
    if (autoStoryOn) {
      stopAutoStory();
      reader.stop();
      engine.stopAll();
      return;
    }
    autoStoryOn = true;
    btnAutoPlay.classList.add("is-on");
    btnAutoPlay.setAttribute("aria-pressed", "true");
    btnAutoPlay.textContent = "⏹ Stop Auto";
    runAutoStep();
  });

  btnRomaji?.addEventListener("click", () => {
    const hidden = document.body.classList.toggle("hide-romaji");
    btnRomaji.classList.toggle("is-on", !hidden);
    btnRomaji.setAttribute("aria-pressed", !hidden ? "true" : "false");
  });

  btnViewMode?.addEventListener("click", () => {
    stopAutoStory();
    scrollMode = !scrollMode;
    if (scrollMode) {
      buildScrollView();
      bookView.hidden = true;
      scrollView.hidden = false;
      viewModeLabel.textContent = "Book View";
      btnViewMode.classList.add("is-on");
    } else {
      scrollView.hidden = true;
      bookView.hidden = false;
      viewModeLabel.textContent = "All Pages";
      btnViewMode.classList.remove("is-on");
    }
  });

  /* Mobile Swipe to Turn Pages */
  let touchX = null;
  swipeZone?.addEventListener("touchstart", (e) => {
    touchX = e.changedTouches[0]?.clientX ?? null;
  }, { passive: true });
  swipeZone?.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchX) - touchX;
    touchX = null;
    if (Math.abs(dx) > 52) {
      stopAutoStory();
      reader.stop();
      renderPage(dx < 0 ? currentIndex + 1 : currentIndex - 1);
    }
  }, { passive: true });

  /* Full-Screen Lightbox */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCaption = document.getElementById("lb-caption");
  let lbIndex = 0;

  function showLightbox(idx) {
    lbIndex = (idx + SPREADS.length) % SPREADS.length;
    const s = SPREADS[lbIndex];
    lbImg.src = s.img;
    lbImg.alt = `${s.label}: ${s.en}`;
    lbCaption.textContent = `${s.label} — ${s.jp} / ${s.en}`;
  }

  function openLightbox(idx) {
    showLightbox(idx);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (lb.hidden) return;
    lb.hidden = true;
    document.body.style.overflow = "";
  }

  activeZoomBtn?.addEventListener("click", () => openLightbox(currentIndex));
  document.getElementById("lb-close")?.addEventListener("click", closeLightbox);
  document.getElementById("lb-prev")?.addEventListener("click", () => showLightbox(lbIndex - 1));
  document.getElementById("lb-next")?.addEventListener("click", () => showLightbox(lbIndex + 1));
  lb?.addEventListener("click", (e) => {
    if (e.target.hasAttribute("data-lb-close")) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lb.hidden) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showLightbox(lbIndex - 1);
      else if (e.key === "ArrowRight") showLightbox(lbIndex + 1);
      return;
    }
    if (!scrollMode) {
      if (e.key === "ArrowLeft" && currentIndex > 0) {
        stopAutoStory();
        reader.stop();
        renderPage(currentIndex - 1);
      } else if (e.key === "ArrowRight" && currentIndex < SPREADS.length - 1) {
        stopAutoStory();
        reader.stop();
        renderPage(currentIndex + 1);
      }
    }
  });

  renderPage(0);
})();

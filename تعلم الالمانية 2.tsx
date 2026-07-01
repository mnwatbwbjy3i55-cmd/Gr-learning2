import React, { useState, useEffect, useMemo, useCallback } from "react";

/* ---------------------------------------------------------
   Data: German A1 vocabulary, grouped by everyday categories
--------------------------------------------------------- */
const CATEGORIES = [
  { id: "greetings", ar: "تحيات", shape: "circle", color: "#D7263D" },
  { id: "numbers", ar: "أرقام", shape: "square", color: "#F5B700" },
  { id: "family", ar: "العائلة", shape: "triangle", color: "#1B6CA8" },
  { id: "food", ar: "طعام وشراب", shape: "circle", color: "#D7263D" },
  { id: "colors", ar: "ألوان", shape: "square", color: "#F5B700" },
  { id: "verbs", ar: "أفعال", shape: "triangle", color: "#1B6CA8" },
  { id: "adjectives", ar: "صفات", shape: "circle", color: "#D7263D" },
  { id: "places", ar: "أماكن", shape: "square", color: "#F5B700" },
];

const WORDS = [
  // greetings
  { de: "Hallo", ar: "مرحباً", ph: "هالو", cat: "greetings" },
  { de: "Guten Morgen", ar: "صباح الخير", ph: "غوتِن مورغِن", cat: "greetings" },
  { de: "Guten Abend", ar: "مساء الخير", ph: "غوتِن آبِنت", cat: "greetings" },
  { de: "Tschüss", ar: "مع السلامة", ph: "تشوس", cat: "greetings" },
  { de: "Bitte", ar: "من فضلك / عفواً", ph: "بِتِه", cat: "greetings" },
  { de: "Danke", ar: "شكراً", ph: "دانكِه", cat: "greetings" },
  { de: "Entschuldigung", ar: "آسف / عفواً", ph: "إنتشولديغونغ", cat: "greetings" },
  { de: "Ja", ar: "نعم", ph: "يا", cat: "greetings" },
  { de: "Nein", ar: "لا", ph: "ناين", cat: "greetings" },
  // numbers
  { de: "eins", ar: "واحد", ph: "آينس", cat: "numbers" },
  { de: "zwei", ar: "اثنان", ph: "تسڤاي", cat: "numbers" },
  { de: "drei", ar: "ثلاثة", ph: "دراي", cat: "numbers" },
  { de: "vier", ar: "أربعة", ph: "فير", cat: "numbers" },
  { de: "fünf", ar: "خمسة", ph: "فونف", cat: "numbers" },
  { de: "sechs", ar: "ستة", ph: "زِكس", cat: "numbers" },
  { de: "zehn", ar: "عشرة", ph: "تسين", cat: "numbers" },
  { de: "hundert", ar: "مئة", ph: "هوندِرت", cat: "numbers" },
  // family
  { de: "die Familie", ar: "العائلة", ph: "دي فاميليه", cat: "family" },
  { de: "die Mutter", ar: "الأم", ph: "دي موتر", cat: "family" },
  { de: "der Vater", ar: "الأب", ph: "دير فاتر", cat: "family" },
  { de: "der Bruder", ar: "الأخ", ph: "دير برودر", cat: "family" },
  { de: "die Schwester", ar: "الأخت", ph: "دي شڤيستر", cat: "family" },
  { de: "das Kind", ar: "الطفل", ph: "داس كينت", cat: "family" },
  { de: "die Großmutter", ar: "الجدة", ph: "دي غروسموتر", cat: "family" },
  { de: "der Großvater", ar: "الجد", ph: "دير غروسفاتر", cat: "family" },
  // food
  { de: "das Brot", ar: "الخبز", ph: "داس بروت", cat: "food" },
  { de: "das Wasser", ar: "الماء", ph: "داس فاسر", cat: "food" },
  { de: "der Kaffee", ar: "القهوة", ph: "دير كافيه", cat: "food" },
  { de: "die Milch", ar: "الحليب", ph: "دي ميلش", cat: "food" },
  { de: "der Apfel", ar: "التفاحة", ph: "دير آبفل", cat: "food" },
  { de: "das Fleisch", ar: "اللحم", ph: "داس فلايش", cat: "food" },
  { de: "der Reis", ar: "الأرز", ph: "دير رايس", cat: "food" },
  { de: "das Gemüse", ar: "الخضار", ph: "داس غِموزِه", cat: "food" },
  // colors
  { de: "rot", ar: "أحمر", ph: "روت", cat: "colors" },
  { de: "blau", ar: "أزرق", ph: "بلاو", cat: "colors" },
  { de: "gelb", ar: "أصفر", ph: "غِلب", cat: "colors" },
  { de: "grün", ar: "أخضر", ph: "غرون", cat: "colors" },
  { de: "schwarz", ar: "أسود", ph: "شڤارتس", cat: "colors" },
  { de: "weiß", ar: "أبيض", ph: "ڤايس", cat: "colors" },
  // verbs
  { de: "sein", ar: "يكون", ph: "زاين", cat: "verbs" },
  { de: "haben", ar: "يملك", ph: "هابِن", cat: "verbs" },
  { de: "gehen", ar: "يذهب", ph: "غيِهن", cat: "verbs" },
  { de: "essen", ar: "يأكل", ph: "إسِن", cat: "verbs" },
  { de: "trinken", ar: "يشرب", ph: "ترينكِن", cat: "verbs" },
  { de: "sprechen", ar: "يتحدث", ph: "شپريشِن", cat: "verbs" },
  { de: "lernen", ar: "يتعلم", ph: "لِرنِن", cat: "verbs" },
  { de: "arbeiten", ar: "يعمل", ph: "آربايتِن", cat: "verbs" },
  // adjectives
  { de: "groß", ar: "كبير", ph: "غروس", cat: "adjectives" },
  { de: "klein", ar: "صغير", ph: "كلاين", cat: "adjectives" },
  { de: "gut", ar: "جيد", ph: "غوت", cat: "adjectives" },
  { de: "schlecht", ar: "سيء", ph: "شلِشت", cat: "adjectives" },
  { de: "schön", ar: "جميل", ph: "شون", cat: "adjectives" },
  { de: "neu", ar: "جديد", ph: "نوي", cat: "adjectives" },
  // places
  { de: "das Haus", ar: "المنزل", ph: "داس هاوس", cat: "places" },
  { de: "die Schule", ar: "المدرسة", ph: "دي شولِه", cat: "places" },
  { de: "die Stadt", ar: "المدينة", ph: "دي شتات", cat: "places" },
  { de: "der Bahnhof", ar: "محطة القطار", ph: "دير بانهوف", cat: "places" },
  { de: "das Krankenhaus", ar: "المستشفى", ph: "داس كرانكِنهاوس", cat: "places" },
  { de: "der Markt", ar: "السوق", ph: "دير ماركت", cat: "places" },
];

/* ---------------------------------------------------------
   Speech: browser text-to-speech for German words
--------------------------------------------------------- */
function speakGerman(text, onEnd) {
  try {
    if (!window.speechSynthesis) {
      if (onEnd) onEnd(false);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE";
    u.rate = 0.85;
    const voices = window.speechSynthesis.getVoices();
    const deVoice = voices.find((v) => v.lang && v.lang.startsWith("de"));
    if (deVoice) u.voice = deVoice;
    if (onEnd) {
      u.onend = () => onEnd(true);
      u.onerror = () => onEnd(false);
    }
    window.speechSynthesis.speak(u);
  } catch (e) {
    if (onEnd) onEnd(false);
  }
}

function SpeakButton({ text, size = 40 }) {
  const [playing, setPlaying] = useState(false);
  const [unsupported, setUnsupported] = useState(false);

  const handleClick = (e) => {
    e.stopPropagation();
    if (unsupported) return;
    setPlaying(true);
    speakGerman(text, (ok) => {
      setPlaying(false);
      if (!ok) setUnsupported(true);
    });
  };

  return (
    <button
      onClick={handleClick}
      title={unsupported ? "النطق الصوتي غير مدعوم في هذا المتصفح" : "استمع للنطق"}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        border: "2px solid #141414",
        background: playing ? "#141414" : "#FAFAF8",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: unsupported ? "not-allowed" : "pointer",
        opacity: unsupported ? 0.35 : 1,
        flexShrink: 0,
      }}
    >
      <svg
        width={size * 0.45}
        height={size * 0.45}
        viewBox="0 0 24 24"
        fill="none"
        stroke={playing ? "#FAFAF8" : "#141414"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
    </button>
  );
}

const catInfo = (id) => CATEGORIES.find((c) => c.id === id);

/* ---------------------------------------------------------
   Small geometric shape component (Bauhaus motif)
--------------------------------------------------------- */
function Shape({ type, color, size = 14 }) {
  const s = { width: size, height: size, background: color, flexShrink: 0 };
  if (type === "circle") return <span style={{ ...s, borderRadius: "50%" }} />;
  if (type === "triangle")
    return (
      <span
        style={{
          width: 0,
          height: 0,
          borderLeft: `${size / 2}px solid transparent`,
          borderRight: `${size / 2}px solid transparent`,
          borderBottom: `${size}px solid ${color}`,
          flexShrink: 0,
        }}
      />
    );
  return <span style={s} />;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------------------------------------------------------
   Main App
--------------------------------------------------------- */
export default function App() {
  const [screen, setScreen] = useState("home"); // home | flash | quiz | progress
  const [activeCats, setActiveCats] = useState(CATEGORIES.map((c) => c.id));
  const [mastered, setMastered] = useState({}); // { "de-word": true }
  const [loaded, setLoaded] = useState(false);
  const [saveErr, setSaveErr] = useState(false);

  // load persisted progress
  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get("mastered-words", false);
        if (res && res.value) setMastered(JSON.parse(res.value));
      } catch (e) {
        // no saved data yet, that's fine
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  const persist = useCallback(async (next) => {
    try {
      const ok = await window.storage.set("mastered-words", JSON.stringify(next), false);
      if (!ok) setSaveErr(true);
    } catch (e) {
      setSaveErr(true);
    }
  }, []);

  const toggleMastered = (key) => {
    setMastered((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      persist(next);
      return next;
    });
  };

  const pool = useMemo(
    () => WORDS.filter((w) => activeCats.includes(w.cat)),
    [activeCats]
  );

  const masteredCount = useMemo(
    () => WORDS.filter((w) => mastered[`${w.de}`]).length,
    [mastered]
  );

  return (
    <div dir="rtl" style={styles.app}>
      <GoogleFonts />
      <TopBar screen={screen} setScreen={setScreen} masteredCount={masteredCount} />
      <main style={styles.main}>
        {!loaded ? (
          <div style={styles.loading}>...جارِ التحميل</div>
        ) : screen === "home" ? (
          <Home
            activeCats={activeCats}
            setActiveCats={setActiveCats}
            setScreen={setScreen}
            poolCount={pool.length}
          />
        ) : screen === "flash" ? (
          <Flashcards
            pool={pool}
            mastered={mastered}
            toggleMastered={toggleMastered}
            goHome={() => setScreen("home")}
          />
        ) : screen === "quiz" ? (
          <Quiz pool={pool} goHome={() => setScreen("home")} />
        ) : (
          <Progress mastered={mastered} goHome={() => setScreen("home")} />
        )}
        {saveErr && (
          <div style={styles.saveErr}>
            تعذّر حفظ تقدّمك على هذا الجهاز، لكن يمكنك متابعة التدريب.
          </div>
        )}
      </main>
    </div>
  );
}

function GoogleFonts() {
  useEffect(() => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href =
      "https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;900&family=Space+Grotesk:wght@400;500;700&display=swap";
    document.head.appendChild(l);
    return () => document.head.removeChild(l);
  }, []);
  return null;
}

/* ---------------------------------------------------------
   Top bar
--------------------------------------------------------- */
function TopBar({ screen, setScreen, masteredCount }) {
  return (
    <header style={styles.topbar}>
      <div style={styles.brandRow}>
        <div style={styles.brandMark}>
          <Shape type="circle" color="#D7263D" size={16} />
          <Shape type="triangle" color="#F5B700" size={16} />
          <Shape type="square" color="#1B6CA8" size={16} />
        </div>
        <div>
          <div style={styles.brandTitle}>Wortschatz</div>
          <div style={styles.brandSub}>مفردات ألمانية · بمستوى A1</div>
        </div>
      </div>
      <nav style={styles.nav}>
        {[
          { id: "home", label: "الرئيسية" },
          { id: "flash", label: "بطاقات" },
          { id: "quiz", label: "اختبار" },
          { id: "progress", label: `التقدم (${masteredCount})` },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setScreen(t.id)}
            style={{
              ...styles.navBtn,
              ...(screen === t.id ? styles.navBtnActive : {}),
            }}
          >
            {t.label}
          </button>
        ))}
      </nav>
    </header>
  );
}

/* ---------------------------------------------------------
   Home / category picker
--------------------------------------------------------- */
function Home({ activeCats, setActiveCats, setScreen, poolCount }) {
  const toggle = (id) => {
    setActiveCats((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };
  const allOn = activeCats.length === CATEGORIES.length;

  return (
    <div style={styles.homeWrap}>
      <div style={styles.heroBlock}>
        <h1 style={styles.heroTitle}>تعلّم. اختبر نفسك. تذكّر.</h1>
        <p style={styles.heroText}>
          اختر الفئات التي تريد التدرب عليها، ثم انتقل إلى البطاقات التعليمية
          أو الاختبار المباشر.
        </p>
      </div>

      <div style={styles.catGrid}>
        {CATEGORIES.map((c) => {
          const active = activeCats.includes(c.id);
          const count = WORDS.filter((w) => w.cat === c.id).length;
          return (
            <button
              key={c.id}
              onClick={() => toggle(c.id)}
              style={{
                ...styles.catCard,
                borderColor: active ? c.color : "#DEDBCF",
                background: active ? "#141414" : "#FAFAF8",
              }}
            >
              <Shape type={c.shape} color={c.color} size={20} />
              <span
                style={{
                  ...styles.catLabel,
                  color: active ? "#FAFAF8" : "#141414",
                }}
              >
                {c.ar}
              </span>
              <span
                style={{
                  ...styles.catCount,
                  color: active ? "#B9B6AA" : "#8A8778",
                }}
              >
                {count} كلمة
              </span>
            </button>
          );
        })}
      </div>

      <div style={styles.selectAllRow}>
        <button
          style={styles.linkBtn}
          onClick={() =>
            setActiveCats(allOn ? [] : CATEGORIES.map((c) => c.id))
          }
        >
          {allOn ? "إلغاء تحديد الكل" : "تحديد كل الفئات"}
        </button>
      </div>

      <div style={styles.ctaRow}>
        <button
          style={{ ...styles.primaryBtn, opacity: poolCount ? 1 : 0.4 }}
          disabled={!poolCount}
          onClick={() => setScreen("flash")}
        >
          ابدأ البطاقات التعليمية
        </button>
        <button
          style={{ ...styles.secondaryBtn, opacity: poolCount ? 1 : 0.4 }}
          disabled={!poolCount}
          onClick={() => setScreen("quiz")}
        >
          ابدأ الاختبار
        </button>
      </div>
      {!poolCount && (
        <p style={styles.warnText}>اختر فئة واحدة على الأقل للمتابعة.</p>
      )}
    </div>
  );
}

/* ---------------------------------------------------------
   Flashcards
--------------------------------------------------------- */
function Flashcards({ pool, mastered, toggleMastered, goHome }) {
  const [order] = useState(() => shuffle(pool));
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setI(0);
    setFlipped(false);
  }, [pool.length]);

  if (order.length === 0) return null;
  const word = order[i % order.length];
  const key = word.de;
  const isMastered = !!mastered[key];
  const info = catInfo(word.cat);

  const next = () => {
    setFlipped(false);
    setI((v) => (v + 1) % order.length);
  };
  const prev = () => {
    setFlipped(false);
    setI((v) => (v - 1 + order.length) % order.length);
  };

  return (
    <div style={styles.centerWrap}>
      <button style={styles.backBtn} onClick={goHome}>
        ← الرئيسية
      </button>

      <div style={styles.progressLine}>
        {order.map((w, idx) => (
          <span
            key={w.de}
            style={{
              ...styles.progressDot,
              background:
                idx === i % order.length
                  ? "#141414"
                  : mastered[w.de]
                  ? info.color
                  : "#DEDBCF",
            }}
          />
        ))}
      </div>

      <div
        style={{ ...styles.card, borderColor: info.color }}
        onClick={() => setFlipped((f) => !f)}
      >
        <div style={{ ...styles.cardTag, background: info.color }}>
          {info.ar}
        </div>
        {!flipped ? (
          <div style={styles.cardFace}>
            <div style={styles.cardWordRow}>
              <div style={styles.cardWordDe}>{word.de}</div>
              <SpeakButton text={word.de} />
            </div>
            <div style={styles.cardPh}>{word.ph}</div>
            <div style={styles.cardHint}>اضغط لرؤية المعنى</div>
          </div>
        ) : (
          <div style={styles.cardFace}>
            <div style={styles.cardWordAr}>{word.ar}</div>
            <div style={styles.cardWordRow}>
              <div style={styles.cardHint}>{word.de}</div>
              <SpeakButton text={word.de} size={32} />
            </div>
            <div style={styles.cardPh}>{word.ph}</div>
          </div>
        )}
      </div>

      <div style={styles.cardActions}>
        <button style={styles.pillBtn} onClick={prev}>
          السابق →
        </button>
        <button
          style={{
            ...styles.pillBtn,
            background: isMastered ? "#141414" : "#FAFAF8",
            color: isMastered ? "#FAFAF8" : "#141414",
          }}
          onClick={() => toggleMastered(key)}
        >
          {isMastered ? "✓ محفوظة" : "وسمها كمحفوظة"}
        </button>
        <button style={styles.pillBtn} onClick={next}>
          ← التالي
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   Quiz
--------------------------------------------------------- */
function Quiz({ pool, goHome }) {
  const [order] = useState(() => shuffle(pool).slice(0, Math.min(10, pool.length)));
  const [i, setI] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const question = order[i];

  const options = useMemo(() => {
    if (!question) return [];
    const distractors = shuffle(
      WORDS.filter((w) => w.de !== question.de)
    ).slice(0, 3);
    return shuffle([question, ...distractors]);
  }, [question]);

  if (order.length === 0) return null;

  if (done) {
    return (
      <div style={styles.centerWrap}>
        <button style={styles.backBtn} onClick={goHome}>
          ← الرئيسية
        </button>
        <div style={styles.resultBlock}>
          <div style={styles.resultShapes}>
            <Shape type="circle" color="#D7263D" size={28} />
            <Shape type="triangle" color="#F5B700" size={28} />
            <Shape type="square" color="#1B6CA8" size={28} />
          </div>
          <div style={styles.resultScore}>
            {score} / {order.length}
          </div>
          <p style={styles.resultText}>
            {score === order.length
              ? "ممتاز! إجابات صحيحة بالكامل."
              : score >= order.length * 0.7
              ? "أداء جيد جداً، استمر بالتدريب."
              : "لا بأس، كرر البطاقات التعليمية وحاول مجدداً."}
          </p>
          <button style={styles.primaryBtn} onClick={goHome}>
            العودة للرئيسية
          </button>
        </div>
      </div>
    );
  }

  const choose = (opt) => {
    if (selected) return;
    setSelected(opt.de);
    if (opt.de === question.de) setScore((s) => s + 1);
  };

  const next = () => {
    if (i + 1 >= order.length) {
      setDone(true);
    } else {
      setI((v) => v + 1);
      setSelected(null);
    }
  };

  return (
    <div style={styles.centerWrap}>
      <button style={styles.backBtn} onClick={goHome}>
        ← الرئيسية
      </button>

      <div style={styles.quizMeta}>
        <span>
          سؤال {i + 1} من {order.length}
        </span>
        <span>النتيجة: {score}</span>
      </div>

      <div style={styles.quizPrompt}>
        <div style={styles.quizPromptLabel}>ما معنى الكلمة؟</div>
        <div style={styles.quizWordRow}>
          <div style={styles.quizWord}>{question.de}</div>
          <SpeakButton text={question.de} size={38} />
        </div>
        <div style={styles.quizPh}>{question.ph}</div>
      </div>

      <div style={styles.optionsGrid}>
        {options.map((opt) => {
          const isCorrect = opt.de === question.de;
          const isSelected = selected === opt.de;
          let bg = "#FAFAF8";
          let border = "#DEDBCF";
          let color = "#141414";
          if (selected) {
            if (isCorrect) {
              bg = "#141414";
              border = "#141414";
              color = "#FAFAF8";
            } else if (isSelected) {
              bg = "#F6D9DC";
              border = "#D7263D";
              color = "#141414";
            }
          }
          return (
            <button
              key={opt.de}
              onClick={() => choose(opt)}
              style={{ ...styles.optionBtn, background: bg, borderColor: border, color }}
            >
              {opt.ar}
            </button>
          );
        })}
      </div>

      {selected && (
        <button style={styles.primaryBtn} onClick={next}>
          {i + 1 >= order.length ? "عرض النتيجة" : "السؤال التالي"}
        </button>
      )}
    </div>
  );
}

/* ---------------------------------------------------------
   Progress
--------------------------------------------------------- */
function Progress({ mastered, goHome }) {
  return (
    <div style={styles.centerWrap}>
      <button style={styles.backBtn} onClick={goHome}>
        ← الرئيسية
      </button>
      <h2 style={styles.progressTitle}>الكلمات المحفوظة</h2>
      {CATEGORIES.map((c) => {
        const catWords = WORDS.filter((w) => w.cat === c.id);
        const done = catWords.filter((w) => mastered[w.de]).length;
        if (done === 0) return null;
        return (
          <div key={c.id} style={styles.progressCatBlock}>
            <div style={styles.progressCatHeader}>
              <Shape type={c.shape} color={c.color} size={14} />
              <span>{c.ar}</span>
              <span style={styles.progressCatCount}>
                {done} / {catWords.length}
              </span>
            </div>
            <div style={styles.progressWordsRow}>
              {catWords
                .filter((w) => mastered[w.de])
                .map((w) => (
                  <span key={w.de} style={styles.progressWordChip}>
                    {w.de} <span style={{ opacity: 0.6 }}>· {w.ph} · {w.ar}</span>
                  </span>
                ))}
            </div>
          </div>
        );
      })}
      {Object.values(mastered).every((v) => !v) && (
        <p style={styles.emptyText}>
          لم تحفظ أي كلمة بعد. جرّب البطاقات التعليمية وضع علامة على ما تتقنه.
        </p>
      )}
    </div>
  );
}

/* ---------------------------------------------------------
   Styles
--------------------------------------------------------- */
const styles = {
  app: {
    minHeight: "100vh",
    background: "#FAFAF8",
    color: "#141414",
    fontFamily: "'Tajawal', sans-serif",
  },
  loading: { padding: 40, textAlign: "center", color: "#8A8778" },
  saveErr: {
    marginTop: 16,
    padding: "10px 14px",
    background: "#FFF4D6",
    border: "1px solid #F5B700",
    borderRadius: 4,
    fontSize: 13,
    textAlign: "center",
  },

  topbar: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
    padding: "18px 20px",
    borderBottom: "3px solid #141414",
    background: "#FAFAF8",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },
  brandRow: { display: "flex", alignItems: "center", gap: 12 },
  brandMark: { display: "flex", gap: 4, alignItems: "center" },
  brandTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontWeight: 700,
    fontSize: 20,
    letterSpacing: 0.5,
    lineHeight: 1.1,
  },
  brandSub: { fontSize: 12, color: "#8A8778", marginTop: 2 },
  nav: { display: "flex", gap: 6, flexWrap: "wrap" },
  navBtn: {
    border: "1.5px solid #DEDBCF",
    background: "#FAFAF8",
    color: "#141414",
    borderRadius: 999,
    padding: "7px 14px",
    fontSize: 13,
    fontFamily: "'Tajawal', sans-serif",
    fontWeight: 500,
    cursor: "pointer",
  },
  navBtnActive: { background: "#141414", color: "#FAFAF8", borderColor: "#141414" },

  main: { maxWidth: 720, margin: "0 auto", padding: "28px 20px 60px" },

  homeWrap: { display: "flex", flexDirection: "column", gap: 24 },
  heroBlock: { display: "flex", flexDirection: "column", gap: 8 },
  heroTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 28,
    fontWeight: 700,
    margin: 0,
  },
  heroText: { fontSize: 14.5, color: "#5B5848", margin: 0, lineHeight: 1.7 },

  catGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
    gap: 10,
  },
  catCard: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 8,
    padding: "14px 14px",
    borderRadius: 6,
    border: "2px solid",
    cursor: "pointer",
    textAlign: "right",
    transition: "background 0.15s, border-color 0.15s",
  },
  catLabel: { fontSize: 14.5, fontWeight: 700 },
  catCount: { fontSize: 11.5 },

  selectAllRow: { display: "flex", justifyContent: "flex-end" },
  linkBtn: {
    background: "none",
    border: "none",
    color: "#1B6CA8",
    fontSize: 13,
    fontFamily: "'Tajawal', sans-serif",
    cursor: "pointer",
    textDecoration: "underline",
    padding: 0,
  },

  ctaRow: { display: "flex", gap: 10, flexWrap: "wrap" },
  primaryBtn: {
    background: "#141414",
    color: "#FAFAF8",
    border: "none",
    borderRadius: 6,
    padding: "13px 22px",
    fontSize: 14.5,
    fontWeight: 700,
    fontFamily: "'Tajawal', sans-serif",
    cursor: "pointer",
  },
  secondaryBtn: {
    background: "#FAFAF8",
    color: "#141414",
    border: "2px solid #141414",
    borderRadius: 6,
    padding: "11px 22px",
    fontSize: 14.5,
    fontWeight: 700,
    fontFamily: "'Tajawal', sans-serif",
    cursor: "pointer",
  },
  warnText: { fontSize: 12.5, color: "#B33", margin: 0 },

  centerWrap: { display: "flex", flexDirection: "column", gap: 18, alignItems: "stretch" },
  backBtn: {
    alignSelf: "flex-start",
    background: "none",
    border: "none",
    color: "#8A8778",
    fontSize: 13,
    fontFamily: "'Tajawal', sans-serif",
    cursor: "pointer",
    padding: 0,
  },

  progressLine: { display: "flex", gap: 5, flexWrap: "wrap" },
  progressDot: { width: 9, height: 9, borderRadius: "50%" },

  card: {
    border: "3px solid",
    borderRadius: 8,
    minHeight: 220,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    cursor: "pointer",
    background: "#FFFFFF",
    padding: 30,
    userSelect: "none",
  },
  cardTag: {
    position: "absolute",
    top: -1,
    insetInlineStart: -1,
    color: "#141414",
    fontSize: 11.5,
    fontWeight: 700,
    padding: "4px 12px",
    borderBottomRightRadius: 8,
  },
  cardFace: { display: "flex", flexDirection: "column", alignItems: "center", gap: 8 },
  cardWordRow: { display: "flex", alignItems: "center", gap: 12, direction: "ltr" },
  cardWordDe: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 34,
    fontWeight: 700,
    textAlign: "center",
    direction: "ltr",
  },
  cardWordAr: { fontSize: 30, fontWeight: 700, textAlign: "center" },
  cardPh: { fontSize: 15, color: "#1B6CA8", fontWeight: 500 },
  cardHint: { fontSize: 13, color: "#8A8778" },

  cardActions: { display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" },
  pillBtn: {
    border: "1.5px solid #141414",
    borderRadius: 999,
    padding: "9px 16px",
    fontSize: 13,
    fontFamily: "'Tajawal', sans-serif",
    fontWeight: 500,
    cursor: "pointer",
    background: "#FAFAF8",
  },

  quizMeta: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 13,
    color: "#8A8778",
  },
  quizPrompt: {
    background: "#141414",
    color: "#FAFAF8",
    borderRadius: 8,
    padding: "28px 20px",
    textAlign: "center",
  },
  quizPromptLabel: { fontSize: 12.5, color: "#B9B6AA", marginBottom: 8 },
  quizWordRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    direction: "ltr",
  },
  quizWord: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 32,
    fontWeight: 700,
    direction: "ltr",
  },
  quizPh: { fontSize: 14, color: "#F5B700", fontWeight: 500, marginTop: 8 },
  optionsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 },
  optionBtn: {
    border: "2px solid",
    borderRadius: 6,
    padding: "16px 12px",
    fontSize: 15,
    fontFamily: "'Tajawal', sans-serif",
    fontWeight: 500,
    cursor: "pointer",
    textAlign: "center",
  },

  resultBlock: { textAlign: "center", padding: "30px 10px", display: "flex", flexDirection: "column", gap: 14, alignItems: "center" },
  resultShapes: { display: "flex", gap: 10 },
  resultScore: { fontFamily: "'Space Grotesk', sans-serif", fontSize: 44, fontWeight: 700 },
  resultText: { color: "#5B5848", fontSize: 14.5, maxWidth: 320 },

  progressTitle: { fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, margin: 0 },
  progressCatBlock: { display: "flex", flexDirection: "column", gap: 8, borderTop: "1px solid #DEDBCF", paddingTop: 12 },
  progressCatHeader: { display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 14.5 },
  progressCatCount: { marginInlineStart: "auto", color: "#8A8778", fontWeight: 500, fontSize: 12.5 },
  progressWordsRow: { display: "flex", flexWrap: "wrap", gap: 8 },
  progressWordChip: {
    background: "#F2F0E8",
    borderRadius: 999,
    padding: "6px 12px",
    fontSize: 12.5,
    direction: "ltr",
  },
  emptyText: { color: "#8A8778", fontSize: 13.5 },
};

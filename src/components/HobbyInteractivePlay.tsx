import { useState, useEffect } from "react";
import {
  Flame,
  Music,
  Droplets,
  Volume2,
  BookOpen,
  Target,
  Video,
  Shield,
  Globe,
  Coins,
  Hammer,
  Anchor,
  Zap,
  Sparkles,
  Trophy,
  Compass,
  ArrowRight,
  Check,
  RefreshCw,
  Award
} from "lucide-react";

interface HobbyPlayProps {
  hobbyId: string;
  onPointsEarned: (points: number, message: string) => void;
}

export default function HobbyInteractivePlay({ hobbyId, onPointsEarned }: HobbyPlayProps) {
  const [state, setState] = useState<any>({});

  // Reset local interactive state when hobbyId changes
  useEffect(() => {
    setState({});
  }, [hobbyId]);

  // 1. POLE DANCE: Spin & Technique Visualizer
  if (hobbyId === "poledance") {
    const spins = [
      { id: "fireman", name: "소방관 스핀 (Fireman Spin)", level: "★☆☆", grip: "기초 스퀴즈", speed: "보통", desc: "양손으로 폴을 꽉 쥔 뒤, 무릎을 굽혀 기둥을 감싸며 소방관처럼 미끄러지듯 내리는 초보 필수 테크닉입니다." },
      { id: "carousel", name: "회전목마 스핀 (Carousel Spin)", level: "★★☆", grip: "스플릿 그립", speed: "빠름", desc: "몸을 붕 띄워 한쪽 다리는 폴 뒤로, 다른 쪽 다리는 앞으로 쭉 곧게 뻗으며 우아한 원을 그리는 스핀입니다." },
      { id: "cupid", name: "큐피트 홀드 (Cupid Hold)", level: "★★★", grip: "바디 그립 (무릎/허벅지)", speed: "정지", desc: "공중에서 오직 한쪽 오금(무릎 뒤쪽)과 골반의 마찰력만으로 매달려 양손을 완전히 놓는 정적 예술 동작입니다." }
    ];

    const activeSpin = state.spinId ? spins.find(s => s.id === state.spinId) : spins[0];

    const triggerSpin = (id: string) => {
      setState({ spinId: id, isSpinning: true });
      setTimeout(() => {
        setState(prev => ({ ...prev, isSpinning: false }));
      }, 3000);
      onPointsEarned(30, `💃 폴댄스 [${spins.find(s => s.id === id)?.name}] 스핀 자세를 연구했습니다!`);
    };

    return (
      <div className="space-y-4">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Flame className="w-4 h-4 text-pink-500" /> 공중 스핀 역학 및 자세 시뮬레이터
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-50 border-2 border-slate-900 rounded-2xl p-4 flex flex-col justify-center items-center min-h-[180px] relative overflow-hidden">
            {/* Spinning Pole visual representation */}
            <div className="absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-2.5 bg-slate-300 rounded-full shadow-inner border border-slate-400"></div>
            
            {/* Figure representation with CSS animation */}
            <div
              className={`w-14 h-14 rounded-full border-4 border-pink-500 bg-pink-100 flex items-center justify-center text-xl font-extrabold z-10 ${
                state.isSpinning ? "animate-spin" : ""
              }`}
              style={{
                animationDuration: activeSpin?.id === "carousel" ? "1s" : "2s",
                transform: state.isSpinning ? "" : "translateY(10px) rotate(15deg)"
              }}
            >
              💃
            </div>

            <div className="text-[10px] font-black text-slate-400 mt-6 z-10">
              {state.isSpinning ? "💫 활발하게 스피닝 모드 작동 중!" : "⏸ 정지됨 - 스핀을 작동해보세요."}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              원하는 기술을 클릭해 보세요. 폴과 마찰 각도를 물리적으로 셋팅해 우아한 궤적 스핀을 발생시킵니다!
            </p>
            <div className="flex flex-col gap-2">
              {spins.map(s => (
                <button
                  key={s.id}
                  onClick={() => triggerSpin(s.id)}
                  className={`p-2.5 rounded-xl border-2 text-left font-bold text-xs transition-all cursor-pointer ${
                    activeSpin?.id === s.id
                      ? "bg-pink-500 text-white border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                      : "bg-white text-slate-800 border-slate-200 hover:border-slate-400"
                  }`}
                >
                  <div className="flex justify-between">
                    <span>{s.name}</span>
                    <span className={activeSpin?.id === s.id ? "text-white" : "text-pink-500"}>난이도 {s.level}</span>
                  </div>
                </button>
              ))}
            </div>

            {activeSpin && (
              <div className="bg-pink-50/50 p-3 rounded-xl border border-pink-200 text-[11px] font-semibold text-pink-900 leading-relaxed">
                🎯 <strong>추천 그립법:</strong> {activeSpin.grip} | <strong>속도강도:</strong> {activeSpin.speed} <br />
                {activeSpin.desc}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 2. TXT: Fan Chant & Track lyric Matcher
  if (hobbyId === "txt") {
    const lyricChallenges = [
      {
        song: "어느날 머리에서 뿔이 자랐다 (CROWN)",
        snippet: "머리에 뿔이 솟아! 하지만 난 마음에 들어. 너는 나의 [ ? ]가 되어줘.",
        options: ["왕관 (Crown)", "날개 (Wings)", "우산", "친구"],
        correct: 0,
        tip: "머리에서 자라난 뿔이 어느 날 빛나는 '왕관(Crown)'으로 바뀐다는 투바투 데뷔 명곡의 핵심 상징물입니다!"
      },
      {
        song: "5시 53분의 하늘에서 발견한 너와 나",
        snippet: "개와 늑대의 시간, 그 오렌지빛 마법 속에 너와 나. 5시 [ ? ]분 우린 춤을 춰.",
        options: ["20", "53", "45", "30"],
        correct: 1,
        tip: "노래 제목 자체에 시간의 수수께끼 힌트가 고스란히 담겨 있는 감성 댄스 명곡입니다!"
      }
    ];

    const currentIdx = state.lyricIdx || 0;
    const activeChallenge = lyricChallenges[currentIdx];

    const checkAnswer = (selectedIdx: number) => {
      if (state.answered) return;
      const isCorrect = selectedIdx === activeChallenge.correct;
      setState(prev => ({ ...prev, answered: true, selectedIdx, isCorrect }));
      if (isCorrect) {
        onPointsEarned(40, `🎤 TXT 가사 퀴즈 [${activeChallenge.song}] 완벽히 통과!`);
      }
    };

    const nextChallenge = () => {
      setState({ lyricIdx: (currentIdx + 1) % lyricChallenges.length });
    };

    return (
      <div className="space-y-4">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Music className="w-4 h-4 text-sky-500" /> TXT 수록곡 앨범 가사 퀴즈 맞추기
        </h4>
        <div className="p-4 bg-gradient-to-br from-sky-50 to-indigo-50/20 border-2 border-slate-900 rounded-2xl">
          <span className="text-[9px] font-black bg-slate-900 text-white px-2 py-0.5 rounded-full mb-2 inline-block">
            ALBUM TRACK: {activeChallenge.song}
          </span>
          <p className="text-xs font-black text-slate-800 my-2 leading-relaxed italic bg-white p-3 rounded-xl border border-slate-100">
            "{activeChallenge.snippet}"
          </p>

          <div className="grid grid-cols-2 gap-2 mt-4">
            {activeChallenge.options.map((opt, idx) => (
              <button
                key={idx}
                disabled={state.answered}
                onClick={() => checkAnswer(idx)}
                className={`p-2.5 rounded-xl border-2 text-xs font-bold transition-all text-left cursor-pointer ${
                  state.answered
                    ? idx === activeChallenge.correct
                      ? "bg-emerald-500 border-slate-900 text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                      : state.selectedIdx === idx
                        ? "bg-red-500 border-slate-900 text-white"
                        : "bg-white text-slate-400 border-slate-100"
                    : "bg-white hover:border-slate-800 text-slate-700 border-slate-200"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {state.answered && (
            <div className="mt-4 animate-in slide-in-from-bottom-2 duration-200">
              <div className={`p-3 rounded-xl text-[11px] font-bold ${state.isCorrect ? "bg-emerald-50 border border-emerald-200 text-emerald-800" : "bg-red-50 border border-red-200 text-red-800"}`}>
                {state.isCorrect ? "🎉 정답입니다! 공식 모아(MOA) 1등급의 완벽한 암기력이네요!" : "❌ 아쉽습니다! 다시 복습해 보실까요?"}
                <p className="text-[10px] text-slate-500 font-bold mt-1.5 leading-relaxed">{activeChallenge.tip}</p>
              </div>
              <button
                onClick={nextChallenge}
                className="mt-3 px-4 py-1.5 bg-slate-900 text-white text-[10px] font-black rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-slate-800 cursor-pointer"
              >
                다음 노래 가사 도전하기 ➔
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 3. SWIMMING: Pace & Calories Calculator
  if (hobbyId === "swimming") {
    const styles = [
      { id: "freestyle", name: "자유형 (Freestyle)", factor: 10 },
      { id: "breaststroke", name: "평영 (Breaststroke)", factor: 8 },
      { id: "butterfly", name: "접영 (Butterfly)", factor: 14 },
      { id: "backstroke", name: "배영 (Backstroke)", factor: 7 }
    ];

    const weight = state.weight || 65;
    const distance = state.distance || 500;
    const selectedStyle = state.styleId ? styles.find(s => s.id === state.styleId) : styles[0];

    const calculate = () => {
      // rough formulas
      const styleObj = selectedStyle || styles[0];
      const durationMin = Math.round(distance / 25); // estimate 25m/min
      const calories = Math.round(durationMin * (styleObj.factor * (weight / 60)));
      setState(prev => ({ ...prev, calculated: true, calories, duration: durationMin }));
      onPointsEarned(30, `🏊 수영 페이스 계산기 작동 완료! 소모 칼로리: ${calories}kcal`);
    };

    return (
      <div className="space-y-4">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Droplets className="w-4 h-4 text-blue-500" /> 수영 페이스 및 전신 칼로리 계산기
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white border-2 border-slate-900 rounded-2xl p-4 space-y-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <div>
              <label className="text-[11px] font-black text-slate-600 block mb-1">나의 체중 (kg)</label>
              <input
                type="number"
                value={weight}
                onChange={e => setState(prev => ({ ...prev, weight: Number(e.target.value) }))}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[11px] font-black text-slate-600 block mb-1">수영한 총 거리 (m)</label>
              <input
                type="number"
                step="50"
                value={distance}
                onChange={e => setState(prev => ({ ...prev, distance: Number(e.target.value) }))}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[11px] font-black text-slate-600 block mb-1">주요 연습 영법</label>
              <div className="grid grid-cols-2 gap-1.5">
                {styles.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setState(prev => ({ ...prev, styleId: s.id }))}
                    className={`p-2 rounded-lg border-2 text-[10px] font-black transition-all cursor-pointer ${
                      (state.styleId || "freestyle") === s.id
                        ? "bg-blue-500 text-white border-slate-900"
                        : "bg-slate-50 text-slate-700 border-slate-200"
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={calculate}
              className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 cursor-pointer"
            >
              📊 소모 칼로리 & 예상 소요 시간 계산
            </button>
          </div>

          <div className="bg-blue-50/40 border-2 border-dashed border-blue-200 rounded-2xl p-4 flex flex-col justify-center">
            {state.calculated ? (
              <div className="space-y-3 text-center animate-in zoom-in-95 duration-200">
                <span className="text-4xl">🔥</span>
                <h5 className="text-sm font-black text-blue-900">페이스 분석 결과</h5>
                <div className="grid grid-cols-2 gap-2 bg-white p-3 rounded-xl border border-blue-100">
                  <div className="text-center">
                    <span className="text-[10px] font-black text-slate-400">예상 소요 시간</span>
                    <p className="text-lg font-black text-slate-800">약 {state.duration}분</p>
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] font-black text-slate-400">열량 소모치</span>
                    <p className="text-lg font-black text-blue-600">{state.calories} kcal</p>
                  </div>
                </div>
                <p className="text-[10px] text-blue-800 font-bold leading-relaxed">
                  💡 {selectedStyle?.name || "자유형"}은 전신 유산소 효과가 무척 높습니다. 꾸준한 영법 호흡 조절을 유지해 어깨 관절 부상을 방지하세요!
                </p>
              </div>
            ) : (
              <div className="text-center text-slate-400 py-10 font-bold text-xs space-y-1">
                <span>📏</span>
                <p>체중과 거리를 입력한 뒤</p>
                <p>페이스 계산 버튼을 눌러보세요!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 4. SINGING: Vocal Tone & Stretching Tuning Guide
  if (hobbyId === "singing") {
    const pitches = [
      { note: "도 (Low C)", freq: "130.8 Hz", type: "흉성 공명", instruction: "턱을 당기고 가슴 부위에 손을 얹었을 때 잔잔한 공명 울림이 생기도록 아주 부드럽고 묵직하게 '아-' 소리를 길게 내세요." },
      { note: "솔 (Mid G)", freq: "196.0 Hz", type: "성대 접지", instruction: "입꼬리를 살짝 가로로 당기고 목구멍 뒤쪽 아치형 목젖을 충분히 위로 들어올려 소리의 통로를 시원하게 개방하세요." },
      { note: "높은 도 (High C)", freq: "261.6 Hz", type: "두성 공명", instruction: "양쪽 콧등 뒤쪽과 이마 부위 공기 주머니가 울린다는 감각으로 성대 뒤쪽을 가볍고 얇게 밀착해 가볍고 높은 공명을 빼내세요." }
    ];

    const activePitch = state.pitchIdx !== undefined ? pitches[state.pitchIdx] : null;

    const selectPitch = (idx: number) => {
      setState({ pitchIdx: idx, isTuning: true });
      setTimeout(() => setState(prev => ({ ...prev, isTuning: false })), 1200);
      onPointsEarned(30, `🎵 발성 피치 [${pitches[idx].note}] 트레이닝 진행 완료!`);
    };

    return (
      <div className="space-y-4">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Volume2 className="w-4 h-4 text-purple-500" /> 성대 보강 웜업 및 음역대 피치 트레이너
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              가창을 정식 시작하기 전, 아래 가이드 피치를 터치해 보세요. 성대를 부드럽게 이완시키고 공명 점막을 여는 최고의 발성 연습이 가동됩니다.
            </p>
            <div className="flex flex-col gap-2">
              {pitches.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => selectPitch(idx)}
                  className={`p-3 rounded-xl border-2 font-black text-xs text-left transition-all cursor-pointer ${
                    state.pitchIdx === idx
                      ? "bg-purple-600 text-white border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                      : "bg-white text-slate-800 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span>{p.note} 발성 음역</span>
                    <span className={`text-[9px] px-2 py-0.5 rounded-full ${state.pitchIdx === idx ? "bg-purple-800 text-white" : "bg-purple-50 text-purple-600"}`}>
                      {p.type}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-purple-50/50 border-2 border-slate-900 rounded-2xl p-4 flex flex-col justify-center relative overflow-hidden">
            {activePitch ? (
              <div className="space-y-3 animate-in fade-in duration-200">
                <div className="flex justify-between items-center border-b border-purple-200 pb-2">
                  <span className="text-[10px] font-black text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full">
                    진동 주파수: {activePitch.freq}
                  </span>
                  <div className={`w-3.5 h-3.5 rounded-full bg-purple-500 ${state.isTuning ? "animate-ping" : ""}`}></div>
                </div>
                <h5 className="text-xs font-black text-purple-900">🎤 후두 이완 실습 지침</h5>
                <p className="text-[11px] text-purple-950 font-bold leading-relaxed">
                  {activePitch.instruction}
                </p>
                <div className="bg-white p-2.5 rounded-xl text-[10px] font-bold text-slate-500">
                  ⚠️ 주의: 소리를 억지로 지르거나 목 근육을 수축시키지 말고, 편안한 숨소리 위에 목소리를 얹어주세요.
                </div>
              </div>
            ) : (
              <div className="text-center text-slate-400 py-10 font-bold text-xs space-y-1.5">
                <span className="text-4xl animate-pulse inline-block">🗣️</span>
                <p>피치 버튼을 하나 클릭하여</p>
                <p>후두개 이완 튜닝 지침을 확인하세요!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 5. KOREAN HISTORY: Timeline Order Drag Matching
  if (hobbyId === "koreanhistory") {
    const initialEvents = [
      { id: "e1", name: "한글 창제 및 반포 (조선 세종)", year: 1443 },
      { id: "e2", name: "고려 건국 (태조 왕건)", year: 918 },
      { id: "e3", name: "신라의 삼국 통일 완수", year: 676 },
      { id: "e4", name: "임진왜란 발발 (선조)", year: 1592 }
    ];

    const handleCheckOrder = (itemOrder: string[]) => {
      const sortedYears = [...initialEvents].sort((a, b) => a.year - b.year);
      const isCorrect = itemOrder.every((id, idx) => id === sortedYears[idx].id);
      
      setState(prev => ({ ...prev, checked: true, isCorrect }));
      if (isCorrect) {
        onPointsEarned(50, "🇰🇷 한국사 4대 사건 연대기 시간 타임라인 매칭 통과!");
      }
    };

    const list = state.list || ["e1", "e2", "e4", "e3"]; // shuffled initial

    const moveUp = (idx: number) => {
      if (idx === 0) return;
      const copy = [...list];
      const temp = copy[idx];
      copy[idx] = copy[idx - 1];
      copy[idx - 1] = temp;
      setState(prev => ({ ...prev, list: copy, checked: false }));
    };

    const moveDown = (idx: number) => {
      if (idx === list.length - 1) return;
      const copy = [...list];
      const temp = copy[idx];
      copy[idx] = copy[idx + 1];
      copy[idx + 1] = temp;
      setState(prev => ({ ...prev, list: copy, checked: false }));
    };

    return (
      <div className="space-y-4">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Award className="w-4 h-4 text-emerald-600" /> 국사 중요 사건 타임라인 순서 맞추기
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2 bg-slate-50 p-4 border-2 border-slate-900 rounded-2xl">
            <p className="text-[10px] text-slate-500 font-bold mb-2">
              아래 역사적 사건들을 <strong>과거에 일어난 연도 순(오래된 순)</strong>이 되도록 상하 버튼을 이용해 재배치해 보세요!
            </p>

            {list.map((id, idx) => {
              const ev = initialEvents.find(e => e.id === id)!;
              return (
                <div key={id} className="bg-white border border-slate-300 p-2.5 rounded-xl flex justify-between items-center font-bold text-xs shadow-sm">
                  <span>{ev.name}</span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => moveUp(idx)}
                      disabled={idx === 0}
                      className="w-5 h-5 bg-slate-100 rounded flex items-center justify-center text-[10px] hover:bg-slate-200 cursor-pointer disabled:opacity-40"
                    >
                      ▲
                    </button>
                    <button
                      onClick={() => moveDown(idx)}
                      disabled={idx === list.length - 1}
                      className="w-5 h-5 bg-slate-100 rounded flex items-center justify-center text-[10px] hover:bg-slate-200 cursor-pointer disabled:opacity-40"
                    >
                      ▼
                    </button>
                  </div>
                </div>
              );
            })}

            <button
              onClick={() => handleCheckOrder(list)}
              className="w-full mt-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
            >
              역사 검증하기 ✔
            </button>
          </div>

          <div className="flex flex-col justify-center">
            {state.checked ? (
              state.isCorrect ? (
                <div className="bg-emerald-50 border-2 border-emerald-500 p-5 rounded-2xl text-center space-y-3 animate-in zoom-in-95 duration-200">
                  <span className="text-4xl">🥇</span>
                  <h5 className="text-sm font-black text-emerald-800">역사 검증 완벽 성공!</h5>
                  <p className="text-xs font-bold text-emerald-950 leading-relaxed">
                    삼국통일(676년) ➔ 고려건국(918년) ➔ 한글창제(1443년) ➔ 임진왜란(1592년) 순서가 아주 명확하게 정렬되었습니다! 뛰어난 국사 고수십니다.
                  </p>
                </div>
              ) : (
                <div className="bg-rose-50 border-2 border-rose-500 p-5 rounded-2xl text-center space-y-2 animate-in zoom-in-95 duration-200">
                  <span className="text-4xl">❌</span>
                  <h5 className="text-sm font-black text-rose-800">정렬 오류 발생!</h5>
                  <p className="text-xs font-bold text-rose-950">
                    사건의 연대가 맞지 않습니다. 삼국통일과 고려건국, 한글 창제 시기를 다시 찬찬히 비교해 순서를 조율해 보세요.
                  </p>
                </div>
              )
            ) : (
              <div className="text-center text-slate-400 py-10 font-bold text-xs">
                <span className="text-4xl block mb-2">🕰️</span>
                <p>사건 순서를 이리저리 맞춘 뒤</p>
                <p>[역사 검증하기]를 눌러 정답을 검수해 보세요!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 6. READING: Book Curator & Daily tracker
  if (hobbyId === "reading") {
    const genres = [
      { id: "healing", label: "🌿 지치고 위로받고 싶을 때", book: "'불편한 편의점' - 김호연", desc: "고단한 하루의 끝, 작은 편의점에서 시작되는 가슴 따뜻한 소통과 힐링 위로의 걸작 이야기입니다." },
      { id: "knowledge", label: "🧠 지적 영감을 채우고 싶을 때", book: "'사피엔스' - 유발 하라리", desc: "인류가 어떻게 행성의 지배자가 되었는지 역사, 생물학, 고고학을 가로지르는 광활한 지성서입니다." },
      { id: "detective", label: "🔍 숨 막히는 긴장감을 느끼고 싶을 때", book: "'용의자 X의 헌신' - 히가시노 게이고", desc: "한 천재 수학자의 완벽한 살인 알리바이와 이를 파헤치는 천재 물리학자의 숨막히는 지능 싸움의 명작 소설." }
    ];

    const activeCur = state.curId ? genres.find(g => g.id === state.curId) : null;

    const selectGenre = (id: string) => {
      setState({ curId: id });
      onPointsEarned(30, `📚 독서 큐레이터 매칭 완료! 서적: ${genres.find(g => g.id === id)?.book}`);
    };

    return (
      <div className="space-y-4">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <BookOpen className="w-4 h-4 text-amber-500" /> 오늘의 감정 처방 독서 자동 큐레이션
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2.5">
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              지금 자신의 심리 상태와 감성적 방향에 부합하는 카테고리를 터치해 보세요. 선조 및 현대 베스트셀러 중 최적의 도서를 처방 큐레이팅해 드립니다!
            </p>
            <div className="flex flex-col gap-2">
              {genres.map(g => (
                <button
                  key={g.id}
                  onClick={() => selectGenre(g.id)}
                  className={`p-3 rounded-xl border-2 font-black text-xs text-left transition-all cursor-pointer ${
                    state.curId === g.id
                      ? "bg-amber-500 text-white border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                      : "bg-white text-slate-800 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-amber-50/40 border-2 border-slate-900 rounded-2xl p-4 flex flex-col justify-center">
            {activeCur ? (
              <div className="space-y-2.5 animate-in slide-in-from-right-3 duration-200">
                <span className="text-[9px] font-black bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full border border-amber-200">
                  처방 맞춤 도서 가이드
                </span>
                <h5 className="text-sm font-black text-amber-950 underline decoration-amber-500 decoration-2">
                  {activeCur.book}
                </h5>
                <p className="text-xs text-slate-600 font-bold leading-relaxed">
                  {activeCur.desc}
                </p>
                <div className="bg-white p-2.5 rounded-xl text-[10px] text-slate-400 font-bold border border-slate-100">
                  📖 <strong>독서 팁:</strong> 매일 10페이지씩 스마트폰을 비행기 모드로 전환하고 조용한 무인 존에서 정독해보세요!
                </div>
              </div>
            ) : (
              <div className="text-center text-slate-400 py-10 font-bold text-xs">
                <span className="text-4xl block mb-1">🔖</span>
                <p>현재 어떤 테마의 책이 끌리는지</p>
                <p>왼쪽에서 심리 상태를 탭해보세요!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 7. TABLE TENNIS: Spin Defend angle simulator
  if (hobbyId === "tabletennis") {
    const tableAngles = [
      { id: "top", name: "전진 탑스핀 대응", angle: "45도 하향 숙임", outcome: "상대방의 회전 반발력으로 공이 솟기 때문에, 라켓 면을 아래로 45도 가량 비스듬히 덮어주어야 테이블에 안전하게 착지합니다.", success: true },
      { id: "back", name: "하단 커트 백스핀 대응", angle: "80도 상향 개방", outcome: "공이 아래로 강하게 끌려 네트에 걸리기 때문에, 라켓을 눕혀 바닥을 들어올리듯 위로 쓸어넘겨야 안전하게 반사됩니다.", success: true },
      { id: "sidespin", name: "횡회전 스핀 대응", angle: "반대방향 측면 가이드", outcome: "회전의 반대 방향으로 라켓 좌우 위치를 미세 조율하여 가볍게 밀어내듯 밀어 타격해야 미끄러지지 않습니다.", success: true }
    ];

    const activeAngle = state.angleId ? tableAngles.find(a => a.id === state.angleId) : null;

    const selectAngle = (id: string) => {
      setState({ angleId: id });
      onPointsEarned(35, `🏓 탁구 [${tableAngles.find(a => a.id === id)?.name}] 대응 타각 연구 완료!`);
    };

    return (
      <div className="space-y-4">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Target className="w-4 h-4 text-green-600" /> 상대방 스핀 타격 라켓 각도 매칭 시뮬레이터
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-50 border-2 border-slate-900 p-4 rounded-2xl flex flex-col justify-center items-center min-h-[160px]">
            {/* Visual Paddle illustration using CSS */}
            <div
              className="w-20 h-16 bg-red-500 rounded-full border-4 border-slate-900 shadow-lg relative flex items-center justify-center transition-transform duration-300"
              style={{
                transform: state.angleId === "top" ? "rotateX(40deg) rotateY(10deg)" : state.angleId === "back" ? "rotateX(-30deg)" : "rotate(15deg)"
              }}
            >
              <div className="absolute bottom-[-16px] w-4 h-12 bg-orange-700 border-2 border-slate-900 rounded-b"></div>
              <span className="text-xs text-white font-black select-none">🏓 라켓</span>
            </div>
            <span className="text-[10px] font-black text-slate-400 mt-6 block">
              라켓 시뮬레이션 각도: {activeAngle ? activeAngle.angle : "정상 각도(0도)"}
            </span>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              상대방의 구종 스핀 속성에 맞추어 정확한 라켓 각도를 매칭해 격렬한 커트 볼을 유연하게 반사해 보세요!
            </p>
            <div className="flex flex-col gap-2">
              {tableAngles.map(a => (
                <button
                  key={a.id}
                  onClick={() => selectAngle(a.id)}
                  className={`p-2.5 rounded-xl border-2 font-black text-xs text-left transition-all cursor-pointer ${
                    state.angleId === a.id
                      ? "bg-green-600 text-white border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                      : "bg-white text-slate-800 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {a.name}
                </button>
              ))}
            </div>

            {activeAngle && (
              <div className="bg-green-50 p-3 rounded-xl border border-green-200 text-[11px] font-semibold text-green-900 leading-relaxed">
                🎯 <strong>권장 각도법:</strong> {activeAngle.angle} <br />
                {activeAngle.outcome}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 9. TAEKWONDO: Belt Progression Drawer
  if (hobbyId === "taekwondo") {
    const belts = [
      { id: "white", name: "흰 띠 (White)", level: "무급", meaning: "태권도 입문을 상징하며 아무것도 그려지지 않은 새하얀 백지 위에 찬란하게 첫 품새의 밑그림을 그리는 시작을 뜻합니다.", skill: "기본 주먹 지르기 & 앞차기" },
      { id: "yellow", name: "노란 띠 (Yellow)", level: "8급~7급", meaning: "싹이 터 땅속을 뚫고 솟아오르는 새싹의 노란 빛깔처럼, 기초적인 기술이 체내에 정착되고 있는 성장 단계입니다.", skill: "안막기 & 돌려차기" },
      { id: "blue", name: "파란 띠 (Blue)", level: "6급~5급", meaning: "하늘 높이 우거지는 푸른 수목처럼 태권도 영법과 격투 응용력이 한층 높고 위엄 있게 도약하는 단계입니다.", skill: "옆차기 & 뒤차기" },
      { id: "red", name: "빨간 띠 (Red)", level: "2급~1급", meaning: "강렬하게 타오르는 붉은 태양의 에너지를 담아 가공할 공격력을 확보했으나, 스스로 감정을 절제하고 조율하는 훈련 단계입니다.", skill: "뒤후리기 & 턴차기" },
      { id: "black", name: "검은 띠 (Black)", level: "1단(품) 이상", meaning: "흰 띠와 정반대로 태권도의 모든 기술과 고통을 이겨내고 온몸에 완전히 응집하여 드디어 무도인으로서 완성되었음을 상징합니다.", skill: "태극 8장 전체 & 격파" }
    ];

    const activeBelt = state.beltId ? belts.find(b => b.id === state.beltId) : belts[0];

    const selectBelt = (id: string) => {
      setState({ beltId: id });
      onPointsEarned(30, `🥋 태권도 [${belts.find(b => b.id === id)?.name}] 품격 가이드 정독 완료!`);
    };

    return (
      <div className="space-y-4">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Shield className="w-4 h-4 text-red-600" /> 태권도 승급 띠 progression 및 품새 수련 가이드
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3 bg-slate-50 p-4 border-2 border-slate-900 rounded-2xl">
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              자신의 현재 목표 띠 또는 관심 있는 수련 단계를 터치해보세요. 그 띠에 부여된 역사적 영적 의미와 중점 수련 무도를 보여드립니다.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {belts.map(b => (
                <button
                  key={b.id}
                  onClick={() => selectBelt(b.id)}
                  className={`px-3 py-1.5 rounded-full border-2 text-[10px] font-black transition-all cursor-pointer ${
                    activeBelt?.id === b.id
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-800 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {b.name}
                </button>
              ))}
            </div>

            {activeBelt && (
              <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-1.5 text-xs">
                <div className="flex justify-between items-center border-b border-dashed border-slate-100 pb-1.5">
                  <span className="font-extrabold text-slate-900">수련 급수: {activeBelt.level}</span>
                  <span className="text-[10px] text-red-600 font-black">중점: {activeBelt.skill}</span>
                </div>
                <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
                  <strong>띠의 무도학적 의미:</strong> <br />
                  {activeBelt.meaning}
                </p>
              </div>
            )}
          </div>

          <div className="bg-red-50/20 border-2 border-dashed border-red-200 rounded-2xl p-4 flex flex-col justify-center items-center text-center">
            {/* Belt visual representation */}
            <div className="w-full max-w-[180px] h-6 border-2 border-slate-900 rounded-full overflow-hidden flex shadow-inner relative items-center justify-center">
              <div
                className={`w-full h-full transition-colors duration-300 ${
                  activeBelt?.id === "white"
                    ? "bg-white"
                    : activeBelt?.id === "yellow"
                      ? "bg-yellow-400"
                      : activeBelt?.id === "blue"
                        ? "bg-blue-600"
                        : activeBelt?.id === "red"
                          ? "bg-red-600"
                          : "bg-slate-900"
                }`}
              ></div>
              <div className="absolute right-8 top-0 bottom-0 w-4 bg-slate-900/10"></div>
              <div className="absolute left-8 top-0 bottom-0 w-4 bg-slate-900/10"></div>
            </div>
            <span className="text-[10px] font-black text-slate-800 mt-3">
              현재 탐구 중인 수련 띠: <strong className="text-red-600">{activeBelt?.name}</strong>
            </span>
            <div className="bg-white p-3 rounded-xl border border-red-100 mt-4 text-[10px] text-slate-400 font-bold">
              👊 <strong>태권 명언:</strong> "태권도는 발로 치고 주먹으로 지르는 단순 외공이 아닌, 나를 다스리는 숭고한 정신 무도입니다."
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 10. MINECRAFT: Consolidated Simulator (Crafting + Hypixel + YouTuber)
  if (hobbyId === "minecraft") {
    const activeSubTab = state.activeSubTab || "crafting";

    const setSubTab = (tab: string) => {
      setState((prev: any) => ({ ...prev, activeSubTab: tab }));
    };

    // Sub-tab 1: Crafting table
    const grid = state.grid || Array(9).fill(null);
    const materials = [
      { id: "diamond", name: "다이아", emoji: "💎" },
      { id: "stick", name: "막대기", emoji: "🥢" },
      { id: "coal", name: "석탄", emoji: "⚫" },
      { id: "wood", name: "나무판자", emoji: "🪵" }
    ];
    const handleCellClick = (cellIdx: number) => {
      const activeMat = state.selectedMaterial || "diamond";
      const copy = [...grid];
      if (copy[cellIdx] === activeMat) {
        copy[cellIdx] = null;
      } else {
        copy[cellIdx] = activeMat;
      }
      setState((prev: any) => ({ ...prev, grid: copy }));
    };
    const selectMaterial = (matId: string) => {
      setState((prev: any) => ({ ...prev, selectedMaterial: matId }));
    };
    const checkRecipe = () => {
      const isPickaxe =
        grid[0] === "diamond" &&
        grid[1] === "diamond" &&
        grid[2] === "diamond" &&
        grid[4] === "stick" &&
        grid[7] === "stick" &&
        grid[3] === null && grid[5] === null && grid[6] === null && grid[8] === null;

      const isTorch =
        grid[1] === "coal" &&
        grid[4] === "stick" &&
        grid[0] === null && grid[2] === null && grid[3] === null && grid[5] === null && grid[6] === null && grid[7] === null && grid[8] === null;

      const isChest =
        grid[0] === "wood" &&
        grid[1] === "wood" &&
        grid[2] === "wood" &&
        grid[3] === "wood" &&
        grid[4] === null &&
        grid[5] === "wood" &&
        grid[6] === "wood" &&
        grid[7] === "wood" &&
        grid[8] === "wood";

      let craftedItem = "";
      if (isPickaxe) craftedItem = "다이아몬드 곡괭이 ⛏️";
      if (isTorch) craftedItem = "횃불 🕯️";
      if (isChest) craftedItem = "상자 📦";

      setState((prev: any) => ({ ...prev, craftedItem, checked: true }));
      if (craftedItem) {
        onPointsEarned(50, `⛏️ 마인크래프트 [${craftedItem}] 조합 완성 성공!`);
      }
    };
    const clearGrid = () => {
      setState((prev: any) => ({ ...prev, grid: Array(9).fill(null), selectedMaterial: "diamond", craftedItem: "", checked: false }));
    };

    // Sub-tab 2: Hypixel
    const minions = [
      { id: "snow", name: "눈 미니언 (Snow)", basePrice: 600000, hourlyCoins: 520, tip: "다이아몬드 스프레딩을 업그레이드 장착할 시 최고의 고정 코인 수익을 가져다주는 검증된 일꾼입니다." },
      { id: "clay", name: "점토 미니언 (Clay)", basePrice: 150000, hourlyCoins: 410, tip: "초기 가성비 장벽이 낮으며 대량의 스킬 경험치를 제공하므로 초반 기지에 다수를 채택하기 무척 훌륭합니다." },
      { id: "melon", name: "멜론 미니언 (Melon)", basePrice: 400000, hourlyCoins: 480, tip: "농사 전공 플레이어들의 스킬 성장 및 컬렉션 수집을 빠르게 충족해 주는 최애 작물 수집 전용 일꾼." }
    ];
    const hypixelLvl = state.hypixel_lvl || 5;
    const hypixelMinionId = state.hypixel_minionId || "snow";
    const selectedMinion = minions.find(m => m.id === hypixelMinionId) || minions[0];
    const calculateMinion = () => {
      const multiplier = 1 + (hypixelLvl - 1) * 0.15;
      const dailyCoins = Math.round(selectedMinion.hourlyCoins * 24 * multiplier);
      const weeklyCoins = Math.round(dailyCoins * 7);
      setState((prev: any) => ({
        ...prev,
        hypixel_calculated: true,
        hypixel_dailyCoins: dailyCoins,
        hypixel_weeklyCoins: weeklyCoins
      }));
      onPointsEarned(35, `🎮 하이픽셀 스카이블럭 [${selectedMinion.name}] 미니언 수익 계산기 가동!`);
    };

    // Sub-tab 3: YouTuber
    const subs = state.youtuber_subs || 1200;
    const views = state.youtuber_views || 4500;
    const ytHistory = state.youtuber_history || [];
    const makeYtChoice = (type: string) => {
      let subInc = 0;
      let viewInc = 0;
      let logMsg = "";

      if (type === "bedwars") {
        subInc = Math.round(150 + Math.random() * 200);
        viewInc = Math.round(1200 + Math.random() * 1000);
        logMsg = "🎬 [베드워즈 100킬 스피드런] 방송 진행! 화려한 PVP 실력으로 고정팬이 유입되었습니다.";
      } else if (type === "clickbait") {
        subInc = Math.round(50 + Math.random() * 50);
        viewInc = Math.round(3000 + Math.random() * 2000);
        logMsg = "😱 [빨간색 화살표와 놀란 표정 어그로 썸네일] 게재! 유동 조회수가 대폭발했으나 구독 전환은 조금 낮습니다.";
      } else if (type === "collab") {
        subInc = Math.round(400 + Math.random() * 300);
        viewInc = Math.round(5000 + Math.random() * 4000);
        logMsg = "🤝 [백만 유튜버와 야생 동맹 생존] 합방! 타 크리에이터의 팬덤 낙수효과로 구독자가 어마어마하게 떡상했습니다!";
      }

      setState((prev: any) => ({
        ...prev,
        youtuber_subs: subs + subInc,
        youtuber_views: views + viewInc,
        youtuber_history: [logMsg, ...ytHistory.slice(0, 2)]
      }));
      onPointsEarned(35, `📹 유튜브 콘텐츠 기획 가동! 구독자 +${subInc}명 증가!`);
    };

    return (
      <div className="space-y-4">
        {/* Minecraft Sub-Tab Bar */}
        <div className="flex gap-1.5 border-b-2 border-slate-900 pb-2 overflow-x-auto">
          <button
            onClick={() => setSubTab("crafting")}
            className={`px-3 py-1.5 rounded-lg border-2 text-[10px] md:text-[11px] font-black transition-all cursor-pointer whitespace-nowrap ${
              activeSubTab === "crafting"
                ? "bg-green-600 text-white border-slate-900"
                : "bg-white text-slate-700 border-slate-200 hover:border-slate-400"
            }`}
          >
            🪵 야생 조합대
          </button>
          <button
            onClick={() => setSubTab("hypixel")}
            className={`px-3 py-1.5 rounded-lg border-2 text-[10px] md:text-[11px] font-black transition-all cursor-pointer whitespace-nowrap ${
              activeSubTab === "hypixel"
                ? "bg-indigo-600 text-white border-slate-900"
                : "bg-white text-slate-700 border-slate-200 hover:border-slate-400"
            }`}
          >
            💎 하이픽셀 스카이블럭
          </button>
          <button
            onClick={() => setSubTab("youtuber")}
            className={`px-3 py-1.5 rounded-lg border-2 text-[10px] md:text-[11px] font-black transition-all cursor-pointer whitespace-nowrap ${
              activeSubTab === "youtuber"
                ? "bg-rose-600 text-white border-slate-900"
                : "bg-white text-slate-700 border-slate-200 hover:border-slate-400"
            }`}
          >
            📹 유튜버 성장기
          </button>
        </div>

        {/* Content based on sub-tab */}
        {activeSubTab === "crafting" && (
          <div className="animate-in fade-in duration-200">
            <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5 mb-3">
              <Hammer className="w-4 h-4 text-green-700" /> 가상 조합대(Crafting Table) 아이템 제작 조합법 실습
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4 bg-emerald-50/50 p-4 border-4 border-slate-900 rounded-3xl">
                <p className="text-[10px] text-slate-500 font-bold">
                  아래 재료를 선택한 뒤, 3x3 격자를 터치하여 조합법을 완성하고 제작해 보세요! <br />
                  💡 <strong>힌트:</strong> 다이아 곡괭이(윗줄 다이아 3개, 기둥 막대기 2개) | 횃불(가운데 상단 석탄, 정중앙 막대기) | 상자(정중앙을 제외한 주변 8칸 모두 나무판자)
                </p>

                {/* Material selector */}
                <div className="flex gap-2.5 items-center bg-white p-2.5 rounded-xl border-2 border-slate-900 overflow-x-auto">
                  <span className="text-[10px] font-black text-slate-400 whitespace-nowrap">재료 가방:</span>
                  {materials.map(m => (
                    <button
                      key={m.id}
                      onClick={() => selectMaterial(m.id)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                        (state.selectedMaterial || "diamond") === m.id
                          ? "bg-slate-900 text-white"
                          : "bg-slate-50 hover:bg-slate-100 text-slate-800"
                      }`}
                    >
                      <span>{m.emoji}</span>
                      <span>{m.name}</span>
                    </button>
                  ))}
                </div>

                {/* 3x3 Grid */}
                <div className="flex justify-center py-2">
                  <div className="grid grid-cols-3 gap-2 bg-slate-800 p-3 rounded-2xl border-4 border-slate-900">
                    {grid.map((cell: string | null, idx: number) => {
                      const matObj = cell ? materials.find(m => m.id === cell) : null;
                      return (
                        <button
                          key={idx}
                          onClick={() => handleCellClick(idx)}
                          className="w-14 h-14 bg-slate-700/80 hover:bg-slate-600 border-2 border-slate-900 rounded-lg flex items-center justify-center text-2xl transition-all cursor-pointer shadow-inner relative"
                        >
                          {matObj ? matObj.emoji : ""}
                          <span className="absolute bottom-0.5 right-1 text-[8px] font-bold text-slate-400/60 select-none">
                            {idx + 1}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={checkRecipe}
                    className="flex-1 py-2 bg-green-600 hover:bg-green-700 text-white text-xs font-black rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 cursor-pointer"
                  >
                    🛠️ 조합 제작 구동
                  </button>
                  <button
                    onClick={clearGrid}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 border-2 border-slate-900 text-slate-800 text-xs font-black rounded-xl cursor-pointer"
                  >
                    비우기
                  </button>
                </div>
              </div>

              <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-5 flex flex-col justify-center items-center">
                {state.checked ? (
                  state.craftedItem ? (
                    <div className="text-center space-y-3 animate-in zoom-in-95 duration-200">
                      <span className="text-5xl">🔨</span>
                      <h5 className="text-sm font-black text-green-800">조합대 제작 대성공!</h5>
                      <div className="bg-white border-2 border-slate-900 p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] inline-block">
                        <span className="text-xs font-bold text-slate-500 block">제작 완료 아이템</span>
                        <span className="text-lg font-black text-slate-900">{state.craftedItem}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-bold leading-relaxed">
                        조합 격자 배치가 정밀하게 매칭되었습니다! 인벤토리에 보관되었습니다.
                      </p>
                    </div>
                  ) : (
                    <div className="text-center space-y-3 animate-in zoom-in-95 duration-200">
                      <span className="text-5xl">🌫️</span>
                      <h5 className="text-sm font-black text-red-700">조합법 일치 실패!</h5>
                      <p className="text-xs font-bold text-slate-500 leading-relaxed">
                        조합대 배치법이 어떤 공식 레시피와도 호환되지 않습니다. <br />
                        나무판자로 격자를 가득 메워 상자를 만들거나, 다이아 곡괭이 형상을 본떠보세요!
                      </p>
                    </div>
                  )
                ) : (
                  <div className="text-center text-slate-400 py-10 font-bold text-xs">
                    <span className="text-5xl block mb-2">📦</span>
                    <p>격자에 아이템을 올바르게 채운 뒤</p>
                    <p>[조합 제작 구동]을 터치하세요!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeSubTab === "hypixel" && (
          <div className="animate-in fade-in duration-200">
            <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5 mb-3">
              <Coins className="w-4 h-4 text-indigo-500" /> 스카이블럭 미니언 일일 코인 및 아이템 생산력 계산기
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border-2 border-slate-900 rounded-2xl p-4 space-y-3">
                <div>
                  <label className="text-[11px] font-black text-slate-600 block mb-1">탐구 대상 미니언 종류</label>
                  <div className="flex gap-2">
                    {minions.map(m => (
                      <button
                        key={m.id}
                        onClick={() => setState((prev: any) => ({ ...prev, hypixel_minionId: m.id }))}
                        className={`flex-1 py-1.5 rounded-lg border-2 text-[10px] font-black transition-all cursor-pointer ${
                          hypixelMinionId === m.id
                            ? "bg-indigo-600 text-white border-slate-900"
                            : "bg-slate-50 text-slate-700 border-slate-200"
                        }`}
                      >
                        {m.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[11px] font-black text-slate-600">미니언 수련 티어 (Lv. {hypixelLvl})</label>
                    <span className="text-[10px] text-slate-400 font-bold">배율: x{(1 + (hypixelLvl - 1) * 0.15).toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="11"
                    value={hypixelLvl}
                    onChange={(e) => setState((prev: any) => ({ ...prev, hypixel_lvl: parseInt(e.target.value) }))}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] font-black text-slate-400 px-1 mt-0.5">
                    <span>Lv.1 (기본)</span>
                    <span>Lv.5 (중급)</span>
                    <span>Lv.11 (최대)</span>
                  </div>
                </div>

                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[10px] font-bold text-amber-900 leading-relaxed">
                  📢 <strong>미니언 꿀팁:</strong> {selectedMinion.tip}
                </div>

                <button
                  onClick={calculateMinion}
                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 cursor-pointer"
                >
                  📊 일일/주간 코인 생산성 계산하기
                </button>
              </div>

              <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-5 flex flex-col justify-center items-center">
                {state.hypixel_calculated ? (
                  <div className="text-center space-y-3.5 animate-in zoom-in-95 duration-200 w-full">
                    <span className="text-4xl">💰</span>
                    <h5 className="text-sm font-black text-slate-800">[{selectedMinion.name}] 예상 정산 보고서</h5>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white border-2 border-slate-900 p-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        <span className="text-[9px] font-bold text-slate-400 block">24시간 기준 (일일)</span>
                        <span className="text-sm font-black text-emerald-600">+{state.hypixel_dailyCoins?.toLocaleString()} Coins</span>
                      </div>
                      <div className="bg-white border-2 border-slate-900 p-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        <span className="text-[9px] font-bold text-slate-400 block">7일 기준 (주간)</span>
                        <span className="text-sm font-black text-indigo-600">+{state.hypixel_weeklyCoins?.toLocaleString()} Coins</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-500 font-bold leading-relaxed">
                      자동 수집 아이템 가치(Bazaar 시세)를 종합 합산한 계산 결과입니다.
                    </p>
                  </div>
                ) : (
                  <div className="text-center text-slate-400 py-10 font-bold text-xs">
                    <span className="text-5xl block mb-2">💎</span>
                    <p>미니언 정보와 티어 단계를 맞춘 후</p>
                    <p>[생산성 계산하기]를 클릭해 보세요!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeSubTab === "youtuber" && (
          <div className="animate-in fade-in duration-200">
            <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5 mb-3">
              <Video className="w-4 h-4 text-emerald-500" /> 신입 마인크래프트 유튜버 구독자 떡상 시뮬레이터
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900 border-4 border-slate-950 text-white p-5 rounded-2xl space-y-4 shadow-xl">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <span className="text-xs text-emerald-400 font-extrabold flex items-center gap-1">
                    <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-ping"></span> LIVE STUDIO
                  </span>
                  <span className="text-[10px] font-bold text-slate-400">채널 수익 창출 심사 중</span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                    <span className="text-[10px] text-slate-400 block font-bold">누적 구독자 수</span>
                    <span className="text-2xl font-black text-emerald-400">{subs.toLocaleString()} 명</span>
                  </div>
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                    <span className="text-[10px] text-slate-400 block font-bold">누적 조회수</span>
                    <span className="text-xl font-black text-slate-200">{views.toLocaleString()} 회</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-black text-slate-400 block">콘텐츠 기획 전략 실행:</span>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => makeYtChoice("bedwars")}
                      className="w-full py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-emerald-500 text-[11px] font-black rounded-lg transition-all text-left px-3 cursor-pointer text-slate-100"
                    >
                      ⚡ 베드워즈 100킬 스피드런 스트리밍하기
                    </button>
                    <button
                      onClick={() => makeYtChoice("clickbait")}
                      className="w-full py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-emerald-500 text-[11px] font-black rounded-lg transition-all text-left px-3 cursor-pointer text-slate-100"
                    >
                      🔥 자극적인 어그로 썸네일 카피라이팅 적용
                    </button>
                    <button
                      onClick={() => makeYtChoice("collab")}
                      className="w-full py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-emerald-500 text-[11px] font-black rounded-lg transition-all text-left px-3 cursor-pointer text-slate-100"
                    >
                      👑 유명 마인크래프트 BJ와 멀티 합방 기획
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-black text-slate-500 block mb-2">실시간 유튜브 스튜디오 로그:</span>
                  {ytHistory.length === 0 ? (
                    <div className="text-center py-12 text-slate-400 font-bold text-xs">
                      📼 기획 버튼을 터치해 채널 성장을 발동시키세요!
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-[160px] overflow-y-auto">
                      {ytHistory.map((log: string, idx: number) => (
                        <div key={idx} className="p-2.5 bg-white border border-slate-200 rounded-xl text-[10px] font-bold text-slate-600 leading-relaxed animate-in slide-in-from-bottom-2 duration-200">
                          {log}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 bg-emerald-50 border border-emerald-100 p-2.5 rounded-xl text-[9px] text-emerald-800 font-bold leading-relaxed">
                  ⭐ <strong>채널 팁:</strong> 실력 위주의 베드워즈 콘텐츠와 어그로 썸네일, 타 인플루언서와의 협업을 골고루 섞어주어야 이탈율(Bounce rate)을 줄일 수 있습니다.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 11. GEOGRAPHY: Flags & Capital guesser
  if (hobbyId === "geography") {
    const questions = [
      { country: "프랑스 (France)", flag: "🇫🇷", capital: "파리 (Paris)", choices: ["리옹", "베를린", "파리 (Paris)", "런던"] },
      { country: "일본 (Japan)", flag: "🇯🇵", capital: "도쿄 (Tokyo)", choices: ["오사카", "도쿄 (Tokyo)", "교토", "서울"] },
      { country: "미국 (USA)", flag: "🇺🇸", capital: "워싱턴 D.C. (Washington D.C.)", choices: ["뉴욕", "워싱턴 D.C. (Washington D.C.)", "로스앤젤레스", "시카고"] }
    ];

    const currentQIdx = state.qIdx || 0;
    const activeQ = questions[currentQIdx];

    const selectCapital = (choice: string) => {
      if (state.answered) return;
      const isCorrect = choice === activeQ.capital;
      setState(prev => ({ ...prev, answered: true, selectedChoice: choice, isCorrect }));
      if (isCorrect) {
        onPointsEarned(35, `🗺️ 세계 수도 [${activeQ.country}] 맞추기 성공!`);
      }
    };

    const nextQ = () => {
      setState({ qIdx: (currentQIdx + 1) % questions.length });
    };

    return (
      <div className="space-y-4">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Globe className="w-4 h-4 text-indigo-500" /> 세계 주요 국가 수도 & 국기 맞추기 트레이너
        </h4>
        <div className="bg-slate-50 border-2 border-slate-900 rounded-2xl p-4">
          <div className="text-center space-y-2 py-4">
            <span className="text-6xl block select-none animate-bounce" style={{ animationDuration: "2s" }}>{activeQ.flag}</span>
            <span className="text-xs bg-slate-900 text-white px-3 py-1 rounded-full font-black">
              국가명: {activeQ.country}
            </span>
            <h5 className="text-sm font-black text-slate-800">이 나라의 공식 수도는 어디일까요?</h5>
          </div>

          <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
            {activeQ.choices.map((c, idx) => (
              <button
                key={idx}
                disabled={state.answered}
                onClick={() => selectCapital(c)}
                className={`p-2.5 rounded-xl border-2 text-xs font-bold transition-all text-center cursor-pointer ${
                  state.answered
                    ? c === activeQ.capital
                      ? "bg-emerald-500 border-slate-900 text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                      : state.selectedChoice === c
                        ? "bg-red-500 border-slate-900 text-white"
                        : "bg-white text-slate-300 border-slate-100"
                    : "bg-white hover:border-slate-800 text-slate-700 border-slate-200"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {state.answered && (
            <div className="mt-4 text-center space-y-3 animate-in slide-in-from-bottom-2 duration-200">
              <span className={`text-xs font-extrabold ${state.isCorrect ? "text-emerald-600" : "text-red-500"}`}>
                {state.isCorrect ? "🎉 정답입니다! 세계 지리 고수의 완벽한 판단입니다." : `❌ 오답입니다! 올바른 수도는 [${activeQ.capital}] 입니다.`}
              </span>
              <div>
                <button
                  onClick={nextQ}
                  className="px-5 py-2 bg-slate-900 text-white text-xs font-black rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
                >
                  다음 수도 문제 풀기 ➔
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 12. FISHING: Bait & Target matching game
  if (hobbyId === "fishing") {
    const fishOptions = [
      { bait: "지렁이 (Earthworm)", target: "붕어 (Carp)", points: 30, text: "물가 내륙 진흙에서 가장 쉽게 구할 수 있는 미끼로, 토종 붕어 및 민물 잡어가 아주 환장합니다." },
      { bait: "소형 미노우 루어", target: "배스 (Bass)", points: 40, text: "시각적 움직임이 화려해 은신해 있는 육식 포식성 큰입 배스들의 강렬한 사냥 입질을 자극합니다." },
      { bait: "메탈 지그 스푼", target: "광어 / 우럭 (Cod/Rockfish)", points: 50, text: "심해 깊은 곳으로 가라앉아 불빛을 반사하며 바닥층에 숨어 있는 대형 광어와 우럭을 가로채 낚아 올립니다." }
    ];

    const activeFish = state.fishIdx !== undefined ? fishOptions[state.fishIdx] : null;

    const selectBait = (idx: number) => {
      setState({ fishIdx: idx, isCasting: true });
      setTimeout(() => setState(prev => ({ ...prev, isCasting: false, caught: true })), 1500);
      onPointsEarned(35, `🎣 낚시 미끼 [${fishOptions[idx].bait}] 캐스팅 낚아 올리기 성공!`);
    };

    return (
      <div className="space-y-4">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Anchor className="w-4 h-4 text-cyan-600" /> 대상 수중 어종별 최적 미끼 캐스팅 시뮬레이션
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              낚아 올리고자 하는 바다/민물의 대상 어종을 고려하여 알맞은 기습 미끼를 골라 투척 캐스팅해 보세요!
            </p>
            <div className="flex flex-col gap-2">
              {fishOptions.map((f, idx) => (
                <button
                  key={idx}
                  onClick={() => selectBait(idx)}
                  className={`p-3 rounded-xl border-2 font-black text-xs text-left transition-all cursor-pointer ${
                    state.fishIdx === idx
                      ? "bg-cyan-500 text-white border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                      : "bg-white text-slate-800 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  🎯 미끼: {f.bait}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-cyan-50/20 border-2 border-slate-900 rounded-2xl p-4 flex flex-col justify-center text-center relative overflow-hidden">
            {state.isCasting ? (
              <div className="text-center py-8 space-y-2 animate-pulse">
                <span className="text-5xl block animate-bounce">🎣</span>
                <p className="text-xs font-black text-cyan-800">휘이익-! 물 깊숙이 미끼 투척 중...</p>
              </div>
            ) : state.caught && activeFish ? (
              <div className="space-y-2.5 animate-in zoom-in-95 duration-200">
                <span className="text-5xl block">🐟</span>
                <span className="text-[10px] font-black bg-cyan-100 text-cyan-800 border border-cyan-200 px-3 py-1 rounded-full">
                  조과 획득 성공!
                </span>
                <h5 className="text-sm font-black text-slate-800">월척 {activeFish.target} (58cm) 등극!</h5>
                <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
                  {activeFish.text}
                </p>
              </div>
            ) : (
              <div className="text-center text-slate-400 py-10 font-bold text-xs space-y-1">
                <span className="text-4xl block mb-2">🌊</span>
                <p>미끼 캐스팅 전략을 선택하여</p>
                <p>수중 낚시 찌 입질 반응을 유도하세요!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 13. PUBG: Weapon Stat Matcher
  if (hobbyId === "pubg") {
    const weapons = [
      { name: "M416 (엠포)", type: "AR (돌격소총)", damage: 41, recoil: "하 (매우 낮음)", speed: "910m/s", desc: "뛰어난 파츠 호환성과 극강의 부드러운 반동 제어 능력으로 교전 불문 전천후 부동의 원픽 총기입니다." },
      { name: "AKM (에이케이)", type: "AR (돌격소총)", damage: 47, recoil: "상 (우회 반동 강함)", speed: "715m/s", desc: "7.62mm 강력한 한 발 대미지로 근접 헤드샷 사살 능력이 막강하나 반동이 몹시 거칩니다." },
      { name: "AWM (에땁)", type: "SR (저격소총)", damage: 105, recoil: "중 (볼트액션)", speed: "945m/s", desc: "3레벨 헬멧을 가볍게 한 방에 관통 박살내는 최상위 단발 보급형 저격소총입니다." }
    ];

    const activeWep = state.wepIdx !== undefined ? weapons[state.wepIdx] : weapons[0];

    const selectWep = (idx: number) => {
      setState({ wepIdx: idx });
      onPointsEarned(30, `🔫 배그 총기 [${weapons[idx].name}] 탄도 분석 완료!`);
    };

    return (
      <div className="space-y-4">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Zap className="w-4 h-4 text-orange-500" /> 모바일 배그 화기 탄도학 및 대미지 반동 비교기
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              총기 유형을 선택해 보세요. 실시간 피해 화력 수치 및 탄속 궤적 지도를 분석해 드립니다.
            </p>
            <div className="flex flex-col gap-1.5">
              {weapons.map((w, idx) => (
                <button
                  key={idx}
                  onClick={() => selectWep(idx)}
                  className={`p-2.5 rounded-xl border-2 font-black text-xs text-left transition-all cursor-pointer ${
                    state.wepIdx === idx
                      ? "bg-orange-500 text-white border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                      : "bg-white text-slate-800 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {w.name} ({w.type})
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 border-2 border-slate-900 rounded-3xl p-4 space-y-3">
            <span className="text-[9px] font-black bg-slate-900 text-white px-2 py-0.5 rounded-full inline-block">
              탄도 무기 데이터베이스 V1.2
            </span>
            <h5 className="text-sm font-black text-slate-900">{activeWep.name} 상세 스탯</h5>

            <div className="space-y-2 text-xs">
              <div>
                <div className="flex justify-between font-bold text-[10px] text-slate-500 mb-0.5">
                  <span>단발 공격 피해량 (Damage)</span>
                  <span className="text-orange-600 font-black">{activeWep.damage} Pt</span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-orange-500 h-full transition-all" style={{ width: `${(activeWep.damage / 120) * 100}%` }}></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] font-bold text-slate-600 pt-1">
                <div>
                  <span className="text-slate-400 block text-[9px]">탄환 비행 속도</span>
                  <span className="text-slate-800">{activeWep.speed}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[9px]">체감 수직 반동</span>
                  <span className="text-slate-800">{activeWep.recoil}</span>
                </div>
              </div>

              <p className="text-[10px] text-slate-400 font-bold border-t border-dashed border-slate-200 pt-2 leading-relaxed">
                {activeWep.desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 14. ZELDA: Triforce Balancer
  if (hobbyId === "zelda") {
    const wisdom = state.wisdom || 50;
    const courage = state.courage || 50;
    const power = state.power || 50;

    const handleSlider = (key: string, val: number) => {
      setState(prev => ({ ...prev, [key]: val, checked: false }));
    };

    const balanceTriforce = () => {
      // Perfectly balanced means they are close to equal or exact sum rules
      const avg = (wisdom + courage + power) / 3;
      const dev = Math.abs(wisdom - avg) + Math.abs(courage - avg) + Math.abs(power - avg);
      
      let blessing = "";
      let success = false;
      if (dev < 10) {
        blessing = "✨ 영광스러운 황금의 세 여신(딘, 넬, 훼이)의 진정한 트라이포스 축복이 내립니다! 하이랄이 영구히 평화를 얻었습니다.";
        success = true;
      } else if (power > 80 && wisdom < 40) {
        blessing = "🐗 경고: 파워 수치가 너무 강해 가논돌프의 흑마법이 증폭되고 있습니다! 지혜와 용기의 스케일을 신속히 올리세요.";
      } else {
        blessing = "🛡️ 힘의 고정관념이 아직 불균형합니다. 슬라이더를 잘 미세 조정하여 세 스탯을 고르게 일치시켜 보세요!";
      }

      setState(prev => ({ ...prev, blessing, success, checked: true }));
      if (success) {
        onPointsEarned(50, "🛡️ 트라이포스 황금 비율 대칭 균형 맞추기 완전 달성!");
      }
    };

    return (
      <div className="space-y-4">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Shield className="w-4 h-4 text-yellow-600" /> 트라이포스(Triforce) 세 여신의 기적 균형 매칭기
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3 bg-yellow-50/30 p-4 border-2 border-slate-900 rounded-2xl">
            <p className="text-[10px] text-slate-500 font-bold mb-2">
              용기(Link), 지혜(Zelda), 파워(Ganon) 세 가지 파워 비율을 <strong>고르게 일치(대칭)</strong>시켜 트라이포스의 진정한 평화 축복을 소환하세요!
            </p>

            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-xs font-black text-emerald-700">
                  <span>🟢 용기의 트라이포스 (Courage)</span>
                  <span>{courage}</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={courage}
                  onChange={e => handleSlider("courage", Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-black text-blue-700">
                  <span>🔵 지혜의 트라이포스 (Wisdom)</span>
                  <span>{wisdom}</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={wisdom}
                  onChange={e => handleSlider("wisdom", Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-black text-red-700">
                  <span>🔴 파워의 트라이포스 (Power)</span>
                  <span>{power}</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={power}
                  onChange={e => handleSlider("power", Number(e.target.value))}
                  className="w-full accent-red-600 cursor-pointer"
                />
              </div>
            </div>

            <button
              onClick={balanceTriforce}
              className="w-full mt-2 py-2 bg-yellow-500 hover:bg-yellow-600 text-slate-900 text-xs font-black rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
            >
              ⚜️ 세 여신의 신탁 소환
            </button>
          </div>

          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-4 flex flex-col justify-center items-center text-center">
            {state.checked ? (
              <div className="space-y-3 animate-in zoom-in-95 duration-200">
                <span className="text-5xl block animate-pulse">⚜️</span>
                <p className="text-xs font-black text-slate-800 leading-relaxed">
                  {state.blessing}
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-slate-400 py-10 font-bold text-xs">
                {/* Golden Triangles CSS layout placeholder */}
                <div className="flex flex-col items-center">
                  <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[26px] border-b-yellow-400 mb-1"></div>
                  <div className="flex gap-1.5">
                    <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[26px] border-b-yellow-400"></div>
                    <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[26px] border-b-yellow-400"></div>
                  </div>
                </div>
                <p>세 가지 힘을 고르게 슬라이더로 매칭해 보세요!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 15. BASKETBALL: Trajectory & Form Matcher
  if (hobbyId === "basketball") {
    const angle = state.angle || 45;
    const power = state.power || 50;

    const shootBall = () => {
      let result = "";
      let success = false;
      let points = 0;

      if (angle >= 50 && angle <= 60 && power >= 75 && power <= 85) {
        result = "🏀 스위시!! 그물망이 찰랑이며 림을 스치지도 않고 통과하는 완벽한 3점슛 클린 석세스!";
        success = true;
        points = 45;
      } else if (angle >= 45 && angle <= 65 && power >= 70 && power <= 90) {
        result = "🏀 성공! 림 백보드 모서리를 한 번 강하게 때리며 극적으로 림 안쪽으로 꺾여 들어갔습니다!";
        success = true;
        points = 25;
      } else if (power > 90) {
        result = "🧱 파워 폭발! 슛 세기가 백보드 최상단을 후려치며 공이 정반대로 튕겨 나가 실종되었습니다.";
      } else if (power < 60) {
        result = "🧱 에어볼! 힘이 한참 모자라 네트나 백보드 근처에도 닿지 못한 채 그대로 지면에 곤두박질쳤습니다.";
      } else {
        result = "💥 깡! 골밑 림 테두리를 맞추며 크게 공중으로 리바운드되었습니다. 발사 각도를 50~60도 골든 존으로 조절해 보세요!";
      }

      setState(prev => ({ ...prev, result, success, checked: true }));
      if (success) {
        onPointsEarned(points, `🏀 슛 포물선 시뮬레이션 ${points} Pt 획득!`);
      }
    };

    return (
      <div className="space-y-4 animate-in fade-in duration-300">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Target className="w-4 h-4 text-orange-600" /> 포물선 발사각 3점슛 드로잉 시뮬레이터
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3 bg-orange-50/30 p-4 border-2 border-slate-900 rounded-2xl">
            <p className="text-[10px] text-slate-500 font-bold mb-2">
              최상의 3점 슛 각도는 <strong>50° ~ 60°</strong> 이며 최적의 파워는 <strong>75% ~ 85%</strong> 입니다. 파라미터를 맞추고 클린 슛을 가동하세요!
            </p>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-black text-orange-700">
                  <span>📐 슈팅 발사 각도 (Angle)</span>
                  <span>{angle}°</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="90"
                  value={angle}
                  onChange={e => setState(prev => ({ ...prev, angle: Number(e.target.value), checked: false }))}
                  className="w-full accent-orange-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-black text-amber-700">
                  <span>⚡ 슈팅 발사 세기 (Power)</span>
                  <span>{power}%</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="100"
                  value={power}
                  onChange={e => setState(prev => ({ ...prev, power: Number(e.target.value), checked: false }))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>
            </div>

            <button
              onClick={shootBall}
              className="w-full mt-2 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-black rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] cursor-pointer transition-all"
            >
              🏀 점프슛 던지기! (Shoot)
            </button>
          </div>

          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-4 flex flex-col justify-center items-center text-center">
            {state.checked ? (
              <div className="space-y-3 animate-in zoom-in-95 duration-200">
                <span className="text-5xl block animate-bounce">
                  {state.success ? "🎉" : "😅"}
                </span>
                <p className="text-xs font-black text-slate-800 leading-relaxed max-w-xs">
                  {state.result}
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-slate-400 py-10 font-bold text-xs flex flex-col items-center">
                <div className="w-16 h-16 border-4 border-slate-300 rounded-full flex items-center justify-center border-t-orange-500 animate-spin mb-2" style={{ animationDuration: '3s' }}>
                  <span className="text-xl">🏀</span>
                </div>
                <p>각도와 파워를 맞추고 슛 버튼을 클릭하세요!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 16. BADMINTON: Precision Clicker
  if (hobbyId === "badminton") {
    const sweetSpotMin = 65;
    const sweetSpotMax = 80;
    const timing = state.timing || 30;

    const hitShuttlecock = () => {
      let result = "";
      let success = false;
      let points = 0;

      if (timing >= sweetSpotMin && timing <= sweetSpotMax) {
        result = "⚡ 파캉!! 스위트 스팟 정중앙 강타! 시속 320km의 살인적인 점프 스매시가 상대방 코트 코너 구석에 내리꽂혔습니다!";
        success = true;
        points = 45;
      } else if (timing > sweetSpotMax) {
        result = "🚀 아웃! 너무 늦게 스윙하거나 세게 휘둘러 셔틀콕이 백바운더리 라인을 훌쩍 넘어갔습니다.";
      } else if (timing < 50) {
        result = "🕸️ 철퍼덕! 너무 성급한 헛스윙이거나 셔틀콕 깃털 끝만 스쳐 네트를 넘기지 못하고 고꾸라졌습니다.";
      } else {
        result = "🏸 평범한 반구! 상대방에게 기회를 내주어 역습의 드라이브 공격을 당하게 되었습니다. 최적의 임팩트 65~80 게이지를 노리세요.";
      }

      setState(prev => ({ ...prev, result, success, checked: true }));
      if (success) {
        onPointsEarned(points, `🏸 셔틀콕 임팩트 타구 ${points} Pt 획득!`);
      }
    };

    return (
      <div className="space-y-4 animate-in fade-in duration-300">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Zap className="w-4 h-4 text-emerald-600" /> 셔틀콕 임팩트 타이밍 스매시 연산기
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3 bg-emerald-50/30 p-4 border-2 border-slate-900 rounded-2xl">
            <p className="text-[10px] text-slate-500 font-bold mb-2">
              셔틀콕이 정점 높이에서 내려오는 순간 슬라이더를 <strong>65 ~ 80 (스위트 스팟 최적 영역)</strong> 위치에 두고 임팩트 셔틀콕을 스윙하세요!
            </p>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-black text-emerald-700">
                  <span>⏱️ 셔틀콕 도달 위치 게이지 (Sweet Spot)</span>
                  <span className="font-mono text-emerald-600">{timing}</span>
                </div>
                <div className="relative mt-2">
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={timing}
                    onChange={e => setState(prev => ({ ...prev, timing: Number(e.target.value), checked: false }))}
                    className="w-full accent-emerald-500 cursor-pointer relative z-10"
                  />
                  {/* Highlight Sweet Spot */}
                  <div className="absolute top-0 bottom-0 left-[65%] right-[20%] bg-emerald-200/50 rounded pointer-events-none border-l border-r border-dashed border-emerald-500"></div>
                </div>
                <div className="flex justify-between text-[9px] font-bold text-slate-400 mt-1">
                  <span>너무 이름 ❌</span>
                  <span className="text-emerald-600 font-extrabold">최적 임팩트 구역 (65-80)</span>
                  <span>너무 느림 ❌</span>
                </div>
              </div>
            </div>

            <button
              onClick={hitShuttlecock}
              className="w-full mt-2 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all"
            >
              🏸 셔틀콕 스매시 스윙! (Hit)
            </button>
          </div>

          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-4 flex flex-col justify-center items-center text-center">
            {state.checked ? (
              <div className="space-y-3 animate-in zoom-in-95 duration-200">
                <span className="text-5xl block animate-pulse">
                  {state.success ? "⚡" : "🏸"}
                </span>
                <p className="text-xs font-black text-slate-800 leading-relaxed max-w-xs">
                  {state.result}
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-slate-400 py-10 font-bold text-xs flex flex-col items-center">
                <span className="text-4xl block animate-bounce">🏸</span>
                <p>라켓의 힘과 낙하 궤적 타이밍 싱크를 맞춰 격파하세요!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 17. KNITTING: Stitches Constructor
  if (hobbyId === "knitting") {
    const stitches = state.stitches || [];
    const color = state.color || "pink";

    const addStitch = (type: "겉뜨기" | "안뜨기") => {
      if (stitches.length >= 20) return;
      const updated = [...stitches, type];
      setState(prev => ({ ...prev, stitches: updated }));
    };

    const clearStitches = () => {
      setState(prev => ({ ...prev, stitches: [], completed: false }));
    };

    const completeKnitting = () => {
      if (stitches.length < 6) return;
      setState(prev => ({ ...prev, completed: true }));
      onPointsEarned(35, `🧶 정성스러운 뜨개 장인 편물 완수 ${stitches.length}코 성공!`);
    };

    return (
      <div className="space-y-4 animate-in fade-in duration-300">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-pink-500" /> 한 땀 한 땀 코 짜기 패턴 시뮬레이터
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3 bg-pink-50/30 p-4 border-2 border-slate-900 rounded-2xl">
            <div className="flex gap-2 mb-2">
              <span className="text-[10px] text-slate-500 font-bold">털실 색상선택:</span>
              {["pink", "amber", "teal"].map(c => (
                <button
                  key={c}
                  onClick={() => setState(prev => ({ ...prev, color: c }))}
                  className={`w-4 h-4 rounded-full border border-slate-900 ${
                    c === "pink" ? "bg-pink-400" : c === "amber" ? "bg-amber-400" : "bg-teal-400"
                  } ${color === c ? "ring-2 ring-slate-950 scale-110" : ""}`}
                />
              ))}
            </div>

            <p className="text-[10px] text-slate-500 font-bold mb-2">
              겉뜨기(Knit)와 안뜨기(Purl) 단추를 눌러 나만의 목도리 도안을 엮어보세요. 최소 <strong>6코</strong> 이상을 직조한 후 코막음 마감을 진행하세요.
            </p>

            <div className="flex gap-2">
              <button
                onClick={() => addStitch("겉뜨기")}
                disabled={stitches.length >= 20 || state.completed}
                className="flex-1 py-2 bg-pink-400 hover:bg-pink-500 text-white font-black text-xs rounded-xl border border-slate-900 disabled:opacity-50 cursor-pointer"
              >
                🧶 겉뜨기 (Knit)
              </button>
              <button
                onClick={() => addStitch("안뜨기")}
                disabled={stitches.length >= 20 || state.completed}
                className="flex-1 py-2 bg-rose-400 hover:bg-rose-500 text-white font-black text-xs rounded-xl border border-slate-900 disabled:opacity-50 cursor-pointer"
              >
                🧵 안뜨기 (Purl)
              </button>
            </div>

            <div className="flex gap-2 mt-2">
              <button
                onClick={completeKnitting}
                disabled={stitches.length < 6 || state.completed}
                className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs rounded-xl border border-slate-950 disabled:opacity-50 cursor-pointer"
              >
                🔒 코막음 마감 (Finish)
              </button>
              <button
                onClick={clearStitches}
                className="px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-bold text-xs rounded-xl cursor-pointer"
              >
                초기화
              </button>
            </div>
          </div>

          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-4 flex flex-col justify-between">
            <div className="w-full">
              <div className="flex justify-between text-[10px] font-bold text-slate-500 mb-2">
                <span>현재 실뜨기 코 수</span>
                <span className="font-mono">{stitches.length} / 20 코</span>
              </div>
              
              {/* Knitting grid viz */}
              <div className="flex flex-wrap gap-1.5 p-3 min-h-[80px] bg-white border border-slate-150 rounded-xl justify-center items-center">
                {stitches.length === 0 ? (
                  <span className="text-xs font-bold text-slate-400">아직 짜여진 코가 없습니다. 실뜨기를 더해 보세요!</span>
                ) : (
                  stitches.map((st: string, idx: number) => (
                    <div
                      key={idx}
                      className={`w-8 h-8 flex flex-col justify-center items-center text-[9px] font-black border border-slate-900 rounded-md shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] animate-in zoom-in-75 duration-100 ${
                        st === "겉뜨기" 
                          ? color === "pink" ? "bg-pink-100 text-pink-700" : color === "amber" ? "bg-amber-100 text-amber-700" : "bg-teal-100 text-teal-700"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      <span className="text-xs">{st === "겉뜨기" ? "🧶" : "🧵"}</span>
                      <span>{st === "겉뜨기" ? "겉" : "안"}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {state.completed && (
              <div className="mt-3 p-2.5 bg-pink-50 border border-pink-200 rounded-xl text-center text-[11px] font-bold text-pink-800 animate-in fade-in duration-200">
                🎉 축하합니다! {color === "pink" ? "🌸 쁘띠 핑크" : color === "amber" ? "🍊 따뜻한 옐로우" : "🌿 올리브 민트"} 색상의 완벽한 뜨개 편물이 수축 없이 가공 마감되어 예쁜 작품이 완성되었습니다!
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 18. OILPASTEL: Blending Mixer
  if (hobbyId === "oilpastel") {
    const color1 = state.color1 || "🌅 선셋 오렌지";
    const color2 = state.color2 || "💛 골든 옐로우";
    const color3 = state.color3 || "🌆 딥 퍼플";
    const blendStrength = state.blendStrength || 50;

    const blendColors = () => {
      setState(prev => ({ ...prev, checked: true }));
      onPointsEarned(35, "🎨 오일파스텔 노을 그라데이션 기법 혼합 완료!");
    };

    const gradientMap: { [key: string]: string } = {
      "🌅 선셋 오렌지": "#f97316",
      "💛 골든 옐로우": "#eab308",
      "🌆 딥 퍼플": "#a855f7",
      "🌌 미드나잇 블루": "#1e3a8a",
      "🌿 허브 그린": "#10b981",
      "🤍 클리어 화이트": "#ffffff"
    };

    const c1Hex = gradientMap[color1] || "#f97316";
    const c2Hex = gradientMap[color2] || "#eab308";
    const c3Hex = gradientMap[color3] || "#a855f7";

    return (
      <div className="space-y-4 animate-in fade-in duration-300">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-sky-500" /> 감성 오일파스텔 3색 블렌딩 믹서
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3 bg-sky-50/30 p-4 border-2 border-slate-900 rounded-2xl">
            <p className="text-[10px] text-slate-500 font-bold mb-2">
              도화지 베이스, 미들, 탑 색상을 조합하고 <strong>손가락/찰필 블렌딩 압력 게이지</strong>를 조절해 스머징 혼합을 가동해 보세요!
            </p>

            <div className="space-y-2">
              <div className="grid grid-cols-3 gap-1.5">
                <div>
                  <label className="text-[9px] font-black text-slate-500">도화지 하부</label>
                  <select
                    value={color1}
                    onChange={e => setState(prev => ({ ...prev, color1: e.target.value, checked: false }))}
                    className="w-full p-1.5 text-[10px] font-bold border border-slate-300 rounded-lg bg-white cursor-pointer"
                  >
                    {Object.keys(gradientMap).map(k => <option key={k} value={k}>{k}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[9px] font-black text-slate-500">중간 그라</label>
                  <select
                    value={color2}
                    onChange={e => setState(prev => ({ ...prev, color2: e.target.value, checked: false }))}
                    className="w-full p-1.5 text-[10px] font-bold border border-slate-300 rounded-lg bg-white cursor-pointer"
                  >
                    {Object.keys(gradientMap).map(k => <option key={k} value={k}>{k}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[9px] font-black text-slate-500">도화지 상부</label>
                  <select
                    value={color3}
                    onChange={e => setState(prev => ({ ...prev, color3: e.target.value, checked: false }))}
                    className="w-full p-1.5 text-[10px] font-bold border border-slate-300 rounded-lg bg-white cursor-pointer"
                  >
                    {Object.keys(gradientMap).map(k => <option key={k} value={k}>{k}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-black text-sky-700">
                  <span>🧻 찰필 스머징 압력 게이지 (Pressure)</span>
                  <span>{blendStrength}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={blendStrength}
                  onChange={e => setState(prev => ({ ...prev, blendStrength: Number(e.target.value), checked: false }))}
                  className="w-full accent-sky-500 cursor-pointer"
                />
              </div>
            </div>

            <button
              onClick={blendColors}
              className="w-full mt-2 py-2.5 bg-sky-500 hover:bg-sky-600 text-white text-xs font-black rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all"
            >
              🎨 손끝으로 문질러서 블렌딩 완성!
            </button>
          </div>

          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-4 flex flex-col justify-between items-center text-center">
            <div className="w-full flex-1 flex flex-col justify-center items-center">
              <div 
                className="w-full h-32 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all duration-500 animate-in fade-in"
                style={{
                  background: `linear-gradient(to top, ${c1Hex}, ${c2Hex} ${50 + (blendStrength - 50) * 0.2}%, ${c3Hex})`,
                  filter: `blur(${blendStrength * 0.08}px)`
                }}
              />
              <span className="text-[10px] text-slate-400 font-extrabold mt-2 font-mono">가상 파스텔 캔버스 프리뷰 (블러율 {Math.round(blendStrength * 0.08)}px)</span>
            </div>

            {state.checked && (
              <p className="text-[11px] font-bold text-slate-700 mt-2.5 leading-relaxed bg-white border border-slate-200 rounded-xl p-2 animate-in slide-in-from-bottom-2 duration-200">
                🎨 <strong>[{color1} ➔ {color2} ➔ {color3}]</strong> 색상이 압축률 {blendStrength}%의 정교한 핑거 블렌딩을 통해 보슬보슬하고 깊이감 있는 질감의 한 폭의 아름다운 노을 풍경화로 승화되었습니다!
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 19. LIZARD: Terrarium Controller
  if (hobbyId === "lizard") {
    const temp = state.temp || 24;
    const humidity = state.humidity || 55;
    const food = state.food || "슈퍼푸드";

    const careLizard = () => {
      let result = "";
      let success = false;
      let score = 0;

      if (temp >= 22 && temp <= 26 && humidity >= 65 && humidity <= 80) {
        success = true;
        score = 40;
        result = `🦎 크레스티드 게코가 최고 수준의 쾌적함을 즐깁니다! 최상의 식욕과 함께 ${food === "슈퍼푸드" ? "달콤한 무화과를 먹으며 입맛을 다십니다" : "귀뚜라미를 낚아채 정밀 영양을 확보합니다"}. 탈피 껍질도 완벽히 깨끗하게 벗었습니다!`;
      } else if (temp > 28) {
        result = "🥵 사육 온도가 도마뱀에게 너무 높아 헐떡이며 그늘을 찾아 기어 들어갑니다. 게코는 저온종이므로 26도 이하로 낮춰야 스트레스를 줄일 수 있습니다.";
      } else if (temp < 20) {
        result = "🥶 온도가 너무 차가워 대사 활동이 정지되었습니다. 핫존의 스팟 램프를 살짝 가동하거나 실온을 올려 온습도 스트레스를 낮추세요.";
      } else if (humidity < 50) {
        result = "🏜️ 습도가 너무 건조하여 피부가 까칠해지고 눈꺼풀 및 발가락 끝에 위험한 탈피 부전 껍질 찌꺼기가 잔류할 우려가 있습니다. 분무기로 물을 더 뿌려주세요.";
      } else {
        result = "🦎 그럭저럭 사육 온습도 조건은 맞췄으나 만족도가 100%는 아닙니다. 온도를 22~26도, 습도를 65~80% 최적 게코 하이랜드 존에 대칭 세팅해 보세요.";
      }

      setState(prev => ({ ...prev, result, success, checked: true }));
      if (success) {
        onPointsEarned(score, "🦎 도마뱀 사육 가이드 온습도 쾌적 케어 성공!");
      }
    };

    return (
      <div className="space-y-4 animate-in fade-in duration-300">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Compass className="w-4 h-4 text-green-600" /> 반려 게코 도마뱀 정밀 사육 테라리엄 컨트롤러
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3 bg-green-50/30 p-4 border-2 border-slate-900 rounded-2xl">
            <p className="text-[10px] text-slate-500 font-bold mb-2">
              게코 도마뱀의 추천 쾌적 온도 존은 <strong>22°C ~ 26°C</strong>, 최적 공기 중 습도 비율은 <strong>65% ~ 80%</strong> 입니다.
            </p>

            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-xs font-black text-emerald-700">
                  <span>🌡️ 사육장 온도 조절 (Temperature)</span>
                  <span>{temp}°C</span>
                </div>
                <input
                  type="range"
                  min="16"
                  max="33"
                  value={temp}
                  onChange={e => setState(prev => ({ ...prev, temp: Number(e.target.value), checked: false }))}
                  className="w-full accent-green-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-black text-blue-700">
                  <span>💧 사육장 분무 습도 (Humidity)</span>
                  <span>{humidity}%</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="95"
                  value={humidity}
                  onChange={e => setState(prev => ({ ...prev, humidity: Number(e.target.value), checked: false }))}
                  className="w-full accent-blue-500 cursor-pointer"
                />
              </div>

              <div>
                <label className="text-[10px] font-black text-slate-500 block mb-1">급여 사료 종류 선택</label>
                <div className="flex gap-2">
                  {["슈퍼푸드", "칼슘귀뚜라미"].map(fd => (
                    <button
                      key={fd}
                      onClick={() => setState(prev => ({ ...prev, food: fd, checked: false }))}
                      className={`flex-1 py-1.5 text-xs font-bold rounded-lg border cursor-pointer ${
                        food === fd 
                          ? "bg-green-600 text-white border-green-600" 
                          : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      {fd === "슈퍼푸드" ? "🍼 슈퍼푸드 분말" : "🦗 칼슘 버무린 귀뚜라미"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={careLizard}
              className="w-full mt-2 py-2.5 bg-green-600 hover:bg-green-700 text-white text-xs font-black rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all"
            >
              🦎 사육장 24시간 일일 환경점검
            </button>
          </div>

          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-4 flex flex-col justify-center items-center text-center">
            {state.checked ? (
              <div className="space-y-3 animate-in zoom-in-95 duration-200">
                <span className="text-5xl block animate-bounce">
                  {state.success ? "🦎" : "⚠️"}
                </span>
                <p className="text-xs font-black text-slate-800 leading-relaxed max-w-xs">
                  {state.result}
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-slate-400 py-10 font-bold text-xs flex flex-col items-center">
                <div className="w-16 h-16 bg-white border-2 border-dashed border-green-300 rounded-full flex items-center justify-center animate-pulse mb-1">
                  <span className="text-2xl">🦎</span>
                </div>
                <p>온습도 레버를 맞추고 케어를 시작하세요!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 20. INSECT: Metamorphosis Incubator
  if (hobbyId === "insect") {
    const breed = state.breed || "왕사슴벌레";
    const substrate = state.substrate || "발효톱밥";
    const progressStep = state.progressStep || 0;

    const startIncubation = () => {
      if (progressStep > 0) {
        setState(prev => ({ ...prev, progressStep: 0, checked: false }));
        return;
      }
      
      setState(prev => ({ ...prev, progressStep: 1 }));
      
      setTimeout(() => {
        setState(prev => ({ ...prev, progressStep: 2 }));
      }, 1200);

      setTimeout(() => {
        setState(prev => ({ ...prev, progressStep: 3 }));
        onPointsEarned(45, `🪲 ${breed} 대형 개체 성공적 우화 도달 완료!`);
      }, 2600);
    };

    return (
      <div className="space-y-4 animate-in fade-in duration-300">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Award className="w-4 h-4 text-violet-600" /> 갑충 우화(Metamorphosis) 육성 인큐베이터
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3 bg-violet-50/30 p-4 border-2 border-slate-900 rounded-2xl">
            <p className="text-[10px] text-slate-500 font-bold mb-1">
              왕사슴벌레나 장수풍뎅이를 배양하고 최상의 먹이 매트를 세팅하여 알 단계부터 크고 멋진 무기로 무장한 성충이 될 때까지 부화 변태를 가동하세요!
            </p>

            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[9px] font-black text-slate-500">곤충 종류</label>
                  <select
                    value={breed}
                    disabled={progressStep > 0 && progressStep < 3}
                    onChange={e => setState(prev => ({ ...prev, breed: e.target.value }))}
                    className="w-full p-1.5 text-[10px] font-bold border border-slate-300 rounded-lg bg-white cursor-pointer"
                  >
                    <option value="왕사슴벌레">👑 왕사슴벌레 (80mm+)</option>
                    <option value="장수풍뎅이">🪵 장수풍뎅이 (헤라클레스형)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[9px] font-black text-slate-500">배양 매트</label>
                  <select
                    value={substrate}
                    disabled={progressStep > 0 && progressStep < 3}
                    onChange={e => setState(prev => ({ ...prev, substrate: e.target.value }))}
                    className="w-full p-1.5 text-[10px] font-bold border border-slate-300 rounded-lg bg-white cursor-pointer"
                  >
                    <option value="발효톱밥">🍂 숙성 발효 참나무 톱밥</option>
                    <option value="균사병">🍄 균사병 (백색균주 주입)</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              onClick={startIncubation}
              disabled={progressStep > 0 && progressStep < 3}
              className="w-full mt-2 py-2.5 bg-violet-600 hover:bg-violet-700 text-white text-xs font-black rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all disabled:opacity-50"
            >
              {progressStep === 3 ? "🔄 새로운 번데기 방 만들기" : "🪲 인큐베이터 부화 변태 개시!"}
            </button>
          </div>

          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-4 flex flex-col justify-center items-center text-center">
            {progressStep === 0 && (
              <div className="space-y-2 text-slate-400 py-6 font-bold text-xs flex flex-col items-center">
                <span className="text-5xl block">🥚</span>
                <p>알 단계의 사육장 상태입니다. 부화를 가동하세요!</p>
              </div>
            )}

            {progressStep === 1 && (
              <div className="space-y-2 text-indigo-600 py-6 font-bold text-xs flex flex-col items-center animate-pulse">
                <span className="text-5xl block animate-bounce">🐛</span>
                <p className="font-black text-slate-700">1단계: 유충 탈피 중</p>
                <p className="text-[10px] text-slate-400 font-medium text-center">부화한 알이 유충으로 {substrate === "균사병" ? "고영양 균사를 하얗게 먹어치우며" : "톱밥 매트를 소화하며"} 3령 대형 애벌레로 성장하고 있습니다...</p>
              </div>
            )}

            {progressStep === 2 && (
              <div className="space-y-2 text-amber-600 py-6 font-bold text-xs flex flex-col items-center animate-pulse">
                <span className="text-5xl block animate-bounce" style={{ transform: 'rotate(90deg)' }}>🪱</span>
                <p className="font-black text-slate-700">2단계: 번데기방 (Pupa) 정초</p>
                <p className="text-[10px] text-slate-400 font-medium text-center">사육통 구석에 단단하게 타원형의 흙방을 짓고 몸을 누워 번데기 변태가 임박했습니다.</p>
              </div>
            )}

            {progressStep === 3 && (
              <div className="space-y-2 py-2 font-bold text-xs flex flex-col items-center animate-in zoom-in-95 duration-300">
                <span className="text-6xl block animate-bounce">🪲</span>
                <p className="text-xs font-black text-slate-800 leading-relaxed max-w-xs text-center">
                  🎉 우화 완료! 번쩍이는 단단한 키틴질 외골격 장갑을 장착하고 수액 젤리를 빠는 80mm 이상의 멋진 수컷 {breed} 성충 탄생을 완료했습니다! ({substrate === "균사병" ? "균사 영양 흡수로 턱이 거대해짐" : "안전하게 균형 잡힌 골격 완성"})
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 21. SOCCER: Formation & Free-kick Curve Calculator
  if (hobbyId === "soccer") {
    const formation = state.formation || "4-4-2";
    const curve = state.curve || 50;

    const kickFreeKick = () => {
      let result = "";
      let success = false;
      let score = 0;

      if (curve >= 70 && curve <= 85) {
        success = true;
        score = 45;
        result = "☄️ 원더 골!! 마그누스 효과에 의한 강렬한 역학 스핀이 발생했습니다! 바나나처럼 크게 휘어 들어가 수비벽과 골키퍼 손끝을 무력하게 뚫고 좌측 최상단 골망 구석에 그대로 꽂혔습니다!";
      } else if (curve > 90) {
        result = "🚀 홈런 슛! 너무 과도한 발끝 스핀 회전 축의 비틀림으로 인해 축구공이 크로스바 위로 비행하여 관중석 상단을 폭격했습니다.";
      } else if (curve < 40) {
        result = "⚽ 정직한 슈팅! 스핀 회전이 전혀 걸리지 않은 정직한 방향의 일직선 발사라, 상대팀 골키퍼 품안에 힘없이 안겼습니다.";
      } else {
        result = "🥅 아쉬운 골대 강타! 약간 휘었으나 기압 회전력이 2% 부족하여 오른쪽 골포스트 바깥쪽 기둥을 맞고 튕겨 나가 실축했습니다.";
      }

      setState(prev => ({ ...prev, result, success, checked: true }));
      if (success) {
        onPointsEarned(score, `⚽ 전술 프리킥 마그누스 스핀 킥 성공! +${score} Pt`);
      }
    };

    return (
      <div className="space-y-4 animate-in fade-in duration-300">
        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
          <Trophy className="w-4 h-4 text-blue-600" /> 프리킥 곡선 마그누스 스핀 궤적 연산기
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3 bg-blue-50/30 p-4 border-2 border-slate-900 rounded-2xl">
            <p className="text-[10px] text-slate-500 font-bold mb-1">
              수비벽 뒤에서 발끝 회전을 활용해 공을 바나나처럼 유연하게 굽이쳐 넣으세요. 최적의 감아차기 스핀량은 <strong>70% ~ 85%</strong> 골든 비율입니다.
            </p>

            <div className="space-y-2">
              <div>
                <label className="text-[10px] font-black text-slate-500 block mb-1">팀 전술 포메이션 대형</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {["4-4-2", "4-3-3", "3-5-2"].map(fmt => (
                    <button
                      key={fmt}
                      onClick={() => setState(prev => ({ ...prev, formation: fmt, checked: false }))}
                      className={`py-1 text-[10px] font-extrabold rounded-lg border cursor-pointer ${
                        formation === fmt 
                          ? "bg-blue-600 text-white border-blue-600 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]" 
                          : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      {fmt} 대형
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-black text-blue-700">
                  <span>☄️ 발끝 감아차기 회전량 (Spin Curve)</span>
                  <span>{curve}%</span>
                </div>
                <div className="relative mt-2">
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={curve}
                    onChange={e => setState(prev => ({ ...prev, curve: Number(e.target.value), checked: false }))}
                    className="w-full accent-blue-600 cursor-pointer relative z-10"
                  />
                  <div className="absolute top-0 bottom-0 left-[70%] right-[15%] bg-blue-200/50 rounded pointer-events-none border-l border-r border-dashed border-blue-500"></div>
                </div>
              </div>
            </div>

            <button
              onClick={kickFreeKick}
              className="w-full mt-2 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all"
            >
              ⚽ 프리킥 슛 임팩트! (Kick)
            </button>
          </div>

          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-4 flex flex-col justify-center items-center text-center">
            {state.checked ? (
              <div className="space-y-3 animate-in zoom-in-95 duration-200">
                <span className="text-5xl block animate-pulse">
                  {state.success ? "☄️" : "🧱"}
                </span>
                <p className="text-xs font-black text-slate-800 leading-relaxed max-w-xs text-center">
                  {state.result}
                </p>
                <p className="text-[10px] text-slate-400 font-bold">포메이션: {formation} 빌드업 찬스 메이킹</p>
              </div>
            ) : (
              <div className="space-y-3 text-slate-400 py-10 font-bold text-xs flex flex-col items-center">
                <div className="w-16 h-16 bg-white border border-slate-300 rounded-full flex items-center justify-center animate-bounce mb-1">
                  <span className="text-2xl">⚽</span>
                </div>
                <p>스핀 감도를 맞추고 프리킥을 가동하세요!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}

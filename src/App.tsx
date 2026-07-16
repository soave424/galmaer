/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, ChangeEvent, FormEvent } from "react";
import {
  Users,
  Check,
  Camera,
  Trophy,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Lock,
  Unlock,
  Lightbulb,
  RefreshCw,
  Award,
  ChevronRight,
  Search,
  CheckCircle2,
  AlertCircle,
  Clock,
  Heart,
  Plus,
  Compass,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  Smile,
  Frown,
  MapPin,
  Volume2,
  Calendar,
  ThumbsUp,
  HelpCircle,
  HelpCircle as HelpIcon,
  UserCheck
} from "lucide-react";

import {
  INITIAL_BASEBALL_MISSIONS,
  INITIAL_BASEBALL_QUIZ,
  INITIAL_BASEBALL_PREDICTIONS,
  INITIAL_CHEERING_TEAMS,
  INITIAL_BASEBALL_HALL,
  INITIAL_DOG_MISSIONS,
  INITIAL_DOG_QUIZ,
  INITIAL_DOG_HALL,
  DOG_HOTSPOTS,
  INITIAL_CAT_MISSIONS,
  INITIAL_CAT_QUIZ,
  INITIAL_CAT_HALL,
  CAT_BREEDS_SLIDER,
  CAT_CAFES_DATA,
  CAT_DICTIONARY
} from "./data";

import { ADDITIONAL_HOBBIES, CustomHobby } from "./hobbiesData";
import HobbyInteractivePlay from "./components/HobbyInteractivePlay";

import {
  Mission,
  Quiz,
  HallOfFameEntry,
  PredictionMatchup,
  CheeringTeam,
  DogHotspot,
  CatBreedSlide,
  CatCafe
} from "./types";

import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin
} from "@vis.gl/react-google-maps";

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  "";
const hasValidKey = Boolean(API_KEY) && API_KEY !== "YOUR_API_KEY";

import Cat3DCanvas from "./components/Cat3DCanvas";

interface Toast {
  id: string;
  message: string;
  points: number;
}

export default function App() {
  // --- STATE SYSTEM ---
  // Current View: "home" | "baseball" | "dog" | "cat" or custom hobby ID
  const [currentView, setCurrentView] = useState<string>("home");
  // Active Module Tab: "baseball" | "dog" | "cat" or custom hobby ID
  const [activeTab, setActiveTab] = useState<string>("baseball");
  // Lobby Search Query
  const [lobbySearch, setLobbySearch] = useState("");

  // Global Points State (persisted)
  const [baseballPoints, setBaseballPoints] = useState<number>(() => {
    return Number(localStorage.getItem("gal_baseball_points") || "0");
  });
  const [dogPoints, setDogPoints] = useState<number>(() => {
    return Number(localStorage.getItem("gal_dog_points") || "0");
  });
  const [catPoints, setCatPoints] = useState<number>(() => {
    return Number(localStorage.getItem("gal_cat_points") || "0");
  });

  // Custom Hobbies Points & Missions
  const [hobbyPoints, setHobbyPoints] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem("gal_hobby_points");
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  const [hobbyMissions, setHobbyMissions] = useState<Record<string, Mission[]>>(() => {
    try {
      const saved = localStorage.getItem("gal_hobby_missions");
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {}
    const initial: Record<string, Mission[]> = {};
    ADDITIONAL_HOBBIES.forEach((hb) => {
      initial[hb.id] = hb.missions;
    });
    return initial;
  });

  const [hobbyHall, setHobbyHall] = useState<Record<string, HallOfFameEntry[]>>({});
  const [currentHobbyTab, setCurrentHobbyTab] = useState<"interactive" | "guide" | "chat">("interactive");
  const [customChatMessages, setCustomChatMessages] = useState<Record<string, { sender: string; text: string; date: string }[]>>(() => {
    try {
      const saved = localStorage.getItem("gal_hobby_chats");
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    
    // Fallback: Populate some realistic initial chats to make each forum feel alive and welcoming
    const initial: Record<string, { sender: string; text: string; date: string }[]> = {};
    ADDITIONAL_HOBBIES.forEach((hb) => {
      initial[hb.id] = [
        { sender: "갈매기대장", text: `반가워요! ${hb.name} 성장의 문이 드디어 열렸습니다! 같이 화이팅해요 🔥`, date: "2026.07.12" },
        { sender: "취미빌더", text: `이 보드 너무 고퀄리티네요 ㅠㅠ 미션 깨는 재미가 쏠쏠합니다!`, date: "2026.07.14" }
      ];
    });
    return initial;
  });
  const [chatInput, setChatInput] = useState("");

  // --- BASEBALL STATES ---
  const [baseballMissions, setBaseballMissions] = useState<Mission[]>(() => {
    const saved = localStorage.getItem("gal_baseball_missions");
    return saved ? JSON.parse(saved) : INITIAL_BASEBALL_MISSIONS;
  });
  const [baseballQuiz, setBaseballQuiz] = useState<Quiz[]>(() => {
    const saved = localStorage.getItem("gal_baseball_quiz");
    return saved ? JSON.parse(saved) : INITIAL_BASEBALL_QUIZ;
  });
  const [baseballPredictions, setBaseballPredictions] = useState<PredictionMatchup[]>(() => {
    const saved = localStorage.getItem("gal_baseball_predictions");
    return saved ? JSON.parse(saved) : INITIAL_BASEBALL_PREDICTIONS;
  });
  const [cheeringTeams, setCheeringTeams] = useState<CheeringTeam[]>(() => {
    const saved = localStorage.getItem("gal_cheering_teams");
    return saved ? JSON.parse(saved) : INITIAL_CHEERING_TEAMS;
  });
  const [baseballHall, setBaseballHall] = useState<HallOfFameEntry[]>([]);

  const [predictedCount, setPredictedCount] = useState<number>(() => {
    return Number(localStorage.getItem("gal_predicted_count") || "0");
  });
  const [hasSubmitedPredictions, setHasSubmittedPredictions] = useState<boolean>(false);

  // --- DOG STATES ---
  const [dogMissions, setDogMissions] = useState<Mission[]>(() => {
    const saved = localStorage.getItem("gal_dog_missions");
    return saved ? JSON.parse(saved) : INITIAL_DOG_MISSIONS;
  });
  const [dogQuiz, setDogQuiz] = useState<Quiz[]>(() => {
    const saved = localStorage.getItem("gal_dog_quiz");
    return saved ? JSON.parse(saved) : INITIAL_DOG_QUIZ;
  });
  const [dogHall, setDogHall] = useState<HallOfFameEntry[]>([]);

  // Dog specific interactive inputs
  const [dogBreedInputs, setDogBreedInputs] = useState<string[]>(["", "", "", "", ""]);
  const [dogBreedMissionSubmitted, setDogBreedMissionSubmitted] = useState<boolean>(() => {
    return localStorage.getItem("gal_dog_breed_submitted") === "true";
  });
  const [activeDogHotspot, setActiveDogHotspot] = useState<string>("dh_nose");

  // Custom question form (Dog)
  const [customQuestion, setCustomQuestion] = useState("");
  const [customQuestionType, setCustomQuestionType] = useState<"multiple" | "subjective">("multiple");
  const [customOptions, setCustomOptions] = useState<string[]>(["", "", "", ""]);
  const [customAnswer, setCustomAnswer] = useState("");
  const [customAnswerIndex, setCustomAnswerIndex] = useState<number>(0);

  // --- CAT STATES ---
  const [catMissions, setCatMissions] = useState<Mission[]>(() => {
    const saved = localStorage.getItem("gal_cat_missions");
    return saved ? JSON.parse(saved) : INITIAL_CAT_MISSIONS;
  });
  const [catQuiz, setCatQuiz] = useState<Quiz[]>(() => {
    const saved = localStorage.getItem("gal_cat_quiz");
    return saved ? JSON.parse(saved) : INITIAL_CAT_QUIZ;
  });
  const [catHall, setCatHall] = useState<HallOfFameEntry[]>([]);

  // New sub-tab and rotation states
  const [baseballRow2Tab, setBaseballRow2Tab] = useState<"schedule" | "prediction" | "dictionary" | "cheering">("schedule");
  const [catRow2Tab, setCatRow2Tab] = useState<"petting" | "dictionary" | "cafemap">("petting");
  const [cat3DRotation, setCat3DRotation] = useState(0);

  // Cat specific interactive states
  const [activeCatSlideIndex, setActiveCatSlideIndex] = useState(0);
  const [catBreedInputs, setCatBreedInputs] = useState<string[]>(["", "", "", "", ""]);
  const [catBreedMissionSubmitted, setCatBreedMissionSubmitted] = useState<boolean>(() => {
    return localStorage.getItem("gal_cat_breed_submitted") === "true";
  });

  // Cat petting mini-game
  const [catMood, setCatMood] = useState<"happy" | "angry">("happy");
  const [pettingCount, setPettingCount] = useState<number>(0);
  const [pettingMessage, setPettingMessage] = useState<string>("고양이가 조용히 쉬고 있습니다. 꼬리를 살랑살랑 흔들 때 쓰다듬어 보세요!");
  const [pettingAnimation, setPettingAnimation] = useState<boolean>(false);

  // Cat cafe map selector
  const [selectedCatCafeCity, setSelectedCatCafeCity] = useState<"seoul" | "busan">("seoul");
  const [activeCatCafeId, setActiveCatCafeId] = useState<string>("sc1");

  // Cat dictionary search
  const [catSearchQuery, setCatSearchQuery] = useState("");
  const [catSearchResult, setCatSearchResult] = useState<string>("");

  // --- SYSTEM STATES ---
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [confettiPieces, setConfettiPieces] = useState<Array<{ id: number; left: string; color: string; delay: string; size: string }>>([]);
  const [modalType, setModalType] = useState<"quiz" | "hall_registration" | null>(null);

  // General Quiz State (dynamically used by active sub-app)
  const [quizQuestions, setQuizQuestions] = useState<Quiz[]>([]);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [quizTimer, setQuizTimer] = useState<number>(30);
  const [quizTimerActive, setQuizTimerActive] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizFeedback, setQuizFeedback] = useState<{ show: boolean; isCorrect: boolean; message: string }>({
    show: false,
    isCorrect: false,
    message: ""
  });
  const [hallCrownTitle, setHallCrownTitle] = useState("");
  const [userNickName, setUserNickName] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [pendingMissionId, setPendingMissionId] = useState<string | null>(null);

  // Load Hall of Fame from Central Database
  const fetchHallOfFame = () => {
    fetch("/api/hall-of-fame")
      .then((res) => res.json())
      .then((data) => {
        if (data.baseball) setBaseballHall(data.baseball);
        if (data.dog) setDogHall(data.dog);
        if (data.cat) setCatHall(data.cat);
        // Load custom hobbies halls
        const customHalls: Record<string, HallOfFameEntry[]> = {};
        ADDITIONAL_HOBBIES.forEach((hb) => {
          if (data[hb.id]) {
            customHalls[hb.id] = data[hb.id];
          } else {
            customHalls[hb.id] = [];
          }
        });
        setHobbyHall(customHalls);
      })
      .catch((err) => console.error("Failed to fetch Hall of Fame:", err));
  };

  useEffect(() => {
    fetchHallOfFame();
  }, []);

  // Interval for Cat mood shifts
  useEffect(() => {
    const timer = setInterval(() => {
      setCatMood((prev) => (prev === "happy" ? "angry" : "happy"));
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  // Timer effect for Quiz Mode
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (quizTimerActive && quizTimer > 0) {
      interval = setInterval(() => {
        setQuizTimer((prev) => prev - 1);
      }, 1000);
    } else if (quizTimer === 0 && quizTimerActive) {
      setQuizTimerActive(false);
      setQuizFeedback({
        show: true,
        isCorrect: false,
        message: "⏳ 시간이 초과되었습니다! 친구들의 퀴즈는 매우 신속해야 통과할 수 있습니다!"
      });
      setTimeout(() => {
        setModalType(null);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [quizTimer, quizTimerActive]);

  // --- PERSISTENCE EFFECT ---
  useEffect(() => {
    localStorage.setItem("gal_baseball_points", baseballPoints.toString());
    localStorage.setItem("gal_dog_points", dogPoints.toString());
    localStorage.setItem("gal_cat_points", catPoints.toString());

    localStorage.setItem("gal_baseball_missions", JSON.stringify(baseballMissions));
    localStorage.setItem("gal_baseball_quiz", JSON.stringify(baseballQuiz));
    localStorage.setItem("gal_baseball_predictions", JSON.stringify(baseballPredictions));
    localStorage.setItem("gal_cheering_teams", JSON.stringify(cheeringTeams));
    localStorage.setItem("gal_baseball_hall", JSON.stringify(baseballHall));
    localStorage.setItem("gal_predicted_count", predictedCount.toString());

    localStorage.setItem("gal_dog_missions", JSON.stringify(dogMissions));
    localStorage.setItem("gal_dog_quiz", JSON.stringify(dogQuiz));
    localStorage.setItem("gal_dog_hall", JSON.stringify(dogHall));
    localStorage.setItem("gal_dog_breed_submitted", dogBreedMissionSubmitted.toString());

    localStorage.setItem("gal_cat_missions", JSON.stringify(catMissions));
    localStorage.setItem("gal_cat_quiz", JSON.stringify(catQuiz));
    localStorage.setItem("gal_cat_hall", JSON.stringify(catHall));
    localStorage.setItem("gal_cat_breed_submitted", catBreedMissionSubmitted.toString());

    localStorage.setItem("gal_hobby_points", JSON.stringify(hobbyPoints));
    localStorage.setItem("gal_hobby_missions", JSON.stringify(hobbyMissions));
    localStorage.setItem("gal_hobby_chats", JSON.stringify(customChatMessages));
  }, [
    baseballPoints,
    dogPoints,
    catPoints,
    baseballMissions,
    baseballQuiz,
    baseballPredictions,
    cheeringTeams,
    baseballHall,
    predictedCount,
    dogMissions,
    dogQuiz,
    dogHall,
    dogBreedMissionSubmitted,
    catMissions,
    catQuiz,
    catHall,
    catBreedMissionSubmitted,
    hobbyPoints,
    hobbyMissions,
    customChatMessages
  ]);

  // Toast Generator
  const showToast = (message: string, points: number) => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts((prev) => [...prev, { id, message, points }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  // Launch File Selected Upload Handler
  const handleTriggerUpload = (missionId: string) => {
    setPendingMissionId(missionId);
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !pendingMissionId) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      if (base64) {
        completePhotoMission(pendingMissionId, base64);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  // Complete Photo Mission
  const completePhotoMission = (missionId: string, imageSrc: string) => {
    if (activeTab === "baseball") {
      setBaseballMissions((prev) =>
        prev.map((m) => {
          if (m.id === missionId && !m.isCompleted) {
            setBaseballPoints((p) => p + m.points);
            showToast("⚾ 야구 경기 관람 인증 완료!", m.points);
            return { ...m, isCompleted: true, image: imageSrc };
          }
          return m;
        })
      );
    } else if (activeTab === "dog") {
      setDogMissions((prev) =>
        prev.map((m) => {
          if (m.id === missionId && !m.isCompleted) {
            setDogPoints((p) => p + m.points);
            showToast("🐶 강아지 쓰다듬기 교감 인증 완료!", m.points);
            return { ...m, isCompleted: true, image: imageSrc };
          }
          return m;
        })
      );
    } else {
      // Custom Hobby!
      setHobbyMissions((prev) => {
        const list = prev[activeTab] || [];
        const updatedList = list.map((m) => {
          if (m.id === missionId && !m.isCompleted) {
            setHobbyPoints((p) => {
              const currentPoints = p[activeTab] || 0;
              return {
                ...p,
                [activeTab]: currentPoints + m.points
              };
            });
            const hobbyName = ADDITIONAL_HOBBIES.find((h) => h.id === activeTab)?.name || "취미";
            showToast(`📸 ${hobbyName} 미션 인증 완료!`, m.points);
            return { ...m, isCompleted: true, image: imageSrc };
          }
          return m;
        });
        return {
          ...prev,
          [activeTab]: updatedList
        };
      });
    }
  };

  // --- BASEBALL CONTROLLERS ---
  const handleVoteTeam = (teamName: string) => {
    setCheeringTeams((prev) => {
      const updated = prev.map((t) => {
        if (t.name === teamName) {
          showToast(`📣 ${teamName} 응원에 동참했습니다!`, 10);
          return { ...t, votes: t.votes + 80 };
        }
        return t;
      });
      // Recalculate rank order based on votes desc
      return updated
        .sort((a, b) => b.votes - a.votes)
        .map((t, index) => ({ ...t, rank: index + 1 }));
    });
    setBaseballPoints((p) => p + 10);
  };

  const selectWinner = (matchupId: string, winner: "home" | "away") => {
    if (hasSubmitedPredictions) return;
    setBaseballPredictions((prev) =>
      prev.map((pm) => (pm.id === matchupId ? { ...pm, selectedWinner: winner } : pm))
    );
  };

  const submitPredictions = () => {
    const unpredicted = baseballPredictions.filter((p) => !p.selectedWinner);
    if (unpredicted.length > 0) {
      alert("모든 매치업의 승부를 예측해 보세요!");
      return;
    }

    // Evaluate predictions
    let correct = 0;
    baseballPredictions.forEach((pm) => {
      if (pm.selectedWinner === pm.actualWinner) {
        correct++;
      }
    });

    setPredictedCount((prev) => prev + correct);
    setHasSubmittedPredictions(true);
    setBaseballPoints((p) => p + 150);

    // Complete predictive mission
    setBaseballMissions((prev) =>
      prev.map((m) => {
        if (m.id === "b_m3" && !m.isCompleted) {
          return { ...m, isCompleted: true };
        }
        return m;
      })
    );

    showToast(`🔮 예측 결과: 5개 중 ${correct}개 성공!`, 150);

    if (predictedCount + correct >= 10) {
      showToast("🏆 통산 10회 이상 승부 적중! '예측의 신' 칭호 획득 완료!", 100);
    }
  };

  const resetPredictions = () => {
    setBaseballPredictions(INITIAL_BASEBALL_PREDICTIONS);
    setHasSubmittedPredictions(false);
  };

  // --- DOG CONTROLLERS ---
  const handleBreedInputChange = (index: number, val: string) => {
    const copy = [...dogBreedInputs];
    copy[index] = val;
    setDogBreedInputs(copy);
  };

  const submitDogBreeds = () => {
    const validBreeds = dogBreedInputs.filter((b) => b.trim().length > 1);
    if (validBreeds.length < 5) {
      alert("5가지 종류의 서로 다른 강아지 품종을 정성스럽게 적어보세요!");
      return;
    }

    // Verify uniqueness
    const unique = new Set(validBreeds.map((b) => b.trim()));
    if (unique.size < 5) {
      alert("중복된 견종이 있습니다. 서로 다른 5가지를 적어보세요!");
      return;
    }

    setDogBreedMissionSubmitted(true);
    setDogPoints((p) => p + 200);

    // Update mission status
    setDogMissions((prev) =>
      prev.map((m) => (m.id === "d_m1" ? { ...m, isCompleted: true } : m))
    );

    showToast("🐶 강아지 종류 5개 암기 미션 통과!", 200);
  };

  // Custom question register
  const handleAddCustomQuestion = (e: FormEvent) => {
    e.preventDefault();
    if (!customQuestion.trim()) {
      alert("문제를 입력해 주세요!");
      return;
    }

    let newQuiz: Quiz;

    if (customQuestionType === "multiple") {
      const filteredOptions = customOptions.filter((o) => o.trim() !== "");
      if (filteredOptions.length < 2) {
        alert("객관식 보기를 최소 2개 이상 입력해 주세요!");
        return;
      }
      newQuiz = {
        question: customQuestion,
        choices: filteredOptions,
        answer: customAnswerIndex
      };
    } else {
      if (!customAnswer.trim()) {
        alert("주관식 정답을 적어주세요!");
        return;
      }
      newQuiz = {
        question: customQuestion,
        choices: [customAnswer.trim()],
        answer: 0
      };
    }

    setDogQuiz((prev) => [...prev, newQuiz]);
    setCustomQuestion("");
    setCustomOptions(["", "", "", ""]);
    setCustomAnswer("");
    showToast("✨ 새로운 시험 문제가 등록되었습니다!", 50);
  };

  // --- CAT CONTROLLERS ---
  const handleCatBreedInputChange = (index: number, val: string) => {
    const copy = [...catBreedInputs];
    copy[index] = val;
    setCatBreedInputs(copy);
  };

  const submitCatBreeds = () => {
    const valid = catBreedInputs.filter((b) => b.trim().length > 1);
    if (valid.length < 5) {
      alert("아는 고양이 품종 5가지를 각각 입력해 주세요!");
      return;
    }

    const unique = new Set(valid.map((b) => b.trim()));
    if (unique.size < 5) {
      alert("중복 없는 5개 묘종을 완성해 주세요!");
      return;
    }

    setCatBreedMissionSubmitted(true);
    setCatPoints((p) => p + 100);

    // Update mission
    setCatMissions((prev) =>
      prev.map((m) => (m.id === "c_m2" ? { ...m, isCompleted: true } : m))
    );

    showToast("🐱 고양이 종류 5개 외우기 완료!", 100);
  };

  // Cat petting interactive timing logic
  const petTheCat = () => {
    setPettingAnimation(true);
    setTimeout(() => setPettingAnimation(false), 400);

    if (catMood === "happy") {
      const nextCount = pettingCount + 1;
      setPettingCount(nextCount);
      setPettingMessage("😊 골골골... 집사의 다정한 손길에 고양이가 아주 편안해합니다!");

      if (nextCount >= 3) {
        setCatPoints((p) => p + 200);
        setCatMissions((prev) =>
          prev.map((m) => (m.id === "c_m1" ? { ...m, isCompleted: true } : m))
        );
        showToast("💖 고양이 무사히 쓰다듬기 미션 완료!", 200);
        setPettingCount(0);
        setPettingMessage("🎉 대성공! 고양이가 행복하게 식빵을 구우며 잠에 들었습니다.");
      }
    } else {
      setPettingCount(0);
      setPettingMessage("😠 하악! 고양이가 꼬리를 세게 세우며 격노했습니다! 기분이 다시 평온해질 때까지 기다리세요.");
    }
  };

  // Cat dictionary search logic
  const handleCatDictionarySearch = (query: string) => {
    const trimmed = query.trim().toLowerCase();
    setCatSearchQuery(query);

    let matchKey = "";
    Object.keys(CAT_DICTIONARY).forEach((key) => {
      if (key.includes(trimmed) || trimmed.includes(key)) {
        matchKey = key;
      }
    });

    if (matchKey && CAT_DICTIONARY[matchKey]) {
      setCatSearchResult(CAT_DICTIONARY[matchKey]);
      setCatMissions((prev) =>
        prev.map((m) => {
          if (m.id === "c_m3" && !m.isCompleted) {
            setCatPoints((p) => p + 100);
            showToast("📖 고양이 사전 조회 미션 성공!", 100);
            return { ...m, isCompleted: true };
          }
          return m;
        })
      );
    } else {
      setCatSearchResult("🔍 검색어 매칭 실패! '꼬리', '소리', '귀', '발바닥'을 검색해보세요.");
    }
  };

  // --- GENERAL QUIZ ENGINE ---
  const launchQuiz = () => {
    let activeQuestions: Quiz[] = [];
    let title = "";

    if (activeTab === "baseball") {
      activeQuestions = baseballQuiz;
      title = "야구 챔피언";
    } else if (activeTab === "dog") {
      if (dogPoints < 400) {
        alert("🔒 강아지 포인트를 400점 이상 모으셔야 퀴즈에 응시할 수 있습니다! (미션을 먼저 수행해 보세요)");
        return;
      }
      activeQuestions = dogQuiz;
      title = "지존 견주";
    } else if (activeTab === "cat") {
      if (catPoints < 200) {
        alert("🔒 고양이 포인트를 200점 이상 모으셔야 퀴즈에 응시할 수 있습니다! (미션을 먼저 수행해 보세요)");
        return;
      }
      activeQuestions = catQuiz;
      title = "고양이 집사";
    } else {
      // Custom Hobby!
      const hb = ADDITIONAL_HOBBIES.find((h) => h.id === activeTab);
      if (hb) {
        activeQuestions = hb.quiz;
        title = hb.name;
      }
    }

    setQuizQuestions(activeQuestions);
    setCurrentQuizIndex(0);
    setQuizTimer(35);
    setQuizTimerActive(true);
    setQuizScore(0);
    setQuizFeedback({ show: false, isCorrect: false, message: "" });
    setHallCrownTitle(title);
    setModalType("quiz");
  };

  const handleGeneralQuizAnswer = (index: number) => {
    const currentQ = quizQuestions[currentQuizIndex];
    if (!currentQ) return;
    const isCorrect = index === currentQ.answer;

    if (activeTab === "poledance") {
      let nextScore = quizScore;
      if (isCorrect) {
        nextScore = quizScore + 10;
        setQuizScore(nextScore);
        setQuizFeedback({
          show: true,
          isCorrect: true,
          message: "🎉 정답입니다! 다음 문제로 이동합니다."
        });
      } else {
        setQuizFeedback({
          show: true,
          isCorrect: false,
          message: `❌ 틀렸습니다! (정답은: ${currentQ.choices[currentQ.answer]})`
        });
      }

      setTimeout(() => {
        setQuizFeedback({ show: false, isCorrect: false, message: "" });
        if (currentQuizIndex + 1 < quizQuestions.length) {
          setCurrentQuizIndex((prev) => prev + 1);
        } else {
          // Quiz completed
          setQuizTimerActive(false);
          const maxPossibleScore = quizQuestions.length * 10;

          if (nextScore === maxPossibleScore) {
            // Perfect score: Register in Hall of Fame
            setModalType("hall_registration");
            generateConfetti();
          } else {
            // Low score: Notify and close quiz
            alert(`📝 시험 종료! 최종 점수는 ${nextScore}점입니다. 3문제를 모두 맞추셔야 명예의 전당에 이름을 올릴 수 있습니다. 다시 도전해 보세요!`);
            setModalType(null);
          }
        }
      }, 1500);
    } else {
      if (isCorrect) {
        setQuizFeedback({
          show: true,
          isCorrect: true,
          message: "🎉 정답입니다! 다음 문제로 신속하게 이동합니다."
        });

        setTimeout(() => {
          setQuizFeedback({ show: false, isCorrect: false, message: "" });
          if (currentQuizIndex + 1 < quizQuestions.length) {
            setCurrentQuizIndex((prev) => prev + 1);
          } else {
            // Quiz completed successfully
            setQuizTimerActive(false);
            setModalType("hall_registration");
            generateConfetti();
          }
        }, 1200);
      } else {
        setQuizFeedback({
          show: true,
          isCorrect: false,
          message: "❌ 틀렸습니다! 친구들의 기습 퀴즈는 자비가 없네요. 다시 생각해보세요!"
        });
        setTimeout(() => {
          setQuizFeedback((prev) => ({ ...prev, show: false }));
        }, 1500);
      }
    }
  };

  // Register in Hall of Fame
  const handleRegisterHall = () => {
    const nameToRegister = userNickName.trim() ? userNickName.trim() : "익명의 갈매러";
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, ".");

    const payload = {
      category: activeTab, // "baseball", "dog", "cat"
      name: nameToRegister,
      title: `${hallCrownTitle} 영웅`,
      date: dateStr
    };

    fetch("/api/hall-of-fame", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          if (activeTab === "baseball") {
            setBaseballHall(data.list);
            setBaseballPoints((p) => p + 150);
            setBaseballMissions((prev) =>
              prev.map((m) => (m.id === "b_m1" ? { ...m, isCompleted: true } : m))
            );
          } else if (activeTab === "dog") {
            setDogHall(data.list);
            setDogPoints((p) => p + 150);
            setDogMissions((prev) =>
              prev.map((m) => (m.id === "d_m3" ? { ...m, isCompleted: true } : m))
            );
          } else if (activeTab === "cat") {
            setCatHall(data.list);
            setCatPoints((p) => p + 150);
          } else {
            // Custom Hobby!
            setHobbyHall((prev) => ({
              ...prev,
              [activeTab]: data.list
            }));
            setHobbyPoints((prev) => {
              const currentPoints = prev[activeTab] || 0;
              return {
                ...prev,
                [activeTab]: currentPoints + 150
              };
            });
            // Complete first mission of custom hobby
            setHobbyMissions((prev) => {
              const list = prev[activeTab] || [];
              const updatedList = list.map((m, idx) => {
                if (idx === 0) return { ...m, isCompleted: true };
                return m;
              });
              return {
                ...prev,
                [activeTab]: updatedList
              };
            });
          }
          showToast(`🏆 ${nameToRegister}님이 중앙데이터베이스 명예의 전당에 등극되셨습니다!`, 150);
        } else {
          showToast("등록에 오류가 발생했습니다.", 0);
        }
      })
      .catch((err) => {
        console.error("Central registration error:", err);
        // Fallback local registration
        const fallbackEntry = {
          name: nameToRegister,
          date: dateStr,
          title: `${hallCrownTitle} 영웅`
        };
        if (activeTab === "baseball") {
          setBaseballHall((prev) => [fallbackEntry, ...prev]);
          setBaseballPoints((p) => p + 150);
        } else if (activeTab === "dog") {
          setDogHall((prev) => [fallbackEntry, ...prev]);
          setDogPoints((p) => p + 150);
        } else if (activeTab === "cat") {
          setCatHall((prev) => [fallbackEntry, ...prev]);
          setCatPoints((p) => p + 150);
        } else {
          // Custom Hobby fallback
          setHobbyHall((prev) => {
            const current = prev[activeTab] || [];
            return {
              ...prev,
              [activeTab]: [fallbackEntry, ...current]
            };
          });
          setHobbyPoints((prev) => {
            const currentPoints = prev[activeTab] || 0;
            return {
              ...prev,
              [activeTab]: currentPoints + 150
            };
          });
          // Complete first mission of custom hobby
          setHobbyMissions((prev) => {
            const list = prev[activeTab] || [];
            const updatedList = list.map((m, idx) => {
              if (idx === 0) return { ...m, isCompleted: true };
              return m;
            });
            return {
              ...prev,
              [activeTab]: updatedList
            };
          });
        }
        showToast("데이터베이스 통신 오류로 로컬 저장소에 기재되었습니다.", 0);
      })
      .finally(() => {
        setModalType(null);
        setUserNickName("");
        stopConfetti();
      });
  };

  // Confetti generator
  const generateConfetti = () => {
    const colors = ["#f43f5e", "#ec4899", "#8b5cf6", "#6366f1", "#eab308", "#10b981"];
    const pieces = Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: `${Math.random() * 2}s`,
      size: `${Math.random() * 8 + 6}px`
    }));
    setConfettiPieces(pieces);
  };

  const stopConfetti = () => {
    setConfettiPieces([]);
  };

  // Reset helper
  const handleResetApp = () => {
    if (confirm("모든 퀴즈 정답률, 승부 예측 및 미션 완료 데이터를 정말 초기화하시겠습니까?")) {
      localStorage.clear();
      setBaseballPoints(0);
      setDogPoints(0);
      setCatPoints(0);
      setBaseballMissions(INITIAL_BASEBALL_MISSIONS);
      setBaseballQuiz(INITIAL_BASEBALL_QUIZ);
      setBaseballPredictions(INITIAL_BASEBALL_PREDICTIONS);
      setCheeringTeams(INITIAL_CHEERING_TEAMS);
      setBaseballHall(INITIAL_BASEBALL_HALL);
      setPredictedCount(0);
      setHasSubmittedPredictions(false);
      setDogMissions(INITIAL_DOG_MISSIONS);
      setDogQuiz(INITIAL_DOG_QUIZ);
      setDogHall(INITIAL_DOG_HALL);
      setDogBreedInputs(["", "", "", "", ""]);
      setDogBreedMissionSubmitted(false);
      setCatMissions(INITIAL_CAT_MISSIONS);
      setCatQuiz(INITIAL_CAT_QUIZ);
      setCatHall(INITIAL_CAT_HALL);
      setCatBreedInputs(["", "", "", "", ""]);
      setCatBreedMissionSubmitted(false);
      setPettingCount(0);
      setCatSearchResult("");
      setCatSearchQuery("");
      setHobbyPoints({});
      const initial: Record<string, Mission[]> = {};
      ADDITIONAL_HOBBIES.forEach((hb) => {
        initial[hb.id] = hb.missions;
      });
      setHobbyMissions(initial);
      showToast("🔄 모든 취미 생활 보드가 초기화되었습니다!", 0);
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f7f9] flex flex-col justify-between font-sans text-slate-800">
      {/* Hidden Photo Uploader */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
      />

      {/* Dynamic Notifications */}
      <div className="fixed top-24 right-6 z-50 pointer-events-none space-y-3">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="bg-white/95 backdrop-blur border-2 border-slate-900 text-slate-900 font-extrabold px-5 py-3 rounded-2xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex items-center gap-3 animate-float-up pointer-events-auto"
          >
            <div className="bg-yellow-400 p-1.5 rounded-full border border-slate-900">
              <Sparkles className="w-4 h-4 text-slate-900" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">포인트 획득!</span>
              <span className="text-xs text-slate-800">{t.message}</span>
            </div>
            {t.points > 0 && (
              <span className="ml-auto text-xs font-black bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded text-indigo-600">
                +{t.points} Pt
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Playful Whiteboard Slogan Header */}
      <header className="bg-white border-b-4 border-slate-900 sticky top-0 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3.5">
            <div className="bg-yellow-400 border-2 border-slate-900 p-2 rounded-2xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <Trophy className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900 flex items-center gap-2">
                갈매러
                <span className="text-[10px] bg-indigo-600 text-white font-black px-2 py-0.5 rounded-full border border-slate-900 shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]">
                  취미성장플랫폼
                </span>
              </h1>
              <p className="text-xs font-bold text-slate-500">
                취미를 가진 너는 갈수록 매력있다 ✨
              </p>
            </div>
          </div>

          {/* Slogan Board & Points Indicator */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <div className="bg-amber-50 border-2 border-slate-900 px-4 py-2 rounded-2xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] text-right flex items-center gap-4">
              <div>
                <span className="text-[9px] font-bold text-slate-500 block uppercase tracking-wider">나의 총 취미 지수</span>
                <span className="text-sm font-black text-slate-900">
                  {baseballPoints + dogPoints + catPoints + (Object.values(hobbyPoints) as number[]).reduce((a, b) => a + b, 0)} Pt
                </span>
              </div>
              <button
                onClick={handleResetApp}
                title="데이터 전체 초기화"
                className="p-1.5 bg-slate-100 hover:bg-slate-200 border-2 border-slate-900 rounded-lg text-slate-700 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </header>

       {/* Main Content Area */}
      <main className="max-w-6xl w-full mx-auto p-4 flex-grow my-4">
        {/* Back-to-Home bar for non-home views */}
        {currentView !== "home" && (
          <div className="mb-6 flex justify-between items-center bg-white border-4 border-slate-900 p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] animate-in fade-in slide-in-from-top-4 duration-300">
            <button
              onClick={() => setCurrentView("home")}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 border-2 border-slate-900 rounded-xl text-xs font-black text-slate-800 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer flex items-center gap-1.5 active:translate-y-0.5 active:shadow-none"
            >
              ◀ 메인 홈으로 가기 (Lobby)
            </button>
            <div className="text-right text-xs font-bold text-slate-500">
              현재 위치: <span className="text-indigo-600 font-extrabold">{currentView === "baseball" ? "⚾ 야구 보드" : currentView === "dog" ? "🐶 강아지 사전" : currentView === "cat" ? "🐱 고양이 카페" : `${ADDITIONAL_HOBBIES.find(h => h.id === currentView)?.emoji || "✨"} ${ADDITIONAL_HOBBIES.find(h => h.id === currentView)?.name || "취미"} 보드`}</span>
            </div>
          </div>
        )}

        {/* Lobby Home Portal */}
        {currentView === "home" && (
          <div className="animate-in fade-in duration-300">
            {/* Slogan & Welcome Banner */}
            <div className="text-center py-12 px-6 bg-white border-4 border-slate-900 rounded-3xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] mb-8 relative overflow-hidden bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]">
              {/* Fun absolute emojis */}
              <span className="absolute top-4 left-6 text-3xl animate-bounce" style={{ animationDuration: "3s" }}>⚾</span>
              <span className="absolute top-12 right-8 text-4xl animate-bounce" style={{ animationDuration: "2.5s" }}>🐕</span>
              <span className="absolute bottom-6 left-12 text-3xl animate-pulse" style={{ animationDuration: "4s" }}>🐈</span>
              <span className="absolute bottom-8 right-12 text-4xl animate-bounce" style={{ animationDuration: "3.5s" }}>🥎</span>

              <div className="bg-yellow-400 text-slate-900 font-extrabold px-4 py-1.5 rounded-full border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] text-xs inline-block mb-3 select-none">
                갈수록 매력적인 사람들의 아지트 🍀
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-2">
                어떤 <span className="underline decoration-indigo-600 decoration-wavy">취미 탐험</span>을 시작할까요?
              </h2>
              <p className="text-xs md:text-sm font-bold text-slate-500 max-w-lg mx-auto leading-relaxed mt-2">
                야구 예측, 강아지 상식, 고양이 교감 등 원하시는 키워드를 검색해보세요! <br />
                직접 아래의 미션 카드 보드를 클릭해 해당 영역으로 즉시 진입할 수도 있습니다.
              </p>
            </div>

            {/* Global Search Bar */}
            <div className="relative w-full mb-10 px-1">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="관심 있는 단어를 검색해 보세요... (예: 야구, 강아지, 품종, 골골송, 기분...)"
                value={lobbySearch}
                onChange={(e) => setLobbySearch(e.target.value)}
                className="w-full pl-12 pr-12 py-4 bg-white border-4 border-slate-900 rounded-2xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] font-bold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 transition-all text-sm"
              />
              {lobbySearch && (
                <button
                  onClick={() => setLobbySearch("")}
                  className="absolute right-5 top-1/2 -translate-y-1/2 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-500 font-extrabold text-xs px-2 py-1 rounded"
                >
                  지우기
                </button>
              )}
            </div>

            {/* Dynamic Search Suggestions / Direct curation matching results */}
            {lobbySearch.trim() !== "" && (
              <div className="bg-white border-4 border-slate-900 rounded-2xl p-5 mb-8 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
                <h3 className="text-sm font-black text-slate-900 mb-4 flex items-center gap-1.5 border-b border-dashed border-slate-200 pb-2">
                  <Sparkles className="w-4 h-4 text-indigo-600" /> "{lobbySearch}" 통합 검색 결과 바로가기
                </h3>
                <div className="flex flex-col gap-2.5">
                  {(() => {
                    const query = lobbySearch.toLowerCase().trim();
                    const results = [];
                    
                    if (["야구", "kbo", "예측", "홈런", "투수", "안타", "kbo", "baseball", "삼성", "kia", "lg", "ssg", "두산", "한화", "롯데", "nc", "키움", "kt", "구단"].some(k => query.includes(k))) {
                      results.push({
                        id: "r_b1",
                        emoji: "⚾",
                        title: "KBO 프로야구 승부 예측 보드",
                        description: "오늘의 경기 승자를 예측하고 포인트를 적중해 보세요!",
                        tab: "baseball" as const
                      });
                      results.push({
                        id: "r_b2",
                        emoji: "🏆",
                        title: "야구 상식 퀴즈 응시",
                        description: "야구 천재 타이틀 획득을 위한 기습 퀴즈 도전!",
                        tab: "baseball" as const
                      });
                    }
                    
                    if (["강아지", "개", "견종", "코", "발바닥", "꼬리", "말티즈", "푸들", "시바", "리트리버", "비숑", "dog", "댕댕이", "비밀", "사전"].some(k => query.includes(k))) {
                      results.push({
                        id: "r_d1",
                        emoji: "🐕",
                        title: "강아지 신체 비밀 사전 (Hotspots)",
                        description: "코, 귀, 발바닥 등 강아지 신체 각 부위의 흥미로운 비밀 탐색",
                        tab: "dog" as const
                      });
                      results.push({
                        id: "r_d2",
                        emoji: "🍖",
                        title: "강아지 품종 5종 완성 미션",
                        description: "서로 다른 견종 5가지를 기억하고 포인트를 획득하세요.",
                        tab: "dog" as const
                      });
                    }
                    
                    if (["고양이", "묘종", "카페", "골골송", "식빵", "사전", "cat", "냥이", "러시안블루", "페르시안", "샴", "삼색", "츄르", "발바닥", "소리", "쓰다듬"].some(k => query.includes(k))) {
                      results.push({
                        id: "r_c1",
                        emoji: "🐱",
                        title: "고양이 교감 골골송 & 쓰다듬기 게임",
                        description: "고양이의 기분을 확인하며 쓰다듬는 힐링 게임",
                        tab: "cat" as const
                      });
                      results.push({
                        id: "r_c2",
                        emoji: "🗺️",
                        title: "전국 최애 고양이 카페 지도",
                        description: "서울과 부산의 최고 힐링 고양이 카페 추천 좌표 보기",
                        tab: "cat" as const
                      });
                    }

                    if (["퀴즈", "시험", "명예", "명예의 전당", "quiz", "hall", "골드"].some(k => query.includes(k))) {
                      results.push({
                        id: "r_q1",
                        emoji: "👑",
                        title: "명예의 전당 랭킹",
                        description: "각 분야의 퀴즈 우승단 리스트를 확인해 보세요.",
                        tab: activeTab
                      });
                    }

                    ADDITIONAL_HOBBIES.forEach((hb) => {
                      if (hb.name.toLowerCase().includes(query) || query.includes(hb.name.toLowerCase()) || hb.id.includes(query)) {
                        results.push({
                          id: `r_custom_${hb.id}`,
                          emoji: hb.emoji,
                          title: `${hb.name} 미션 보드`,
                          description: `${hb.name} 미션 해결 및 퀴즈 골든벨에 응시해 명예의 전당에 등극해 보세요!`,
                          tab: hb.id
                        });
                      }
                    });

                    if (results.length === 0) {
                      return (
                        <p className="text-xs font-bold text-slate-400 text-center py-6">
                          매칭되는 추천 바로가기 항목이 없어요. "야구", "강아지", "고양이", "퀴즈" 등의 키워드로 재입력 해보세요!
                        </p>
                      );
                    }

                    return results.map((res) => (
                      <button
                        key={res.id}
                        onClick={() => {
                          setActiveTab(res.tab);
                          setCurrentView(res.tab);
                        }}
                        className="w-full flex items-center justify-between p-3.5 rounded-2xl border-2 border-slate-900 bg-slate-50 hover:bg-indigo-50/50 transition-all text-left font-bold text-xs cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{res.emoji}</span>
                          <div>
                            <span className="text-slate-900 font-extrabold text-sm">{res.title}</span>
                            <p className="text-xs text-slate-500 font-semibold mt-0.5">{res.description}</p>
                          </div>
                        </div>
                        <span className="text-xs font-black bg-white border-2 border-slate-900 text-slate-800 px-3 py-1.5 rounded-xl flex items-center gap-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 transition-all">
                          진입하기 ➔
                        </span>
                      </button>
                    ));
                  })()}
                </div>
              </div>
            )}

            {/* Mission Category Cards - Unified Design Grid */}
            {(() => {
              const ALL_HOBBIES = [
                {
                  id: "baseball",
                  name: "야구",
                  emoji: "⚾",
                  themeColor: "indigo",
                  gradient: "from-indigo-500 to-blue-600",
                  description: "KBO 프로야구 매칭의 실시간 승부를 직접 예측하고, 상식 퀴즈를 통해 나만의 영광스러운 구단 치어링을 완성해 보세요!",
                  getPoints: () => baseballPoints,
                  getCompletedCount: () => baseballMissions.filter(m => m.isCompleted).length,
                  getTotalCount: () => baseballMissions.length,
                },
                {
                  id: "dog",
                  name: "강아지",
                  emoji: "🐶",
                  themeColor: "orange",
                  gradient: "from-orange-500 to-amber-600",
                  description: "댕댕이 신체 부위별 감춰진 귀여운 비밀 지도를 파헤치고, 견주 상식 시험과 견종 맞춤 퀴즈에 통과해 보세요!",
                  getPoints: () => dogPoints,
                  getCompletedCount: () => (dogBreedMissionSubmitted ? 1 : 0) + dogMissions.filter(m => m.isCompleted).length,
                  getTotalCount: () => dogMissions.length + 1,
                },
                {
                  id: "cat",
                  name: "고양이",
                  emoji: "🐱",
                  themeColor: "pink",
                  gradient: "from-pink-500 to-rose-600",
                  description: "식빵 굽는 고양이의 기분을 파악해 쓰다듬는 미션을 해결하고, 전국 힐링 고양이 카페 좌표 탐색 및 집사 사전을 조회해 보세요!",
                  getPoints: () => catPoints,
                  getCompletedCount: () => (catBreedMissionSubmitted ? 1 : 0) + catMissions.filter(m => m.isCompleted).length,
                  getTotalCount: () => catMissions.length + 1,
                },
                ...ADDITIONAL_HOBBIES.map(hb => ({
                  id: hb.id,
                  name: hb.name,
                  emoji: hb.emoji,
                  themeColor: hb.themeColor,
                  gradient: hb.gradient,
                  description: hb.description,
                  getPoints: () => hobbyPoints[hb.id] || 0,
                  getCompletedCount: () => (hobbyMissions[hb.id] || hb.missions).filter(m => m.isCompleted).length,
                  getTotalCount: () => (hobbyMissions[hb.id] || hb.missions).length,
                }))
              ];

              return (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {ALL_HOBBIES.map((hb) => {
                    const pts = hb.getPoints();
                    const completedCount = hb.getCompletedCount();
                    const totalCount = hb.getTotalCount();
                    const percent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
                    
                    // Explicit theme mapping to prevent Tailwind dynamic color omission
                    const themeBg = hb.themeColor === "indigo" ? "bg-indigo-600 hover:bg-indigo-700 text-white" :
                                    hb.themeColor === "orange" ? "bg-orange-500 hover:bg-orange-600 text-white" :
                                    hb.themeColor === "pink" ? "bg-pink-500 hover:bg-pink-600 text-white" :
                                    hb.themeColor === "sky" ? "bg-sky-500 hover:bg-sky-600 text-white" :
                                    hb.themeColor === "blue" ? "bg-blue-500 hover:bg-blue-600 text-white" :
                                    hb.themeColor === "violet" ? "bg-violet-600 hover:bg-violet-700 text-white" :
                                    hb.themeColor === "emerald" ? "bg-emerald-600 hover:bg-emerald-700 text-white" :
                                    hb.themeColor === "amber" ? "bg-amber-500 hover:bg-amber-600 text-white" :
                                    hb.themeColor === "green" ? "bg-green-600 hover:bg-green-700 text-white" :
                                    hb.themeColor === "cyan" ? "bg-cyan-500 hover:bg-cyan-600 text-white" :
                                    hb.themeColor === "red" ? "bg-red-600 hover:bg-red-700 text-white" :
                                    "bg-slate-900 hover:bg-slate-800 text-white";

                    const themeBadge = hb.themeColor === "indigo" ? "bg-indigo-50 border-indigo-200 text-indigo-600" :
                                       hb.themeColor === "orange" ? "bg-orange-50 border-orange-200 text-orange-600" :
                                       hb.themeColor === "pink" ? "bg-pink-50 border-pink-200 text-pink-600" :
                                       hb.themeColor === "sky" ? "bg-sky-50 border-sky-200 text-sky-600" :
                                       hb.themeColor === "blue" ? "bg-blue-50 border-blue-200 text-blue-600" :
                                       hb.themeColor === "violet" ? "bg-violet-50 border-violet-200 text-violet-600" :
                                       hb.themeColor === "emerald" ? "bg-emerald-50 border-emerald-200 text-emerald-600" :
                                       hb.themeColor === "amber" ? "bg-amber-50 border-amber-200 text-amber-600" :
                                       hb.themeColor === "green" ? "bg-green-50 border-green-200 text-green-600" :
                                       hb.themeColor === "cyan" ? "bg-cyan-50 border-cyan-200 text-cyan-600" :
                                       hb.themeColor === "red" ? "bg-red-50 border-red-200 text-red-600" :
                                       "bg-slate-100 border-slate-200 text-slate-700";

                    const textPtColor = hb.themeColor === "indigo" ? "text-indigo-600" :
                                        hb.themeColor === "orange" ? "text-orange-600" :
                                        hb.themeColor === "pink" ? "text-pink-600" :
                                        hb.themeColor === "sky" ? "text-sky-600" :
                                        hb.themeColor === "blue" ? "text-blue-600" :
                                        hb.themeColor === "violet" ? "text-violet-600" :
                                        hb.themeColor === "emerald" ? "text-emerald-600" :
                                        hb.themeColor === "amber" ? "text-amber-600" :
                                        hb.themeColor === "green" ? "text-green-600" :
                                        hb.themeColor === "cyan" ? "text-cyan-600" :
                                        hb.themeColor === "red" ? "text-red-600" :
                                        "text-slate-800";

                    const progressColor = hb.themeColor === "indigo" ? "bg-indigo-600" :
                                          hb.themeColor === "orange" ? "bg-orange-500" :
                                          hb.themeColor === "pink" ? "bg-pink-500" :
                                          hb.themeColor === "sky" ? "bg-sky-500" :
                                          hb.themeColor === "blue" ? "bg-blue-500" :
                                          hb.themeColor === "violet" ? "bg-violet-600" :
                                          hb.themeColor === "emerald" ? "bg-emerald-600" :
                                          hb.themeColor === "amber" ? "bg-amber-500" :
                                          hb.themeColor === "green" ? "bg-green-600" :
                                          hb.themeColor === "cyan" ? "bg-cyan-500" :
                                          hb.themeColor === "red" ? "bg-red-600" :
                                          "bg-slate-950";

                    return (
                      <div
                        key={hb.id}
                        className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between hover:translate-y-[-4px] transition-transform"
                      >
                        <div>
                          <div className="flex justify-between items-start mb-4">
                            <span className="text-3xl">{hb.emoji}</span>
                            <span className={`text-xs font-black px-2.5 py-1 rounded-full border ${themeBadge}`}>
                              지수: {pts} Pt
                            </span>
                          </div>
                          <h3 className="text-lg font-black text-slate-900 mb-2">
                            {hb.id === "baseball" ? "야구 미션 보드" : hb.id === "dog" ? "강아지 상식 사전" : hb.id === "cat" ? "고양이 집사 카페" : `${hb.name} 미션 보드`}
                          </h3>
                          <p className="text-xs text-slate-500 font-bold mb-4 leading-relaxed line-clamp-3">
                            {hb.description}
                          </p>
                          
                          {/* Mini-stats */}
                          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-3 mb-4 space-y-1.5">
                            <div className="flex justify-between text-[11px] font-bold text-slate-600">
                              <span>완료된 미션</span>
                              <span className={textPtColor}>
                                {completedCount} / {totalCount}
                              </span>
                            </div>
                            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                              <div
                                className={`h-full transition-all duration-300 ${progressColor}`}
                                style={{ width: `${percent}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            setActiveTab(hb.id);
                            setCurrentView(hb.id);
                          }}
                          className={`w-full py-3 text-white font-black text-xs rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] transition-all cursor-pointer flex items-center justify-center gap-1.5 active:translate-y-0.5 active:shadow-none ${themeBg}`}
                        >
                          {hb.id === "baseball" ? "야구 보드 진입하기 ⚾" : hb.id === "dog" ? "강아지 보드 진입하기 🐶" : hb.id === "cat" ? "고양이 보드 진입하기 🐱" : `${hb.name} 보드 진입하기 ${hb.emoji}`}
                        </button>
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        )}

        {/* ========================================================================= */}
        {/* SECTION 1: BASEBALL */}
        {/* ========================================================================= */}
        {currentView === "baseball" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* ========================================================================= */}
            {/* ROW 1: 3-Column Grid */}
            {/* ========================================================================= */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Column 1: 야구 미션 */}
              <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
                <div>
                  <div className="border-b-4 border-dashed border-slate-200 pb-3 mb-5 flex justify-between items-center">
                    <h3 className="text-xl font-black text-slate-900 flex items-center gap-2 underline decoration-indigo-500 decoration-4">
                      야구 미션 ⚾
                    </h3>
                    <span className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full font-bold border border-indigo-200">
                      지수: {baseballPoints} Pt
                    </span>
                  </div>

                  <div className="space-y-4">
                    {baseballMissions.map((m) => (
                      <div
                        key={m.id}
                        className={`p-4 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] ${
                          m.isCompleted ? "bg-emerald-50/80 border-emerald-600" : "bg-white"
                        }`}
                      >
                        <div className="flex justify-between items-center mb-1.5">
                          <span className={`text-[9px] font-black px-2 py-0.5 rounded-full border border-slate-900 bg-indigo-100 text-indigo-700`}>
                            +{m.points} Pt
                          </span>
                          {m.isCompleted && (
                            <span className="text-[10px] text-emerald-600 font-extrabold flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> 완료됨
                            </span>
                          )}
                        </div>
                        <h4 className="text-xs font-black text-slate-900">{m.title}</h4>
                        <p className="text-[10px] text-slate-500 font-bold mt-1 leading-relaxed">{m.desc || m.text}</p>

                        {/* Image upload preview */}
                        {m.id === "b_m2" && (
                          <div className="mt-3">
                            {m.image ? (
                              <img
                                src={m.image}
                                alt="인증샷"
                                referrerPolicy="no-referrer"
                                className="w-full h-24 object-cover rounded-xl border-2 border-slate-900 mb-2"
                              />
                            ) : (
                              <button
                                onClick={() => handleTriggerUpload(m.id)}
                                className="w-full py-1.5 bg-indigo-50 hover:bg-indigo-100 border-2 border-dashed border-indigo-300 text-indigo-600 text-[10px] font-black rounded-xl transition-all cursor-pointer"
                              >
                                📸 경기 직관 티켓/전광판 사진 인증 업로드
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 bg-slate-50 p-3.5 rounded-2xl border border-slate-200 text-[10px] font-bold text-slate-500 leading-relaxed">
                  💡 미션 달성 시 획득한 포인트로 등급을 올릴 수 있습니다.
                </div>
              </div>

              {/* Column 2: 시험 치러 가기 */}
              <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
                <div>
                  <div className="border-b-4 border-dashed border-slate-200 pb-3 mb-5">
                    <h3 className="text-xl font-black text-slate-900 underline decoration-pink-500 decoration-4">
                      시험 치러 가기 📝
                    </h3>
                  </div>

                  <div className="bg-gradient-to-r from-pink-500 to-rose-500 border-4 border-slate-900 rounded-3xl p-5 text-white shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] mb-6">
                    <span className="text-[10px] bg-slate-900 text-white font-black px-2.5 py-1 rounded-full border border-slate-950">
                      CHAMPIONSHIP
                    </span>
                    <h4 className="text-lg font-black mt-3">KBO 야구 고수 공식 인증</h4>
                    <p className="text-xs font-bold text-pink-100 mt-2 leading-relaxed">
                      야구 챔피언 타이틀에 도전해 명예의 전당에 기재될 기회! 총 5가지의 혹독한 야구 상식 문제가 무작위 출제됩니다.
                    </p>
                    <div className="mt-4 flex items-center gap-1.5 bg-slate-900/40 p-2 rounded-xl text-[10px] font-bold">
                      <Clock className="w-3.5 h-3.5 text-yellow-300" /> 문항당 35초 시간 초과 주의!
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs text-slate-600 font-bold">
                    <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                      <span className="text-base">💎</span>
                      <span>통과 혜택: 명예의 전당 즉시 등급 + 150 Pt 보너스</span>
                    </div>
                    <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                      <span className="text-base">🔓</span>
                      <span>응시 자격: 제한 없음 (지금 즉시 응시 가능)</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    onClick={launchQuiz}
                    className="w-full py-4 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-black text-sm rounded-2xl border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    🚀 야구 관문 시험 시작하기 (5문항)
                  </button>
                </div>
              </div>

              {/* Column 3: 명예의 전당 */}
              <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
                <div>
                  <div className="border-b-4 border-dashed border-slate-200 pb-3 mb-5 flex justify-between items-center">
                    <h3 className="text-xl font-black text-slate-900 underline decoration-yellow-400 decoration-4">
                      명예의 전당 🏆
                    </h3>
                  </div>

                  {baseballHall.length === 0 ? (
                    <div className="py-12 px-4 text-center border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center">
                      <span className="text-4xl mb-2 animate-bounce">👑</span>
                      <p className="text-xs font-black text-slate-800">아직 등록된 영웅이 없습니다!</p>
                      <p className="text-[10px] text-slate-400 font-bold mt-1">퀴즈 시험에 합격하여 중앙데이터베이스의 첫 주인공이 되어보세요!</p>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                      {baseballHall.map((h, idx) => (
                        <div
                          key={idx}
                          className="p-3 bg-gradient-to-r from-amber-50 to-white border-2 border-slate-900 rounded-2xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-5 h-5 bg-yellow-400 text-slate-900 rounded-full border border-slate-900 font-black text-[10px] flex items-center justify-center">
                              {idx + 1}
                            </span>
                            <div>
                              <p className="text-xs font-black text-slate-900">{h.name}</p>
                              <p className="text-[9px] font-bold text-indigo-600">{h.title || "야구 챔피언"}</p>
                            </div>
                          </div>
                          <span className="text-[9px] text-slate-400 font-bold">{h.date}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-indigo-50 border border-indigo-200 text-indigo-800 p-3.5 rounded-2xl mt-6 text-[10px] font-bold leading-relaxed">
                  🌟 명예의 전당은 중앙 데이터베이스에 완전히 동기화되어 영구히 보존됩니다.
                </div>
              </div>
            </div>

            {/* ========================================================================= */}
            {/* ROW 2: Sub Tabs Board */}
            {/* ========================================================================= */}
            <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
              {/* Sub tabs controllers */}
              <div className="flex flex-wrap gap-2.5 mb-6 border-b-2 border-slate-100 pb-4">
                {[
                  { id: "schedule", label: "🗓️ 최근 야구 스케줄", color: "bg-indigo-600 text-white" },
                  { id: "prediction", label: "🔮 승부예측", color: "bg-teal-500 text-white" },
                  { id: "dictionary", label: "📖 야구 사전", color: "bg-purple-600 text-white" },
                  { id: "cheering", label: "📣 야구 응원방", color: "bg-red-500 text-white" }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setBaseballRow2Tab(tab.id as any)}
                    className={`py-2.5 px-4 rounded-xl border-2 border-slate-900 text-xs font-black transition-all shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none cursor-pointer ${
                      baseballRow2Tab === tab.id
                        ? `${tab.color} scale-105`
                        : "bg-slate-50 hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Sub-tab 1: 최근 야구 스케줄 */}
              {baseballRow2Tab === "schedule" && (
                <div className="animate-in fade-in duration-300 space-y-4">
                  <div className="flex justify-between items-center bg-indigo-50 p-4 border border-indigo-200 rounded-2xl mb-4">
                    <p className="text-xs font-bold text-indigo-800 leading-relaxed">
                      📅 <strong>KBO 프로야구 2026시즌 정규경기 스케줄</strong>입니다. 구단별 일정을 점검하시고 승부예측과 미션 인증에 도전해 보세요!
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { date: "2026.07.15 (수) 18:30", teams: "롯데 자이언츠 vs 한화 이글스", location: "사직 야구장", status: "경기 예정" },
                      { date: "2026.07.16 (목) 18:30", teams: "LG 트윈스 vs 삼성 라이온즈", location: "잠실 야구장", status: "경기 예정" },
                      { date: "2026.07.17 (금) 18:30", teams: "KIA 타이거즈 vs 두산 베어스", location: "광주 챔피언스필드", status: "경기 예정" },
                      { date: "2026.07.18 (토) 17:00", teams: "SSG 랜더스 vs NC 다이노스", location: "문학 SSG필드", status: "경기 예정" },
                      { date: "2026.07.19 (일) 17:00", teams: "KT 위즈 vs 키움 히어로즈", location: "수원 KT위즈파크", status: "경기 예정" }
                    ].map((sched, idx) => (
                      <div key={idx} className="p-4 bg-slate-50 border-2 border-slate-900 rounded-2xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex justify-between items-center">
                        <div>
                          <span className="text-[9px] text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded font-black block w-max mb-1.5">{sched.date}</span>
                          <h4 className="text-xs font-black text-slate-800">{sched.teams}</h4>
                          <p className="text-[10px] text-slate-400 font-bold mt-1">{sched.location}</p>
                        </div>
                        <span className="text-[10px] font-black text-slate-700 bg-white border border-slate-300 px-2.5 py-1 rounded-lg shadow-sm">{sched.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-tab 2: 승부예측 */}
              {baseballRow2Tab === "prediction" && (
                <div className="animate-in fade-in duration-300">
                  <div className="bg-teal-50 border border-teal-200 text-teal-800 p-4 rounded-2xl mb-6">
                    <p className="text-xs font-bold leading-relaxed">
                      🔮 <strong>승부 예측 코너</strong>에 오신 것을 환영합니다! 오늘의 경기 승리팀을 예측하세요.<br />
                      모두 맞히면 <strong>150 Pt 보너스</strong>를 즉시 적립해 드립니다!
                    </p>
                  </div>

                  <div className="space-y-3.5 mb-6">
                    {baseballPredictions.map((pm) => (
                      <div
                        key={pm.id}
                        className="p-4 bg-slate-50 border-2 border-slate-900 rounded-2xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row justify-between items-center gap-4"
                      >
                        <div className="text-center md:text-left">
                          <span className="text-[9px] bg-indigo-50 border border-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full font-black">
                            {pm.stadium} (오후 6시 30분)
                          </span>
                          <h4 className="text-xs font-black text-slate-800 mt-1.5">
                            {pm.home} <span className="text-slate-400 font-bold">VS</span> {pm.away}
                          </h4>
                        </div>

                        {/* Match selectors */}
                        <div className="flex gap-2.5 w-full md:w-auto items-center">
                          <button
                            disabled={hasSubmitedPredictions}
                            onClick={() => selectWinner(pm.id, "home")}
                            className={`flex-1 md:flex-none px-4 py-2 text-[11px] font-black border-2 border-slate-900 rounded-xl transition-all ${
                              pm.selectedWinner === "home"
                                ? "bg-slate-900 text-white shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                                : "bg-white text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            {pm.home} 승
                          </button>
                          <button
                            disabled={hasSubmitedPredictions}
                            onClick={() => selectWinner(pm.id, "away")}
                            className={`flex-1 md:flex-none px-4 py-2 text-[11px] font-black border-2 border-slate-900 rounded-xl transition-all ${
                              pm.selectedWinner === "away"
                                ? "bg-slate-900 text-white shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                                : "bg-white text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            {pm.away} 승
                          </button>
                          {hasSubmitedPredictions && (
                            <span className="ml-3 font-black text-xs">
                              {pm.selectedWinner === pm.actualWinner ? (
                                <span className="text-emerald-600">적중 ⭕</span>
                              ) : (
                                <span className="text-red-500">실패 ❌</span>
                              )}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {!hasSubmitedPredictions ? (
                    <button
                      onClick={submitPredictions}
                      className="w-full text-sm font-black py-3.5 border-2 border-slate-900 rounded-xl bg-teal-500 hover:bg-teal-600 text-white shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      🎯 승부 예측 제출하기
                    </button>
                  ) : (
                    <button
                      onClick={resetPredictions}
                      className="w-full text-sm font-black py-3 border-2 border-slate-900 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      🔄 새로운 예측 진행하기
                    </button>
                  )}
                </div>
              )}

              {/* Sub-tab 3: 야구 사전 */}
              {baseballRow2Tab === "dictionary" && (
                <div className="animate-in fade-in duration-300 space-y-4">
                  <div className="bg-purple-50 border border-purple-200 text-purple-800 p-4 rounded-2xl">
                    <p className="text-xs font-bold leading-relaxed">
                      📖 <strong>KBO 야구 상식 대백과사전</strong> 코너입니다. 평소 헷갈리기 쉬웠던 야구 상식 키워드를 학습하세요!
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { title: "사이클링 히트 (Cycling Hit)", desc: "한 경기에서 한 선수가 단타, 2루타, 3루타, 홈런을 순서에 상관없이 모두 기록하는 엄청난 진기록입니다!" },
                      { title: "퍼펙트 게임 (Perfect Game)", desc: "선발 투수가 단 하나의 피안타, 사사구, 실책 허용 없이 완벽하게 27명의 타자를 돌려세워 완투승을 거두는 것입니다." },
                      { title: "노히트 노런 (No-hit No-run)", desc: "투수가 상대팀 타자에게 무안타, 무실점 상태로 경기를 마치는 완벽한 완투승입니다. (사사구 허용은 무방)" },
                      { title: "스퀴즈 플레이 (Squeeze Play)", desc: "3루 주자를 홈으로 안전하게 기습 유도하기 위해 타자가 번트를 대는 희생적인 작전을 일컫습니다." }
                    ].map((dict, idx) => (
                      <div key={idx} className="p-4 bg-slate-50 border-2 border-slate-900 rounded-2xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        <h4 className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                          <span className="text-purple-600">★</span> {dict.title}
                        </h4>
                        <p className="text-[10px] text-slate-600 font-bold mt-2 leading-relaxed">{dict.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-tab 4: 야구 응원방 */}
              {baseballRow2Tab === "cheering" && (
                <div className="animate-in fade-in duration-300 space-y-4">
                  <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-2xl">
                    <p className="text-xs font-bold leading-relaxed">
                      📣 <strong>나의 소중한 홈구단 응원하기</strong>! 구단을 클릭하여 열정적인 응원을 한 목소리로 표출해 보세요. <br />
                      응원 참여 시마다 <strong>지수 +10 Pt</strong>가 무한 누적됩니다!
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {cheeringTeams.map((team, idx) => (
                      <div key={idx} className="p-4 bg-slate-50 border-2 border-slate-900 rounded-2xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex justify-between items-center">
                        <div>
                          <span className="text-[9px] text-slate-400 font-black">RANK {team.rank}</span>
                          <h4 className="text-xs font-black text-slate-800 mt-0.5">{team.name}</h4>
                          <span className="text-[10px] font-black text-indigo-600 block mt-1">❤️ {team.votes} 응원</span>
                        </div>
                        <button
                          onClick={() => handleVoteTeam(team.name)}
                          className="px-3 py-1.5 bg-red-500 hover:bg-red-600 border border-slate-900 text-white font-black text-[10px] rounded-lg shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 transition-all cursor-pointer"
                        >
                          📣 응원!
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* SECTION 2: DOG */}
        {/* ========================================================================= */}
        {currentView === "dog" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* ========================================================================= */}
            {/* ROW 1: 3-Column Grid */}
            {/* ========================================================================= */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Column 1: 강아지 미션 */}
              <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
                <div>
                  <div className="border-b-4 border-dashed border-slate-200 pb-3 mb-5 flex justify-between items-center">
                    <h3 className="text-xl font-black text-slate-900 underline decoration-orange-500 decoration-4">
                      강아지 미션 🐶
                    </h3>
                    <span className="text-xs bg-orange-50 text-orange-600 px-3 py-1 rounded-full font-bold border border-orange-200">
                      지수: {dogPoints} Pt
                    </span>
                  </div>

                  {/* Mission list */}
                  <div className="space-y-4">
                  {/* Mission 1: Breed Quiz Inputs */}
                  <div
                    className={`p-4 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] ${
                      dogBreedMissionSubmitted ? "bg-emerald-50/80 border-emerald-600" : "bg-white"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        +200 Pt
                      </span>
                      {dogBreedMissionSubmitted ? (
                        <span className="text-[10px] text-emerald-600 font-extrabold flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> 통과됨
                        </span>
                      ) : (
                        <span className="text-[10px] text-orange-600 font-extrabold">작성 대기</span>
                      )}
                    </div>
                    <p className="text-xs font-extrabold text-slate-800 mb-2">강아지 종류 5개 외우기</p>

                    <div className="grid grid-cols-2 gap-1.5 mb-3">
                      {dogBreedInputs.map((val, idx) => (
                        <input
                          key={idx}
                          type="text"
                          disabled={dogBreedMissionSubmitted}
                          placeholder={`품종 ${idx + 1}`}
                          value={val}
                          onChange={(e) => handleBreedInputChange(idx, e.target.value)}
                          className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-orange-500 disabled:bg-slate-100 disabled:text-slate-400"
                        />
                      ))}
                    </div>

                    {!dogBreedMissionSubmitted && (
                      <button
                        onClick={submitDogBreeds}
                        className="w-full py-1.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl border border-slate-900 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all"
                      >
                        ✔ 견종 5종 입력 완료 제출
                      </button>
                    )}
                  </div>

                  {/* Mission 2: Petting Upload Photo */}
                  {dogMissions.filter((m) => m.id === "d_m2").map((m) => (
                    <div
                      key={m.id}
                      className={`p-4 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] ${
                        m.isCompleted ? "bg-emerald-50/80 border-emerald-600" : "bg-white"
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                          +{m.points} Pt
                        </span>
                        {m.isCompleted ? (
                          <span className="text-[10px] text-emerald-600 font-extrabold flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" /> 인증 완료
                          </span>
                        ) : (
                          <span className="text-[10px] text-orange-600 font-extrabold">대기중</span>
                        )}
                      </div>
                      <p className="text-xs font-bold text-slate-800 mb-3">{m.text}</p>

                      <button
                        onClick={() => handleTriggerUpload(m.id)}
                        disabled={m.isCompleted}
                        className="w-full text-xs font-bold py-2 px-3 border-2 border-slate-900 rounded-xl bg-orange-500 hover:bg-orange-600 text-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] disabled:bg-slate-100 disabled:text-slate-400 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Camera className="w-3.5 h-3.5" />
                        {m.isCompleted ? "교감 완료" : "강아지 쓰다듬고 사진인증"}
                      </button>

                      {m.image && (
                        <div className="mt-3 overflow-hidden rounded-xl border border-slate-200">
                          <img src={m.image} alt="강아지 교감" className="w-full h-32 object-cover" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 bg-slate-50 p-3.5 rounded-2xl border border-slate-200 text-[10px] font-bold text-slate-500 leading-relaxed">
                💡 산책/인식표 부착을 통해 반려견과의 안전한 취미 성장을 완수하세요.
              </div>
            </div>

            {/* Column 2: 시험 치러 가기 */}
            <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
              <div>
                <div className="border-b-4 border-dashed border-slate-200 pb-3 mb-5">
                  <h3 className="text-xl font-black text-slate-900 underline decoration-orange-500 decoration-4">
                    시험 치러 가기 📝
                  </h3>
                </div>

                <div className="bg-gradient-to-r from-orange-500 to-amber-500 border-4 border-slate-900 rounded-3xl p-5 text-white shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] mb-6">
                  <span className="text-[10px] bg-slate-900 text-white font-black px-2.5 py-1 rounded-full border border-slate-950">
                    PRO TESTER
                  </span>
                  <h4 className="text-lg font-black mt-3">강아지 케어 고수 자격시험</h4>
                  <p className="text-xs font-bold text-orange-100 mt-2 leading-relaxed">
                    강아지 사료 성분법, 신체 케어 및 돌봄 수칙 등 전문적이고 필수적인 반려견 훈련 상식을 시험합니다.
                  </p>
                  <div className="mt-4 flex items-center gap-1.5 bg-slate-900/40 p-2 rounded-xl text-[10px] font-bold">
                    <Clock className="w-3.5 h-3.5 text-yellow-300" /> 총 5문제 출제!
                  </div>
                </div>

                <div className="space-y-2.5 text-xs text-slate-600 font-bold">
                  <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                    <span className="text-base">🐕‍🦺</span>
                    <span>통과 혜택: 강아지 챔피언 타이틀 획득 + 150 Pt 등극</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                    <span className="text-base">🔒</span>
                    <span>응시 자격: 제한 없음 (지금 즉시 응시 가능)</span>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={launchQuiz}
                  className="w-full py-4 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-black text-sm rounded-2xl border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  🚀 강아지 고수 자격시험 응시하기 (5문항)
                </button>
              </div>
            </div>

            {/* Column 3: 명예의 전당 */}
            <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
              <div>
                <div className="border-b-4 border-dashed border-slate-200 pb-3 mb-5 flex justify-between items-center">
                  <h3 className="text-xl font-black text-slate-900 underline decoration-yellow-400 decoration-4">
                    명예의 전당 🏆
                  </h3>
                </div>

                {dogHall.length === 0 ? (
                  <div className="py-12 px-4 text-center border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center">
                    <span className="text-4xl mb-2 animate-bounce">🥇</span>
                    <p className="text-xs font-black text-slate-800">아직 등록된 영웅이 없습니다!</p>
                    <p className="text-[10px] text-slate-400 font-bold mt-1">자격시험에 통과해 중앙데이터베이스 최초의 주인공이 되어보세요!</p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                    {dogHall.map((h, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-gradient-to-r from-amber-50 to-white border-2 border-slate-900 rounded-2xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-5 h-5 bg-yellow-400 text-slate-900 rounded-full border border-slate-900 font-black text-[10px] flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <div>
                            <p className="text-xs font-black text-slate-900">{h.name}</p>
                            <p className="text-[9px] font-bold text-orange-600">{h.title || "강아지 챔피언"}</p>
                          </div>
                        </div>
                        <span className="text-[9px] text-slate-400 font-bold">{h.date}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-orange-50 border border-orange-200 text-orange-800 p-3.5 rounded-2xl mt-6 text-[10px] font-bold leading-relaxed">
                🌟 명예의 전당은 중앙 데이터베이스에 완전히 동기화되어 영구히 보존됩니다.
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* ROW 2: Anatomy & hot spots (Dog Dictionary) */}
          {/* ========================================================================= */}
          <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
            <div className="border-b-4 border-dashed border-slate-200 pb-3 mb-5">
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                <span>🐾</span> 강아지 신체구조 사전 / 핫스팟
              </h3>
              <p className="text-xs text-slate-500 font-bold mt-1 leading-relaxed">
                강아지 신체부위에 있는 <strong>별표(★) 핫스팟</strong>을 클릭해 보세요. 부위별로 반려인이 반드시 체크하고 보살펴야 하는 중요 상식들이 노출됩니다!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              {/* Visual interactive diagram */}
              <div className="relative border-4 border-slate-900 rounded-2xl bg-amber-50/50 p-4 min-h-[220px] flex flex-col justify-center items-center shadow-inner overflow-hidden">
                <div className="text-7xl animate-pulse mb-2 select-none">🐕</div>
                <span className="text-[10px] font-black text-slate-400 block mb-6">강아지 신체구조 모델링 V1</span>

                {DOG_HOTSPOTS.map((hs) => (
                  <button
                    key={hs.id}
                    onClick={() => setActiveDogHotspot(hs.id)}
                    className={`absolute w-6 h-6 rounded-full border-2 border-slate-900 flex items-center justify-center text-[10px] font-black transition-transform cursor-pointer ${
                      activeDogHotspot === hs.id
                        ? "bg-orange-500 text-white scale-125 shadow-lg"
                        : "bg-white text-slate-800 hover:bg-slate-100"
                    }`}
                    style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                  >
                    ★
                  </button>
                ))}
              </div>

              {/* Hotspot details info-panel */}
              <div className="space-y-4">
                {(() => {
                  const activeHS = DOG_HOTSPOTS.find((h) => h.id === activeDogHotspot);
                  if (!activeHS) {
                    return (
                      <div className="p-8 border-2 border-dashed border-slate-200 rounded-2xl text-center flex flex-col items-center justify-center">
                        <span className="text-3xl mb-1.5">💡</span>
                        <p className="text-xs font-black text-slate-700">핫스팟 별표(★)를 눌러보세요!</p>
                        <p className="text-[10px] text-slate-400 font-bold mt-0.5">선택한 부위의 반려견 상식 사전을 볼 수 있습니다.</p>
                      </div>
                    );
                  }
                  return (
                    <div className="p-5 bg-orange-50/50 border-2 border-slate-900 rounded-2xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] animate-in slide-in-from-bottom-2 duration-200">
                      <span className="text-[10px] font-black text-orange-700 bg-orange-100 border border-orange-200 px-3 py-1 rounded-full inline-block mb-2">
                        부위: {activeHS.part}
                      </span>
                      <h4 className="text-sm font-black text-slate-900 mb-1">{activeHS.title}</h4>
                      <p className="text-xs text-slate-600 font-bold leading-relaxed">
                        {activeHS.description}
                      </p>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      )}

        {/* ========================================================================= */}
        {/* SECTION 3: CAT */}
        {/* ========================================================================= */}
        {currentView === "cat" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* ROW 1: 3-Column Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Column 1: 미션 보드 (Left) */}
              <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
                <div>
                  <div className="border-b-4 border-dashed border-slate-200 pb-3 mb-5 flex justify-between items-center">
                    <h3 className="text-xl font-black text-slate-900 underline decoration-pink-500 decoration-4">
                      고양이 미션 보드 🐾
                    </h3>
                    <span className="text-xs bg-pink-50 text-pink-600 px-3 py-1 rounded-full font-bold border border-pink-200">
                      지수: {catPoints} Pt
                    </span>
                  </div>

                  {/* Cat Breed Memorize Mission Box */}
                  <div className="p-4 bg-slate-50 border-2 border-slate-900 rounded-2xl mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-black text-slate-800">🐈 묘종 5마리 외우기 (+100 Pt)</span>
                      {catBreedMissionSubmitted ? (
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-black">완료됨</span>
                      ) : (
                        <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-black">진행 중</span>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-1.5 mb-2">
                      {catBreedInputs.map((b, idx) => (
                        <input
                          key={idx}
                          type="text"
                          disabled={catBreedMissionSubmitted}
                          placeholder={`묘종 ${idx + 1}`}
                          value={b}
                          onChange={(e) => handleCatBreedInputChange(idx, e.target.value)}
                          className="px-2.5 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-bold focus:outline-none disabled:bg-slate-100 disabled:text-slate-400"
                        />
                      ))}
                    </div>

                    {!catBreedMissionSubmitted && (
                      <button
                        onClick={submitCatBreeds}
                        className="w-full py-1.5 bg-pink-500 hover:bg-pink-600 text-white text-xs font-black rounded-xl border border-slate-900 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
                      >
                        묘종 목록 제출하기
                      </button>
                    )}
                  </div>

                  {/* Missions Checklist */}
                  <div className="space-y-2 mt-4">
                    <span className="text-xs font-bold text-slate-400 block mb-1">수행할 퀘스트 목록</span>
                    {catMissions.map((m) => (
                      <div
                        key={m.id}
                        className={`flex items-center gap-2.5 p-2.5 rounded-xl border-2 text-xs font-extrabold ${
                          m.isCompleted
                            ? "bg-emerald-50/50 border-emerald-500 text-slate-700"
                            : "bg-white border-slate-200 text-slate-400"
                        }`}
                      >
                        {m.isCompleted ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        ) : (
                          <div className="w-4 h-4 rounded-full border-2 border-slate-300 shrink-0" />
                        )}
                        <div className="flex-1">
                          <p className={m.isCompleted ? "line-through text-slate-400" : "text-slate-700"}>{m.title}</p>
                          <span className="text-[9px] text-pink-500 font-black">+{m.points} Pt</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Column 2: 시험 치러 가기 (Center) */}
              <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
                <div>
                  <div className="border-b-4 border-dashed border-slate-200 pb-3 mb-5">
                    <h3 className="text-xl font-black text-slate-900 underline decoration-indigo-500 decoration-4">
                      집사 관문 퀴즈 📝
                    </h3>
                  </div>

                  <div className="p-4 bg-indigo-50/60 border-2 border-slate-900 rounded-2xl mb-4 text-center">
                    <div className="text-4xl mb-2">🎓</div>
                    <h4 className="text-sm font-black text-slate-900">냥집사 골든벨 시험</h4>
                    <p className="text-[11px] text-slate-500 font-bold mt-1 leading-relaxed">
                      고양이 상식을 온전히 검증하는 고품격 문제 세트!<br />
                      모두 맞추면 <span className="text-indigo-600 font-extrabold">명예의 전당</span>에 입성 가능합니다.
                    </p>
                  </div>

                  <div className="bg-slate-50 p-3.5 border border-slate-200 rounded-xl space-y-2 mb-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
                      <span className="text-emerald-500">✔</span> 한 문제당 35초 제한 시간
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
                      <span className="text-emerald-500">✔</span> 틀리면 즉시 불합격 처리
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
                      <span className="text-emerald-500">✔</span> 시험 응시 자격: 고양이 지수 200p 이상
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-xs font-black text-slate-500 mb-2 px-1">
                    <span>나의 자격 상태:</span>
                    {catPoints >= 200 ? (
                      <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">응시 가능 ✅</span>
                    ) : (
                      <span className="text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md">점수 부족 🔒 (최소 200p)</span>
                    )}
                  </div>
                  
                  <button
                    onClick={launchQuiz}
                    disabled={catPoints < 200}
                    className="w-full py-3.5 bg-gradient-to-r from-pink-500 to-indigo-600 text-white font-black text-sm rounded-2xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:brightness-105 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
                  >
                    📝 고양이 관문 퀴즈 시작하기
                  </button>
                </div>
              </div>

              {/* Column 3: 명예의 전당 (Right) */}
              <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
                <div>
                  <div className="border-b-4 border-dashed border-slate-200 pb-3 mb-5">
                    <h3 className="text-xl font-black text-slate-900 underline decoration-amber-500 decoration-4">
                      명예의 전당 🏆
                    </h3>
                  </div>

                  <p className="text-[11px] text-slate-400 font-bold mb-4 leading-relaxed">
                    냥집사 관문을 모두 극복해낸 용맹한 집사들의 연대기 기록입니다. (실시간 데이터 동기화)
                  </p>

                  <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
                    {catHall.length === 0 ? (
                      <div className="py-8 text-center text-xs text-slate-400 font-extrabold bg-slate-50 border border-dashed border-slate-200 rounded-2xl">
                        🎖️ 아직 등록된 집사가 없습니다.<br />첫 주인공이 되어보세요!
                      </div>
                    ) : (
                      catHall.map((h, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-200 hover:border-pink-300 rounded-xl text-xs transition-all"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-black text-slate-400 text-[10px]">
                              {(idx + 1).toString().padStart(2, "0")}
                            </span>
                            <span className="font-black text-slate-800">{h.name}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[9px] text-pink-600 font-black bg-pink-50 border border-pink-100 px-2 py-0.5 rounded-full">
                              {h.title || "고양이 집사"}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">{h.date}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="bg-slate-100 p-2.5 rounded-xl text-[10px] text-slate-500 font-bold leading-relaxed text-center border border-slate-200">
                  👑 골든벨 통과 시 이름을 직접 각인할 수 있습니다!
                </div>
              </div>

            </div>

            {/* ROW 2: Interactive Tabs Section */}
            <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
              {/* Tab Navigation Menu */}
              <div className="flex flex-wrap gap-2 border-b-4 border-slate-900 pb-4 mb-6">
                <button
                  onClick={() => setCatRow2Tab("petting")}
                  className={`px-4 py-2.5 text-xs font-black border-2 border-slate-900 rounded-xl transition-all cursor-pointer ${
                    catRow2Tab === "petting"
                      ? "bg-pink-500 text-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                      : "bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  🐈 고양이 쓰다듬기 게임 (3D모델)
                </button>
                <button
                  onClick={() => setCatRow2Tab("dictionary")}
                  className={`px-4 py-2.5 text-xs font-black border-2 border-slate-900 rounded-xl transition-all cursor-pointer ${
                    catRow2Tab === "dictionary"
                      ? "bg-amber-500 text-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                      : "bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  📖 고양이 사전 검색
                </button>
                <button
                  onClick={() => setCatRow2Tab("cafemap")}
                  className={`px-4 py-2.5 text-xs font-black border-2 border-slate-900 rounded-xl transition-all cursor-pointer ${
                    catRow2Tab === "cafemap"
                      ? "bg-indigo-600 text-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                      : "bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  📍 고양이 카페 위치 (구글 지도 연동)
                </button>
              </div>

              {/* Tab Content 1: 3D Petting Game */}
              {catRow2Tab === "petting" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center animate-in slide-in-from-bottom-2 duration-300">
                  <div className="flex justify-center">
                    <Cat3DCanvas
                      onPet={petTheCat}
                      pettingCount={pettingCount}
                      catMood={catMood}
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="bg-pink-50/50 border-2 border-slate-900 rounded-2xl p-5 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs font-black text-pink-700">쓰다듬은 횟수 (Purr Progress)</span>
                        <span className="text-xs font-black text-pink-600 bg-white border border-pink-100 px-3 py-1 rounded-full">
                          {pettingCount}/3 회 성공
                        </span>
                      </div>

                      <p className="text-xs font-bold text-slate-700 leading-relaxed min-h-[48px]">
                        {pettingMessage}
                      </p>

                      {/* Manual Petting button fallback */}
                      <button
                        onClick={petTheCat}
                        className="w-full mt-3 py-2.5 bg-pink-500 hover:bg-pink-600 text-white font-black text-xs rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <Heart className="w-3.5 h-3.5 fill-current" /> 고양이 쓰다듬기 시도
                      </button>
                    </div>

                    <div className="bg-slate-50 p-4 border border-slate-200 rounded-2xl text-xs space-y-1.5 text-slate-500">
                      <p className="font-bold text-slate-700">💡 3D 고양이 교감 가이드:</p>
                      <p>1. 3D 캔버스 영역을 마우스로 드래그하면 원하는 방향으로 회전(Orbit)이 가능합니다.</p>
                      <p>2. 고양이의 얼굴(귀와 얼굴 중심) 부위를 정확히 클릭하면 쓰다듬기 교감이 성공합니다.</p>
                      <p>3. 고양이가 기분 좋은 상태일 때 3번 연속으로 성공하면 <span className="text-pink-500 font-bold">200 Pt</span> 보상을 받습니다.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab Content 2: Cat Dictionary */}
              {catRow2Tab === "dictionary" && (
                <div className="space-y-4 animate-in slide-in-from-bottom-2 duration-300">
                  <div className="bg-slate-50 p-5 border-2 border-slate-900 rounded-2xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                    <h4 className="text-sm font-black text-slate-900 mb-1">📖 고양이 신체 상식 사전</h4>
                    <p className="text-xs text-slate-400 font-bold mb-4">
                      궁금한 부위나 특징을 입력하거나 아래 해시태그를 바로 클릭해 보세요!
                    </p>

                    <div className="flex gap-2 mb-4">
                      <input
                        type="text"
                        placeholder="키워드 입력 (예: 꼬리, 소리, 귀, 발바닥)"
                        value={catSearchQuery}
                        onChange={(e) => handleCatDictionarySearch(e.target.value)}
                        className="flex-1 px-3.5 py-2.5 bg-white border-2 border-slate-900 rounded-xl text-xs font-bold focus:outline-none"
                      />
                      <button
                        onClick={() => handleCatDictionarySearch(catSearchQuery)}
                        className="px-5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-black rounded-xl border-2 border-slate-900 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
                      >
                        검색
                      </button>
                    </div>

                    {/* Hot tags shortcut */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {["꼬리", "소리", "귀", "발바닥"].map((tag) => (
                        <button
                          key={tag}
                          onClick={() => handleCatDictionarySearch(tag)}
                          className="text-xs font-black bg-white hover:bg-pink-50 hover:text-pink-600 hover:border-pink-500 border-2 border-slate-900 px-3 py-1.5 rounded-xl shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-all cursor-pointer"
                        >
                          #{tag}
                        </button>
                      ))}
                    </div>

                    {catSearchResult ? (
                      <div className="p-4 bg-white border-2 border-slate-900 rounded-xl text-xs font-extrabold text-slate-700 leading-relaxed whitespace-pre-wrap shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] animate-in fade-in duration-200">
                        {catSearchResult}
                      </div>
                    ) : (
                      <div className="p-8 text-center text-xs text-slate-400 font-bold bg-white border border-dashed border-slate-200 rounded-xl">
                        🔍 사전에 등록된 다양한 꿀팁을 검색해보세요!
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Tab Content 3: Google Maps integration */}
              {catRow2Tab === "cafemap" && (
                <div className="space-y-4 animate-in slide-in-from-bottom-2 duration-300">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left Column of Tab 3: Map & City Selector */}
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs font-black text-slate-500">지역별 고양이 카페 탐색</span>
                        <div className="flex gap-1.5">
                          <button
                            onClick={() => {
                              setSelectedCatCafeCity("seoul");
                              setActiveCatCafeId("sc1");
                            }}
                            className={`px-3 py-1.5 text-xs font-black border-2 border-slate-900 rounded-xl transition-all cursor-pointer ${
                              selectedCatCafeCity === "seoul"
                                ? "bg-indigo-600 text-white shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]"
                                : "bg-white text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            서울 📍
                          </button>
                          <button
                            onClick={() => {
                              setSelectedCatCafeCity("busan");
                              setActiveCatCafeId("bc1");
                            }}
                            className={`px-3 py-1.5 text-xs font-black border-2 border-slate-900 rounded-xl transition-all cursor-pointer ${
                              selectedCatCafeCity === "busan"
                                ? "bg-indigo-600 text-white shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]"
                                : "bg-white text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            부산 📍
                          </button>
                        </div>
                      </div>

                      {/* Google Maps Container */}
                      <div className="relative border-4 border-slate-900 rounded-2xl overflow-hidden shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] mb-2 bg-[#e2f1f6]">
                        {hasValidKey ? (
                          <div style={{ height: "240px", width: "100%" }}>
                            <APIProvider apiKey={API_KEY} version="weekly">
                              <GoogleMap
                                defaultCenter={
                                  selectedCatCafeCity === "seoul"
                                    ? { lat: 37.5562, lng: 126.9239 }
                                    : { lat: 35.1584, lng: 129.0595 }
                                }
                                defaultZoom={12}
                                mapId="DEMO_MAP_ID"
                                internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
                                style={{ width: "100%", height: "100%" }}
                              >
                                {CAT_CAFES_DATA.filter((c) => c.city === selectedCatCafeCity).map((cafe) => (
                                  <AdvancedMarker
                                    key={cafe.id}
                                    position={{ lat: cafe.lat, lng: cafe.lng }}
                                    title={cafe.name}
                                    onClick={() => setActiveCatCafeId(cafe.id)}
                                  >
                                    <Pin
                                      background={activeCatCafeId === cafe.id ? "#ec4899" : "#4f46e5"}
                                      glyphColor="#fff"
                                      borderColor="#0f172a"
                                    />
                                  </AdvancedMarker>
                                ))}
                              </GoogleMap>
                            </APIProvider>
                          </div>
                        ) : (
                          <div>
                            {/* Educational Banner when no API Key is set */}
                            <div className="p-3 bg-indigo-50 border-b-2 border-slate-900 text-[10px] text-indigo-900 font-bold leading-relaxed">
                              💡 <strong>구글 지도 연동 안내:</strong> AI Studio 비밀번호 설정에 <code>GOOGLE_MAPS_PLATFORM_KEY</code>를 등록하시면, 실시간 고해상도 구글 지도가 정상 로드됩니다. (아래 튜토리얼을 참고해 주세요)
                            </div>

                            {/* Simulated Interactive Map Grid (Highly polished fallback) */}
                            <div className="relative h-[180px] overflow-hidden flex items-center justify-center">
                              {/* Grid lines to look like a map */}
                              <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:15px_15px] opacity-30"></div>
                              
                              {/* Decorative map roads */}
                              <div className="absolute w-full h-4 bg-slate-200 top-1/2 -translate-y-1/2 border-y border-slate-300 transform -rotate-6"></div>
                              <div className="absolute h-full w-4 bg-slate-200 left-1/3 border-x border-slate-300 transform rotate-12"></div>

                              {/* Cafe pins based on city */}
                              {CAT_CAFES_DATA.filter((c) => c.city === selectedCatCafeCity).map((cafe, pIdx) => (
                                <button
                                  key={cafe.id}
                                  onClick={() => setActiveCatCafeId(cafe.id)}
                                  className={`absolute p-1.5 rounded-full border-2 border-slate-900 shadow-md transition-all flex items-center justify-center cursor-pointer ${
                                    activeCatCafeId === cafe.id
                                      ? "bg-pink-500 text-white scale-125 z-10 animate-bounce"
                                      : "bg-white text-indigo-600 hover:bg-pink-50"
                                  }`}
                                  style={{
                                    left: `${20 + pIdx * 28}%`,
                                    top: `${25 + (pIdx % 2) * 30}%`
                                  }}
                                >
                                  <MapPin className="w-3.5 h-3.5" />
                                </button>
                              ))}

                              <span className="absolute bottom-2 left-2 bg-white/80 backdrop-blur border border-slate-200 text-[8px] font-bold px-1.5 py-0.5 rounded text-slate-500">
                                Fallback 시뮬레이션 맵 액티브
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right Column of Tab 3: Cafe Details */}
                    <div className="flex flex-col justify-between">
                      {(() => {
                        const activeCafe = CAT_CAFES_DATA.find((c) => c.id === activeCatCafeId);
                        if (!activeCafe) return (
                          <div className="py-12 text-center text-xs text-slate-400 font-bold bg-slate-50 border border-slate-200 rounded-2xl flex-1 flex flex-col justify-center">
                            📌 왼쪽 지도의 핀을 눌러 상세 정보를 탐색해 보세요.
                          </div>
                        );
                        return (
                          <div className="p-5 bg-indigo-50/50 border-2 border-slate-900 rounded-2xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] h-full flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-center mb-1.5">
                                <h4 className="text-base font-black text-slate-900 flex items-center gap-1.5">
                                  🐈 {activeCafe.name}
                                </h4>
                                <span className="text-xs font-black text-amber-600 bg-white border border-amber-200 px-2.5 py-0.5 rounded-lg">
                                  ★ {activeCafe.rating}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 font-bold mb-3">{activeCafe.address}</p>
                              <p className="text-xs text-slate-600 font-bold leading-relaxed whitespace-pre-wrap">
                                {activeCafe.description}
                              </p>
                            </div>

                            <div className="mt-4 pt-3 border-t border-indigo-100 flex items-center justify-between text-[10px] text-indigo-700 font-black">
                              <span>🏡 무릎개냥이 상주</span>
                              <span>🍰 디저트 제공</span>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  {/* API Key Instructions */}
                  {!hasValidKey && (
                    <div className="bg-slate-50 border-2 border-slate-900 rounded-2xl p-4 text-xs">
                      <p className="font-black text-slate-900 flex items-center gap-1">
                        🗺️ Google Maps API Key 비밀번호 설정 방법
                      </p>
                      <ol className="list-decimal list-inside space-y-1.5 text-slate-600 mt-2 font-bold leading-relaxed">
                        <li>
                          <a
                            href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:underline decoration-2"
                          >
                            구글 클라우드 콘솔 (여기를 클릭)
                          </a>
                          에서 API Key를 발급받으세요.
                        </li>
                        <li>화면 우측 상단의 ⚙️ <strong>설정 (Settings)</strong> 아이콘을 선택하세요.</li>
                        <li><strong>Secrets</strong> 탭을 클릭하세요.</li>
                        <li>이름 칸에 <code>GOOGLE_MAPS_PLATFORM_KEY</code>를 정확히 입력하세요.</li>
                        <li>발급받은 키 값을 입력하고 저장하세요. 시스템이 자동으로 적용하여 지도를 실시간으로 로드합니다!</li>
                      </ol>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* DYNAMIC ADDITIONAL HOBBIES CONTROLLER BOARD */}
        {/* ========================================================================= */}
        {ADDITIONAL_HOBBIES.some((hb) => hb.id === currentView) && (() => {
          const hobby = ADDITIONAL_HOBBIES.find((hb) => hb.id === currentView)!;
          const pts = hobbyPoints[hobby.id] || 0;
          const list = hobbyMissions[hobby.id] || hobby.missions;
          const hallEntries = hobbyHall[hobby.id] || [];

          return (
            <div className="space-y-8 animate-in fade-in duration-300">
              {/* BRAND HEADER BANNER */}
              <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col md:flex-row justify-between items-center gap-4 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]">
                <div className="flex items-center gap-4">
                  <span className="text-4xl p-3 bg-indigo-50 border-2 border-slate-900 rounded-2xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                    {hobby.emoji}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl font-black text-slate-900">{hobby.name} 성장 보드</h2>
                      <span className="text-[10px] bg-slate-900 text-white font-extrabold px-2.5 py-0.5 rounded-full">
                        ACTIVE BOARD
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-bold mt-1">
                      미션을 정복하고, 퀴즈 챔피언십에 등극하여 중앙 데이터베이스의 왕좌를 획득해 보세요!
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-emerald-50 border-2 border-slate-900 px-4 py-2.5 rounded-2xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                  <div className="text-right">
                    <span className="text-[9px] text-slate-400 font-extrabold uppercase block leading-none mb-1">{hobby.name} 지수</span>
                    <span className="text-base font-black text-slate-900">{pts} Pt</span>
                  </div>
                  <span className="text-xl">🏆</span>
                </div>
              </div>

              {/* ========================================================================= */}
              {/* ROW 1: 3-Column Grid */}
              {/* ========================================================================= */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Column 1: 미션칸 */}
                <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
                  <div>
                    <div className="border-b-4 border-dashed border-slate-200 pb-3 mb-5 flex justify-between items-center">
                      <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        📋 취미 미션
                      </h3>
                      <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-lg font-bold border border-indigo-200">
                        완료: {list.filter(m => m.isCompleted).length} / {list.length}
                      </span>
                    </div>

                    <div className="space-y-4">
                      {list.map((m) => (
                        <div
                          key={m.id}
                          className={`p-4 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all ${
                            m.isCompleted ? "bg-emerald-50/80 border-emerald-600" : "bg-white"
                          }`}
                        >
                          <div className="flex justify-between items-center mb-1.5">
                            <span className="text-[9px] font-black px-2 py-0.5 rounded-full border border-slate-900 bg-slate-100 text-slate-800">
                              +{m.points} Pt
                            </span>
                            {m.isCompleted && (
                              <span className="text-[9px] text-emerald-600 font-extrabold flex items-center gap-0.5">
                                <CheckCircle2 className="w-3 h-3" /> 인증 완료
                              </span>
                            )}
                          </div>
                          <h4 className="text-xs font-black text-slate-900">{m.title}</h4>
                          <p className="text-[10px] text-slate-500 font-bold mt-1 leading-relaxed">{m.desc || m.text}</p>

                          {m.image && (
                            <div className="mt-3 border-2 border-slate-900 rounded-xl overflow-hidden aspect-video bg-slate-100 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                              <img src={m.image} alt="인증샷" className="w-full h-full object-cover" />
                            </div>
                          )}

                          {!m.isCompleted && (
                            <div className="mt-3.5">
                              {m.id.includes("photo") || m.id.includes("cert") || m.id.includes("m2") ? (
                                <button
                                  onClick={() => handleTriggerUpload(m.id)}
                                  className="w-full py-1.5 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-black text-[10px] rounded-lg border-2 border-slate-900 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-1"
                                >
                                  📸 인증 사진 파일 업로드
                                </button>
                              ) : (
                                <button
                                  onClick={() => {
                                    setHobbyMissions((prev) => {
                                      const hobbyList = prev[hobby.id] || [];
                                      const updatedList = hobbyList.map((item) => {
                                        if (item.id === m.id) {
                                          setHobbyPoints((p) => {
                                            const cur = p[hobby.id] || 0;
                                            return { ...p, [hobby.id]: cur + item.points };
                                          });
                                          showToast(`🎉 ${hobby.name} 미션 성공!`, m.points);
                                          return { ...item, isCompleted: true };
                                        }
                                        return item;
                                      });
                                      return { ...prev, [hobby.id]: updatedList };
                                    });
                                  }}
                                  className="w-full py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-black text-[10px] rounded-lg border-2 border-slate-900 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-1"
                                >
                                  ⚡ 실천 완료하기
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Column 2: 시험 치러 가기 */}
                <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
                  <div>
                    <div className="border-b-4 border-dashed border-slate-200 pb-3 mb-5">
                      <h3 className="text-lg font-black text-slate-900">
                        🧠 골든벨 시험 치기
                      </h3>
                    </div>

                    <div className="bg-indigo-50/50 border-2 border-slate-900 p-5 rounded-2xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] text-center space-y-4">
                      <div className="w-16 h-16 bg-yellow-100 border-2 border-slate-900 rounded-full flex items-center justify-center mx-auto shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] animate-pulse">
                        <span className="text-3xl">🎓</span>
                      </div>

                      <div>
                        <h4 className="text-sm font-black text-slate-900">{hobby.name} 지식 퀴즈 검정</h4>
                        <p className="text-[11px] text-slate-500 font-bold mt-1 leading-relaxed">
                          총 {hobby.quiz.length}문항의 엄선된 퀴즈가 출제됩니다.<br />
                          제한시간 35초 안에 만점을 받으면 명예의 전당 등극 및 <strong>+150 Pt</strong> 보너스!
                        </p>
                      </div>

                      <div className="p-3 bg-white border border-slate-200 rounded-xl text-left text-[10px] font-bold text-slate-600 space-y-1">
                        <div className="flex justify-between">
                          <span>출제 범위</span>
                          <span className="text-slate-900">{hobby.name} 상식 총체</span>
                        </div>
                        <div className="flex justify-between">
                          <span>합격 기준</span>
                          <span className="text-emerald-600 font-extrabold">전체 문항 합격</span>
                        </div>
                        <div className="flex justify-between">
                          <span>상벌 조건</span>
                          <span className="text-indigo-600">+150 Pt & 명예 등록</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={launchQuiz}
                    className="w-full mt-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] transition-all cursor-pointer flex items-center justify-center gap-1.5 active:translate-y-0.5 active:shadow-none"
                  >
                    🚀 시험지 받고 응시하기 (Start Quiz)
                  </button>
                </div>

                {/* Column 3: 명예의 전당 */}
                <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
                  <div>
                    <div className="border-b-4 border-dashed border-slate-200 pb-3 mb-5">
                      <h3 className="text-lg font-black text-slate-900">
                        👑 명예의 전당 (Database)
                      </h3>
                    </div>

                    <div className="space-y-3 max-h-[290px] overflow-y-auto pr-1">
                      {hallEntries.length === 0 ? (
                        <div className="py-12 text-center text-xs text-slate-400 font-bold bg-slate-50 border border-dashed border-slate-200 rounded-2xl h-full flex flex-col justify-center">
                          <span className="text-2xl mb-1.5">🏆</span>
                          첫 도전자가 되어<br />명예의 전당을 찬란하게 빛내보세요!
                        </div>
                      ) : (
                        hallEntries.map((entry, idx) => (
                          <div
                            key={idx}
                            className="p-3 bg-amber-50/50 border-2 border-slate-900 rounded-xl flex items-center justify-between shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="text-base">
                                {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : "👑"}
                              </span>
                              <div>
                                <span className="text-xs font-black text-slate-900">{entry.name}</span>
                                <p className="text-[9px] text-slate-400 font-bold mt-0.5">{entry.title}</p>
                              </div>
                            </div>
                            <span className="text-[10px] text-slate-500 font-bold">{entry.date}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="p-3 bg-amber-50 border-2 border-slate-900 rounded-xl text-[10px] font-bold text-amber-900 leading-relaxed mt-4">
                    💡 퀴즈 만점 통과 시 성함을 남길 수 있는 등록 팝업이 활성화되며, 실시간으로 데이터베이스에 반영됩니다.
                  </div>
                </div>
              </div>

              {/* ========================================================================= */}
              {/* ROW 2: Multi-tabbed Interactive Area */}
              {/* ========================================================================= */}
              <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
                {/* Tabs selection bar */}
                <div className="flex border-b-4 border-slate-900 mb-6 gap-1.5 overflow-x-auto pb-1">
                  <button
                    onClick={() => setCurrentHobbyTab("interactive")}
                    className={`px-4 py-2 border-t-2 border-x-2 border-slate-900 rounded-t-xl text-xs font-black transition-all cursor-pointer ${
                      currentHobbyTab === "interactive"
                        ? "bg-slate-900 text-white -translate-y-0.5"
                        : "bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    🎮 실습 시뮬레이터 (Simulator)
                  </button>
                  <button
                    onClick={() => setCurrentHobbyTab("guide")}
                    className={`px-4 py-2 border-t-2 border-x-2 border-slate-900 rounded-t-xl text-xs font-black transition-all cursor-pointer ${
                      currentHobbyTab === "guide"
                        ? "bg-slate-900 text-white -translate-y-0.5"
                        : "bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    📖 기초 상식 가이드 (Guide)
                  </button>
                  <button
                    onClick={() => setCurrentHobbyTab("chat")}
                    className={`px-4 py-2 border-t-2 border-x-2 border-slate-900 rounded-t-xl text-xs font-black transition-all cursor-pointer ${
                      currentHobbyTab === "chat"
                        ? "bg-slate-900 text-white -translate-y-0.5"
                        : "bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    💬 실시간 응원방 (Forum)
                  </button>
                </div>

                {/* TAB CONTENT 1: Interactive Playgrounds */}
                {currentHobbyTab === "interactive" && (
                  <div className="animate-in slide-in-from-bottom-2 duration-300">
                    <HobbyInteractivePlay
                      hobbyId={hobby.id}
                      onPointsEarned={(ptsAwarded, message) => {
                        setHobbyPoints((p) => {
                          const cur = p[hobby.id] || 0;
                          return { ...p, [hobby.id]: cur + ptsAwarded };
                        });
                        showToast(message, ptsAwarded);
                      }}
                    />
                  </div>
                )}

                {/* TAB CONTENT 2: Custom Hobby Guide / Encyclopedia */}
                {currentHobbyTab === "guide" && (
                  <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
                    <div className="bg-indigo-50/50 border-2 border-indigo-200 p-5 rounded-2xl">
                      <h4 className="text-sm font-black text-slate-900 flex items-center gap-1.5 mb-2">
                        💡 {hobby.name} 초보자를 위한 마스터 치트시트
                      </h4>
                      <p className="text-xs text-slate-600 font-bold leading-relaxed whitespace-pre-wrap">
                        {hobby.description || `${hobby.name}을(를) 더 깊게 성장하고 탐색하기 위한 유용한 기초 가이드와 필수적인 지식 꿀팁들을 한눈에 살펴보세요.`}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-50 border-2 border-slate-900 rounded-2xl">
                        <span className="text-xs font-black text-slate-900 block mb-1.5">🎓 핵심 용어 사전</span>
                        <div className="space-y-2 text-[11px] font-bold text-slate-600">
                          <div className="pb-1 border-b border-slate-200">
                            <span className="text-indigo-600 block">[1단계] 기초 개념</span>
                            {hobby.name}에 올바르게 입문하기 위해 반드시 숙지해야 하는 제1원칙과 약속들.
                          </div>
                          <div className="pb-1">
                            <span className="text-indigo-600 block">[2단계] 응용 지식</span>
                            실전에서 부상이나 돌발적인 실수를 방지하고 실력을 비약적으로 끌어올리는 기술 및 전략 요소.
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-50 border-2 border-slate-900 rounded-2xl">
                        <span className="text-xs font-black text-slate-900 block mb-1.5">🌟 추천 연습 루틴</span>
                        <ol className="list-decimal list-inside space-y-1.5 text-[11px] font-bold text-slate-600 leading-relaxed">
                          <li>매일 가볍게 용어 정의와 기본 태세를 이미지 트레이닝합니다.</li>
                          <li>시뮬레이터를 통해 복잡한 역학 구조와 공식을 체화합니다.</li>
                          <li>보드의 일일 미션 목록을 하나씩 실천하며 점수를 인증해 보세요!</li>
                          <li>퀴즈에 수시로 응시해 내 지식수준의 빈틈을 점검합니다.</li>
                        </ol>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB CONTENT 3: Interactive Forum / Simulated Chat Room */}
                {currentHobbyTab === "chat" && (
                  <div className="space-y-4 animate-in slide-in-from-bottom-2 duration-300">
                    <div className="flex justify-between items-center bg-indigo-50/50 p-3 rounded-xl border border-indigo-100 text-[11px] text-indigo-700 font-bold">
                      <span>💬 {hobby.name}을 사랑하는 회원들의 실시간 익명 대화방</span>
                      <span>🟢 14명 접속 중</span>
                    </div>

                    {/* Chat Logs Window */}
                    <div className="border-2 border-slate-900 rounded-2xl p-4 h-[240px] overflow-y-auto bg-slate-50 space-y-3.5 shadow-inner">
                      {(customChatMessages[hobby.id] || []).map((msg, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-black text-slate-900">{msg.sender}</span>
                            <span className="text-[9px] text-slate-400 font-bold">{msg.date}</span>
                          </div>
                          <div className="inline-block bg-white border border-slate-200 px-3 py-2 rounded-2xl text-xs font-bold text-slate-700 max-w-[85%] shadow-sm">
                            {msg.text}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Input Area */}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!chatInput.trim()) return;
                        
                        const newMsg = {
                          sender: "익명의갈매기",
                          text: chatInput,
                          date: new Date().toISOString().slice(0, 10).replace(/-/g, ".")
                        };

                        setCustomChatMessages((prev) => {
                          const currentChats = prev[hobby.id] || [];
                          return {
                            ...prev,
                            [hobby.id]: [...currentChats, newMsg]
                          };
                        });
                        setChatInput("");
                        showToast("💬 대화 메시지 등록 완료!", 5);

                        // Simulate a quick responsive reply after 1.5 seconds!
                        setTimeout(() => {
                          const replies = [
                            "완전 공감합니다! 저도 열심히 꿀팁 수련하고 있어요 ㅋㅋ",
                            "오오 멋지네요! 화이팅!",
                            "미션 인증까지 같이 달려봐요!",
                            "어려웠는데 지적 자극이 엄청나네요 🔥"
                          ];
                          const botMsg = {
                            sender: "프로취미러",
                            text: replies[Math.floor(Math.random() * replies.length)],
                            date: new Date().toISOString().slice(0, 10).replace(/-/g, ".")
                          };
                          setCustomChatMessages((prev) => {
                            const currentChats = prev[hobby.id] || [];
                            return {
                              ...prev,
                              [hobby.id]: [...currentChats, botMsg]
                            };
                          });
                        }, 1200);
                      }}
                      className="flex gap-2.5"
                    >
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder="실시간 응원글이나 팁을 공유해 보세요..."
                        className="flex-1 px-4 py-2.5 border-2 border-slate-900 rounded-xl text-xs font-black focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] bg-white"
                      />
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs border-2 border-slate-900 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-y-0.5 active:shadow-none cursor-pointer"
                      >
                        등록
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          );
        })()}
      </main>

      {/* --- IN-APP MODAL 1: INTERACTIVE QUIZ MODE --- */}
      {modalType === "quiz" && quizQuestions.length > 0 && quizQuestions[currentQuizIndex] && (
        <div className="fixed inset-0 bg-slate-900/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl border-4 border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] overflow-hidden animate-shake">
            {/* Header */}
            <div className="bg-slate-900 text-white p-5 border-b-4 border-slate-900 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-2xl">⚡</span>
                <div>
                  <h3 className="font-extrabold text-sm text-white">취미왕 관문 퀴즈</h3>
                  <p className="text-[10px] text-slate-400">정답을 맞춰 명예의 전당에 도전하세요!</p>
                </div>
              </div>
              <div className="text-xs bg-slate-800 text-slate-300 px-3 py-1.5 rounded-lg font-bold border border-slate-700">
                질문 {currentQuizIndex + 1}/{quizQuestions.length}
              </div>
            </div>

            {/* Quiz Body */}
            <div className="p-6">
              {/* Timer Bar & Counter */}
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-500" /> 남은 제한시간
                </span>
                <span className="text-xs font-black text-red-500 bg-red-50 px-2.5 py-1 rounded-full border border-red-200">
                  {quizTimer}초
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden mb-6 border border-slate-200">
                <div
                  className="bg-indigo-600 h-full transition-all duration-300"
                  style={{ width: `${(quizTimer / 35) * 100}%` }}
                ></div>
              </div>

              <div className="mb-6">
                <span className="text-xs font-black text-indigo-600 uppercase tracking-widest block mb-1">
                  Question
                </span>
                <p className="text-sm sm:text-base font-black text-slate-900 leading-relaxed">
                  {quizQuestions[currentQuizIndex].question}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {quizQuestions[currentQuizIndex].choices.map((choice, index) => (
                  <button
                    key={index}
                    onClick={() => handleGeneralQuizAnswer(index)}
                    className="w-full text-left bg-slate-50 hover:bg-indigo-50 hover:border-indigo-500 text-slate-800 border-2 border-slate-200 p-4 rounded-2xl text-xs sm:text-sm font-extrabold transition-all focus:outline-none flex justify-between items-center cursor-pointer group"
                  >
                    <span>{choice}</span>
                    <span className="w-6 h-6 flex items-center justify-center bg-slate-200 text-slate-600 group-hover:bg-indigo-100 group-hover:text-indigo-600 rounded-full text-xs font-bold">
                      {index + 1}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Feedback message overlay */}
            {quizFeedback.show && (
              <div
                className={`p-4 text-center border-t-2 text-xs font-bold transition-all ${
                  quizFeedback.isCorrect
                    ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                    : "bg-red-50 border-red-200 text-red-800"
                }`}
              >
                {quizFeedback.message}
              </div>
            )}

            {/* Modal Exit */}
            <div className="px-6 pb-6 pt-2 text-right">
              <button
                onClick={() => setModalType(null)}
                className="text-xs font-extrabold text-slate-400 hover:text-slate-600"
              >
                나가기 / 그만두기
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- IN-APP MODAL 2: CELEBRATION & REGISTRATION --- */}
      {modalType === "hall_registration" && (
        <div className="fixed inset-0 bg-slate-900/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          {/* Confetti overlay */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {confettiPieces.map((p) => (
              <div
                key={p.id}
                className="confetti-piece"
                style={{
                  left: p.left,
                  backgroundColor: p.color,
                  animationDelay: p.delay,
                  width: p.size,
                  height: p.size
                }}
              />
            ))}
          </div>

          <div className="bg-white w-full max-w-md rounded-3xl border-4 border-slate-900 p-8 text-center relative shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
            <div className="text-5xl mb-4 animate-bounce">🏆</div>
            <h2 className="text-2xl font-black text-slate-900">축하합니다! 관문 통과!</h2>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              친구들의 혹독한 퀴즈 시험을 전부 무사히 클리어하여<br />
              명예의 전당에 이름을 새길 자격을 획득하였습니다!
            </p>

            <div className="my-6 bg-yellow-50/80 p-4 border-2 border-slate-900 rounded-2xl">
              <span className="text-xs font-bold text-yellow-700 uppercase tracking-widest">수여 명예 칭호</span>
              <p className="text-lg font-black text-slate-900 mt-1">
                🎖️ {hallCrownTitle} 영웅
              </p>
            </div>

            {/* Input Name */}
            <div className="text-left mb-6">
              <label className="block text-xs font-bold text-slate-500 mb-1.5">
                명예의 전당에 아로새겨질 영광스러운 이름(닉네임)
              </label>
              <input
                type="text"
                placeholder="예: 루어마스터, 냥냥집사, 댕댕왕"
                value={userNickName}
                onChange={(e) => setUserNickName(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-900 rounded-xl font-bold text-sm focus:outline-none"
              />
            </div>

            <button
              onClick={handleRegisterHall}
              className="w-full py-3.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white font-black rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] text-xs cursor-pointer active:translate-y-0.5 active:shadow-none transition-all"
            >
              👑 명예의 전당 등록 제출하기
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10 px-4 border-t-4 border-slate-950 mt-12 text-center md:text-left">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <p className="text-base font-black text-slate-200">갈매러</p>
            <p className="text-xs text-slate-500 mt-1">© 2026 갈매러 취미 생활 보드. All rights reserved.</p>
          </div>
          <p className="text-xs text-slate-400 bg-slate-800/80 px-4 py-3 rounded-2xl border border-slate-800 max-w-md text-center leading-relaxed">
            💡 <span className="font-bold text-slate-300">슬로건:</span> 취미를 가진 너는 갈수록 매력있다.
          </p>
        </div>
      </footer>
    </div>
  );
}

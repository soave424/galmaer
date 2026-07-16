import React, { useRef, useEffect, useState } from "react";
import { Heart } from "lucide-react";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Face {
  indices: number[];
  color: string;
  normalOffset?: number; // adjustment for light shading
}

interface HeartParticle {
  id: number;
  x: number;
  y: number;
  vy: number;
  vx: number;
  opacity: number;
  size: number;
  symbol: string;
}

interface Cat3DCanvasProps {
  onPet: () => void;
  pettingCount: number;
  catMood: "happy" | "angry";
}

export default function Cat3DCanvas({ onPet, pettingCount, catMood }: Cat3DCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rotY, setRotY] = useState(-0.5);
  const [rotX, setRotX] = useState(0.2);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const [hearts, setHearts] = useState<HeartParticle[]>([]);
  const nextHeartId = useRef(0);
  const [purrPulse, setPurrPulse] = useState(0);

  // 3D Vertices for a stylized Low-Poly Cat
  const vertices: Point3D[] = [
    // --- BODY (Indices 0 - 7) ---
    { x: -14, y: -8, z: 22 },   // 0: FL Bottom
    { x: 14, y: -8, z: 22 },    // 1: FR Bottom
    { x: 14, y: 12, z: 22 },    // 2: FR Top
    { x: -14, y: 12, z: 22 },   // 3: FL Top
    { x: -14, y: -8, z: -22 },  // 4: BL Bottom
    { x: 14, y: -8, z: -22 },   // 5: BR Bottom
    { x: 14, y: 12, z: -22 },   // 6: BR Top
    { x: -14, y: 12, z: -22 },  // 7: BL Top

    // --- HEAD (Indices 8 - 15) --- (Offset: center at x:0, y:18, z:28)
    { x: -10, y: 10, z: 38 },   // 8: Head Front Bottom Left
    { x: 10, y: 10, z: 38 },    // 9: Head Front Bottom Right
    { x: 10, y: 28, z: 38 },    // 10: Head Front Top Right
    { x: -10, y: 28, z: 38 },   // 11: Head Front Top Left
    { x: -10, y: 10, z: 20 },   // 12: Head Back Bottom Left
    { x: 10, y: 10, z: 20 },    // 13: Head Back Bottom Right
    { x: 10, y: 28, z: 20 },    // 14: Head Back Top Right
    { x: -10, y: 28, z: 20 },   // 15: Head Back Top Left

    // --- LEFT EAR (Indices 16 - 18) ---
    { x: -9, y: 28, z: 32 },    // 16: Base Left
    { x: -3, y: 28, z: 30 },    // 17: Base Right
    { x: -8, y: 38, z: 31 },    // 18: Tip

    // --- RIGHT EAR (Indices 19 - 21) ---
    { x: 3, y: 28, z: 30 },     // 19: Base Left
    { x: 9, y: 28, z: 32 },     // 20: Base Right
    { x: 8, y: 38, z: 31 },     // 21: Tip

    // --- NOSE (Indices 22 - 24) ---
    { x: -2, y: 18, z: 39 },    // 22: Left
    { x: 2, y: 18, z: 39 },     // 23: Right
    { x: 0, y: 15, z: 41 },     // 24: Tip

    // --- FRONT LEFT LEG (Indices 25 - 28) ---
    { x: -12, y: -8, z: 18 },   // 25
    { x: -6, y: -8, z: 18 },    // 26
    { x: -6, y: -26, z: 18 },   // 27 (Bottom)
    { x: -12, y: -26, z: 18 },  // 28 (Bottom)

    // --- FRONT RIGHT LEG (Indices 29 - 32) ---
    { x: 6, y: -8, z: 18 },     // 29
    { x: 12, y: -8, z: 18 },    // 30
    { x: 12, y: -26, z: 18 },   // 31 (Bottom)
    { x: 6, y: -26, z: 18 },    // 32 (Bottom)

    // --- BACK LEFT LEG (Indices 33 - 36) ---
    { x: -12, y: -8, z: -16 },  // 33
    { x: -6, y: -8, z: -16 },   // 34
    { x: -6, y: -26, z: -16 },  // 35 (Bottom)
    { x: -12, y: -26, z: -16 }, // 36 (Bottom)

    // --- BACK RIGHT LEG (Indices 37 - 40) ---
    { x: 6, y: -8, z: -16 },    // 37
    { x: 12, y: -8, z: -16 },   // 38
    { x: 12, y: -26, z: -16 },  // 39 (Bottom)
    { x: 6, y: -26, z: -16 },   // 40 (Bottom)
  ];

  // Polygon faces definition for 3D Shading
  // We use standard Slate Gray / Dark Charcoal for our chic cat theme
  const faces: Face[] = [
    // --- BODY ---
    { indices: [0, 1, 2, 3], color: "#475569" }, // Front
    { indices: [1, 5, 6, 2], color: "#334155" }, // Right
    { indices: [5, 4, 7, 6], color: "#1e293b" }, // Back
    { indices: [4, 0, 3, 7], color: "#3b4f6b" }, // Left
    { indices: [3, 2, 6, 7], color: "#64748b" }, // Top (lighter)
    { indices: [0, 4, 5, 1], color: "#0f172a" }, // Bottom (darker)

    // --- HEAD ---
    { indices: [8, 9, 10, 11], color: "#475569" }, // Head Front
    { indices: [9, 13, 14, 10], color: "#334155" }, // Head Right
    { indices: [13, 12, 15, 14], color: "#1e293b" }, // Head Back
    { indices: [12, 8, 11, 15], color: "#3b4f6b" }, // Head Left
    { indices: [11, 10, 14, 15], color: "#64748b" }, // Head Top
    { indices: [8, 12, 13, 9], color: "#0f172a" }, // Head Bottom

    // --- EARS ---
    { indices: [16, 17, 18], color: "#f43f5e" },   // Left Ear inner (pink!)
    { indices: [19, 21, 20], color: "#f43f5e" },   // Right Ear inner (pink!)

    // --- NOSE ---
    { indices: [22, 23, 24], color: "#fda4af" },   // Nose

    // --- LEGS (Simplified 2D-faces) ---
    { indices: [25, 26, 27, 28], color: "#334155" }, // FL
    { indices: [29, 30, 31, 32], color: "#334155" }, // FR
    { indices: [33, 34, 35, 36], color: "#1e293b" }, // BL
    { indices: [37, 38, 39, 40], color: "#1e293b" }, // BR
  ];

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    setRotY((r) => r + dx * 0.01);
    setRotX((r) => Math.max(-1.0, Math.min(1.0, r + dy * 0.01)));
    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Trigger petting handler
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isDragging) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Detect if click is near the projected 3D Head center
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2 - 20;

    // Rotated head coordinates
    const headX = 0;
    const headY = 18;
    const headZ = 28;

    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    // 3D rotation transform
    const rY_x = headX * cosY - headZ * sinY;
    const rY_z = headX * sinY + headZ * cosY;

    const rX_y = headY * cosX - rY_z * sinX;
    const rX_z = headY * sinX + rY_z * cosX;

    const scale = 250 / (250 + rX_z);
    const screenX = centerX + rY_x * scale;
    const screenY = centerY - rX_y * scale;

    const distance = Math.hypot(clickX - screenX, clickY - screenY);

    if (distance < 50) {
      // Pet successful!
      onPet();
      setPurrPulse(1.5);

      // Spawn heart particles
      const newHearts: HeartParticle[] = [];
      const symbols = ["❤️", "💖", "🐾", "✨", "🐈‍⬛", "🍭"];
      for (let i = 0; i < 5; i++) {
        newHearts.push({
          id: nextHeartId.current++,
          x: clickX,
          y: clickY,
          vx: (Math.random() - 0.5) * 3,
          vy: -2 - Math.random() * 3,
          opacity: 1.0,
          size: 14 + Math.random() * 14,
          symbol: symbols[Math.floor(Math.random() * symbols.length)],
        });
      }
      setHearts((prev) => [...prev, ...newHearts]);
    }
  };

  // Heart particle animation loop
  useEffect(() => {
    let active = true;
    const updateHearts = () => {
      if (!active) return;
      setHearts((prev) =>
        prev
          .map((h) => ({
            ...h,
            x: h.x + h.vx,
            y: h.y + h.vy,
            vy: h.vy + 0.05, // simple gravity
            opacity: h.opacity - 0.02,
          }))
          .filter((h) => h.opacity > 0)
      );
      setPurrPulse((p) => Math.max(0, p - 0.05));
      requestAnimationFrame(updateHearts);
    };
    const animId = requestAnimationFrame(updateHearts);
    return () => {
      active = false;
      cancelAnimationFrame(animId);
    };
  }, []);

  // Main 3D render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrameId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2;
      const centerY = height / 2 - 10;

      // Draw background floor shadow / circle
      ctx.save();
      ctx.translate(centerX, centerY + 55);
      ctx.scale(1.5, 0.5);
      ctx.beginPath();
      ctx.arc(0, 0, 45, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(15, 23, 42, 0.15)";
      ctx.fill();
      ctx.restore();

      // Dynamic wagging tail logic
      const tailSpeed = catMood === "angry" ? 0.35 : 0.12;
      const tailAngle = Math.sin(Date.now() * tailSpeed) * (catMood === "angry" ? 0.6 : 0.25);
      
      // Calculate rotated 3D coordinates for all vertices
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected: { x: number; y: number; z: number }[] = vertices.map((v) => {
        // Rotate around Y-axis
        let rx = v.x * cosY - v.z * sinY;
        let rz = v.x * sinY + v.z * cosY;

        // Rotate around X-axis
        let ry = v.y * cosX - rz * sinX;
        let r_depth = v.y * sinX + rz * cosX;

        // Perspective scaling
        const scale = 250 / (250 + r_depth);
        return {
          x: centerX + rx * scale,
          y: centerY - ry * scale,
          z: r_depth, // save depth for sorting
        };
      });

      // Tail Segment vertices
      // Tail Base starts at back bottom-top center of Body
      const tBase = { x: 0, y: 8, z: -22 };
      // Rotate tail base
      let tbx = tBase.x * cosY - tBase.z * sinY;
      let tbz = tBase.x * sinY + tBase.z * cosY;
      let tby = tBase.y * cosX - tbz * sinX;
      let tbd = tBase.y * sinX + tbz * cosX;

      const tbScale = 250 / (250 + tbd);
      const projTailBase = { x: centerX + tbx * tbScale, y: centerY - tby * tbScale, z: tbd };

      // Tail Tip
      const tTip = {
        x: Math.sin(tailAngle) * 30,
        y: 35 + Math.abs(Math.cos(tailAngle) * 15),
        z: -38
      };
      let ttx = tTip.x * cosY - tTip.z * sinY;
      let ttz = tTip.x * sinY + tTip.z * cosY;
      let tty = tTip.y * cosX - ttz * sinX;
      let ttd = tTip.y * sinX + ttz * cosX;

      const ttScale = 250 / (250 + ttd);
      const projTailTip = { x: centerX + ttx * ttScale, y: centerY - tty * ttScale, z: ttd };

      // Assemble all objects to draw with depth values for Painter's Algorithm sorting
      const renderObjects: Array<{
        type: "face" | "line" | "tail" | "whiskers";
        depth: number;
        draw: () => void;
      }> = [];

      // Add faces
      faces.forEach((face) => {
        // Average depth of face vertices
        const faceDepth = face.indices.reduce((sum, idx) => sum + projected[idx].z, 0) / face.indices.length;

        // Simple lighting factor
        const normalOffset = face.normalOffset || 0;
        
        renderObjects.push({
          type: "face",
          depth: faceDepth,
          draw: () => {
            ctx.beginPath();
            ctx.moveTo(projected[face.indices[0]].x, projected[face.indices[0]].y);
            for (let i = 1; i < face.indices.length; i++) {
              ctx.lineTo(projected[face.indices[i]].x, projected[face.indices[i]].y);
            }
            ctx.closePath();

            // Flat light calculation
            ctx.fillStyle = face.color;
            ctx.fill();

            // Draw clean outline
            ctx.strokeStyle = "#0f172a";
            ctx.lineWidth = 1.8;
            ctx.stroke();
          },
        });
      });

      // Add Tail segment
      const tailDepth = (projTailBase.z + projTailTip.z) / 2;
      renderObjects.push({
        type: "tail",
        depth: tailDepth,
        draw: () => {
          ctx.beginPath();
          ctx.moveTo(projTailBase.x, projTailBase.y);
          // Curve representing tail segment
          const controlX = (projTailBase.x + projTailTip.x) / 2 - Math.sin(tailAngle) * 15;
          const controlY = (projTailBase.y + projTailTip.y) / 2 - 20;
          ctx.quadraticCurveTo(controlX, controlY, projTailTip.x, projTailTip.y);

          ctx.strokeStyle = "#334155";
          ctx.lineWidth = 7;
          ctx.lineCap = "round";
          ctx.stroke();

          // Outer black border for line
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 10;
          ctx.lineCap = "round";
          ctx.globalCompositeOperation = "destination-over";
          ctx.stroke();
          ctx.globalCompositeOperation = "source-over";
        },
      });

      // Whiskers (Head Front indices 8 - 15)
      const headFrontDepth = (projected[8].z + projected[9].z + projected[10].z + projected[11].z) / 4;
      renderObjects.push({
        type: "whiskers",
        depth: headFrontDepth - 2, // slightly in front of head face
        draw: () => {
          // Left whiskers extending from Head Left Front
          const hL_midY = (projected[8].y + projected[11].y) / 2;
          const hL_midX = (projected[8].x + projected[11].x) / 2;

          ctx.strokeStyle = "#fda4af";
          ctx.lineWidth = 2;

          // Upper whisker L
          ctx.beginPath();
          ctx.moveTo(hL_midX - 4, hL_midY);
          ctx.lineTo(hL_midX - 22, hL_midY - 4);
          ctx.stroke();

          // Lower whisker L
          ctx.beginPath();
          ctx.moveTo(hL_midX - 4, hL_midY + 4);
          ctx.lineTo(hL_midX - 20, hL_midY + 8);
          ctx.stroke();

          // Right whiskers extending from Head Right Front
          const hR_midY = (projected[9].y + projected[10].y) / 2;
          const hR_midX = (projected[9].x + projected[10].x) / 2;

          // Upper whisker R
          ctx.beginPath();
          ctx.moveTo(hR_midX + 4, hR_midY);
          ctx.lineTo(hR_midX + 22, hR_midY - 4);
          ctx.stroke();

          // Lower whisker R
          ctx.beginPath();
          ctx.moveTo(hR_midX + 4, hR_midY + 4);
          ctx.lineTo(hR_midX + 20, hR_midY + 8);
          ctx.stroke();

          // Draw cute blushing cheeks
          ctx.fillStyle = "rgba(244, 63, 94, 0.35)";
          ctx.beginPath();
          ctx.arc(hL_midX + 3, hL_midY + 5, 4, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(hR_midX - 3, hR_midY + 5, 4, 0, Math.PI * 2);
          ctx.fill();

          // Eyes: Draw blinking sleepy cute eyes
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 2.5;
          ctx.lineCap = "round";

          // Blink logic using timestamp
          const isBlinking = Math.floor(Date.now() / 3000) % 2 === 0 && (Date.now() % 3000) < 180;

          // Left eye
          const eyeL_X = (projected[8].x * 0.6 + projected[11].x * 0.4);
          const eyeL_Y = (projected[8].y * 0.4 + projected[11].y * 0.6) - 2;
          ctx.beginPath();
          if (isBlinking || catMood === "happy") {
            // Happy squint arc
            ctx.arc(eyeL_X, eyeL_Y, 3, Math.PI, 0, false);
          } else {
            // Angry/determined eye
            ctx.moveTo(eyeL_X - 3, eyeL_Y - 1);
            ctx.lineTo(eyeL_X + 3, eyeL_Y + 1);
          }
          ctx.stroke();

          // Right eye
          const eyeR_X = (projected[9].x * 0.6 + projected[10].x * 0.4);
          const eyeR_Y = (projected[9].y * 0.4 + projected[10].y * 0.6) - 2;
          ctx.beginPath();
          if (isBlinking || catMood === "happy") {
            ctx.arc(eyeR_X, eyeR_Y, 3, Math.PI, 0, false);
          } else {
            ctx.moveTo(eyeR_X - 3, eyeR_Y + 1);
            ctx.lineTo(eyeR_X + 3, eyeR_Y - 1);
          }
          ctx.stroke();
        },
      });

      // Sort objects by depth from back to front (descending Z depth)
      renderObjects.sort((a, b) => b.depth - a.depth);

      // Render sorted 3D scene
      renderObjects.forEach((obj) => obj.draw());

      // Render visual Purr waves when petted
      if (purrPulse > 0) {
        ctx.strokeStyle = `rgba(244, 63, 94, ${purrPulse})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(projected[10].x - 10, projected[10].y + 10, 30 + (1.5 - purrPulse) * 40, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(168, 85, 247, ${purrPulse * 0.7})`;
        ctx.beginPath();
        ctx.arc(projected[10].x - 10, projected[10].y + 10, 45 + (1.5 - purrPulse) * 50, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Render heart particles directly on canvas
      hearts.forEach((h) => {
        ctx.save();
        ctx.globalAlpha = h.opacity;
        ctx.font = `${h.size}px sans-serif`;
        ctx.fillText(h.symbol, h.x - h.size / 2, h.y);
        ctx.restore();
      });

      // Instruction overlays inside 3D frame
      ctx.fillStyle = "rgba(15, 23, 42, 0.4)";
      ctx.font = "bold 9px sans-serif";
      ctx.fillText("🖱️ 드래그하여 회전 | 🐈 얼굴을 클릭해 쓰다듬기", 15, canvas.height - 15);

      animFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animFrameId);
    };
  }, [rotY, rotX, hearts, purrPulse, catMood]);

  return (
    <div className="flex flex-col items-center select-none">
      <div className="relative border-4 border-slate-900 bg-slate-50 rounded-3xl p-2 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] overflow-hidden">
        {/* Active Purring Banner */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur border-2 border-slate-900 rounded-full px-3 py-1 text-[10px] font-black flex items-center gap-1.5 shadow-sm">
          <span className={`w-2 h-2 rounded-full ${catMood === "happy" ? "bg-emerald-500 animate-ping" : "bg-rose-500 animate-bounce"}`}></span>
          <span>{catMood === "happy" ? "골골송 켜짐 (Purr) 🎵" : "경계 모드 ⚡"}</span>
        </div>

        {/* Rotation indicator */}
        <div className="absolute top-3 right-3 flex items-center gap-1 bg-slate-900 text-white rounded-full px-2.5 py-1 text-[9px] font-mono">
          Y: {Math.round(rotY * 180 / Math.PI)}°
        </div>

        <canvas
          ref={canvasRef}
          width={350}
          height={250}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onClick={handleCanvasClick}
          className="cursor-grab active:cursor-grabbing block"
        />
      </div>

      <div className="mt-4 flex gap-2 justify-center">
        <button
          onClick={() => setRotY((r) => r - 0.4)}
          className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-[10px] font-bold"
        >
          🔄 좌회전
        </button>
        <button
          onClick={() => {
            setRotY(-0.5);
            setRotX(0.2);
          }}
          className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-[10px] font-bold"
        >
          정면 복원
        </button>
        <button
          onClick={() => setRotY((r) => r + 0.4)}
          className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-[10px] font-bold"
        >
          🔄 우회전
        </button>
      </div>
    </div>
  );
}

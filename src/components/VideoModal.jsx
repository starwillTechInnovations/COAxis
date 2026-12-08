import React, { useEffect, useRef, useState } from "react";
import { ExternalLink, Pause, Play, X } from "lucide-react";
import { trackEvent } from "../utils/analytics";
import Button from "./Button";

/**
 * Accessible <dialog> demonstration player featuring official GCC World YouTube embed
 * with Play/Pause controls and an interactive offline-safe process preview mode.
 */
export default function VideoModal({ video, onClose }) {
  const dialogRef = useRef(null);
  const iframeRef = useRef(null);
  const canvasRef = useRef(null);
  const [mode, setMode] = useState("youtube");
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (video && !dlg.open) {
      setMode(video.youtubeId ? "youtube" : "interactive");
      setIsPlaying(true);
      dlg.showModal();
      trackEvent("video_play", { video_title: video.title, machine: video.machine || "GCC" });
    } else if (!video && dlg.open) {
      dlg.close();
    }
  }, [video]);

  // Interactive HTML5 Canvas Laser Gantry Demonstration when offline/interactive mode is selected
  useEffect(() => {
    if (!video || mode !== "interactive") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let t = 0;

    const drawFrame = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = "#EFF6FF";
      ctx.fillRect(0, 0, w, h);

      // Precision grid
      ctx.strokeStyle = "rgba(22, 119, 255, 0.12)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Substrate workpiece
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = "#1677FF";
      ctx.lineWidth = 2;
      ctx.fillRect(140, 110, w - 280, h - 180);
      ctx.strokeRect(140, 110, w - 280, h - 180);

      // Moving gantry & laser head
      const gx = 200 + ((Math.sin(t * 0.03) + 1) / 2) * (w - 400);
      const gy = 160 + ((Math.cos(t * 0.045) + 1) / 2) * (h - 280);

      ctx.strokeStyle = "#60A5FA";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(140, gy);
      ctx.lineTo(w - 140, gy);
      ctx.stroke();

      // Engraved path trace
      ctx.strokeStyle = "#1677FF";
      ctx.lineWidth = 2;
      ctx.strokeRect(200, 160, gx - 200, gy - 160);

      // Laser head carriage
      ctx.fillStyle = "#DBEAFE";
      ctx.strokeStyle = "#F28C28";
      ctx.lineWidth = 2;
      ctx.fillRect(gx - 18, gy - 18, 36, 36);

      // Laser focal pulse
      ctx.beginPath();
      ctx.arc(gx, gy, 6 + Math.sin(t * 0.2) * 2, 0, Math.PI * 2);
      ctx.fillStyle = "#F28C28";
      ctx.fill();

      ctx.fillStyle = "#1F2937";
      ctx.font = "600 13px monospace";
      ctx.fillText(`SYSTEM: ${video.machine || "GCC LaserPro"}`, 28, 36);
      ctx.fillStyle = isPlaying ? "#F28C28" : "#64748B";
      ctx.fillText(isPlaying ? "STATUS: ACTIVE PROCESSING" : "STATUS: PAUSED", w - 220, 36);

      if (isPlaying) {
        t += 1;
        animId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();
    return () => cancelAnimationFrame(animId);
  }, [video, mode, isPlaying]);

  const togglePlayPause = () => {
    const next = !isPlaying;
    setIsPlaying(next);
    if (mode === "youtube" && iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({
          event: "command",
          func: next ? "playVideo" : "pauseVideo",
          args: [],
        }),
        "*"
      );
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="gcc-dialog"
      aria-labelledby="video-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      {video && (
        <>
          <div className="gcc-dialog__header">
            <div>
              <span className="badge badge--orange" style={{ marginBlockEnd: "0.25rem" }}>
                {video.category || "GCC Video Demonstration"}
              </span>
              <h2 id="video-modal-title" style={{ fontSize: "1.0625rem", fontWeight: 700 }}>
                {video.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video modal"
              style={{
                border: "1px solid rgba(255,255,255,0.28)",
                background: "transparent",
                color: "#fff",
                borderRadius: "6px",
                padding: "0.42rem",
                cursor: "pointer",
              }}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="gcc-dialog__body">
            <div
              style={{
                position: "relative",
                aspectRatio: "16 / 9",
                borderRadius: "10px",
                overflow: "hidden",
                background: "#EAF3FF",
                border: "1px solid #C5DBFA",
                marginBlockEnd: "1rem",
              }}
            >
              {mode === "youtube" && video.youtubeId ? (
                <iframe
                  ref={iframeRef}
                  src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&enablejsapi=1&rel=0`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ border: 0, inlineSize: "100%", blockSize: "100%" }}
                />
              ) : (
                <canvas
                  ref={canvasRef}
                  width={800}
                  height={450}
                  aria-label={`Interactive simulation of ${video.title}`}
                  style={{ inlineSize: "100%", blockSize: "100%", display: "block" }}
                />
              )}
            </div>

            {video.summary && (
              <p style={{ color: "var(--muted-text)", fontSize: "0.9rem", marginBlockEnd: "1rem" }}>
                {video.summary}
              </p>
            )}

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.75rem",
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem" }}>
                <Button variant="primary" size="sm" onClick={togglePlayPause}>
                  {isPlaying ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
                  {isPlaying ? "Pause Video" : "Play Video"}
                </Button>

                {video.youtubeId && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setMode((m) => (m === "youtube" ? "interactive" : "youtube"))}
                  >
                    {mode === "youtube" ? "Switch to Offline Simulation" : "Switch to Official YouTube"}
                  </Button>
                )}

                <Button
                  href="https://www.youtube.com/@GCCWorldcom"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                  size="sm"
                >
                  GCC Official Channel
                  <ExternalLink size={14} aria-hidden="true" />
                </Button>
              </div>

              <Button variant="outline" size="sm" onClick={onClose}>
                Close (Esc)
              </Button>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}

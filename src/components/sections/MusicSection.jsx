import React, { useCallback, useEffect, useRef, useState } from "react";
import { youtubePlaylist } from "../../constants";

// Tracks come from the public Google Drive folders (Bolly-Dawn, Bolly-Dusk,
// Bolly-Dark). BPM and duration are unknown, so the UI shows placeholders.
const tracks = [
  {
    id: 1,
    title: "Gehra Hua x Isoma",
    subtitle: "Peculiar Beats · Bolly-Dawn Mashup Pack",
    genre: "Bolly-Dawn",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #ff2e93 100%)",
    driveFileId: "1kX0hjsTBp2JpEP7-R0bnertwm7aIrFmL",
    fileName: "GEHRA HUA X ISOMA - PECULIAR BEATS.wav",
  },
  {
    id: 2,
    title: "Ijazat x Secret ID",
    subtitle: "Peculiar Beats · Bolly-Dawn Mashup Pack",
    genre: "Bolly-Dawn",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #ff2e93 100%)",
    driveFileId: "1CgLsAarF5Qf0gAAkp9tpKNAluRbP2ZIl",
    fileName: "IJAZAT X SECRET ID - PECULIAR BEAT.wav",
  },
  {
    id: 3,
    title: "Illahi x The Nights",
    subtitle: "Peculiar Beats · Bolly-Dawn Mashup Pack",
    genre: "Bolly-Dawn",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #ff2e93 100%)",
    driveFileId: "1MSG6XGmcWwKGNUpWI_gRkh3s0s5DP0wa",
    fileName: "ILLAHI X THE NIGHTS - PECULIAR BEATS.wav",
  },
  {
    id: 4,
    title: "Taal Se Taal (Banger Mix)",
    subtitle: "Peculiar Beats · Bolly-Dawn Mashup Pack",
    genre: "Bolly-Dawn",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #ff2e93 100%)",
    driveFileId: "1TOXZIr3_4X8wIJFW96FQt_MF7H5VhM4G",
    fileName: "Taal se Taal ( BANGER MIX) - PECULIAR BEATS.wav",
  },
  {
    id: 5,
    title: "Woh Lamhe",
    subtitle: "Peculiar Beats · Bolly-Dawn Mashup Pack",
    genre: "Bolly-Dawn",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #ff2e93 100%)",
    driveFileId: "12P3HX1Fsh7iOf_dV2LWmRCOqDHPuUCfE",
    fileName: "WOH LAMHE - PECULIAR BEATS.wav",
  },
  {
    id: 6,
    title: "Yeh Tune Kya Kiya (PVT Edit)",
    subtitle: "Peculiar Beats · Bolly-Dawn Mashup Pack",
    genre: "Bolly-Dawn",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #ff2e93 100%)",
    driveFileId: "1LJi32AUuV6jnbkNWKzycozVToLg4oLer",
    fileName: "YEH TUNE KYA KIYA (PVT EDIT) - PECULIAR BEATS.wav",
  },
  {
    id: 7,
    title: "Aaj Ki Raat x Day N Night",
    subtitle: "Peculiar Beats · BOLLY-DUSK Mashups Pack",
    genre: "Bolly-Dusk",
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #ff2e93 100%)",
    driveFileId: "1yEtz4NM5G6ebDVKbkbtKEsgGbalXbFCa",
    fileName: "Aaj Ki Raat X Day N Night - Peculiar Beats Mashup.wav",
  },
  {
    id: 8,
    title: "Kiya Kiya x Stay Sexy",
    subtitle: "Peculiar Beats · BOLLY-DUSK Mashups Pack",
    genre: "Bolly-Dusk",
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #ff2e93 100%)",
    driveFileId: "1hD0ReQSmk0_AhUb-P-zzKEzgtdq61kL_",
    fileName: "Kiya Kiya X Stay Sexy (Peculiar).wav",
  },
  {
    id: 9,
    title: "Mundiyan Tu Bachke x Caramelle",
    subtitle: "Peculiar Beats · BOLLY-DUSK Mashups Pack",
    genre: "Bolly-Dusk",
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #ff2e93 100%)",
    driveFileId: "1AyoXfNPdEmmg7gANR9zZzXzBnt2S_9hL",
    fileName: "Mundiyan Tu Bachke X Caramelle - Peculiar Beats Mashup.wav",
  },
  {
    id: 10,
    title: "O Mere Khuda x Chanti",
    subtitle: "Peculiar Beats · BOLLY-DUSK Mashups Pack",
    genre: "Bolly-Dusk",
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #ff2e93 100%)",
    driveFileId: "1GWaVjLyt1YuohOJKqbHk38i9zOVOf713",
    fileName: "O Mere Khuda X Chanti - Peculiar Beats Mashup.mp3",
  },
  {
    id: 11,
    title: "Vaari Jaavan x Jija",
    subtitle: "Peculiar Beats · BOLLY-DUSK Mashups Pack",
    genre: "Bolly-Dusk",
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #ff2e93 100%)",
    driveFileId: "11K9sRmNDL5IHzOOWMUp96ftHAYeo-q0Q",
    fileName: "Vaari Jaavan x JIJA - Peculiar Beats Mashup.wav",
  },
  {
    id: 12,
    title: "Chunnari Chunnari x Tik Tok",
    subtitle: "Peculiar Beats · BOLLY-DARK",
    genre: "Bolly-Dark",
    gradient: "linear-gradient(135deg, #38bdf8 0%, #7c3aed 100%)",
    driveFileId: "1guutXXlrvIPrEL2wRLNrvUfBvQ2LoCjh",
    fileName: "Chunnari Chunnari X Tik Tok - PECULIAR BEATS Mashup.wav",
  },
  {
    id: 13,
    title: "Fandry x Vegas 98",
    subtitle: "Peculiar Beats · BOLLY-DARK",
    genre: "Bolly-Dark",
    gradient: "linear-gradient(135deg, #38bdf8 0%, #7c3aed 100%)",
    driveFileId: "1esx6IaA49z8eY-1cSDd0MLpUReLvkar0",
    fileName: "FANDRY x VEGAS 98 - PECULIAR BEATS Mashup.wav",
  },
  {
    id: 14,
    title: "Jo Tere Sang x Papito",
    subtitle: "Peculiar Beats · BOLLY-DARK",
    genre: "Bolly-Dark",
    gradient: "linear-gradient(135deg, #38bdf8 0%, #7c3aed 100%)",
    driveFileId: "1aBEe3KnNMs5OimAVIasoGUkKoxBJz2ci",
    fileName: "Jo Tere Sang X Papito - PECULIAR BEATS Mashup.wav",
  },
  {
    id: 15,
    title: "Ramta Jogi x Mustafa",
    subtitle: "Peculiar Beats · BOLLY-DARK",
    genre: "Bolly-Dark",
    gradient: "linear-gradient(135deg, #38bdf8 0%, #7c3aed 100%)",
    driveFileId: "1uQdPYe-kQKaf5eG8rDz-Z8QMCmpMgv9n",
    fileName: "Ramta Jogi X Mustafa - PECULIAR BEATS MASHUP.wav",
  },
  {
    id: 16,
    title: "Tere Pyaar Main x Unique Moment",
    subtitle: "Peculiar Beats · BOLLY-DARK",
    genre: "Bolly-Dark",
    gradient: "linear-gradient(135deg, #38bdf8 0%, #7c3aed 100%)",
    driveFileId: "1EECG38NRn9skUNz78iRbWw1j2FF4Hr8H",
    fileName: "Tere Pyaar Main X Unique Moment - PECULIAR BEATS Mashup.wav",
  },
];

const genres = ["All", ...new Set(tracks.map((t) => t.genre))];

const PAGE_SIZE = 8;

const waveHeights = [
  28, 45, 62, 38, 84, 96, 54, 70, 88, 42, 60, 92, 76, 48, 66, 98, 72, 52, 85,
  64, 40, 78, 94, 58, 46, 82, 68, 50, 90, 74, 44, 62, 86, 56, 70, 95, 60, 42,
  76, 54, 38, 64, 48, 30,
];

// Google blocks cross-site fetch()/<audio> requests to its plain download
// endpoint (403), so streaming and tracked downloads use the official Drive API,
// which needs VITE_GOOGLE_DRIVE_API_KEY (files shared as "Anyone with the link").
const DRIVE_API_KEY = import.meta.env.VITE_GOOGLE_DRIVE_API_KEY;

const driveApiUrl = (track) =>
  `https://www.googleapis.com/drive/v3/files/${track.driveFileId}?alt=media&key=${DRIVE_API_KEY}`;

// Without an API key, fall back to a navigation-style download through a
// hidden iframe. It works, but the page can't tell when it finishes.
const driveDirectUrl = (track) =>
  `https://drive.usercontent.google.com/download?id=${track.driveFileId}&export=download&confirm=t`;

const formatOf = (track) => track.fileName.split(".").pop().toUpperCase();

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function DownloadIcon({ size = 13, strokeWidth = 2.2 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function PlayPauseIcon({ playing, size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      {playing ? (
        <>
          <rect x="6" y="4" width="4" height="16" rx="1" />
          <rect x="14" y="4" width="4" height="16" rx="1" />
        </>
      ) : (
        <polygon points="6 4 20 12 6 20 6 4" />
      )}
    </svg>
  );
}

export default function MusicSection() {
  const [activeTrackId, setActiveTrackId] = useState(1);
  const [activeFilter, setActiveFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [durationSec, setDurationSec] = useState(0);
  const audioRef = useRef(null);
  // trackId -> "downloading" | "done"
  const [downloadState, setDownloadState] = useState({});
  const [toast, setToast] = useState({ show: false, text: "" });
  const toastTimer = useRef(null);

  const activeIndex = Math.max(
    0,
    tracks.findIndex((t) => t.id === activeTrackId),
  );
  const activeTrack = tracks[activeIndex];
  const visibleTracks =
    activeFilter === "All"
      ? tracks
      : tracks.filter((t) => t.genre === activeFilter);
  const totalPages = Math.max(1, Math.ceil(visibleTracks.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * PAGE_SIZE;
  const pagedTracks = visibleTracks.slice(pageStart, pageStart + PAGE_SIZE);

  const showToast = useCallback((text) => {
    setToast({ show: true, text });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(
      () => setToast((t) => ({ ...t, show: false })),
      2800,
    );
  }, []);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const selectTrack = useCallback((index) => {
    setActiveTrackId(tracks[index].id);
    setElapsedSec(0);
    setDurationSec(0);
    setIsPlaying(true);
  }, []);

  // Keep the <audio> element in sync with the play/pause state and track.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying && !DRIVE_API_KEY) {
      setIsPlaying(false);
      showToast("Streaming needs VITE_GOOGLE_DRIVE_API_KEY");
    } else if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
        showToast("Unable to play this track");
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, activeTrackId, showToast]);

  const handleScrub = (e) => {
    if (!durationSec) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    audioRef.current.currentTime = ratio * durationSec;
    setElapsedSec(ratio * durationSec);
  };

  const handleRowClick = (track) => {
    if (track.id === activeTrackId) {
      setIsPlaying((p) => !p);
    } else {
      selectTrack(tracks.findIndex((t) => t.id === track.id));
    }
  };

  // Fetches the file from Google Drive in the background (no navigation) and
  // saves it through a temporary blob link once finished.
  const downloadTrack = async (track) => {
    if (downloadState[track.id] === "downloading") return;

    if (!DRIVE_API_KEY) {
      const frame = document.createElement("iframe");
      frame.style.display = "none";
      frame.src = driveDirectUrl(track);
      document.body.appendChild(frame);
      setTimeout(() => frame.remove(), 120000);
      showToast("Download started. Check your browser downloads");
      return;
    }

    setDownloadState((s) => ({ ...s, [track.id]: "downloading" }));
    showToast(`Downloading "${track.title}"...`);

    try {
      const response = await fetch(driveApiUrl(track));
      if (!response.ok) throw new Error(`Drive responded ${response.status}`);

      const blobUrl = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = track.fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);

      setDownloadState((s) => ({ ...s, [track.id]: "done" }));
      showToast("Download done");
    } catch {
      setDownloadState((s) => {
        const { [track.id]: _removed, ...rest } = s;
        return rest;
      });
      showToast("Download failed. Please try again");
    }
  };

  const progress = durationSec ? Math.min(1, elapsedSec / durationSec) : 0;
  const playedBars = Math.round(progress * waveHeights.length);
  const activeDownload = downloadState[activeTrack.id];

  const deckLabel =
    activeDownload === "downloading"
      ? "Downloading..."
      : activeDownload === "done"
        ? "Download done"
        : "Download Track";


  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);
  const goToPage = (p) => setPage(Math.min(totalPages, Math.max(1, p)));

  const eqBarClass = (anim) =>
    `w-[2.5px] rounded-sm bg-gradient-to-b from-[#38bdf8] to-[#ff2e93] ${
      isPlaying ? anim : "h-1"
    }`;

  const pageBtnBase =
    "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-3 font-inter text-xs font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <section
      className="relative mx-auto mt-10 mb-10 w-full max-w-[1152px] overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_12%_0%,rgba(132,72,255,0.14),transparent_36%),radial-gradient(circle_at_88%_14%,rgba(255,0,191,0.09),transparent_32%),radial-gradient(circle_at_50%_100%,rgba(56,189,248,0.06),transparent_45%),linear-gradient(180deg,rgba(24,14,48,0.42)_0%,rgba(11,8,22,0.85)_100%)] p-4 font-inter shadow-[0_24px_64px_rgba(0,0,0,0.55)] sm:p-6 md:px-8 md:py-10 lg:px-11"
      id="music-releases"
    >
      <div className="mb-6 flex flex-col gap-4 md:mb-7 lg:flex-row lg:items-end lg:justify-between lg:gap-5">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <span
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[rgba(139,92,246,0.35)] bg-[rgba(139,92,246,0.14)] text-[#38bdf8]"
              aria-hidden="true"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </span>
            <h2 className="bg-[linear-gradient(90deg,#ff3ea5_0%,#a855f7_48%,#38bdf8_100%)] bg-clip-text font-syne text-2xl font-bold leading-[1.1] tracking-tight text-transparent sm:text-3xl">
              Music Releases
            </h2>
          </div>
          <p className="text-sm leading-normal text-[#a59bb6]">
            Browse the playlist, stream each track directly, and download
            high-quality Bollytech Mashups.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div
            className="flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-white/10 bg-[rgba(11,8,19,0.65)] p-1"
            role="tablist"
            aria-label="Filter releases by genre"
          >
            {genres.map((genre) => (
              <button
                key={genre}
                type="button"
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 font-inter text-xs font-medium transition-all duration-200 ${
                  activeFilter === genre
                    ? "bg-gradient-to-r from-[rgba(255,46,147,0.22)] to-[rgba(56,189,248,0.22)] text-white shadow-[inset_0_0_0_1px_rgba(168,85,247,0.45)]"
                    : "bg-transparent text-[#a59bb6] hover:text-[#eeddee]"
                }`}
                onClick={() => {
                  setActiveFilter(genre);
                  setPage(1);
                }}
              >
                {genre}
              </button>
            ))}
          </div>
          {/* <a
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[rgba(56,189,248,0.35)] bg-[rgba(56,189,248,0.06)] px-4 py-[9px] font-inter text-[11px] font-semibold uppercase tracking-[0.08em] text-[#eeddee] no-underline transition-all duration-200 hover:border-[#38bdf8] hover:bg-[rgba(56,189,248,0.14)] hover:shadow-[0_0_20px_rgba(56,189,248,0.2)]"
            href={youtubePlaylist.url}
            target="_blank"
            rel="noreferrer"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            OPEN PLAYLIST
          </a> */}
        </div>
      </div>

      <audio
        ref={audioRef}
        key={activeTrack.id}
        src={DRIVE_API_KEY ? driveApiUrl(activeTrack) : undefined}
        preload="metadata"
        onLoadedMetadata={(e) => setDurationSec(e.currentTarget.duration)}
        onTimeUpdate={(e) => setElapsedSec(e.currentTarget.currentTime)}
        onEnded={() => selectTrack((activeIndex + 1) % tracks.length)}
        onError={() => {
          setIsPlaying(false);
          showToast("Unable to load this track");
        }}
      />

      <div className="mb-5 grid grid-cols-1 items-center gap-4 rounded-2xl border border-[rgba(139,92,246,0.3)] bg-[linear-gradient(135deg,rgba(30,19,56,0.85)_0%,rgba(16,11,32,0.92)_100%)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_32px_rgba(0,0,0,0.35)] sm:p-5 md:gap-6 lg:grid-cols-[auto_1fr_auto] lg:px-6">
        <div className="flex min-w-0 items-center gap-4 lg:min-w-[240px]">
          <div
            className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 shadow-[0_8px_20px_rgba(0,0,0,0.45)] sm:h-16 sm:w-16"
            style={{ background: activeTrack.gradient }}
          >
            <div
              className={`flex h-[34px] w-[34px] items-center justify-center rounded-full border-2 border-white/65 bg-[rgba(11,8,19,0.55)] after:h-2 after:w-2 after:rounded-full after:bg-white after:content-[''] ${
                isPlaying ? "animate-[spin_4s_linear_infinite]" : ""
              }`}
            />
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#38bdf8]">
              <span className="inline-flex h-[11px] items-end gap-0.5" aria-hidden="true">
                <span className={eqBarClass("animate-eq-1")} />
                <span className={eqBarClass("animate-eq-2")} />
                <span className={eqBarClass("animate-eq-3")} />
              </span>
              <span>{isPlaying ? "NOW PLAYING" : "READY TO PLAY"}</span>
            </span>
            <div className="truncate font-syne text-base font-bold leading-tight text-white sm:text-lg">
              {activeTrack.title}
            </div>
            <div className="truncate text-xs text-[#a59bb6]">
              {`${activeTrack.subtitle} · ${formatOf(activeTrack)}`}
            </div>
          </div>
        </div>

        <div className="flex w-full min-w-0 flex-col gap-2.5">
          <div className="flex items-center justify-center gap-3.5">
            <button
              className="inline-flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#a59bb6] transition-all duration-200 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
              type="button"
              aria-label="Previous track"
              onClick={() =>
                selectTrack((activeIndex - 1 + tracks.length) % tracks.length)
              }
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="19 20 9 12 19 4 19 20" />
                <line x1="5" y1="19" x2="5" y2="5" />
              </svg>
            </button>
            <button
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-none bg-[linear-gradient(135deg,#ff2e93_0%,#8b5cf6_55%,#38bdf8_100%)] text-white shadow-[0_0_24px_rgba(255,46,147,0.35)] transition-all duration-200 hover:scale-105 hover:shadow-[0_0_30px_rgba(56,189,248,0.45)]"
              type="button"
              aria-label="Play or pause"
              onClick={() => setIsPlaying((p) => !p)}
            >
              <PlayPauseIcon playing={isPlaying} size={18} />
            </button>
            <button
              className="inline-flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#a59bb6] transition-all duration-200 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
              type="button"
              aria-label="Next track"
              onClick={() => selectTrack((activeIndex + 1) % tracks.length)}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="5 4 15 12 5 20 5 4" />
                <line x1="19" y1="5" x2="19" y2="19" />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="min-w-[34px] text-[11px] tabular-nums text-[#a59bb6]">
              {formatTime(elapsedSec)}
            </span>
            <div
              className="relative flex h-7 flex-1 cursor-pointer select-none items-center gap-[2px] overflow-hidden sm:gap-[3px]"
              aria-label="Track progress"
              onClick={handleScrub}
            >
              {waveHeights.map((h, i) => (
                <span
                  key={i}
                  className={`flex-1 rounded-full transition-colors duration-150 ${
                    i < playedBars
                      ? "bg-[linear-gradient(180deg,#38bdf8_0%,#a855f7_55%,#ff2e93_100%)]"
                      : "bg-white/[0.14]"
                  }`}
                  style={{ height: `${Math.round((h / 100) * 26)}px` }}
                />
              ))}
            </div>
            <span className="min-w-[34px] text-right text-[11px] tabular-nums text-[#a59bb6]">
              {durationSec ? formatTime(durationSec) : "--:--"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border px-[18px] py-2.5 font-inter text-xs font-semibold tracking-[0.03em] text-white transition-all duration-200 hover:-translate-y-px disabled:cursor-progress disabled:opacity-70 lg:w-auto ${
              activeDownload === "done"
                ? "border-[rgba(52,211,153,0.55)] bg-[rgba(16,185,129,0.18)] text-[#6ee7b7]"
                : "border-[rgba(255,46,147,0.45)] bg-gradient-to-r from-[rgba(255,46,147,0.2)] to-[rgba(139,92,246,0.22)] hover:border-[#ff2e93] hover:from-[rgba(255,46,147,0.35)] hover:to-[rgba(139,92,246,0.35)] hover:shadow-[0_0_22px_rgba(255,46,147,0.28)]"
            }`}
            type="button"
            disabled={activeDownload === "downloading"}
            onClick={() => downloadTrack(activeTrack)}
          >
            <DownloadIcon size={15} />
            <span>{deckLabel}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {pagedTracks.map((track, idx) => {
          const isCurrent = track.id === activeTrackId;
          const state = downloadState[track.id];
          return (
            <div
              key={track.id}
              className={`grid cursor-pointer grid-cols-[28px_40px_minmax(0,1fr)_auto] items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-all duration-200 sm:gap-4 sm:px-4 sm:py-3 md:grid-cols-[36px_44px_minmax(0,1.6fr)_110px_60px_60px_auto] ${
                isCurrent
                  ? "border-[rgba(56,189,248,0.38)] bg-[rgba(132,72,255,0.14)] shadow-[inset_0_0_0_1px_rgba(139,92,246,0.18)]"
                  : "border-white/[0.04] bg-white/[0.025] hover:border-[rgba(139,92,246,0.28)] hover:bg-[rgba(132,72,255,0.09)]"
              }`}
              onClick={() => handleRowClick(track)}
            >
              <div className="flex items-center justify-center text-[13px] font-semibold tabular-nums text-[#706684]">
                {isCurrent ? (
                  <span
                    className={`inline-flex h-[30px] w-[30px] items-center justify-center rounded-full text-white ${
                      isCurrent
                        ? "bg-gradient-to-br from-[#ff2e93] to-[#38bdf8]"
                        : "bg-white/[0.08]"
                    }`}
                  >
                    <PlayPauseIcon playing={isPlaying} size={11} />
                  </span>
                ) : (
                  <span>{String(pageStart + idx + 1).padStart(2, "0")}</span>
                )}
              </div>
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.12] md:h-11 md:w-11"
                style={{ background: track.gradient }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="rgba(255,255,255,0.85)"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="2.5" />
                </svg>
              </div>
              <div className="flex min-w-0 flex-col gap-[3px]">
                <div
                  className={`truncate text-sm font-semibold ${
                    isCurrent ? "text-white" : "text-[#eeddee]"
                  }`}
                >
                  {track.title}
                </div>
                <div className="truncate text-xs text-[#a59bb6]">
                  {track.subtitle}
                </div>
              </div>
              <span
                className={`hidden w-fit items-center justify-center rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-[0.02em] md:inline-flex ${
                  isCurrent
                    ? "border-[rgba(56,189,248,0.35)] bg-[rgba(56,189,248,0.08)] text-[#38bdf8]"
                    : "border-white/[0.09] bg-white/5 text-[#a59bb6]"
                }`}
              >
                {track.genre}
              </span>
              <span className="hidden text-xs tabular-nums text-[#706684] md:block">
                {formatOf(track)}
              </span>
              <span className="hidden text-right text-[13px] tabular-nums text-[#a59bb6] md:block">
                {isCurrent && durationSec ? formatTime(durationSec) : "—"}
              </span>
              <button
                className={`inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-[7px] font-inter text-[11px] font-semibold transition-all duration-200 disabled:cursor-progress disabled:opacity-70 sm:px-[13px] ${
                  state === "done"
                    ? "border-[rgba(52,211,153,0.45)] bg-[rgba(16,185,129,0.14)] text-[#6ee7b7]"
                    : "border-white/[0.12] bg-white/[0.04] text-[#eeddee] hover:border-[#38bdf8] hover:bg-[rgba(56,189,248,0.12)] hover:text-white"
                }`}
                type="button"
                aria-label={`Download ${track.title}`}
                disabled={state === "downloading"}
                onClick={(e) => {
                  e.stopPropagation();
                  downloadTrack(track);
                }}
              >
                {state === "done" ? (
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  <DownloadIcon />
                )}
                <span className="hidden sm:inline">
                  {state === "downloading"
                    ? "Downloading..."
                    : state === "done"
                      ? "Download done"
                      : "Download"}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {totalPages > 1 && (
        <nav
          className="mt-5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
          aria-label="Music list pagination"
        >
          <button
            type="button"
            className={`${pageBtnBase} border-white/[0.12] bg-white/[0.04] text-[#eeddee] hover:border-[#38bdf8] hover:bg-[rgba(56,189,248,0.12)]`}
            disabled={currentPage === 1}
            onClick={() => goToPage(currentPage - 1)}
          >
            Prev
          </button>
          {pageNumbers.map((p) => (
            <button
              key={p}
              type="button"
              aria-current={p === currentPage ? "page" : undefined}
              className={`${pageBtnBase} ${
                p === currentPage
                  ? "border-[rgba(168,85,247,0.45)] bg-gradient-to-r from-[rgba(255,46,147,0.22)] to-[rgba(56,189,248,0.22)] text-white"
                  : "border-white/[0.12] bg-white/[0.04] text-[#a59bb6] hover:border-[#38bdf8] hover:text-white"
              }`}
              onClick={() => goToPage(p)}
            >
              {p}
            </button>
          ))}
          <button
            type="button"
            className={`${pageBtnBase} border-white/[0.12] bg-white/[0.04] text-[#eeddee] hover:border-[#38bdf8] hover:bg-[rgba(56,189,248,0.12)]`}
            disabled={currentPage === totalPages}
            onClick={() => goToPage(currentPage + 1)}
          >
            Next
          </button>
        </nav>
      )}

      <div
        className={`pointer-events-none fixed bottom-5 right-4 z-50 flex items-center gap-2 rounded-[10px] border border-[rgba(56,189,248,0.45)] bg-[rgba(18,13,34,0.95)] px-4 py-2.5 text-xs font-medium text-white shadow-[0_12px_32px_rgba(0,0,0,0.55)] transition-all duration-200 sm:right-6 ${
          toast.show ? "translate-y-0 opacity-100" : "translate-y-2.5 opacity-0"
        }`}
        role="status"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
        <span>{toast.text}</span>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { profileVideo } from "@/lib/site";
import { getT, type Lang } from "@/lib/i18n";

// Video profil yang langsung berjalan (muted, loop) saat terlihat di layar, seperti website SMP.
// - mp4: <video> autoplay, otomatis jeda saat keluar layar, ada tombol jeda dan suara.
// - youtubeId: iframe dimuat hanya saat terlihat (hemat bandwidth), autoplay muted, diulang lewat API saat selesai. Saat discroll keluar layar,
//   video DIJEDA (protokol IFrame API: jabat tangan "listening", perintah diulang sampai pemutar melapor berhenti)
//   dan lanjut dari detik yang sama saat kembali. Bila pengunjung sendiri yang menjeda, tidak diputar ulang otomatis.
// - keduanya kosong: tampil poster dengan tombol putar (belum ada video).
// "Reduce motion": tidak autoplay, pengunjung menekan putar sendiri.
export function VideoProfile({ lang, className = "" }: { lang: Lang; className?: string }) {
  const { mp4, youtubeId, poster } = profileVideo;
  const { video: v18 } = getT(lang);
  const title = v18.title;
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [ytLoaded, setYtLoaded] = useState(false); // iframe dimuat sekali, lalu tetap ada
  // Pemutar YouTube menolak (mis. error 150/101/100: video baru belum siap di semua server YouTube, disetel privat,
  // atau tidak boleh disematkan): coba muat ulang sekali, lalu tampilkan poster + tautan "Tonton di YouTube".
  const [ytTry, setYtTry] = useState(0);
  const ytTries = useRef(0);
  const [ytFailed, setYtFailed] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReduced(mq.matches);
    mq.addEventListener("change", onMq);
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        if (e.isIntersecting) setYtLoaded(true);
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    // nilai awal dibaca lewat callback agar tidak setState sinkron di badan effect
    const t = setTimeout(onMq, 0);
    return () => {
      mq.removeEventListener("change", onMq);
      io.disconnect();
      clearTimeout(t);
    };
  }, []);

  // Putar/jeda <video> mengikuti keterlihatan
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !mp4) return;
    if (inView && !reduced) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [inView, reduced, mp4]);

  // YouTube IFrame API tanpa skrip tambahan: dengar laporan pemutar (siap, status, detik) lewat postMessage.
  const yt = useRef({ ready: false, state: -1, pausedByUs: false });
  useEffect(() => {
    if (!youtubeId) return;
    const onMsg = (e: MessageEvent) => {
      if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin) || e.source !== frameRef.current?.contentWindow) return;
      let d: { event?: string; info?: unknown } | null = null;
      try {
        d = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      if (!d || typeof d !== "object") return;
      if (d.event === "onReady") yt.current.ready = true;
      if (d.event === "onError") {
        yt.current.ready = false;
        if (ytTries.current >= 1) setYtFailed(true);
        else {
          ytTries.current = 1;
          setTimeout(() => setYtTry(1), 3000);
        }
        return;
      }
      if (d.event === "onStateChange" && typeof d.info === "number") yt.current.state = d.info;
      if (d.event === "infoDelivery" && d.info && typeof d.info === "object") {
        yt.current.ready = true;
        const st = (d.info as { playerState?: number }).playerState;
        if (typeof st === "number") yt.current.state = st;
      }
      // Ulang sendiri saat selesai (0 = ended). Parameter loop=1&playlist=ID tidak dipakai: untuk video profil baru
      // (Des 2026) parameter itu membuat pemutar menolak dengan error 150 "video tidak tersedia".
      if (yt.current.state === 0) {
        yt.current.state = -1;
        const w = frameRef.current?.contentWindow;
        for (const [func, args] of [["seekTo", [0, true]], ["playVideo", []]] as const)
          w?.postMessage(JSON.stringify({ id: "profil", channel: "widget", event: "command", func, args }), "*");
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [youtubeId]);

  const ytSend = (msg: Record<string, unknown>) =>
    frameRef.current?.contentWindow?.postMessage(JSON.stringify({ id: "profil", channel: "widget", ...msg }), "*");

  // jabat tangan: pemutar baru mengirim laporan & menerima perintah setelah menerima "listening"
  const onFrameLoad = () => {
    let n = 0;
    const t = setInterval(() => {
      if (yt.current.ready || ++n > 20) return clearInterval(t);
      ytSend({ event: "listening" });
    }, 250);
    ytSend({ event: "listening" });
  };

  // Jeda saat keluar layar (perintah diulang sampai pemutar melapor jeda), lanjut saat kembali bila kita yang menjeda.
  useEffect(() => {
    if (!ytLoaded || !youtubeId) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const cmd = (func: string) => ytSend({ event: "command", func, args: [] });
    if (!inView) {
      if (yt.current.state === 1 || yt.current.state === 3 || yt.current.state === -1) yt.current.pausedByUs = true;
      cmd("pauseVideo");
      for (const ms of [300, 900, 2000]) timers.push(setTimeout(() => yt.current.state !== 2 && cmd("pauseVideo"), ms));
    } else if (!reduced && yt.current.pausedByUs) {
      yt.current.pausedByUs = false;
      cmd("playVideo");
    }
    return () => timers.forEach(clearTimeout);
  }, [inView, reduced, ytLoaded, youtubeId]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  // origin hanya dibaca di browser (iframe baru dirender setelah terlihat, jadi tidak ada di HTML server)
  const origin = ytLoaded && typeof window !== "undefined" ? `&origin=${encodeURIComponent(window.location.origin)}` : "";
  const ytSrc = youtubeId
    ? `https://www.youtube-nocookie.com/embed/${youtubeId}?enablejsapi=1${origin}&autoplay=${reduced ? 0 : 1}&mute=1&controls=1&playsinline=1&rel=0&modestbranding=1`
    : null;

  return (
    <div
      ref={boxRef}
      className={`relative aspect-video overflow-hidden rounded-[1.25rem] bg-navy-900 shadow-lift ring-1 ring-brand-100 sm:rounded-2xl ${className}`}
    >
      {mp4 ? (
        <>
          <video
            ref={videoRef}
            src={mp4}
            poster={poster}
            muted={muted}
            loop
            playsInline
            preload="metadata"
            aria-label={title}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="size-full object-cover"
          />
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? v18.pause : v18.play}
              className="grid size-10 place-items-center rounded-full bg-navy-900/70 text-white backdrop-blur transition hover:bg-navy-900"
            >
              {playing ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}
            </button>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? v18.unmute : v18.mute}
              className="grid size-11 place-items-center rounded-full bg-navy-900/70 text-white backdrop-blur transition hover:bg-navy-900"
            >
              {muted ? <VolumeX size={18} aria-hidden /> : <Volume2 size={18} aria-hidden />}
            </button>
          </div>
        </>
      ) : ytSrc && ytLoaded && !ytFailed ? (
        <>
        {/* Poster tetap di bawah video: selama YouTube dimuat (atau bila diblokir jaringan) tidak tampil kotak kosong */}
        <Image src={poster} alt="" fill sizes="(min-width: 1024px) 1100px, 94vw" className="object-cover opacity-90" />
        <iframe
          key={ytTry}
          ref={frameRef}
          src={ytSrc}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          loading="lazy"
          onLoad={onFrameLoad}
          className="absolute inset-0 size-full"
        />
        </>
      ) : (
        <>
          <Image
            src={poster}
            alt={title}
            fill
            sizes="(min-width: 1024px) 1100px, 94vw"
            className="object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/55 via-transparent to-transparent" />
          <div className="absolute inset-0 grid place-items-center">
            <span className="grid size-20 place-items-center rounded-full bg-white/95 text-brand-600 shadow-lift">
              <Play size={30} fill="currentColor" aria-hidden className="translate-x-0.5" />
            </span>
          </div>
          {!youtubeId && (
            <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[13px] font-semibold text-navy-800">
              {v18.soon}
            </span>
          )}
          {youtubeId && ytFailed && (
            <a
              href={`https://www.youtube.com/watch?v=${youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 grid place-items-end justify-center pb-6 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-gold-400"
            >
              <span className="rounded-full bg-white/95 px-4 py-2 text-[15px] font-semibold text-navy-900 shadow-lift">{v18.watch}</span>
              <span className="sr-only">: {title}</span>
            </a>
          )}
        </>
      )}
    </div>
  );
}

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Play, Volume2, VolumeX } from "lucide-react";

type PlaybackState = "idle" | "playing" | "blocked";

type BackgroundAudioProps = {
  src?: string;
  volume?: number;
  loop?: boolean;
  startMuted?: boolean;
};

const BackgroundAudio = ({
  src = "/Musique.mp3",
  volume = 0.4,
  loop = true,
  startMuted = false,
}: BackgroundAudioProps) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(startMuted);
  const [status, setStatus] = useState<PlaybackState>("idle");

  const clampVolume = (value: number) => Math.min(1, Math.max(0, value));

  const applySettings = useCallback(
    (mutedOverride?: boolean) => {
      const audio = audioRef.current;
      if (!audio) {
        return mutedOverride ?? isMuted;
      }
      const nextMuted = mutedOverride ?? isMuted;
      audio.loop = loop;
      audio.volume = clampVolume(volume);
      audio.muted = nextMuted;
      return nextMuted;
    },
    [isMuted, loop, volume]
  );

  const tryPlay = useCallback(
    async (mutedOverride?: boolean) => {
      const audio = audioRef.current;
      if (!audio) {
        return false;
      }
      const nextMuted = applySettings(mutedOverride);
      try {
        await audio.play();
        setStatus("playing");
        setIsMuted(nextMuted);
        return true;
      } catch {
        setStatus("blocked");
        return false;
      }
    },
    [applySettings]
  );

  useEffect(() => {
    setStatus("idle");
    const audio = audioRef.current;
    if (audio) {
      audio.load();
    }
    tryPlay();
    return () => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, [tryPlay, src]);

  useEffect(() => {
    applySettings();
  }, [applySettings]);

  const handleToggleSound = async () => {
    if (status === "blocked") {
      await tryPlay(false);
      return;
    }

    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    const audio = audioRef.current;
    if (audio) {
      audio.muted = nextMuted;
    }

    if (!nextMuted && status !== "playing") {
      await tryPlay(false);
    }
  };

  const controlLabel =
    status === "blocked"
      ? "Activer la musique"
      : isMuted
        ? "Activer le son"
        : "Couper le son";
  const ControlIcon = status === "blocked" ? Play : isMuted ? VolumeX : Volume2;

  return (
    <>
      <audio
        ref={audioRef}
        src={src}
        preload="auto"
        autoPlay
        loop={loop}
        playsInline
        aria-hidden
      />
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2 text-xs sm:text-sm">
        <Button
          size="sm"
          variant="secondary"
          onClick={handleToggleSound}
          className="shadow-lg"
        >
          <ControlIcon className="mr-2 h-4 w-4" />
          {controlLabel}
        </Button>
      </div>
    </>
  );
};

export default BackgroundAudio;

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Music, Play, Pause, SkipForward, SkipBack, Volume2 } from "lucide-react";
import music1 from "/src/assets/music/loveMusic3.mp3";
import music2 from "/src/assets/music/loveMusic4.mp3";
import { useEffect } from "react";

const playlist = [
  { title: "Perfect", artist: "Ed Sheeran", emoji: "🎵", src: music1 },
  { title: "All of Me", artist: "John Legend", emoji: "🎶", src: music2 },
  // { title: "A Thousand Years", artist: "Christina Perri", emoji: "💫" },
  // { title: "Thinking Out Loud", artist: "Ed Sheeran", emoji: "🌹" },
  // { title: "Can't Help Falling in Love", artist: "Elvis Presley", emoji: "💕" },
  // { title: "At Last", artist: "Etta James", emoji: "✨" },
];

const MusicPlayer = () => {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.play();
    setIsPlaying(true);
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.src = playlist[currentTrack].src;
    audioRef.current.play();
    setIsPlaying(true);
  }, [currentTrack]);


  const handlePrevious = () => {
    setCurrentTrack((prev) => (prev === 0 ? playlist.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentTrack((prev) => (prev === playlist.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-wine/10" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Music className="w-8 h-8 text-gold mx-auto mb-4" />
          <audio ref={audioRef} src={playlist[currentTrack].src} />
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gradient-gold mb-4">
            Our Love Songs
          </h2>
          <p className="text-muted-foreground text-lg font-body">
            The soundtrack of our love story
          </p>
        </motion.div>

        {/* Now Playing Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-card/80 backdrop-blur-sm border border-gold/30 rounded-2xl p-8 md:p-12 mb-8 text-center shadow-gold"
          style={{ animation: isPlaying ? "pulse-glow 3s ease-in-out infinite" : "none" }}
        >
          <span className="text-5xl mb-4 block">{playlist[currentTrack].emoji}</span>
          <p className="text-muted-foreground text-sm uppercase tracking-widest mb-2">
            Now Playing
          </p>
          <h3 className="font-display text-3xl font-bold text-gold mb-1">
            {playlist[currentTrack].title}
          </h3>
          <p className="font-body text-lg text-foreground/70">
            {playlist[currentTrack].artist}
          </p>

          {/* Progress bar */}
          <div className="mt-8 mb-6">
            <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full gradient-gold rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: isPlaying ? "100%" : "0%" }}
                transition={{ duration: 30, ease: "linear" }}
              />
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={handlePrevious}
              className="text-foreground/60 hover:text-gold transition-colors"
            >
              <SkipBack className="w-6 h-6" />
            </button>
            <button
              // onClick={() => setIsPlaying(!isPlaying)}
                onClick={() => {
                  if (!audioRef.current) return;

                  if (isPlaying) {
                    audioRef.current.pause();
                  } else {
                    audioRef.current.play();
                  }

                  setIsPlaying(!isPlaying);
                }}
              className="w-16 h-16 rounded-full gradient-gold flex items-center justify-center shadow-gold hover:scale-105 transition-transform"
            >
              {isPlaying ? (
                <Pause className="w-7 h-7 text-background" />
              ) : (
                <Play className="w-7 h-7 text-background ml-1" />
              )}
            </button>
            <button
              onClick={handleNext}
              className="text-foreground/60 hover:text-gold transition-colors"
            >
              <SkipForward className="w-6 h-6" />
            </button>
          </div>

          <p className="mt-4 text-xs text-muted-foreground font-body italic">
            🎧 Add your own music files to make it play real songs
          </p>
        </motion.div>

        {/* Playlist */}
        <div className="space-y-2">
          {playlist.map((track, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => {
                setCurrentTrack(i);
                setIsPlaying(true);
              }}
              className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all duration-300 text-left ${
                currentTrack === i
                  ? "bg-primary/20 border border-gold/30"
                  : "bg-card/40 border border-transparent hover:border-gold/20 hover:bg-card/60"
              }`}
            >
              <span className="text-xl">{track.emoji}</span>
              <div className="flex-1">
                <p className={`font-display text-lg ${currentTrack === i ? "text-gold" : "text-foreground"}`}>
                  {track.title}
                </p>
                <p className="font-body text-sm text-muted-foreground">{track.artist}</p>
              </div>
              {currentTrack === i && isPlaying && (
                <div className="flex gap-1 items-end h-4">
                  {[1, 2, 3].map((bar) => (
                    <motion.div
                      key={bar}
                      className="w-1 gradient-gold rounded-full"
                      animate={{ height: ["4px", "16px", "8px", "14px", "4px"] }}
                      transition={{ repeat: Infinity, duration: 1, delay: bar * 0.15 }}
                    />
                  ))}
                </div>
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MusicPlayer;

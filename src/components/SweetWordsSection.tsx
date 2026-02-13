import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const loveMessages = [
  {
    title: "My Heart",
    text: "You are the reason I believe in love. Every moment with you feels like a beautiful dream I never want to wake up from.",
    icon: "💕",
  },
  {
    title: "My Soul",
    text: "You complete me in ways words can never express. Your smile is my sunrise, and your laughter is the music of my heart.",
    icon: "✨",
  },
  {
    title: "My Everything",
    text: "In a world full of chaos, you are my peace. You are my best friend, my soulmate, and the greatest gift life has ever given me.",
    icon: "🌹",
  },
  {
    title: "My Forever",
    text: "I fall more in love with you every single day. Thank you for choosing me, for loving me, and for being the most amazing husband.",
    icon: "💫",
  },
];

const SweetWordsSection = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-wine/20" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Heart className="w-8 h-8 text-gold mx-auto mb-4" />
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gradient-gold mb-4">
            Words From My Heart
          </h2>
          <p className="text-muted-foreground text-lg font-body">
            Every word written with love, just for you
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {loveMessages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.7 }}
              className="bg-card/80 backdrop-blur-sm border border-gold/20 rounded-xl p-8 hover:border-gold/40 transition-all duration-500 hover:shadow-gold group"
            >
              <span className="text-3xl mb-4 block">{msg.icon}</span>
              <h3 className="font-display text-2xl font-semibold text-gold mb-3">
                {msg.title}
              </h3>
              <p className="font-body text-lg text-foreground/80 leading-relaxed italic">
                "{msg.text}"
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-center mt-16"
        >
          <p className="font-display text-2xl md:text-3xl text-rose-blush italic">
            "I loved you yesterday, I love you today, <br />and I'll love you for all of my tomorrows."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SweetWordsSection;

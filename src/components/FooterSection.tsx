import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="py-16 px-6 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-wine/20" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-2xl mx-auto"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="inline-block mb-6"
        >
          <Heart className="w-12 h-12 text-primary fill-primary" />
        </motion.div>

        <h2 className="font-display text-3xl md:text-4xl font-bold text-gradient-gold mb-4">
          Forever & Always
        </h2>
        <p className="font-body text-xl text-foreground/70 italic mb-8">
          You are my today and all of my tomorrows.
        </p>

        <div className="flex items-center justify-center gap-4">
          <span className="h-px w-20 gradient-gold" />
          <span className="text-gold font-display text-lg">With All My Love</span>
          <span className="h-px w-20 gradient-gold" />
        </div>

        <p className="mt-8 text-muted-foreground text-sm font-body">
          Made with ❤️ for the love of my life
        </p>
      </motion.div>
    </footer>
  );
};

export default FooterSection;

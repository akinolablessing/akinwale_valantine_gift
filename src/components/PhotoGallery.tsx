import { useState } from "react";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import image1 from "/src/assets/photo1.png"
import image2 from "/src/assets/photo2.png"
import image3 from "/src/assets/photo3.png"
import image4 from "/src/assets/photo4.png"
import image5 from "/src/assets/photo6.png"
import image6 from "/src/assets/photo7.png"

const placeholderPhotos = [
  { id: 1, src: image1, caption: "My Heart ❤️" },
  { id: 2, src: image2, caption: "My Supportive Man 🌅" },
  { id: 3, src: image3, caption: "Having Children with You Is Something I Will Never Regret 💃" },
  { id: 4, src: image4, caption: "I’m So Happy We Are Building a Family Together 💍" },
  { id: 5, src: image5, caption: "I Will Love You Till Eternity ☀️" },
  { id: 6, src: image6, caption: "Being with You Is the Greatest Joy of My Life 🌍" },
];

const PhotoGallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Camera className="w-8 h-8 text-gold mx-auto mb-4" />
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gradient-gold mb-4">
            Our Beautiful Moments
          </h2>
          <p className="text-muted-foreground text-lg font-body">
            Every photo tells our love story
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {placeholderPhotos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              onClick={() => setSelectedPhoto(photo.id)}
              className="relative group cursor-pointer overflow-hidden rounded-xl aspect-square border border-gold/20 hover:border-gold/50 transition-all duration-500"
            >
              {/* Placeholder with gradient */}
              <div className="w-full h-full bg-gradient-to-br from-wine to-accent flex items-center justify-center">
                {/*<div className="text-center p-4">*/}
                {/*  <span className="text-4xl mb-2 block">📷</span>*/}
                {/*  <p className="font-body text-sm text-foreground/60">*/}
                {/*    Add your photo*/}
                {/*  </p>*/}
                {/*</div>*/}

                <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="font-body text-lg text-gold">{photo.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-8 text-muted-foreground font-body text-sm italic"
        >
        </motion.p>
      </div>

      {/* Lightbox */}
      {selectedPhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-background/90 flex items-center justify-center p-6"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="max-w-2xl w-full bg-card border border-gold/30 rounded-2xl p-8 text-center">
            <span className="text-6xl block mb-4">📷</span>
            <p className="font-display text-2xl text-gold mb-2">
              {placeholderPhotos.find(p => p.id === selectedPhoto)?.caption}
            </p>
            {/*<p className="text-muted-foreground font-body">*/}
            {/*  Add your special photo here*/}
            {/*</p>*/}
            <img
                src={placeholderPhotos.find(p => p.id === selectedPhoto)?.src}
                alt={placeholderPhotos.find(p => p.id === selectedPhoto)?.caption}
                className="w-full h-full object-cover rounded-xl"
            />
            <button
              className="mt-6 text-sm text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setSelectedPhoto(null)}
            >
              Close
            </button>
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default PhotoGallery;

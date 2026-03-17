const photos = [
  ...Array.from({ length: 9 }, (_, i) => `/photos/noah-${i + 1}.jpg`),
  ...Array.from({ length: 8 }, (_, i) => `/photos/noah-${i + 12}.jpg`),
  "/photos/Noah-20.jpeg",
  "/photos/Noah-21.jpeg",
  "/photos/Noah-22.jpeg",
  "/photos/Noah-23.jpeg",
];

const PhotoMarquee = () => (
  <div className="overflow-hidden py-6 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5">
    <div className="flex animate-marquee gap-4" style={{ width: "max-content" }}>
      {[...photos, ...photos].map((src, i) => (
        <div
          key={i}
          className="flex-shrink-0 w-48 h-48 md:w-64 md:h-64 rounded-lg overflow-hidden"
        >
          <img
            src={src}
            alt={`Noah ${(i % photos.length) + 1}`}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  </div>
);

export default PhotoMarquee;

const tones = [
  "from-indigo-500 to-purple-500",
  "from-fuchsia-500 to-indigo-500",
  "from-sky-500 to-indigo-600",
  "from-violet-500 to-pink-500",
  "from-emerald-500 to-sky-500",
  "from-orange-400 to-pink-500",
];

const ImagePlaceholder = ({
  icon: Icon,
  tone = 0,
  image,
  className = "h-56",
}) => {
  return (
    <div
      className={`relative grid place-items-center overflow-hidden bg-gradient-to-br ${tones[tone % tones.length]} ${className}`}
    >
      {image ? (
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover transition-transform duration-700 ease-out"
        />
      ) : (
        <>
          <span className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/15" />
          <span className="absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-white/10" />
          {Icon && <Icon className="relative text-white/90" size={48} />}
        </>
      )}
    </div>
  );
};

export default ImagePlaceholder;

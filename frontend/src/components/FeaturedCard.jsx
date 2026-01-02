const FeatureCard = ({ icon, title, description, gradient }) => {
  return (
    <div
      className="
        relative rounded-3xl p-10
        backdrop-blur-xl bg-white/60
        border border-white/40
        shadow-[0_20px_40px_rgba(0,0,0,0.08)]
        hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(0,0,0,0.12)]
        transition-all duration-300
        overflow-hidden
      "
    >
      {/* top gradient line */}
      <div className={`absolute top-0 left-0 w-full h-2 ${gradient}`} />

      <div className="text-5xl mb-6">{icon}</div>

      <h3 className="text-2xl font-bold mb-4 text-gray-900">
        {title}
      </h3>

      <p className="text-gray-700 text-lg leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;


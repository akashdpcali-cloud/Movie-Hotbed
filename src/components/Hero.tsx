import React from 'react';

interface HeroProps {
  title: string;
  subtitle: string;
  backgroundImage?: string;
}

export const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  backgroundImage,
}) => {
  return (
    <div
      className="relative h-96 bg-cover bg-center rounded-xl overflow-hidden mb-12"
      style={{
        backgroundImage: backgroundImage
          ? `linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.7)), url(${backgroundImage})`
          : 'linear-gradient(135deg, #9333ea 0%, #ec4899 100%)',
      }}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 gradient-text drop-shadow-lg">
          {title}
        </h1>
        <p className="text-xl text-gray-200 max-w-2xl">{subtitle}</p>
      </div>
    </div>
  );
};

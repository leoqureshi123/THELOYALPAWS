interface PortfolioCardProps {
  image: string;
  title: string;
  category: string;
}

export const PortfolioCard = ({ image, title, category }: PortfolioCardProps) => {
  return (
    <div className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-card">
      <img
        src={image}
        alt={title}
        className="w-full h-80 object-contain transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <p className="text-primary text-sm font-medium mb-1">{category}</p>
        <h4 className="text-background text-xl font-display font-semibold">{title}</h4>
      </div>
    </div>
  );
};

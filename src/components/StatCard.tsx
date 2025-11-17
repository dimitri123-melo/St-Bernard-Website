interface StatCardProps {
  value: string;
  label: string;
}

const StatCard = ({ value, label }: StatCardProps) => {
  return (
    <div
      className="
        group 
        text-center 
        p-6 
        rounded-2xl 
        bg-background 
        border 
        border-primary/10 
        shadow-sm 
        transition-all 
        duration-300 
        hover:shadow-xl 
        hover:border-primary/30
        hover:-translate-y-1
      "
    >
      {/* Value */}
      <div
        className="
          mb-2 
          text-4xl 
          font-extrabold 
          text-primary
          lg:text-5xl
          transition-all 
          duration-300 
          group-hover:text-primary/90
          group-hover:scale-105
        "
      >
        {value}
      </div>

      {/* Label */}
      <div
        className="
          text-sm 
          text-muted-foreground 
          lg:text-base
          transition-colors 
          duration-300
          group-hover:text-foreground
        "
      >
        {label}
      </div>
    </div>
  );
};

export default StatCard;

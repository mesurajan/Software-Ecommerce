import React from "react";
import { cn } from "../../lib/utils"; // use your utils or a classNames function

const CategoryShowcase = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <section className="bg-background py-4">
      <div className="site-shell">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-display font-bold text-foreground md:text-3xl">Shop by Category</h2>
            <p className="mt-1 text-sm text-muted-foreground md:text-base">Browse our living, dining, bedroom, and storage collections</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category._id;

            return (
              <button
                key={category._id}
                onClick={() => onSelectCategory(category._id)}
                className={cn(
                  "group relative min-h-[172px] rounded-[26px] border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_35px_rgba(58,39,19,0.08)] animate-fade-in",
                  isSelected
                    ? "border-[#c9b08b] bg-[linear-gradient(180deg,#fffdf9_0%,#f1e6d8_100%)] shadow-[0_18px_40px_rgba(70,48,28,0.08)]"
                    : "border-border/60 bg-card/90 hover:border-[#c9b08b]"
                )}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className={cn(
                  "mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300",
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-[#7b664f] group-hover:bg-primary/10 group-hover:text-primary"
                )}>
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className={cn(
                  "mb-1 text-center font-semibold transition-colors",
                  isSelected ? "text-primary" : "text-foreground"
                )}>
                  {category.name}
                </h3>

                <p className="text-center text-sm text-muted-foreground">{category.count} items</p>

                {isSelected && <div className="absolute right-4 top-4 h-3 w-3 rounded-full bg-[#8a633d] animate-scale-in" />}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;

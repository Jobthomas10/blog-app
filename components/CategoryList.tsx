import { Category } from "@/types";
import { cn } from "@/lib/utils"; // Wait! We should verify if cn exists, we can write a simple helper or create lib/utils.ts

interface CategoryListProps {
  categories: Category[];
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
}

export default function CategoryList({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryListProps) {
  return (
    <div className="w-full" id="categories">
      {/* Category Pills Container with Horizontal Scroll on Mobile */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 pt-1 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={cn(
                "inline-flex items-center justify-center whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer border border-border/80 focus:outline-none focus:ring-2 focus:ring-primary/20 select-none",
                isActive
                  ? "bg-primary text-primary-foreground border-primary shadow-sm hover:bg-primary/95 scale-[1.02]"
                  : "bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}

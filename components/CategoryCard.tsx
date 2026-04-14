import Link from 'next/link';
import Image from 'next/image';
import { CategoryType } from '@/lib/types';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  category: CategoryType;
}

const CategoryCard = ({ category }: CategoryCardProps) => {
  return (
    <Link href={`/category/${category.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl bg-dark-900 aspect-[4/5] md:aspect-square">
        {/* Background Image */}
        <Image
          src={category.image || '/images/placeholder-category.jpg'}
          alt={category.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
        
        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <div className="transform transition-transform duration-300 group-hover:translate-y-[-8px]">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white uppercase tracking-wider mb-2">
              {category.name}
            </h3>
            {category.description && (
              <p className="text-dark-300 text-sm mb-4 line-clamp-2">
                {category.description}
              </p>
            )}
            <div className="flex items-center text-white text-sm font-medium">
              <span className="uppercase tracking-wide">Ver productos</span>
              <ArrowRight className="w-4 h-4 ml-2 transform transition-transform duration-300 group-hover:translate-x-2" />
            </div>
          </div>
        </div>

        {/* Hover Border Effect */}
        <div className="absolute inset-0 border-2 border-white/0 rounded-2xl transition-all duration-300 group-hover:border-white/20" />
      </div>
    </Link>
  );
};

export default CategoryCard;

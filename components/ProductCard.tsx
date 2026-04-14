'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ProductType, formatPrice } from '@/lib/types';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { useState } from 'react';

interface ProductCardProps {
  product: ProductType;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setCurrentImageIndex(0);
      }}
    >
      <Link href={`/product/${product._id}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-dark-900">
          <Image
            src={product.images[currentImageIndex] || '/images/placeholder-product.jpg'}
            alt={product.name}
            fill
            className="object-cover transition-all duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {!product.inStock && (
              <span className="px-3 py-1 bg-dark-900/90 text-white text-xs font-medium rounded-full">
                Agotado
              </span>
            )}
            {hasDiscount && (
              <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                -{discountPercentage}%
              </span>
            )}
            {product.isFeatured && (
              <span className="px-3 py-1 bg-white text-dark-900 text-xs font-bold rounded-full uppercase">
                Nuevo
              </span>
            )}
          </div>

          {/* Quick Actions - Desktop */}
          <div
            className={`absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300 ${
              isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
            }`}
          >
            <button className="w-10 h-10 bg-dark-900/90 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white hover:text-dark-900 transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 bg-dark-900/90 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white hover:text-dark-900 transition-colors">
              <Eye className="w-5 h-5" />
            </button>
          </div>

          {/* Image Dots - Multiple Images */}
          {product.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {product.images.slice(0, 4).map((_, index) => (
                <button
                  key={index}
                  onMouseEnter={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    currentImageIndex === index
                      ? 'bg-white w-4'
                      : 'bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Hover Overlay with CTA */}
          <div
            className={`absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-dark-950 via-dark-950/80 to-transparent transition-all duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <button className="w-full py-3 bg-white text-dark-900 font-bold text-sm uppercase tracking-wide rounded-lg hover:bg-dark-100 transition-colors flex items-center justify-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              Ver Producto
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="mt-4 space-y-2">
          {/* Category */}
          {typeof product.category === 'object' && product.category?.name && (
            <p className="text-dark-500 text-xs uppercase tracking-wider">
              {product.category.name}
            </p>
          )}

          {/* Name */}
          <h3 className="text-white font-medium text-base group-hover:text-dark-200 transition-colors line-clamp-2">
            {product.name}
          </h3>

          {/* Sizes */}
          {product.sizes.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {product.sizes.slice(0, 5).map((size) => (
                <span
                  key={size}
                  className="text-dark-500 text-xs border border-dark-700 px-2 py-0.5 rounded"
                >
                  {size}
                </span>
              ))}
              {product.sizes.length > 5 && (
                <span className="text-dark-500 text-xs">+{product.sizes.length - 5}</span>
              )}
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-white font-bold text-lg">
              {formatPrice(product.price)}
            </span>
            {hasDiscount && (
              <span className="text-dark-500 text-sm line-through">
                {formatPrice(product.originalPrice!)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;

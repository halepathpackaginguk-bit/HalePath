import Link from 'next/link';
import Image from 'next/image';
import {
  PRICE_PER_UNIT_LABEL,
  PRICE_PER_UNIT_ORIGINAL_AMOUNT,
} from '@/lib/pricing';
import { getProductPath } from '@/lib/product-url';

export default function ProductCard({ product }: { product: any }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
      <Link href={getProductPath(product.slug)} className="block flex-grow">
        {product.image?.sourceUrl ? (
          <div className="aspect-square relative">
            <Image
              src={product.image.sourceUrl}
              alt={product.name}
              fill
              sizes="(max-width: 600px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="aspect-square bg-gray-200 flex items-center justify-center">
            <span className="text-gray-500">No image</span>
          </div>
        )}
        <div className="p-4 flex-grow flex flex-col">
          <h3 className="font-semibold text-lg mb-2 flex-grow">{product.name}</h3>
          <p className="font-medium">
            <span className="line-through text-gray-400 mr-2">
              {PRICE_PER_UNIT_ORIGINAL_AMOUNT}
            </span>
            <span className="text-blue-600">{PRICE_PER_UNIT_LABEL}</span>
          </p>
        </div>
      </Link>
    </div>
  );
}
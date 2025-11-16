/**
 * File: ProductCard.tsx
 * Description: Reusable product card component for marketplace
 * 🔹 Notes: Add to cart functionality to be connected with backend
 */

import { ShoppingCart, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Product } from "@/types";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  // 🔹 ID: ADD_TO_CART_HANDLER - Connect to POST /api/cart/add endpoint
  const handleAddToCart = () => {
    // TODO: Backend integration - send product to cart
    toast.success(`${product.name} added to cart!`, {
      description: `From ${product.vendorName}`
    });
    console.log("Add to cart:", product.id);
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Product Image */}
      <div className="relative h-48 bg-muted overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        {/* Category Badge */}
        <div className="absolute top-3 right-3 bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
          {product.category}
        </div>
      </div>

      <CardContent className="p-4">
        {/* Product Name */}
        <h3 className="font-semibold text-lg mb-1 line-clamp-1">{product.name}</h3>
        
        {/* Vendor Info */}
        <p className="text-sm text-muted-foreground mb-2">by {product.vendorName}</p>
        
        {/* Location */}
        {product.location && (
          <div className="flex items-center text-sm text-muted-foreground mb-3">
            <MapPin className="h-3 w-3 mr-1" />
            <span>{product.location}</span>
          </div>
        )}

        {/* Description */}
        {product.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {product.description}
          </p>
        )}

        {/* Price */}
        <div className="flex items-baseline space-x-1">
          <span className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</span>
          <span className="text-sm text-muted-foreground">/unit</span>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button onClick={handleAddToCart} className="w-full">
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;

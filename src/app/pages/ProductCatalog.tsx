import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Heart, ShoppingCart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useWigContext } from '../context/WigContext';
import { toast } from 'sonner';

export const ProductCatalog: React.FC = () => {
  const { products, addToCart, wishlist, addToWishlist, removeFromWishlist } = useWigContext();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Wigs' },
    { id: 'lace', label: 'Lace Wigs' },
    { id: 'closure', label: 'Closure Wigs' },
    { id: 'frontal', label: 'Frontal Wigs' },
    { id: 'ready-to-wear', label: 'Ready to Wear' },
  ];

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter(p => p.category === selectedCategory);

  const handleAddToCart = (product: any) => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const handleWishlistToggle = (productId: string) => {
    if (wishlist.includes(productId)) {
      removeFromWishlist(productId);
      toast.info('Removed from wishlist');
    } else {
      addToWishlist(productId);
      toast.success('Added to wishlist!');
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">Shop Our Wigs</h1>
          <p className="text-gray-600 text-lg">
            Browse our collection of premium quality wigs
          </p>
        </motion.div>

        {/* Category Tabs */}
        <Tabs defaultValue="all" className="mb-8">
          <TabsList className="grid w-full md:w-auto grid-cols-2 md:flex md:justify-center mb-8">
            {categories.map(category => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className="data-[state=active]:bg-rose-600 data-[state=active]:text-white"
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="group relative hover:shadow-xl transition-all duration-300">
                <Link to={`/product/${product.id}`}>
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    {product.newArrival && (
                      <span className="absolute top-4 left-4 bg-rose-600 text-white px-3 py-1 rounded-full text-sm z-10">
                        New
                      </span>
                    )}
                    {product.stock < 5 && (
                      <span className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm z-10">
                        Only {product.stock} left
                      </span>
                    )}
                  </div>
                </Link>

                <CardContent className="p-4">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-semibold mb-2 line-clamp-2 hover:text-rose-600 transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex justify-between items-center mb-3">
                    <div className="text-sm text-gray-600">
                      <p>{product.length}</p>
                      <p>{product.texture}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-rose-600 font-bold text-lg">
                        ₦{product.price.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-500">{product.density} density</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      className="flex-1 bg-rose-600 hover:bg-rose-700"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleWishlistToggle(product.id)}
                      className={wishlist.includes(product.id) ? 'text-rose-600' : ''}
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          wishlist.includes(product.id) ? 'fill-current' : ''
                        }`}
                      />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

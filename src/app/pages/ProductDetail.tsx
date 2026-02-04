import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Heart, ShoppingCart, MessageCircle, Truck, Shield, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useWigContext } from '../context/WigContext';
import { toast } from 'sonner';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart, wishlist, addToWishlist, removeFromWishlist } = useWigContext();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Product not found</h1>
        <Link to="/catalog">
          <Button>Back to Shop</Button>
        </Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast.success(`${quantity} ${product.name}(s) added to cart!`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart');
  };

  const handleWishlistToggle = () => {
    if (wishlist.includes(product.id)) {
      removeFromWishlist(product.id);
      toast.info('Removed from wishlist');
    } else {
      addToWishlist(product.id);
      toast.success('Added to wishlist!');
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-gray-600">
          <Link to="/" className="hover:text-rose-600">Home</Link>
          {' / '}
          <Link to="/catalog" className="hover:text-rose-600">Shop</Link>
          {' / '}
          <span className="text-gray-900">{product.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="mb-4 rounded-xl overflow-hidden">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="flex gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index ? 'border-rose-600' : 'border-gray-200'
                  }`}
                >
                  <img src={image} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <span className="text-gray-600">(24 reviews)</span>
            </div>

            <p className="text-3xl font-bold text-rose-600 mb-6">
              ₦{product.price.toLocaleString()}
            </p>

            <div className="space-y-4 mb-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600 text-sm">Length</p>
                  <p className="font-semibold">{product.length}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Texture</p>
                  <p className="font-semibold">{product.texture}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Color</p>
                  <p className="font-semibold">{product.color}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Density</p>
                  <p className="font-semibold">{product.density}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-gray-600">Availability:</span>
                <span className={product.stock > 0 ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
                  {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                </span>
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <label className="block text-gray-700 mb-2">Quantity</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-6 py-2 border-x">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-4 py-2 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-6">
              <Button
                size="lg"
                className="flex-1 bg-rose-600 hover:bg-rose-700"
                onClick={handleBuyNow}
                disabled={product.stock === 0}
              >
                Buy Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleWishlistToggle}
              >
                <Heart className={`h-5 w-5 ${wishlist.includes(product.id) ? 'fill-current text-rose-600' : ''}`} />
              </Button>
            </div>

            {/* WhatsApp Button */}
            <a
              href={`https://wa.me/2348001234567?text=Hi, I'm interested in ${product.name}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="lg" className="w-full mb-6">
                <MessageCircle className="h-5 w-5 mr-2" />
                Ask About This Wig on WhatsApp
              </Button>
            </a>

            {/* Features */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Truck className="h-5 w-5 text-rose-600" />
                <span>Free delivery for orders above ₦50,000</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Shield className="h-5 w-5 text-rose-600" />
                <span>100% Authentic Virgin Hair</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Product Details Tabs */}
        <Card className="mb-12">
          <Tabs defaultValue="description">
            <TabsList className="w-full justify-start border-b rounded-none">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="care">Care Instructions</TabsTrigger>
              <TabsTrigger value="delivery">Delivery Info</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="p-6">
              <p className="text-gray-700">{product.description}</p>
              <p className="mt-4 text-gray-700">
                This premium quality wig is made from 100% virgin human hair, ensuring a natural look and feel.
                Perfect for everyday wear or special occasions.
              </p>
            </TabsContent>
            <TabsContent value="care" className="p-6">
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Wash with sulfate-free shampoo and conditioner</li>
                <li>Use warm water, never hot</li>
                <li>Air dry on a wig stand when possible</li>
                <li>Use heat protectant before styling</li>
                <li>Store on a wig stand or mannequin head</li>
                <li>Detangle gently from ends to roots</li>
              </ul>
            </TabsContent>
            <TabsContent value="delivery" className="p-6">
              <div className="space-y-4 text-gray-700">
                <p><strong>Delivery Options:</strong></p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Standard Delivery: 3-5 business days (₦2,500)</li>
                  <li>Express Delivery: 24-48 hours (₦5,000)</li>
                  <li>Free delivery on orders above ₦50,000</li>
                  <li>Pickup available at our store</li>
                </ul>
                <p className="mt-4"><strong>Returns & Exchanges:</strong></p>
                <p>We accept returns within 7 days of purchase if the product is unused and in original packaging.</p>
              </div>
            </TabsContent>
          </Tabs>
        </Card>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(relatedProduct => (
                <Link key={relatedProduct.id} to={`/product/${relatedProduct.id}`}>
                  <Card className="hover:shadow-lg transition-shadow">
                    <img
                      src={relatedProduct.images[0]}
                      alt={relatedProduct.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2 line-clamp-1">{relatedProduct.name}</h3>
                      <p className="text-rose-600 font-bold">₦{relatedProduct.price.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

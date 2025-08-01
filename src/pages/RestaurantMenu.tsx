import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Clock, Plus, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { toast } from '@/hooks/use-toast';
import restaurantsData from '@/data/restaurants.json';

const RestaurantMenu = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem, openCart } = useCart();
  const [addingItems, setAddingItems] = useState<Set<string>>(new Set());

  const restaurant = restaurantsData.restaurants.find(r => r.id === id);

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Restaurant not found</h1>
          <Button onClick={() => navigate('/restaurants')}>
            Back to Restaurants
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = async (item: any) => {
    setAddingItems(prev => new Set([...prev, item.id]));
    
    // Simulate brief loading
    await new Promise(resolve => setTimeout(resolve, 300));
    
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      restaurantId: restaurant.id,
    });

    toast({
      title: "Added to cart!",
      description: `${item.name} has been added to your cart.`,
    });

    setAddingItems(prev => {
      const newSet = new Set(prev);
      newSet.delete(item.id);
      return newSet;
    });
  };

  const menuCategories = restaurant.menu.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, any[]>);

  return (
    <div className="min-h-screen">
      {/* Restaurant Header */}
      <div className="relative h-80 overflow-hidden">
        <img 
          src={restaurant.image} 
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="absolute top-6 left-6">
          <Button 
            variant="outline" 
            size="icon"
            onClick={() => navigate(-1)}
            className="bg-white/90 hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="text-4xl font-bold mb-2">{restaurant.name}</h1>
          <p className="text-lg opacity-90 capitalize mb-4">
            {restaurant.cuisine.join(', ')}
          </p>
          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center">
              <Star className="h-4 w-4 text-yellow-400 mr-1" />
              <span className="font-medium">{restaurant.rating}</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              <span>{restaurant.deliveryTime}</span>
            </div>
            <span className="font-medium">{restaurant.priceRange}</span>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">Menu</h2>
          
          {Object.entries(menuCategories).map(([category, items]) => (
            <div key={category} className="mb-12">
              <h3 className="text-xl font-semibold text-foreground mb-6 capitalize">
                {category}
              </h3>
              
              <div className="grid gap-6">
                {items.map((item) => (
                  <div key={item.id} className="food-card">
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-32 h-32 flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-cover rounded-lg md:rounded-r-none md:rounded-l-lg"
                        />
                      </div>
                      
                      <div className="flex-1 p-6 flex flex-col justify-between">
                        <div>
                          <h4 className="text-lg font-semibold text-card-foreground mb-2">
                            {item.name}
                          </h4>
                          <p className="text-muted-foreground mb-4">
                            {item.description}
                          </p>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-xl font-bold text-primary">
                            ₹{item.price}
                          </span>
                          
                          <Button
                            onClick={() => handleAddToCart(item)}
                            disabled={addingItems.has(item.id)}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground"
                          >
                            {addingItems.has(item.id) ? (
                              <div className="flex items-center">
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                                Adding...
                              </div>
                            ) : (
                              <>
                                <Plus className="h-4 w-4 mr-2" />
                                Add
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantMenu;
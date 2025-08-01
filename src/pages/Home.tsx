import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Star, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import restaurantsData from '@/data/restaurants.json';
import heroImage from '@/assets/hero-food.jpg';
import pizzaImage from '@/assets/pizza-cuisine.jpg';
import burgerImage from '@/assets/burger-cuisine.jpg';
import indianImage from '@/assets/indian-cuisine.jpg';
import chineseImage from '@/assets/chinese-cuisine.jpg';

const cuisineImages = {
  'pizza-cuisine.jpg': pizzaImage,
  'burger-cuisine.jpg': burgerImage,
  'indian-cuisine.jpg': indianImage,
  'chinese-cuisine.jpg': chineseImage,
};

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const featuredRestaurants = restaurantsData.restaurants.filter(restaurant => restaurant.featured);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40" />
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 fade-in">
            Your next meal is just a
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-glow">
              click away
            </span>
          </h1>
          <p className="text-xl text-white/90 mb-8 slide-up">
            Discover amazing food from local restaurants and get it delivered fast
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-8 scale-in">
            <Input
              type="text"
              placeholder="Search for restaurants or cuisines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input pr-12"
            />
            <Button size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary/90">
              <Search className="h-5 w-5" />
            </Button>
          </div>
          
          <Button size="lg" className="btn-hero">
            <Link to="/restaurants" className="flex items-center">
              Explore Restaurants
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Cuisine Categories */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Browse by Cuisine</h2>
            <p className="text-muted-foreground text-lg">What are you craving today?</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {restaurantsData.cuisines.map((cuisine) => (
              <Link 
                key={cuisine.id} 
                to={`/restaurants?cuisine=${cuisine.id}`}
                className="cuisine-card group"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden group-hover:scale-110 transition-transform duration-300">
                  <img 
                    src={cuisineImages[cuisine.image as keyof typeof cuisineImages]} 
                    alt={cuisine.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
                  {cuisine.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Featured Restaurants</h2>
              <p className="text-muted-foreground text-lg">Top-rated places you'll love</p>
            </div>
            <Link to="/restaurants">
              <Button variant="outline" className="hidden md:flex">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRestaurants.map((restaurant) => (
              <Link 
                key={restaurant.id} 
                to={`/restaurant/${restaurant.id}`}
                className="restaurant-card group"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={restaurant.image} 
                    alt={restaurant.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors">
                      {restaurant.name}
                    </h3>
                    <span className="text-sm text-muted-foreground">{restaurant.priceRange}</span>
                  </div>
                  <p className="text-muted-foreground mb-3 capitalize">
                    {restaurant.cuisine.join(', ')}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span className="font-medium">{restaurant.rating}</span>
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>{restaurant.deliveryTime}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
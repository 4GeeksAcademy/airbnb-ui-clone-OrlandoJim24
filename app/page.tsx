"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import CategoryFilter from "@/components/CategoryFilter";
import ListingsGrid from "@/components/ListingsGrid";
import { mockListings, mockCategories } from "@/data/listings";
import { Listing, Category } from "@/types";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [listings, setListings] = useState<Listing[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setListings(mockListings);
      setCategories(mockCategories);
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const filteredListings = listings.filter((listing) => {
    const matchesSearch =
      searchQuery === "" ||
      listing.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === "all" || listing.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-white min-h-screen">
      <Navbar searchValue={searchQuery} onSearchChange={setSearchQuery} />
      <div className="pt-32">
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <ListingsGrid listings={filteredListings} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default Home;

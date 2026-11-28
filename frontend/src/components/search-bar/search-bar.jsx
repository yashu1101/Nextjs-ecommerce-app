"use client";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    router.push(`/products?search=${query.toLowerCase().trim()}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };
  return (
    <Field orientation="horizontal">
      <Input
        type="search"
        placeholder="Search..."
        className="bg-white p-2.5"
        onChange={(e) => {
          setQuery(e.target.value);
        }}
        onKeyDown={handleKeyDown}
      />
      <Button
        className="bg-white p-2.5  hover:bg-white/90"
        onClick={handleSearch}>
        <Search stroke="black"></Search>
      </Button>
    </Field>
  );
}

import Carousel from "@/components/carousel/carousel";
import CategoryBar from "@/components/category-bar/category-bar";
import Navbar from "@/components/navbar/navbar";
import ProductSlider from "@/components/product-slider/product-slider";


export default function Home() {
  return (
    <div className="bg-background text-2xl">
      <div className="fixed left-0 right-0 top-0 z-10">

        <Navbar />

      </div>

      <div className="pt-20">
        <CategoryBar></CategoryBar>
        <Carousel></Carousel>

        <ProductSlider title={'New Arrivals'} sortBy="new" ></ProductSlider>
        <ProductSlider title={'Fashion'} category="fashion"></ProductSlider>
        <ProductSlider title={'Best Smartphones'} category="smartphone" actionLabel="View Smartphones"></ProductSlider>

      </div>
    </div>
  );
}

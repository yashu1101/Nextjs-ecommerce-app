import Image from "next/image";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background text-2xl">
        <Image 
         width={500}
         height={500}
         src="/not-found.svg"
         alt="404 Not Found"
         className="w-70 h-70 sm:w-100 sm:h-100 mb-4"
         />
     
      <p className="text-[16px] sm:text-2xl px-5 text-muted mb-5">
        The page you are looking for does not exist.
      </p>
      <a href="/" className="text-primary text-[1rem] sm:text-2xl font-semibold hover:underline">
        Go back to Home
      </a>
    </div>
  );
}

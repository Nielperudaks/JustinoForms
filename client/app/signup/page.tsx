import Image from "next/image";
import Signup from "@/components/signup";

export default function Page() {
  return (
    <div className="min-h-screen w-full relative">
      <Image src="/justino-image-bg.jpg" alt="background" fill className="object-cover" />
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-white/60 backdrop-blur-sm" />
      </div>
      <Signup />
    </div>
  );
}

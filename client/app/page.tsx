import Image from "next/image";
import Login from "@/components/login";

export default function Page() {
return (
   <div className="min-h-screen w-full rekative">
    <Image src="/justino-image-bg.jpg" alt="background" fill className="object-cover" />
     <div className="absolute inset-0 ">
        <div className="absolute inset-0 bg-white/60 backdrop-blur-sm" />
     </div>
     <Login />
   </div>
);
}
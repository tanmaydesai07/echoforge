"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { toast, Toaster } from "sonner";
export default function Home() {
  return (
    <Button variant={"default"} size="lg" onClick={()=>toast.success("Success message!")}>
      Click me
    </Button>
  );
}

import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  HoverSlider,
  HoverSliderImage,
  HoverSliderImageWrap,
  TextStaggerHover
} from "@/src/components/ui/animated-slideshow";

const SLIDES = [
  {
    id: "slide-1",
    title: "Hot Bread Time",
    imageUrl: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2486&auto=format&fit=crop"
  },
  {
    id: "slide-2",
    title: "Oeuf Atlantique",
    imageUrl: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=2486&auto=format&fit=crop"
  },
  {
    id: "slide-3",
    title: "Croissants & Crêpes",
    imageUrl: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=2486&auto=format&fit=crop"
  },
  {
    id: "slide-4",
    title: "Tour du Monde",
    imageUrl: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?q=80&w=2486&auto=format&fit=crop"
  },
  {
    id: "slide-5",
    title: "Smoothies & Détox",
    imageUrl: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=2486&auto=format&fit=crop"
  }
];

export default function MenuHighlights() {
  return (
    <section id="menu" className="py-24 bg-surface relative">
      <HoverSlider className="min-h-[80vh] place-content-center p-6 md:px-12 bg-surface text-slate-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-12 text-4xl md:text-5xl font-bold leading-tight">
            Plongez dans <br />
            notre <span className="text-gradient-primary">Art Culinaire</span>
          </h2>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24">
            <div className="flex flex-col space-y-4 md:space-y-6 w-full lg:w-1/2">
              {SLIDES.map((slide, index) => (
                <TextStaggerHover
                  key={slide.title}
                  index={index}
                  className="cursor-pointer text-2xl md:text-3xl font-bold uppercase tracking-tighter hover:text-primary transition-colors"
                  text={slide.title}
                />
              ))}
            </div>
            <HoverSliderImageWrap className="w-full lg:w-2/5 max-w-md aspect-[4/3] rounded-3xl shadow-2xl mx-auto lg:mx-0">
              {SLIDES.map((slide, index) => (
                <div key={slide.id} className="w-full h-full">
                  <HoverSliderImage
                    index={index}
                    imageUrl={slide.imageUrl}
                    src={slide.imageUrl}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </HoverSliderImageWrap>
          </div>
        </div>
      </HoverSlider>
    </section>
  );
}

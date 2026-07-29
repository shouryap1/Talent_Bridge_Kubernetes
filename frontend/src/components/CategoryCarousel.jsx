import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { Button } from './ui/button';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchedQuery } from '@/redux/jobSlice';

const category = [
    "Frontend Developer",
    "Backend Developer",
    "Data Science",
    "Graphic Designer",
    "FullStack Developer"
]

const CategoryCarousel = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const searchJobHandler = (query) => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <section className="max-w-7xl mx-auto px-4 py-10">
            <Carousel className="w-full">
                <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-medium uppercase tracking-wider text-accent-foreground">Popular categories</span>
                    <div className="flex gap-2">
                        <CarouselPrevious className="static h-8 w-8 translate-x-0 translate-y-0" />
                        <CarouselNext className="static h-8 w-8 translate-x-0 translate-y-0" />
                    </div>
                </div>
                <CarouselContent>
                    {
                        category.map((cat, index) => (
                            <CarouselItem key={index} className="basis-auto pl-3 first:pl-0">
                                <Button onClick={()=>searchJobHandler(cat)} variant="outline" className="rounded-full whitespace-nowrap">{cat}</Button>
                            </CarouselItem>
                        ))
                    }
                </CarouselContent>
            </Carousel>
        </section>
    )
}

export default CategoryCarousel
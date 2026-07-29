import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search } from 'lucide-react'
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';
import heroPhoto from '@/assets/hero-photo.webp';

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <section className='max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-10 items-center py-16'>
            <div className='md:col-span-7'>
                <h1 className='font-sans font-bold tracking-tight text-5xl md:text-6xl leading-[1.05] -ml-0.5'>
                    <span className='block'>Search, apply,</span>
                    <span className='block'>get hired.</span>
                </h1>
                <p className='mt-6 text-base leading-7 text-muted-foreground max-w-[58ch]'>
                    Twelve thousand open roles from companies that are actually hiring. No stock photos, no dead listings — filter by what matters and apply in minutes.
                </p>
                <div className='flex mt-8 max-w-xl shadow-sm border border-input rounded-full items-center pl-5 gap-4'>
                    <input
                        type="text"
                        placeholder='Job title, skill, or company'
                        aria-label='Search jobs'
                        onChange={(e) => setQuery(e.target.value)}
                        className='outline-none border-none w-full bg-transparent py-3'
                    />
                    <Button onClick={searchJobHandler} className="rounded-r-full" aria-label="Search">
                        <Search className='h-5 w-5' />
                    </Button>
                </div>
            </div>
            <figure className='md:col-span-5 m-0 order-first md:order-last'>
                <img
                    src={heroPhoto}
                    alt="New hire smiling while holding an offer letter"
                    className='w-full aspect-[4/5] object-cover rounded-lg grayscale'
                />
            </figure>
        </section>
    )
}

export default HeroSection
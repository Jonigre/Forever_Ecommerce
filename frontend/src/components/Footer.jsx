import React from "react";
import {assets} from "../assets/assets.js";

const Footer = () => {
    return (
        <div>
            <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
                <div>
                    <img src={assets.logo} className='mb-5 w-32' alt=""/>
                    <p className='w-full md:w-2/3 text-gray-600'>
                        Your style, your story. Discover timeless fashion, trend-led pieces, and everyday essentials designed to make you look and feel your best. Shop quality, comfort, and confidence—all in one place.
                    </p>
                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>COMPANY</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Delivery</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>+0736687339</li>
                        <li>contact@forever.com.uk</li>
                    </ul>
                </div>
            </div>

            <div>
                <hr/>
                <p className='py-5 text-sm text-center'>Copyright 2025@ forever.com - All Right Reserved!</p>
            </div>
        </div>
    )
}

export default Footer;
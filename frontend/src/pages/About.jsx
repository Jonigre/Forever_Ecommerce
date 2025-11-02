import React from 'react';
import Title from "../components/Title.jsx";
import {assets} from "../assets/assets.js";
import NewsletterBox from "../components/NewsletterBox.jsx";

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'}/>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
          <img className='w-full md:max-w-[450px]' src={assets.about_img} alt=""/>

          <div className = 'flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
            <p>At Forever, we believe fashion is more than clothing — it’s a way to express who you are. Our store was created with the vision of bringing timeless style and modern trends together, offering pieces that make you feel confident, comfortable, and effortlessly stylish. From everyday essentials to statement looks, our collections are carefully curated to suit every occasion and personality.</p>
            <p>We are passionate about quality, affordability, and individuality. At Forever, we aim to make fashion accessible to everyone, while ensuring each item reflects the latest styles and enduring classics. Whether you’re refreshing your wardrobe or looking for that perfect outfit, Forever is here to help you embrace your style and tell your story through fashion.</p>
            <b className='text-gray-800'>Our Mission</b>
            <p>At Forever, our mission is to create timeless yet trend-led fashion that empowers individuals to express their unique style with confidence. We believe clothing should combine quality, comfort, and affordability, making it accessible to everyone who wants to look and feel their best. By offering carefully curated collections that blend everyday essentials with standout pieces, we aim to inspire self-expression and celebrate individuality—helping our customers look stylish today, tomorrow, and forever.</p>
          </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>
      </div>

      <div className=' border flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>At Forever, we are committed to delivering high-quality fashion that combines style, comfort, and durability. Every product is carefully sourced, crafted, and inspected to ensure it meets our standards before reaching our customers. From fabric selection to final stitching, we prioritise attention to detail and responsible production practices. Our goal is to provide clothing and accessories that not only look timeless but also stand the test of everyday wear, giving our customers confidence in both style and quality.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>At Forever, we are committed to delivering high-quality fashion that combines style, comfort, and durability. Every product is carefully sourced, crafted, and inspected to ensure it meets our standards before reaching our customers. From fabric selection to final stitching, we prioritise attention to detail and responsible production practices. Our goal is to provide clothing and accessories that not only look timeless but also stand the test of everyday wear, giving our customers confidence in both style and quality.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>At Forever, we are committed to delivering high-quality fashion that combines style, comfort, and durability. Every product is carefully sourced, crafted, and inspected to ensure it meets our standards before reaching our customers. From fabric selection to final stitching, we prioritise attention to detail and responsible production practices. Our goal is to provide clothing and accessories that not only look timeless but also stand the test of everyday wear, giving our customers confidence in both style and quality.</p>
        </div>
      </div>

      <NewsletterBox/>

    </div>
  )
}

export default About

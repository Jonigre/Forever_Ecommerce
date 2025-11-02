import React from 'react';

const NewsletterBox = () => {

   const onSubmitHandler = (event) => {
        event.preventDefault();  {/*To prevent the page from loading when email is subscribed*/}
   }

    return (
        <div className='text-center'>
            <p className='text-2xl font-medium text-gray-800'>Subscribe now & get 20% off</p>
            <p className='text-gray-400 mt-3'>
                From everyday essentials to standout statement looks, we bring you quality fashion that makes you feel confident and stylish—always and forever.
            </p>

            <form onSubmit={onSubmitHandler} className='w-full sm:w-1/2 mx-auto flex items-center gap-3 my-6 border pl-3'>
                <input type='email' className='w-full sm:flex-1 outline-none' placeholder='Enter your email' required/>
                <button type='submit' className='bg-black text-white text-xs px-10 py-4'>SUBSCRIBE</button>
            </form>
        </div>
    )
}


export default NewsletterBox;
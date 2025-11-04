import React from 'react'

function BlogCard({blog}) {
  return (
    <div className='border border-gray-200 rounded-md mb-8 mx-3'>
       <div className="card flex lg:flex-row flex-col items-center card-side bg-base-100 shadow-sm py-2 lg:py-0">
    <img
      src={blog.image}
      alt="Movie" className='w-64 h-64 content-center rounded-md' />
  <div className='px-4 my-4 flex flex-col justify-between lg:gap-4 '>
    <h2 className="card-title text-xl">{blog.title}</h2>
    <div className='flex gap-6 text-gray-500'>
        <p>{blog.author}</p>
        <p>{blog.date}</p>
    </div>
    <p className='text-gray-500'>{blog.short_description}</p>
    <div className="flex items-center justify-between">

      <div className='flex items-center text-xs text-gray-500 gap-4'>
      <p>Read Time {blog.read_time}</p>
      <p> Total Views {blog.views}</p>
      </div>
       <div>

       <button className="btn bg-[#FB5875] text-white justify-center py-1 rounded-md px-3 mt-2 font-normal" onClick={()=>document.getElementById(`modal_${blog.id}`).showModal()}>Read Blog</button>
      <dialog id={`modal_${blog.id}`} className="modal">
      <div className="modal-box max-w-6xl h-fit">
      <form method="dialog">
      <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>

    </form>


    <div>
        <div className="card card-side  shadow-sm">
    <img
      src={blog.image}
      alt="Movie" className='w-64 h-64 content-center rounded-md' />
  <div className='px-4 my-4 flex flex-col justify-between'>
    <h2 className="card-title text-xl">{blog.title}</h2>
    <div className='flex gap-6 text-gray-500'>
        <p>{blog.author}</p>
        <p>{blog.date}</p>
    </div>
    <p className='text-gray-500'>{blog.long_description}</p>
    <div className="flex items-center justify-between">

      <div className='flex items-center text-xs text-gray-500 gap-4'>
      <p>Read Time {blog.read_time}</p>
      <p> Total Views {blog.views}</p>
      </div>
    </div>
  </div>
</div>
        
    </div>
   </div>
   </dialog>
       </div>
    </div>
  </div>
</div>
    </div>
  )
}

export default BlogCard
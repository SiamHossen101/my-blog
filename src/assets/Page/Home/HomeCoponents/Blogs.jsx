import React from 'react'
import BlogCard from './BlogCard'

export default function Blogs({blog}) {
  const sortBlegs = [...blog].sort((a,b)=> b.views - a.views)
  return (
    <div>
        <div>
          {
           sortBlegs.map(blog=> <BlogCard blog={blog}></BlogCard>)
          }
        </div>
    </div>
  )
}

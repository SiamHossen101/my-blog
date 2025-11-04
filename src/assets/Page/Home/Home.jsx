import React, { useEffect, useState } from 'react'
import Blogs from './HomeCoponents/Blogs'
import Category from './HomeCoponents/Category'
import CategoryBlog from './HomeCoponents/CategoryBlog'

function Home() {

  const [blog,setBlog] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState()

  useEffect(()=>{
    fetch("/blogs.json")
    .then(res=> res.json())
    .then(data=> setBlog(data))
  },[])
  
  useEffect(()=>{
    fetch("/category.json")
    .then(res=> res.json())
    .then(data=> setCategories(data))
  },[])

  const handleCategoryId = (id)=>{
    setCategoryId(id);
  }

  return (
    <div className='container mx-auto lg:px-24 pt-12 px-4'>

    <div className='grid grid-cols-1 lg:grid-cols-12 gap-4'>
      <div className='col-span-8 lg:order-1 order-2'>
        <Blogs blog={blog}></Blogs>
      </div>
      <div className='col-span-4 border border-gray-200 px-4 py-4 rounded-md lg:order-2 order-1 w-96 lg:w-auto'>
        <Category categories={categories} handleCategoryId={handleCategoryId}></Category>
        <CategoryBlog categoryId={categoryId} blog={blog}></CategoryBlog>
      </div>
    </div>
    </div>
  )
}

export default Home
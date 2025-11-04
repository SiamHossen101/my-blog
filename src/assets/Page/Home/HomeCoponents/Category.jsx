import React from 'react'

export default function Category({categories,handleCategoryId}) {
  return (
    <div className='flex flex-wrap gap-2'>
        {
            categories.map(category => (
                <div className='border border-gray-200 px-4 py-2 rounded-md'>
                    <p onClick={()=>handleCategoryId(category.id)} className='cursor-pointer'>{category.name}</p>
                </div>
            ))
        }
    </div>
  )
}

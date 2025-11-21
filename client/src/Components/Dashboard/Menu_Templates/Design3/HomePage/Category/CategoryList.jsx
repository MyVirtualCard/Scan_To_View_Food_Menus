import React from 'react'
import './CategoryList.scss'
const CategoryList = ({Categories}) => {

  console.log(Categories)
  return (
   <>
   <div className="category_list_container w-full p-4 min-h-[50vh]">
    <div className="title flex justify-center place-items-center">
      <h4 className='font-bold text-[2rem]'>Shop By Categories</h4>
    </div>

      <div className="categories_lists">
        {Categories.map((data,index)=>{
          return(
            <div className="list">
              {data.categoryName}
            </div>
          )
        })}
      </div>
   </div>
   </>
  )
}

export default CategoryList;
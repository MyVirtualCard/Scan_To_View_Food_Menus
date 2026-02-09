import React from 'react'
import AllCategories from './AllCategories'
import { useOutletContext } from 'react-router-dom';
import SuffledAllProducts from './SuffledAllProducts';

const AllCategory = () => {
    const { Shop, Items, Categories } = useOutletContext();
    
  return (
 <div className='w-full max-w-9xl  h-full'>
 <AllCategories Categories={Categories}/>

 <SuffledAllProducts Items={Items} Shop={Shop}/>
 </div>
  )
}

export default AllCategory;
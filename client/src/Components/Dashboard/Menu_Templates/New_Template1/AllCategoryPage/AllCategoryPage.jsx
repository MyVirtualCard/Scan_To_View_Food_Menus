import React from 'react'
import AllCategories from './AllCategories'
import { useOutletContext } from 'react-router-dom';
import SuffledAllProducts from './SuffledAllProducts';
import Breadcrumbs from '../Breadcrumbs';

const AllCategory = () => {
    const { Shop, Items, Categories } = useOutletContext();
    
  return (
 <div className='w-full max-w-9xl  h-full p-2 pt-[10vh]'>
  {/* <Breadcrumbs
  Shop={Shop}
/> */}

 <AllCategories Categories={Categories} Shop={Shop} Items={Items}/>

 <SuffledAllProducts Items={Items} Shop={Shop} Categories={Categories}/>
 </div>
  )
}

export default AllCategory;
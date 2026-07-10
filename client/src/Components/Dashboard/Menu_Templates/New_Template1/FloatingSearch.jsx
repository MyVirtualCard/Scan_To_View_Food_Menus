import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { useLocation } from "react-router-dom";


export default function FloatingSearch({
  mobileNavbarStyle,
  onClick
}) {


const [show,setShow]=useState(false);

const location = useLocation();




useEffect(()=>{


const handleScroll = () => {


const scrollTop =
window.scrollY;


const windowHeight =
window.innerHeight;


const documentHeight =
document.documentElement.scrollHeight;



// bottom detection

const isBottom =
scrollTop + windowHeight >=
documentHeight - 200;



// search page detection

const isSearchPage =
location.pathname.includes("/search");




// show condition

if(
scrollTop > 250 &&
!isBottom &&
!isSearchPage
){

setShow(true);

}

else{

setShow(false);

}


};




window.addEventListener(
"scroll",
handleScroll
);


// check on route change
handleScroll();



return()=>{

window.removeEventListener(
"scroll",
handleScroll
);

};


},[
location.pathname
]);






return(

<AnimatePresence>


{
show && (


<motion.button

onClick={onClick}


initial={{
opacity:0,
scale:.5,
y:50
}}


animate={{
opacity:1,
scale:1,
y:0
}}


exit={{
opacity:0,
scale:.5,
y:50
}}


whileTap={{
scale:.9
}}


className="
fixed

bottom-0
left-1/2

z-[999]

w-14
h-14

rounded-full


flex
items-center
justify-center

shadow-xl
"


style={{
background:
mobileNavbarStyle?.backgroundColor ||
"#35A853",

color:
mobileNavbarStyle?.color ||
"#fff"
}}

>



{/* Pulse */}

<motion.div

animate={{
scale:[1,1.15,1]
}}

transition={{
duration:1.5,
repeat:Infinity
}}

>

<Search size={25}/>


</motion.div>





{/* Ring */}

<motion.span

className="
absolute

inset-0

rounded-full

border-2
border-white
"


animate={{
scale:[1,1.7],
opacity:[.6,0]
}}

transition={{
duration:1.5,
repeat:Infinity
}}

/>



</motion.button>

)

}


</AnimatePresence>

)

}
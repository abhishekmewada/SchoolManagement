
"use client"

import { MoreHorizontal, PersonStanding, PersonStandingIcon } from 'lucide-react';
import { RadialBarChart, RadialBar, Legend, ResponsiveContainer } from 'recharts';

// #region Sample data
const data = [
  {
    name: 'Total',
    count: 93,
     fill: 'white',
  },
  {
    name: 'Boys',
    count: 53,
     fill: '#FAE27C',
  },
  {
    name: 'Girls',
    count: 40,
     fill: '#C3EBFA',
  },
   
];

// #endregion
// const style = {
//   top: '50%',
//   right: 0,
//   transform: 'translate(0, -50%)',
//   lineHeight: '24px',
// };

const StudentChart = () => {
  return (
   

    <div className=' flex flex-col lg:flex-col p-4 md:p-2 ' >
    
    <div className='flex   justify-between text-center  ' >
   <p className='font-bold  text-[16px] lg:text-[12px] ' >Students</p>
   <p> <MoreHorizontal/> </p>
    </div>

    {/* radar-chart */}
    <div className=' mt-6 flex flex-row   lg:flex-col justify-around gap-1 ' > 
    <div className='relative flex  w-fit md:h-70  h-80' >
     <RadialBarChart width="100%" height="100%"  cx="50%" cy="50%"  innerRadius="40%" outerRadius="100%"   barSize={32} data={data} >
        <RadialBar 
         background
        dataKey="count"
         />
         
    </RadialBarChart>


    <div className='absolute flex top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  ' >
    <PersonStanding size={30} color='#C3EBFA'/>
    <PersonStandingIcon size={30} color='#FAE27C' />
   </div>
    </div>
     

    <div className='flex flex-col lg:flex-row text-center justify-around gap-3' >
        <div className=' flex flex-col gap-1 ' >
            <div className='bg-[#C3EBFA] w-5 h-5  rounded-full ' />
            <p className='flex justify-start' >207</p>
            <p className='text-xs' >Boys (45%) </p>
        </div>

        <div className='flex   flex-col gap-1' >
        <div className='bg-[#FAE27C] w-5 h-5  rounded-full ' />
         <p className='flex justify-start'  >207</p>
            <p className=' flex justify-start text-xs'>Boys (45%) </p>
        </div>
    </div>
    </div>



     
    </div>
  );
};

export default StudentChart;
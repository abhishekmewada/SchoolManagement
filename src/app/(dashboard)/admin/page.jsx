import Announcements from '@/app/components/Announcements';
import EventCalender from '@/app/components/EventCalender';
import Graph from '@/app/components/Graph';
 import UserCards from '@/app/components/UserCards';
  import StudentChart from '@/app/components/StudentChart';
import AttendenceChart from '@/app/components/AttendenceChart';
import FinanceChart from '@/app/components/FinanceChart';
import React from 'react'

const page = () => {
  return (
    <div className=' h-fit  gap-4 p-1 md:p-4 flex flex-col md:flex-row    ' >
  {/* LEFT SIDE  */}
       <div className=' w-[100%] md:w-[70%] flex flex-col gap-6 '>
         {/* upper side  as USER CARDS  */}
        <div className=' flex flex-wrap p-1 gap-4 justify-between items-center' >
            <UserCards />
         </div>   

  {/* students , attendence and finance  graph */}
       <div className='flex flex-col  gap-4  w-full  ' >
        {/* student details and attendence graph */}
<div className='flex flex-col  gap-3  lg:flex-row h-full w-full' >
    <div className='  w-[100%] p-3 lg:w-[30%]  bg-white rounded-lg' >
   <StudentChart/>
    </div>

    <div  className=' w-[100%] p-3  lg:w-[70%] bg-white rounded-lg'>
      <AttendenceChart />
    </div>
</div>
</div>

{/* only finance graph */}
    <div className=' pb-7 w-full ' >  
    <FinanceChart />
    </div>
        </div>
    
 
  {/* RIGHT SIDE */}
      <div className='   w-[100%]  md:w-[30%] flex flex-col gap-5 h-[100%] ' >
         <div className='overflow-y-scroll scrollbar-hide h-[560px] ' >
           <EventCalender />
        </div>
        <div className='overflow-y-scroll scrollbar-hide  h-[560px] ' >
           <Announcements />
         </div>
        </div>


    </div>
  )
}

export default page;

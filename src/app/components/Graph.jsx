import React from 'react'
  import StudentChart from '@/app/components/StudentChart';
import AttendenceChart from '@/app/components/AttendenceChart';
import FinanceChart from '@/app/components/FinanceChart';
 
 const Graph = () => {
  return (
    <div className='flex flex-col mt-3 gap-4 overflow-y-scroll w-full  ' >

{/* student details and attendence graph */}
<div className='flex flex-col  gap-3  lg:flex-row h-full w-full' >
    <div className='  w-[100%] p-3 lg:w-[30%]  bg-white rounded-lg' >
   <StudentChart/>
    </div>

    <div  className=' w-[100%] p-3  lg:w-[70%] bg-white rounded-lg'>
      <AttendenceChart />
    </div>

</div>

{/* only finance graph */}
    <div className=' pb-7 w-full ' >  
    <FinanceChart />
    </div>
     
    </div>
  )
}
export default Graph;
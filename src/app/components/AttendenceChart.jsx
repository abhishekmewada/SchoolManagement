"use client"

import { BarChart, Bar, Rectangle, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
 

// #region Sample data
const data = [
  {
    name: 'Mon',
    present: 4000,
    absent :1200,
  },
  {
    name: 'Tues',
    present: 3000,
    absent: 1398,
     
  },
  {
    name: 'Wed',
    present: 2000,
    absent: 9800,
  },
  {
    name: 'Thurs',
    present: 2780,
    absent: 3908,
  },
  {
    name: 'Fri',
    present: 1890,
    absent: 4800,
  },
  {
    name: 'Sat',
    present: 2390,
    absent: 3800,
  },
];

import React from 'react'
import { MoreHorizontal } from 'lucide-react';
 

 const AttendenceChart = () => {
  return (
     <div className=' flex flex-col gap-1 p-2 relative ' >
    
    <div className='flex justify-between text-center' >
   <p className='font-bold  text-[16px] lg:text-[12px]' >Attendence</p>
   <p> <MoreHorizontal/> </p>
    </div>

 
 
    

    {/* radar-chart */}
    <div className='w-full h-70 md:h-96 '  >
        <ResponsiveContainer width="100%" height="100%" > 
     <BarChart   data={data}  barSize={15}
    >
      <CartesianGrid strokeDasharray="3 3"  vertical={false} stroke='#ddd' />
      <XAxis dataKey="name" axisLine={false}  tick={{fill:"#d1d5db"}} tickLine={false} tickMargin={10} />
      <YAxis width="auto"  axisLine={false} tick={{fill:"#d1d5db"}} tickLine={false}/>
      <Tooltip />
      <Legend  align='left'  verticalAlign='top' wrapperStyle={{paddingTop:"20px",  paddingBottom:"40px"}} />
      <Bar legendType='circle' radius={[10,10,0,0]}   dataKey="absent" fill="#C3EBFA" activeBar={<Rectangle fill="#C3EBFA" stroke="blue"  />} />
      <Bar legendType='circle' radius={[10,10,0,0]} dataKey="present" fill="#FAE27C" activeBar={<Rectangle fill="#FAE27C" stroke="purple" />} />
    </BarChart>
    </ResponsiveContainer>
     </div>

    


     
    </div>
  )
}

export default AttendenceChart;

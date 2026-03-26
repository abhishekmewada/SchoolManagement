"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

// #region Sample data
const data = [
  {
    name: 'Jan',
    income: 4000,
    expense: 2400,
   },
  {
    name: 'Feb',
    income: 3000,
    expense: 1398,
   },
  {
    name: 'March',
    income: 2000,
    expense: 9800,
   },
  {
    name: 'April',
    income: 2780,
    expense: 3908,
   },
  {
    name: 'May',
    income: 1890,
    expense: 4800,
   },
  {
    name: 'June',
    income: 2390,
    expense: 3800,
   },
  {
    name: 'July',
    income: 3490,
    expense: 4300,
   },
  {
    name: 'Aug.',
    income: 3490,
    expense: 4300,
   },{
    name: 'Sep.',
    income: 3490,
    expense: 4300,
   },{
    name: 'Oct.',
    income: 3490,
    expense: 4300,
   },{
    name: 'Nov.',
    income: 3490,
    expense: 4300,
   },{
    name: 'Dec.',
    income: 3490,
    expense: 4300,
   },
];
// #endregion

import { MoreHorizontal } from 'lucide-react';
import React from 'react'

 const FinanceChart = () => {
  return (
    <div className='h-full w-full flex flex-col bg-white rounded-lg gap-6 p-2 ' >

        <div className='flex   justify-between text-center  ' >
   <p className='font-bold  text-[16px] lg:text-[12px] ' >Finance</p>
   <p> <MoreHorizontal/> </p>
    </div>
     
     <div className=''  >
    <div className=' ' >

        <LineChart
      style={{ width: '100%', maxWidth: '700px', height: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
      responsive
      data={data}
      margin={{
        top: 5,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid strokeDasharray="3 3"  stroke='#ddd'/>
      <XAxis dataKey="name"  axisLine={false}  tick={{fill:"#d1d5db"}} tickLine={false} tickMargin={10} />
      <YAxis width="auto" axisLine={false}  tick={{fill:"#d1d5db"}} tickLine={false} />
      <Tooltip />
      <Legend 
      align='center' verticalAlign='top' 
      wrapperStyle={{paddingTop:"10px", paddingBottom:"30px"}}
      />
      <Line type="monotone" dataKey="expense" stroke="#C3EBFA" strokeWidth={5} />
      <Line type="monotone" dataKey="income" stroke="#CfCEFF" strokeWidth={4} />
    </LineChart>

    </div>
    </div>
    </div>
  )
}

export default FinanceChart;

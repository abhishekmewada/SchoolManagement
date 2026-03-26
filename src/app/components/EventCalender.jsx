"use client"

 import 'react-calendar/dist/Calendar.css';
import { useEffect, useState } from 'react';
import Calendar from 'react-calendar';
import { MoreHorizontal, MoveDown } from 'lucide-react';

// type ValuePiece = Date | null;

// type Value = ValuePiece | [ValuePiece, ValuePiece];

// here is a array of api of events
export const events = [
  {
    id: 1,
    title: "Annual Sports Day",
    date: "2025-01-20",
    time: "10:00 AM",
    description:
      "A full-day sports event including cricket, football, athletics, and indoor games.",
    location: "Main Playground",
    organizer: "Sports Committee",
    image: "/images/sports-day.jpg",
    participantsCount: 250,
  },
  {
    id: 2,
    title: "Science Exhibition",
    date: "2025-02-05",
    time: "09:30 AM",
    description:
      "Students will showcase innovative science projects and models created during the semester.",
    location: "Science Block - Hall A",
    organizer: "Science Department",
    image: "/images/science-exhibition.jpg",
    participantsCount: 150,
  },
  {
    id: 3,
    title: "Cultural Fest",
    date: "2025-03-10",
    time: "05:00 PM",
    description:
      "An evening filled with dance, music, drama, art competitions, and food stalls.",
    location: "Auditorium",
    organizer: "Cultural Committee",
    image: "/images/cultural-fest.jpg",
    participantsCount: 400,
  },
  {
    id: 4,
    title: "Parent Teacher Meeting",
    date: "2025-01-25",
    time: "11:00 AM",
    description:
      "Parents and teachers will discuss the performance of students for the current semester.",
    location: "Classrooms (Block B)",
    organizer: "Administration",
    image: "/images/ptm.jpg",
    participantsCount: 600,
  },
  {
    id: 5,
    title: "Tech Seminar on AI",
    date: "2025-04-15",
    time: "02:00 PM",
    description:
      "A seminar by industry experts covering Artificial Intelligence, ML, and Future Tech.",
    location: "Seminar Hall - Block C",
    organizer: "Computer Science Department",
    image: "/images/ai-seminar.jpg",
    participantsCount: 120,
  },
];

 

 
const EventCalender = () => {
      const [value, onChange] = useState(new Date());

     
 

  return (

    <div className='bg-white  p-3 rounded-md  gap-8 '  > 
    <div className='' >
 <Calendar onChange={onChange} value={value} />
    </div>
            

 <div className='backdrop-blur-md sticky bg-blue-200/15 shadow-2xl rounded-md my-4  px-4  z-80 top-1  flex items-center justify-between' >
<h1 className=' font-bold  text-[16px] lg:text-[12px] flex gap-6 py-4' >Events <span className='flex items-center' > <MoveDown size={15} /> </span> </h1>
 <MoreHorizontal />
</div>
  <div className='flex flex-col mt-6 gap-6' >
  {events.map(event =>(
    <div className='p-5 rounded-md border-2 border-gray-100 border-t-4 odd:border-t-purple-400 even:border-t-sky-400' key={event.id} >
        <div className='flex items-center justify-between' >
         <h1 className='font-semibold text-gray-600' >{event.title}</h1>
         <span className='text-gray-300 text-xs' >{event.time}</span>
        </div>
        <p className='text-gray-400 text-sm mt-2' >{event.description}</p>
     </div>
  ))}
  </div>
 {/* <div className={`absolute transition-all duration-300  
   flex-col justify-center    top-[30%] left-[50%] -translate-x-1/2 bg-gray-500/15 py-2 px-4 rounded-sm border border-blue-800 `} > 
       <h1> Scroll-down</h1>
     <span className='relative left-[40%]  ' >  <MoveDown  size={18} /> </span>
   </div> */}
    </div>
  )
}

export default EventCalender;

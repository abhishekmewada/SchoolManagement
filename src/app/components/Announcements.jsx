import { MoreHorizontal, MoveDownIcon } from 'lucide-react';
import React from 'react'
export const announcements = [
  {
    id: 1,
    title: "Unit Test Schedule Released",
    message:
      "Class 6 to 12 ke liye unit test schedule release ho chuka hai. Students are advised to check the notice board or the attached document.",
    date: "2025-01-15",
    type: "exam",
    postedBy: "Examination Committee",
    audience: "students",
    attachments: ["/docs/unit-test-schedule.pdf"],
    isUrgent: false,
  },
  {
    id: 2,
    title: "Holiday on Republic Day",
    message:
      "School will remain closed on 26th January due to Republic Day celebrations.",
    date: "2025-01-10",
    type: "holiday",
    postedBy: "Administration",
    audience: "all",
    attachments: [],
    isUrgent: false,
  },
  {
    id: 3,
    title: "Emergency Water Supply Issue",
    message:
      "Due to technical issues in the water supply system, the school will close early at 12:30 PM today.",
    date: "2025-01-18",
    type: "important",
    postedBy: "Principal Office",
    audience: "all",
    attachments: [],
    isUrgent: true,
  },
  {
    id: 4,
    title: "Cultural Fest Registration Open",
    message:
      "Students who want to participate in the cultural fest can register at the cultural desk in Block A.",
    date: "2025-02-01",
    type: "general",
    postedBy: "Cultural Committee",
    audience: "students",
    attachments: [],
    isUrgent: false,
  },
  {
    id: 5,
    title: "Teacher's Meeting",
    message:
      "A meeting will be conducted for all teachers regarding the new academic policies. Attendance is mandatory.",
    date: "2025-02-05",
    type: "notice",
    postedBy: "Administration",
    audience: "teachers",
    attachments: [],
    isUrgent: true,
  },
];



 const Announcements = () => {
  return (
    <div className='bg-white p-3 rounded-md'  >
       <div className='flex backdrop-blur-md sticky mt-6 bg-blue-200/15 shadow-2xl rounded-md  my-4 px-4  z-90 top-1 items-center justify-between' >
<h1 className='font-bold  text-[16px] lg:text-[12px] flex gap-6 py-4' >Announcements  <span className='flex items-center' ><MoveDownIcon size={15} /> </span> </h1>
 <MoreHorizontal/>
</div> 

<div className='flex flex-col  mt-6 gap-6' >
        {announcements.map(announce =>(
            <div  className='p-5 rounded-md border-2 border-gray-100 border-t-4 odd:border-t-purple-400 even:border-t-sky-400' key={announce.id} >
            <div className='flex items-center justify-between' >
              <h1 className='font-semibold text-gray-600' >{announce.title}</h1>
              <span className='text-gray-300 text-xs'  >{announce.date}</span>
            </div>
            <p className='text-gray-400 text-sm mt-2' >{announce.message}</p>
            </div>
        ))}
        </div>
    </div>
  )
}

export default Announcements;

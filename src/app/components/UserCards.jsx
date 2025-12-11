 const Usercards = [
  {
    id: 1,
    title: "Admin",
    date: "2025-11",
    time: "10:30 AM",
    numbers: 2,
     
  },
  {
    id: 2,
    title: "Teachers",
    date: "2025-11",
    time: "10:30 AM",
    numbers: 85,
     
  },
  {
    id: 3,
    title: "Students",
    date: "2025-11",
    time: "10:30 AM",
    numbers:  1200
     
  },
  {
    id: 4,
    title: "Parents",
    date: "2025-11",
    time: "10:30 AM",
    numbers: 100,
     
  },
];



import React from 'react'

 const UserCards = () => {
  return (
    //  <div className='flex flex-row items-center justify-between w-full flex-1 p-4 gap-2' >
         
         <div className='grid grid-cols-1  w-full sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:justify-between gap-3  ' > 
        {Usercards.map((cards, index) =>(

            <div className={'flex w-full gap-0.5 flex-col rounded-2xl px-3 py-4 odd:bg-purple-500/45 even:bg-yellow-200 '} key={cards.id} >
           <h1  className='bg-white/75 p-1 rounded-full font-semibold inline text-center w-[55px] text-xs text-green-500' > {cards.date} </h1>
          <p className='text-lg font-medium' > {cards.numbers} </p>
          <p  className='text-gray-700 font-semibold '> {cards.title} </p>
              </div>
        ))}
        </div>
    // </div>
  )
}

export default UserCards

import './App.css'
import '@fontsource-variable/inter';
import  avatar from './assets/images/avatar-jessica.jpeg'


function App() {


  return (
    <>
     <div className='bg-gray-900 min-h-screen flex justify-center items-center text-center  font-[inter] text-white'>
         <section className='bg-gray-800 h-[65vh] rounded-2xl p-6'>
         
           <img className=' h-[10vh] w-[60px] ml-[5rem] rounded-4xl mt-[10px]' src={avatar}alt="Avatar" />
        
          
            <h1 className='text-2xl '>Jessica Randall</h1>

            <p className='text-[#daff61] text-[14px]'>From United Kingdom</p>

            <p className='text-[14px] mt-4'>Frontend Mentor and Avid Reader</p>

           <div className='flex flex-col'>
             <button  className='bg-gray-700 p-1 mt-3 rounded-[5px] text-[14px] hover:cursor-pointer hover:bg-[#daff61]'>Github</button>
             <button className='bg-gray-700 p-1 mt-2 rounded-[5px] text-[14px] hover:cursor-pointer hover:bg-[#daff61]' >Front-end Mentor</button>
             <button className='bg-gray-700 p-1 mt-2 rounded-[5px] text-[14px] hover:cursor-pointer hover:bg-[#daff61]'>Linkedin</button>
             <button className='bg-gray-700 p-1 mt-2 rounded-5px text-[14px] hover:cursor-pointer hover:bg-[#daff61]'>Twitter</button>
             <button className='bg-gray-700 p-1 mt-2 rounded-[5px] text-[14px] hover:cursor-pointer hover:bg-[#daff61]'>Instagram</button>
           </div>

          
         </section>
     </div>
    </>
  )
}

export default App

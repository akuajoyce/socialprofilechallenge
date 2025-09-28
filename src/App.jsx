import './App.css'
import '@fontsource-variable/inter';
import  avatar from './assets/images/avatar-jessica.jpeg'


function App() {


  return (
    <>
     <div className='bg-black min-h-screen flex justify-center items-center text-center  font-[inter] text-white'>
         <section className='bg-[#242121] max-w-sm rounded-2xl p-6'>
         
           <img className=' h-[10vh] w-[60px] mx-auto rounded-full mt-[10px]' src={avatar}alt="Avatar" />
        
          
            <h1 className='text-2xl '>Jessica Randall</h1>

            <p className='text-[#b9e91a] text-[14px]'>From United Kingdom</p>

            <p className='text-[14px] space-y-2'>Frontend Mentor and Avid Reader</p>

           <div className='flex flex-col space-y-2'>
             <button  className='bg-[#383434] py-1 rounded-[5px] text-[14px] hover:cursor-pointer hover:bg-[#b9e91a] hover:text-black'>Github</button>
             <button className='bg-[#383434] p-1 rounded-[5px] text-[14px] hover:cursor-pointer hover:bg-[#b9e91a]' >Front-end Mentor</button>
             <button className='bg-[#383434] p-1 rounded-[5px] text-[14px] hover:cursor-pointer hover:bg-[#b9e91a]'>Linkedin</button>
             <button className='bg-[#383434] p-1 rounded-[5px] text-[14px] hover:cursor-pointer hover:bg-[#b9e91a]'>Twitter</button>
             <button className='bg-[#383434] p-1 rounded-[5px] text-[14px] hover:cursor-pointer hover:bg-[#b9e91a]'>Instagram</button>
           </div>

          
         </section>
     </div>
    </>
  )
}

export default App

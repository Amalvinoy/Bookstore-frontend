import React  from 'react'
import Header from '../components/Header'
import EditProfile from '../components/EditProfile';
import { TabItem, Tabs } from "flowbite-react";
import { HiAdjustments, HiClipboardList, HiUserCircle } from "react-icons/hi";
import { MdDashboard } from "react-icons/md";
import { use } from 'react';
import { useState } from 'react';


function Profile() {

  const[bookDetails,setBookDetails]=useState({
    title:"",
    publisher:"",
    author:"",
    language:"",
    noOfPages:"",
    isbn:"",
    imageUrl:"",
    category:"",
    price:"",
    discountPrice:"",
    abstract:"",
    uploadImage:[]
  })
  const handleAddBook = async()=>{
    if(
      bookDetails.title==""||
      bookDetails.publisher==""||
      bookDetails.author==""||
      bookDetails.language==""||
      bookDetails.noOfPages==""||
      bookDetails.isbn==""||
      bookDetails.imageUrl==""||
      bookDetails.category==""||
      bookDetails.price==""||
      bookDetails.discountPrice==""||
      bookDetails.abstract==""
    ){
      alert("Please fill all the details")
      return
    }
    else{
      console.log("Book Details:",bookDetails);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <div style={{ backgroundColor: "black" }} className="text-white p-8 pt-16 min-h-[200px] relative w-full">
       
        <div className="absolute top-10 left-10 z-10">
          <img
            src="https://cdn-icons-png.flaticon.com/128/3177/3177440.png"
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl"
          />
        </div>

  
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start gap-8">
            <div className="flex-1 ml-0 md:ml-48">
              <h1 className="text-2xl font-bold text-white mb-3">
                Sarah Johnson
              </h1>
              <div className="mb-4">
                <h1 className="text-gray-300 leading-relaxed text-justify">
                  Book lover with a passion for literary fiction and historical novels.
                  Always found with a book in hand, exploring different worlds through pages.
                  Favorite authors include Jane Austen, Gabriel García Márquez, and Haruki Murakami.
                  Love discussing books and sharing recommendations with fellow readers.
                </h1>
              </div>
                  <EditProfile/>
             
            </div>
          </div>
        </div>
      </div>

      <div className="">
        <a href="#" >
         
        </a>
        <a href="#" >
         
        </a>
        <a href="#" >
          
        </a>
      </div>

     <div className="flex justify-center mt-10 w-full">
  <div className="w-full max-w-4xl">
    <div className="flex justify-between border-b border-gray-300">
      <Tabs aria-label="Default tabs" variant="default" className="w-full flex justify-between">
        <TabItem active title="Sell Book" icon={HiUserCircle}>
          <div className='bg-gray-300 min-h-screen flex justify-center items-center' >
  <div className='bg-gray-100 p-10 rounded-lg shadow-md w-4/5'>
   <h1 className="text-2xl font-semibold text-center mb-8">Book Details</h1>

   
        <div className="grid grid-cols-2 gap-6">
          <input
           onChange={e=>setBookDetails({...bookDetails,title:e.target.value})} type="text" placeholder="Title" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,publisher:e.target.value})} type="text" placeholder="Publisher" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,author:e.target.value})} type="text" placeholder="Author" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,language:e.target.value})} type="text" placeholder="Language" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,noOfPages:e.target.value})} type="text" placeholder="No of Pages" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,isbn:e.target.value})} type="text" placeholder="ISBN" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,imageUrl:e.target.value})} type="text" placeholder="Image URL" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,category:e.target.value})} type="text" placeholder="Category" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,price:e.target.value})} type="text" placeholder="Price" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,discountPrice:e.target.value})} type="text" placeholder="Discount Price" className="p-2 border rounded" />
        </div>
  
        <textarea
          placeholder="Abstract"
          className="w-full p-2 border rounded mt-6 h-24"
        ></textarea>



        <div className="flex justify-end gap-4 mt-6">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded">
            Reset
          </button>
          <button onClick={handleAddBook} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded">
            
            Submit
          </button>
        </div>
        
  
  </div>


</div>
        </TabItem>

        <TabItem title="Book Status" icon={MdDashboard}>
          This is <span className="font-medium text-gray-800 dark:text-white">Dashboard tab's associated content</span>.
        </TabItem>

        <TabItem title="Purchase History" icon={HiAdjustments}>
          This is <span className="font-medium text-gray-800 dark:text-white">Settings tab's associated content</span>.
        </TabItem>
      </Tabs>
    </div>
  </div>
</div>
     

    </div>
  )
}

export default Profile
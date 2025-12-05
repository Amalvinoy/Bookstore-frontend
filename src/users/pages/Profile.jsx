import React, { useEffect }  from 'react'
import Header from '../components/Header'
import EditProfile from '../components/EditProfile';
import { TabItem, Tabs } from "flowbite-react";
import { HiAdjustments, HiClipboardList, HiUserCircle } from "react-icons/hi";
import { MdDashboard } from "react-icons/md";
import { use } from 'react';
import { useState } from 'react';
import { AddBookAPI } from '../../services/allAPI';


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
  const [previewList,setPreviewList]=useState([])
  const [preview, setPreview]=useState('')
  const {title,publisher,author,language,noOfPages,isbn,imageUrl,category,price,discountPrice,abstract,uploadImage}=bookDetails

  //to hold token
  const [token,setToken]=useState('')


  const handleUpload=(e)=>{
    console.log(e.target.files[0]);

    let imgArray=bookDetails.uploadImage
    imgArray.push(e.target.files[0])

    setBookDetails({...bookDetails,uploadImage:imgArray})
    const url=URL.createObjectURL(e.target.files[0])
    console.log(url)
    setPreview(url)

    //to hold 3 image details
    let imgList = previewList
    imgList.push(url)
    console.log(imgList)

    setPreviewList(imgList)

  }

  // FIX 1: Moved handleReset OUTSIDE of handleAddBook
  const handleReset = async()=>{
      setBookDetails({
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
    // FIX 2: Also clear the previews
    setPreview("")
    setPreviewList([])
  }

  const handleAddBook = async()=>{
    console.log("Adding book",bookDetails);
    console.log(token)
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
    
      //API call to add book
      //define reqheader
      //1 to get token from local storage
      
      const updatedToken = token ? token.replace(/"/g, "") : ""; 

      const reqHeader={
        Authorization : `Bearer ${updatedToken}`
      }
      //define reqBody - form data
      const reqBody=new FormData()
      
      for(let key in bookDetails){
        if(key=="uploadImage"){
            // Correctly append the images loop ONLY here
            bookDetails.uploadImage.forEach(item=>{
                reqBody.append("uploadImage",item)
            })

        }else{
            // Correctly append the text values here
            reqBody.append(key,bookDetails[key])
        }
  }
  const response = await AddBookAPI(reqBody,reqHeader)
          console.log(response);
          if(response.status === 200){
            alert("Book added successfully")
            handleReset() // Call reset after success
          } else {
            alert("Error adding book")
          }
     
  }

  useEffect(()=>{
    setToken(sessionStorage.getItem("token"))
  },[])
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
            value={bookDetails.title} onChange={e=>setBookDetails({...bookDetails,title:e.target.value})} type="text" placeholder="Title" className="p-2 border rounded" />
          <input value={bookDetails.publisher} onChange={e=>setBookDetails({...bookDetails,publisher:e.target.value})} type="text" placeholder="Publisher" className="p-2 border rounded" />
          <input value={bookDetails.author} onChange={e=>setBookDetails({...bookDetails,author:e.target.value})} type="text" placeholder="Author" className="p-2 border rounded" />
          <input value={bookDetails.language} onChange={e=>setBookDetails({...bookDetails,language:e.target.value})} type="text" placeholder="Language" className="p-2 border rounded" />
          <input value={bookDetails.noOfPages} onChange={e=>setBookDetails({...bookDetails,noOfPages:e.target.value})} type="text" placeholder="No of Pages" className="p-2 border rounded" />
          <input value={bookDetails.isbn} onChange={e=>setBookDetails({...bookDetails,isbn:e.target.value})} type="text" placeholder="ISBN" className="p-2 border rounded" />
          <input value={bookDetails.imageUrl} onChange={e=>setBookDetails({...bookDetails,imageUrl:e.target.value})} type="text" placeholder="Image URL" className="p-2 border rounded" />
          <input value={bookDetails.category} onChange={e=>setBookDetails({...bookDetails,category:e.target.value})} type="text" placeholder="Category" className="p-2 border rounded" />
          <input value={bookDetails.price} onChange={e=>setBookDetails({...bookDetails,price:e.target.value})} type="text" placeholder="Price" className="p-2 border rounded" />
          <input value={bookDetails.discountPrice} onChange={e=>setBookDetails({...bookDetails,discountPrice:e.target.value})} type="text" placeholder="Discount Price" className="p-2 border rounded" />
          <textarea value={bookDetails.abstract} onChange={e=>setBookDetails({...bookDetails,abstract:e.target.value})} placeholder="Abstract" className="p-2 border rounded col-span-2"></textarea>
           <label htmlFor='imgfile'>
           <input id="imgfile" type="file" hidden onChange={(e)=>handleUpload(e)} />
          {
            preview &&  previewList.length<3? 
            <div>
            <img src={preview} className="h-32 w-32 object-cover cursor-pointer"/> 
             <img src="https://www.freeiconspng.com/thumbs/add-icon-png/add-list-icon--icon-search-engine-10.png" alt="" />
            </div>
            : <img src="https://cdn1.iconfinder.com/data/icons/round-vol-4/512/upload-512.png" width={'200px'} alt="" />
           }
           {
            preview&& <div>
              {
               previewList.length > 0 ? previewList?.map(item=>(
                  <img src={item} alt="" className="h-20 w-20 inline-block m-1" />
                )):"Maximum 3 images can be uploaded"
              }
            </div>
           }

            </label>
        </div>
  


        <div className="flex justify-end gap-4 mt-6">
          <button onClick={handleReset} className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded">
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
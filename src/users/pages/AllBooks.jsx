import React, { useContext, useEffect, useState } from 'react'
import Header from '../components/Header'
import { Button } from 'flowbite-react'
import { FaEye } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { getAllBooksAPI } from '../../services/allAPI';
import { searchContext } from '../../contextShareAPI/ContextShare';


function AllBooks() {
  //to hold token from the localstorage
  const[token,setToken]=useState('')
  
  //to get all books from the backend
  const[allBooks,setAllBooks]=useState([])

  //Category filter state
  const [tempData, setTempData] = useState([])

  //to search books by title
  const{searchKey,setSearchKey}=useContext(searchContext)

  console.log("Search Key:", searchKey);

 const handleGetAllBooks = async () => {
  const currentToken = sessionStorage.getItem("token");

  if (!currentToken) {
    console.error("No token found. Login first.");
    return;
  }

  const reqHeader = {
    "Authorization": `Bearer ${currentToken.replace(/"/g, "")}`
  };

  try {
    const response = await getAllBooksAPI(searchKey, reqHeader);

    if (response.status === 200) {
      setAllBooks(response.data);
      console.log("Books Loaded:", response.data);
    }
  } catch (error) {
    console.error("Error fetching books:", error);
  }
};



  // Effect to set token and fetch books on load
  useEffect(() => {
    const fetchedToken = sessionStorage.getItem('token');
    setToken(fetchedToken); // Update state for conditional rendering
    
    // Call the function immediately if token exists
    if(fetchedToken){
        handleGetAllBooks();
    }
  }, []); // Run once on mount


  const hanfleFilter=(category)=>{
    console.log(category)
    setAllBooks(tempData.filter(item=>(item.category).toLowerCase().trim()==category.toLowerCase().trim()))
  }
  return (
    <>
      <Header />
      {token ? (
        <>
          <div className='flex flex-col items-center'>
            <h1 className='font-semibold text-center pt-5 text-3xl'>
              Collections
            </h1>

            <div className='flex'>
              <input
                type="search"  value={searchKey} onChange={(e)=>setSearchKey(e.target.value)}
                placeholder="Search By Title"
                className='border-1 rounded-lg mt-5 w-[50vh]'
              />
              <Button className='mt-4 ms-1 w-[10vh]'>
                search
              </Button>
            </div>
          </div>

          <div className='flex mt-20'>
                 
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Filters</h2>
            <ul className="space-y-3 text-gray-800">
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("All")} className="mr-2 accent-black" />All</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("Literary Fiction")} className="mr-2 accent-black" />Literary Fiction</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("Philosophy")} className="mr-2 accent-black" />Philosophy</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("Thriller")} className="mr-2 accent-black" />Thriller</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("Romance")} className="mr-2 accent-black" />Romance</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("HoR")} className="mr-2 accent-black" />HoR</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("Auto/Biography")} className="mr-2 accent-black" />Auto/Biography</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("Self-Help")} className="mr-2 accent-black" />Self-Help</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("Politics")} className="mr-2 accent-black" />Politics</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("No-filter")} className="mr-2 accent-black" />No-filter</li>
            </ul>
          </div>
          <div className="flex-1 px-10 mb-10">
  <div className="flex flex-wrap justify-evenly items-center gap-8">
    {allBooks.length > 0 ? (
      allBooks.map((item) => (
        <Link to={`/viewBooks/${item._id}`} key={item._id}>
          <div
            className="max-w-sm p-5 shadow-xl border rounded-xl bg-white hover:shadow-2xl transition"
            style={{
              height: "450px",
              width: "300px",
              backgroundColor: "wheat",
            }}
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              style={{ height: "300px", width: "100%", objectFit: "cover" }}
            />

            <h5 className="text-2xl font-bold mt-3">{item.title}</h5>

            <p className="font-normal text-gray-700">
              <span>
                Price :
                <strike className="text-red-600 ml-2 mr-1">{item.price}</strike>
              </span>
              <span className="font-semibold text-green-800">
                {item.discountPrice}
              </span>
            </p>
          </div>
        </Link>
      ))
    ) : (
      <h1 className="text-center text-xl font-semibold">No books Found...</h1>
    )}
  </div>
</div>
</div>

        </>
      ) : (
        // IF NOT LOGGED in-show this
        <div className="text-center mt-10 text-2xl font-semibold text-red-600">
          Please<Link to="/login" className="font-bold text-blue-600">
            login
          </Link>
          to explore more
          <div >
            <img className="mx-auto mb-20" src="https://miro.medium.com/v2/resize:fit:1358/1*Q9rG-O16IswIzCtCVYX4nA.gif"></img>


          </div>
        </div>

      )}

    </>
  );
}

export default AllBooks;



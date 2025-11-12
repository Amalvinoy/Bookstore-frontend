import React, { useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
import Header from "../../users/components/Header";
import { Button, Checkbox, Label, Modal, ModalBody, ModalHeader, TextInput } from "flowbite-react";
import { FileInput } from "flowbite-react";
function AdminCareers() {
  const [activeTab, setActiveTab] = useState("jobpost");
const [openModal, setOpenModal] = useState(false);
  const [email, setEmail] = useState("");

  function onCloseModal() {
    setOpenModal(false);
    setEmail("");}
  return (
    <div>
      <Header />
      <AdminHeader />

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <div className="w-1/5 bg-gray-100 p-4">
          <AdminSidebar />
        </div>

        {/* Main Content */}
        <div className="w-4/5 p-6">
          <h2 className="text-center text-2xl font-semibold mb-6">Careers</h2>

          {/* Tabs */}
          <div className="flex justify-center mb-6 space-x-3">
            <button
              className={`px-4 py-2 border rounded ${
                activeTab === "jobpost"
                  ? "bg-blue-700 text-white"
                  : "bg-white text-blue-700 border-blue-700"
              }`}
              onClick={() => setActiveTab("jobpost")}
            >
              Job Post
            </button>
            <button
              className={`px-4 py-2 border rounded ${
                activeTab === "viewapplicant"
                  ? "bg-blue-700 text-white"
                  : "bg-white text-blue-700 border-blue-700"
              }`}
              onClick={() => setActiveTab("viewapplicant")}
            >
              View Applicant
            </button>
          </div>

          {/* Job Post Section */}
          {activeTab === "jobpost" && (
            <div>
              <div className="flex justify-end mb-4">
                <button onClick={() => setOpenModal(true)}  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                  Add Job +
                </button>
              </div>

              <div className="border p-4 rounded mb-4 shadow">
                <h3 className="text-lg font-bold">HR Assistant</h3>
                <p>📍 Kochi</p>
                <p>Job Type: Full-time</p>
                <p>Salary: ₹20000 - ₹30000/month</p>
                <p>Qualification: MBA</p>
                <p>Experience: 1-2 years</p>
                <p className="text-gray-700">
                  Description: Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Quibusdam corporis consectetur sapiente!
                </p>
                <button className="bg-red-600 text-white px-4 py-1 mt-2 rounded hover:bg-red-700">
                  Delete
                </button>
              </div>

              <div className="border p-4 rounded mb-4 shadow">
                <h3 className="text-lg font-bold">Frontend Developer</h3>
                <p>📍 Kochi</p>
                <p>Job Type: Full-time</p>
                <p>Salary: ₹25000 - ₹35000/month</p>
                <p>Qualification: BTech CS</p>
                <p>Experience: 1 year</p>
                <p className="text-gray-700">
                  Description: Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Blanditiis dolore consequatur.
                </p>
                <button className="bg-red-600 text-white px-4 py-1 mt-2 rounded hover:bg-red-700">
                  Delete
                </button>
              </div>
            </div>
          )}

          {/* View Applicant Section */}
          {activeTab === "viewapplicant" && (
            <div className="overflow-x-auto">
              <table className="w-full border text-center shadow">
                <thead>
                  <tr className="bg-blue-700 text-white">
                    <th className="p-2 border">Sl</th>
                    <th className="p-2 border">Job Title</th>
                    <th className="p-2 border">Name</th>
                    <th className="p-2 border">Qualification</th>
                    <th className="p-2 border">Email</th>
                    <th className="p-2 border">Phone</th>
                    <th className="p-2 border">Cover Letter</th>
                    <th className="p-2 border">Resume</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-2">1</td>
                    <td className="border p-2">Frontend Developer</td>
                    <td className="border p-2">Ken</td>
                    <td className="border p-2">BTech CS</td>
                    <td className="border p-2">ken@gmail.com</td>
                    <td className="border p-2">9874561230</td>
                    <td className="border p-2">
                      Middleware for handling multipart/form-data.
                    </td>
                    <td className="border p-2">
                      <a href="#" className="text-blue-700 underline">
                        Resume
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="border p-2">2</td>
                    <td className="border p-2">Store Manager</td>
                    <td className="border p-2">Ken</td>
                    <td className="border p-2">BCA</td>
                    <td className="border p-2">ken@gmail.com</td>
                    <td className="border p-2">9874561230</td>
                    <td className="border p-2">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </td>
                    <td className="border p-2">
                      <a href="#" className="text-blue-700 underline">
                        Resume
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

<Modal className='rounded-2xl shadow'  show={openModal} size="2xl" onClose={onCloseModal} popup>
        <ModalHeader className='text-center ps-30' style={{ backgroundColor: "#1f2438ff"  }}>Application Form</ModalHeader>
        <ModalBody style={{ backgroundColor: "white" }}>
          <div className="space-y-6 pt-5">
           
            <div >
              <div className='flex'>
                <div className='w-1/2'><div className="mb-2 block text-black dark:text-black">
                
              </div><input
        type="text"
        placeholder="Job Title"
        className="w-full p-2 mt-5  border rounded"
      /></div>
                <div className='w-1/2'><div className="mb-2 block text-black dark:text-black">
               
              </div> <input
        type="text"
        placeholder="Location"
        className="w-full p-2 mt-5 ms-2 border rounded"
      /></div>
              </div>

              <div className='flex'>
                <div className='w-1/2'><div className="mb-2 block text-black dark:text-black">
               
              </div> <input
        type="text"
        placeholder="Job Type"
        className="w-full p-2 mt-5 border rounded"
      /></div>
                <div className='w-1/2'><div className="mb-2  text-black dark:text-black">
                
              </div> <input
        type="number"
        placeholder="Salary"
        className="w-full p-2 mt-5 ms-2 border rounded"
      />
      
     
      
      </div>
              </div>
               <div className='flex'>
                <div className='w-1/2'><div className="mb-2 block text-black dark:text-black">
               
              </div> <input
        type="text"
        placeholder="Qualification"
        className="w-full p-2 mt-5 border rounded"
      /></div>
                <div className='w-1/2'><div className="mb-2  text-black dark:text-black">
                
              </div> <input
        type="number"
        placeholder="Experience"
        className="w-full p-2 mt-5 ms-2 border rounded"
      />
      
     
      
      </div>
              </div>


                <textarea 
        placeholder="Description"
        className="w-full p-2 mt-5 border rounded"
      />
    
            </div>
           
           
            <div className="w-full flex">
              <div className='w-1/2 ms-100 ' ><Button>Reset</Button></div>
              <div className='w-1/2 '><Button style={{ backgroundColor: "#1f5a31ff" }}>Add</Button></div>
              
            </div>
            
          </div>
        </ModalBody>
            </Modal>


    </div>
  );
}

export default AdminCareers;
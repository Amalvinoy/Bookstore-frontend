import React, { useState, useEffect } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
import Header from "../../users/components/Header";
import { Button, Modal, ModalBody, ModalHeader } from "flowbite-react";
import { postJobAPI } from "../../services/allAPI";

function AdminCareers() {
  const [job, setJob] = useState({
    title: "",
    location: "",
    type: "",
    salary: "",
    qualification: "",
    experience: "",
    description: ""
  });

  const [activeTab, setActiveTab] = useState("jobpost");
  const [openModal, setOpenModal] = useState(false);

  // ⬅️ NEW: Store token just like AddBook component
  const [token, setToken] = useState("");

  useEffect(() => {
    const t = sessionStorage.getItem("token");
    setToken(t);
  }, []);

  // Update form fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setJob((prev) => ({ ...prev, [name]: value }));
  };

  // Submit job posting with token authentication
  const handleAddJob = async () => {
    try {
      if (
        job.title === "" ||
        job.location === "" ||
        job.type === "" ||
        job.salary === "" ||
        job.qualification === "" ||
        job.experience === "" ||
        job.description === ""
      ) {
        alert("Please fill all fields");
        return;
      }

      const updatedToken = token ? token.replace(/"/g, "") : "";

      if (!updatedToken) {
        alert("You are not authenticated.");
        return;
      }

      const reqHeader = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${updatedToken}`
      };

      const response = await postJobAPI(job, reqHeader);

      if (response.status === 200 || response.status === 201) {
        alert("Job Posted Successfully!");

        setJob({
          title: "",
          location: "",
          type: "",
          salary: "",
          qualification: "",
          experience: "",
          description: ""
        });

        setOpenModal(false);
      }
    } catch (error) {
      console.error("Error posting job:", error);
      alert("Failed to post job!");
    }
  };

  const onCloseModal = () => {
    setOpenModal(false);
  };

  return (
    <div>
      <Header />
      <AdminHeader />

      <div className="flex min-h-screen">
        <div className="w-1/5 bg-gray-100 p-4">
          <AdminSidebar />
        </div>

        <div className="w-4/5 p-6">
          <h2 className="text-center text-2xl font-semibold mb-6">Careers</h2>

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

          {activeTab === "jobpost" && (
            <div>
              <div className="flex justify-end mb-4">
                <button
                  onClick={() => setOpenModal(true)}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Add Job +
                </button>
              </div>

              <div className="border p-4 rounded mb-4 shadow">
                <h3 className="text-lg font-bold">Frontend Developer</h3>
                <p>📍 Kochi</p>
                <p>Type: Full-time</p>
                <p>Salary: ₹25000 - ₹35000</p>
                <button className="bg-red-600 text-white px-4 py-1 mt-2 rounded hover:bg-red-700">
                  Delete
                </button>
              </div>
            </div>
          )}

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
                    <td className="border p-2">Lorem ipsum...</td>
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

      {/* Modal */}
      <Modal className="rounded-2xl shadow" show={openModal} size="2xl" onClose={onCloseModal} popup>
        <ModalHeader className="text-center" style={{ backgroundColor: "#1f2438ff" }}>
          Add Job
        </ModalHeader>
        <ModalBody style={{ backgroundColor: "white" }}>
          <div className="space-y-6 pt-5">
            <div className="flex gap-3">
              <input
                type="text"
                name="title"
                placeholder="Job Title"
                value={job.title}
                onChange={handleChange}
                className="w-1/2 p-2 border rounded"
              />
              <input
                type="text"
                name="location"
                placeholder="Location"
                value={job.location}
                onChange={handleChange}
                className="w-1/2 p-2 border rounded"
              />
            </div>

            <div className="flex gap-3">
              <input
                type="text"
                name="type"
                placeholder="Job Type"
                value={job.type}
                onChange={handleChange}
                className="w-1/2 p-2 border rounded"
              />
              <input
                type="number"
                name="salary"
                placeholder="Salary"
                value={job.salary}
                onChange={handleChange}
                className="w-1/2 p-2 border rounded"
              />
            </div>

            <div className="flex gap-3">
              <input
                type="text"
                name="qualification"
                placeholder="Qualification"
                value={job.qualification}
                onChange={handleChange}
                className="w-1/2 p-2 border rounded"
              />
              <input
                type="number"
                name="experience"
                placeholder="Experience"
                value={job.experience}
                onChange={handleChange}
                className="w-1/2 p-2 border rounded"
              />
            </div>

            <textarea
              name="description"
              placeholder="Description"
              value={job.description}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />

            <div className="flex justify-between">
              <Button
                color="gray"
                onClick={() =>
                  setJob({
                    title: "",
                    location: "",
                    type: "",
                    salary: "",
                    qualification: "",
                    experience: "",
                    description: ""
                  })
                }
              >
                Reset
              </Button>

              <Button style={{ backgroundColor: "#1f5a31ff" }} onClick={handleAddJob}>
                Add Job
              </Button>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </div>
  );
}

export default AdminCareers;

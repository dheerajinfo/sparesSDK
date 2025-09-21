import React, { useEffect, useState } from "react";
import API from "../services/api";
import Button from "../library/components/Button";
import Table from "../library/components/Table/Table";
import TableBody from "../library/components/Table/TableBody";
import TableCell from "../library/components/Table/TableCell";
import TableHead from "../library/components/Table/TableHead";
import TableHeader from "../library/components/Table/TableHeader";
import TableRow from "../library/components/Table/TableRow";
import TableEmpty from "../library/components/Table/TableEmpty";
import Modal from '../library/components/Modal/Modal';
import ModalContent from "../library/components/Modal/ModalContent";

const sanitizeInput = (str, maxLength = 100) => {
  if (!str) return "";
  const temp = str.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return temp.slice(0, maxLength);
};

function TableDemo() {
  const [tableData, setTableData] = useState([]);
  const[openModal, setOpenModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [newUser, setNewUser] = useState({
    userName: "",
    contact: "",
    social: "",
    relevancy: "",
  });

  const fetchData = async () => {
    try {
      const res = await API.get("/items");
      setTableData(res.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

const handleAdd = async () => {
  if (!newUser.userName.trim()) {
    setErrorMessage("User Name is required");
    setOpenModal(true);  
    return;
  }

  const sanitizedUser = {
    userName: sanitizeInput(newUser.userName, 50),
    contact: sanitizeInput(newUser.contact, 50),
    social: sanitizeInput(newUser.social, 50),
    relevancy: sanitizeInput(newUser.relevancy, 50),
  };

  try {
    const res = await API.post("/items", sanitizedUser);
    if (res.status === 201) {
      setNewUser({ userName: "", contact: "", social: "", relevancy: "" });
      fetchData();
      setErrorMessage(""); 
      setOpenModal(false); 
    } else {
      setErrorMessage("Failed to add item. Please try again.");
      setOpenModal(true); 
    }
  } catch (err) {
    setErrorMessage(
      err.response?.data?.message || "Error adding item. Please try again."
    );
    setOpenModal(true); 
  }
};

const handleDelete = async (id) => {
  try {
    const res = await API.delete(`/items/${id}`);
    if (res.status === 200) {
      fetchData();
    } else {
      setErrorMessage("Failed to delete item. Please try again.");
      setOpenModal(true);
    }
  } catch (err) {
    setErrorMessage(
      err.response?.data?.message || "Error deleting item. Please try again."
    );
    setOpenModal(true);
  }
};



  return (
    <>
    <Modal>
      {openModal && (
        <ModalContent className='text-white bg-surface p-4'>
          <h1 className="text-xl">Error</h1>
          <p className='text-base'>{errorMessage}</p>
          <Button
            className='border text-sm h-10 px-2 border-white border-opacity-10'
            onClick={() => setOpenModal(false)}
          >
            Close
          </Button>
        </ModalContent>
      )}
    </Modal>
    <div className="flex flex-col gap-4 w-full">
      <Table className="w-full">
        <TableHeader>
          <TableRow className="grid bg-black text-sm font-normal tracking-wider grid-cols-3 lg:grid-cols-5 w-full border-b border-white/10 h-12">
            <TableHead className="text-white text-center text-nowrap">User Name</TableHead>
            <TableHead className="text-white text-center">Contact</TableHead>
            <TableHead className="text-white text-center hidden lg:flex">Social</TableHead>
            <TableHead className="text-white text-center hidden lg:flex">Relevancy</TableHead>
            <TableHead className="text-white text-center">Actions</TableHead>
          </TableRow>

          <TableRow className="grid bg-black grid-cols-3 lg:grid-cols-5 border-b border-white/10 h-12">
            <TableHead className="text-center">
              <input
                type="text"
                placeholder="User Name"
                value={newUser.userName}
                onChange={(e) =>
                  setNewUser({ ...newUser, userName: e.target.value })
                }
                className="text-white bg-black w-32 h-8 font-thin tracking-widest text-sm placeholder:text-white placeholder:text-sm placeholder:tracking-widest placeholder:opacity-40 placeholder:font-thin focus:outline-none focus:ring-none focus:border-white/30"
              />
            </TableHead>
            <TableHead className="text-center">
              <input
                type="text"
                placeholder="Contact"
                value={newUser.contact}
                onChange={(e) =>
                  setNewUser({ ...newUser, contact: e.target.value })
                }
                className="text-white bg-black w-32 h-8 font-thin tracking-widest text-sm placeholder:text-white placeholder:text-sm placeholder:tracking-widest placeholder:opacity-40 placeholder:font-thin focus:outline-none focus:ring-none focus:border-white/30"
              />
            </TableHead>
            <TableHead className="hidden lg:flex text-center">
              <input
                type="text"
                placeholder="Social"
                value={newUser.social}
                onChange={(e) =>
                  setNewUser({ ...newUser, social: e.target.value })
                }
                className="text-white bg-black w-32 h-8 font-thin tracking-widest text-sm placeholder:text-white placeholder:text-sm placeholder:tracking-widest placeholder:opacity-40 placeholder:font-thin focus:outline-none focus:ring-none focus:border-white/30"
              />
            </TableHead>
            <TableHead className="hidden lg:flex text-center">
              <input
                type="text"
                placeholder="Relevancy"
                value={newUser.relevancy}
                onChange={(e) =>
                  setNewUser({ ...newUser, relevancy: e.target.value })
                }
                className="text-white bg-black w-32 h-8 font-thin tracking-widest text-sm placeholder:text-white placeholder:text-sm placeholder:tracking-widest placeholder:opacity-40 placeholder:font-thin focus:outline-none focus:ring-none focus:border-white/30"
              />
            </TableHead>
            <TableHead className="text-center">
              <button
                onClick={handleAdd}
                className="px-2 py-1 text-xs bg-elevation rounded"
              >
                Add
              </button>
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {tableData.length === 0 ? (
            <TableEmpty showButton={false} />
          ) : (
            tableData.map((row) => (
              <TableRow
                key={row._id}
                className="grid grid-cols-3 lg:grid-cols-5 bg-black text-white text-sm font-thin border-b border-white/10 h-12"
              >
                <TableCell className="text-center overflow-x-auto noscrollbar">{sanitizeInput(row.userName)}</TableCell>
                <TableCell className="text-center overflow-x-auto noscrollbar">{sanitizeInput(row.contact)}</TableCell>
                <TableCell className="hidden lg:flex text-center overflow-x-auto noscrollbar">{sanitizeInput(row.social)}</TableCell>
                <TableCell className="hidden lg:flex text-center overflow-x-auto noscrollbar">{sanitizeInput(row.relevancy)}</TableCell>
                <TableCell className="text-center">
                  <button
                    onClick={() => handleDelete(row._id)}
                    className="px-2 py-1 text-xs bg-elevation rounded"
                  >
                    Delete
                  </button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
    </>
  );
}

export default TableDemo;

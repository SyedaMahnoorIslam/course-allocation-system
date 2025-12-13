
// import React, { useEffect, useState } from "react";
// import { useForm } from "react-hook-form";
// import { FiX } from "react-icons/fi";
// import {
//   PageContainer,
//   HeaderBar,
//   HeaderTitle,
//   AddButton,
//   ModalOverlay,
//   ModalContent,
//   CloseButton,
//   Form,
//   FormRow,
//   Label,
//   Input,
//   Select,
//   SubmitButton,
//   TableContainer,
//   Table,
//   TableHeader,
//   TableRow,
//   TableData,
// } from "./style";

// // ===== Firebase Imports =====
// import { db } from "../../../firebase";
// import {
//   collection,
//   addDoc,
//   getDocs,
//   deleteDoc,
//   doc,
//   updateDoc,
// } from "firebase/firestore";

// const ManageTeachers = () => {
//   const [showModal, setShowModal] = useState(false);
//   const [teachers, setTeachers] = useState([]);
//   const [courses, setCourses] = useState([]);
//   const [departments, setDepartments] = useState([]); 
//   const [editId, setEditId] = useState(null);
//   const { register, handleSubmit, reset, setValue } = useForm();

//   const teachersCollection = collection(db, "teachers");
//   const coursesCollection = collection(db, "courses");
//   const departmentsCollection = collection(db, "departments"); 

//   // ===== Fetch all teachers =====
//   const fetchTeachers = async () => {
//     try {
//       const snapshot = await getDocs(teachersCollection);
//       const data = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));
//       setTeachers(data);
//     } catch (error) {
//       console.error("Error fetching teachers:", error);
//     }
//   };

//   // ===== Fetch all courses =====
//   const fetchCourses = async () => {
//     try {
//       const snapshot = await getDocs(coursesCollection);
//       const data = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));
//       setCourses(data);
//     } catch (error) {
//       console.error("Error fetching courses:", error);
//     }
//   };

//   // ===== Fetch all departments =====
//  const fetchDepartments = async () => {
//   try {
//     const snapshot = await getDocs(departmentsCollection);
//     snapshot.forEach((doc) => {
//       const data = doc.data();
//       const deptNames = Object.keys(data).filter(key => key !== "id"); // remove "id"
//       const formatted = deptNames.map((d) => ({ id: d, name: data[d] }));
//       setDepartments(formatted);
//       console.log("Departments fetched:", formatted);
//     });
//   } catch (error) {
//     console.error("Error fetching departments:", error);
//   }
// };

//   useEffect(() => {
//     fetchTeachers();
//     fetchCourses();
//     fetchDepartments();
//   }, []);

//   // ===== Add or Update Teacher =====
//   const onSubmit = async (data) => {
//     try {
//       if (editId) {
//         const teacherRef = doc(db, "teachers", editId);
//         await updateDoc(teacherRef, data);
//         console.log("Teacher updated successfully");
//       } else {
//         await addDoc(teachersCollection, data);
//         console.log("Teacher added successfully");
//       }

//       setShowModal(false);
//       reset();
//       setEditId(null);
//       fetchTeachers();
//     } catch (error) {
//       console.error("Error adding/updating teacher:", error);
//     }
//   };

//   // ===== Delete Teacher =====
//   const handleDelete = async (id) => {
//     try {
//       await deleteDoc(doc(db, "teachers", id));
//       console.log("Teacher deleted successfully");
//       fetchTeachers();
//     } catch (error) {
//       console.error("Error deleting teacher:", error);
//     }
//   };

//   // ===== Edit Teacher =====
//   const handleEdit = (teacher) => {
//     setShowModal(true);
//     setEditId(teacher.id);
//     Object.keys(teacher).forEach((key) => {
//       if (key !== "id") setValue(key, teacher[key]);
//     });
//   };

//   return (
//     <PageContainer>
//       <HeaderBar>
//         <HeaderTitle>Manage Teachers</HeaderTitle>
//       </HeaderBar>

//       <AddButton
//         onClick={() => {
//           reset();
//           setEditId(null);
//           setShowModal(true);
//         }}
//       >
//         + Add Teacher
//       </AddButton>

//       {showModal && (
//         <ModalOverlay>
//           <ModalContent>
//             <CloseButton
//               onClick={() => {
//                 setShowModal(false);
//                 reset();
//                 setEditId(null);
//               }}
//             >
//               <FiX size={22} />
//             </CloseButton>

//             <h2>{editId ? "Edit Teacher" : "Add New Teacher"}</h2>

//             <Form onSubmit={handleSubmit(onSubmit)}>
//               {/* Name */}
//               <FormRow>
//                 <Label>Name</Label>
//                 <Input
//                   {...register("name", { required: true })}
//                   placeholder="Enter teacher name"
//                 />
//               </FormRow>

//               {/* Department */}
//               <FormRow>
//                 <Label>Department</Label>
//                 <Select {...register("department", { required: true })}>
//                   <option value="">Select Department</option>
//                   {departments.map((d) => (
//                     <option key={d.id} value={d.name}>
//                       {d.name}
//                     </option>
//                   ))}
//                 </Select>
//               </FormRow>

//               {/* Highest Qualification */}
//               <FormRow>
//                 <Label>Highest Qualification</Label>
//                 <Select {...register("qualification", { required: true })}>
//                   <option value="">Select Qualification</option>
//                   <option value="BSc">BSc</option>
//                   <option value="MSc">MSc</option>
//                   <option value="PhD">PhD</option>
//                   <option value="PostDoc">PostDoc</option>
//                 </Select>
//               </FormRow>

//               {/* Preferred Courses */}
//               {[1, 2, 3].map((n) => (
//                 <FormRow key={n}>
//                   <Label>{n}st Preferred Course</Label>
//                   <Select {...register(`preferred${n}`)}>
//                     <option value="">Select Course</option>
//                     {courses.map((course) => (
//                       <option key={course.id} value={course.name}>
//                         {course.name}
//                       </option>
//                     ))}
//                   </Select>
//                 </FormRow>
//               ))}

//               {/* Max Credit Hours */}
//               <FormRow>
//                 <Label>Maximum Credit Hours</Label>
//                 <Input
//                   type="number"
//                   {...register("maxCredits", { required: true })}
//                   placeholder="e.g. 12"
//                 />
//               </FormRow>

//               <SubmitButton type="submit">
//                 {editId ? "Update Teacher" : "Add Teacher"}
//               </SubmitButton>
//             </Form>
//           </ModalContent>
//         </ModalOverlay>
//       )}

//       {/* Teacher Table */}
//       <TableContainer>
//         <Table>
//           <thead>
//             <TableRow>
//               <TableHeader>Name</TableHeader>
//               <TableHeader>Department</TableHeader>
//               <TableHeader>Qualification</TableHeader>
//               <TableHeader>Preferred Courses</TableHeader>
//               <TableHeader>Max Credit Hours</TableHeader>
//               <TableHeader>Actions</TableHeader>
//             </TableRow>
//           </thead>
//           <tbody>
//             {teachers.length > 0 ? (
//               teachers.map((teacher, index) => (
//                 <TableRow key={index}>
//                   <TableData>{teacher.name}</TableData>
//                   <TableData>{teacher.department}</TableData>
//                   <TableData>{teacher.qualification}</TableData>
//                   <TableData>
//                     {teacher.preferred1}, {teacher.preferred2}, {teacher.preferred3}
//                   </TableData>
//                   <TableData>{teacher.maxCredits}</TableData>
//                   <TableData>
//                     <button className="edit-btn" onClick={() => handleEdit(teacher)}>Edit</button>
//                     <button className="delete-btn" onClick={() => handleDelete(teacher.id)}>Delete</button>
//                   </TableData>
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableData colSpan="6" style={{ textAlign: "center" }}>
//                   No teachers found.
//                 </TableData>
//               </TableRow>
//             )}
//           </tbody>
//         </Table>
//       </TableContainer>
//     </PageContainer>
//   );
// };

// export default ManageTeachers;
// import React, { useEffect, useState } from "react";
// import { useForm } from "react-hook-form";
// import { FiX } from "react-icons/fi";
// import * as XLSX from "xlsx";
// import {
//   PageContainer,
//   HeaderBar,
//   HeaderTitle,
//   AddButton,
//   ModalOverlay,
//   ModalContent,
//   CloseButton,
//   Form,
//   FormRow,
//   Label,
//   Input,
//   Select,
//   SubmitButton,
//   TableContainer,
//   Table,
//   TableHeader,
//   TableRow,
//   TableData,
// } from "./style";

// // ===== Firebase Imports =====
// import { db } from "../../../firebase";
// import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";

// const ManageTeachers = () => {
//   const [showModal, setShowModal] = useState(false);
//   const [teachers, setTeachers] = useState([]);
//   const [courses, setCourses] = useState([]);
//   const [departments, setDepartments] = useState([]);
//   const [editId, setEditId] = useState(null);
//   const { register, handleSubmit, reset, setValue } = useForm();

//   const teachersCollection = collection(db, "teachers");
//   const coursesCollection = collection(db, "courses");
//   const departmentsCollection = collection(db, "departments");

//   // ===== Fetch all teachers =====
//   const fetchTeachers = async () => {
//     try {
//       const snapshot = await getDocs(teachersCollection);
//       const data = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));
//       setTeachers(data);
//     } catch (error) {
//       console.error("Error fetching teachers:", error);
//     }
//   };

//   // ===== Fetch all courses =====
//   const fetchCourses = async () => {
//     try {
//       const snapshot = await getDocs(coursesCollection);
//       const data = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));
//       setCourses(data);
//     } catch (error) {
//       console.error("Error fetching courses:", error);
//     }
//   };

//   // ===== Fetch all departments =====
//   const fetchDepartments = async () => {
//     try {
//       const snapshot = await getDocs(departmentsCollection);
//       snapshot.forEach((doc) => {
//         const data = doc.data();
//         const deptNames = Object.keys(data).filter(key => key !== "id"); 
//         const formatted = deptNames.map((d) => ({ id: d, name: data[d] }));
//         setDepartments(formatted);
//       });
//     } catch (error) {
//       console.error("Error fetching departments:", error);
//     }
//   };

//   useEffect(() => {
//     fetchTeachers();
//     fetchCourses();
//     fetchDepartments();
//   }, []);

//   // ===== Add or Update Teacher =====
//   const onSubmit = async (data) => {
//     try {
//       if (editId) {
//         const teacherRef = doc(db, "teachers", editId);
//         await updateDoc(teacherRef, data);
//         console.log("Teacher updated successfully");
//       } else {
//         await addDoc(teachersCollection, data);
//         console.log("Teacher added successfully");
//       }

//       setShowModal(false);
//       reset();
//       setEditId(null);
//       fetchTeachers();
//     } catch (error) {
//       console.error("Error adding/updating teacher:", error);
//     }
//   };

//   // ===== Delete Teacher =====
//   const handleDelete = async (id) => {
//     try {
//       await deleteDoc(doc(db, "teachers", id));
//       console.log("Teacher deleted successfully");
//       fetchTeachers();
//     } catch (error) {
//       console.error("Error deleting teacher:", error);
//     }
//   };

//   // ===== Edit Teacher =====
//   const handleEdit = (teacher) => {
//     setShowModal(true);
//     setEditId(teacher.id);
//     Object.keys(teacher).forEach((key) => {
//       if (key !== "id") setValue(key, teacher[key]);
//     });
//   };

//   // ===== Excel Upload Handler =====
//   const handleExcelUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.onload = (evt) => {
//       const data = evt.target.result;
//       const workbook = XLSX.read(data, { type: "binary" });
//       const sheetName = workbook.SheetNames[0];
//       const sheet = workbook.Sheets[sheetName];
//       const jsonData = XLSX.utils.sheet_to_json(sheet);
//       uploadTeachersFromExcel(jsonData);
//     };
//     reader.readAsBinaryString(file);
//   };

//   // ===== Upload Parsed Excel Data to Firestore =====
//   const uploadTeachersFromExcel = async (data) => {
//     try {
//       for (let item of data) {
//         // Optional: validate required fields
//         if (!item.name || !item.department) continue;

//         await addDoc(teachersCollection, {
//           name: item.name,
//           department: item.department,
//           qualification: item.qualification || "",
//           preferred1: item.preferred1 || "",
//           preferred2: item.preferred2 || "",
//           preferred3: item.preferred3 || "",
//           maxCredits: item.maxCredits || 0,
//         });
//       }
//       alert("Teachers uploaded successfully!");
//       fetchTeachers();
//     } catch (error) {
//       console.error("Error uploading teachers:", error);
//     }
//   };

//   return (
//     <PageContainer>
//       <HeaderBar>
//         <HeaderTitle>Manage Teachers</HeaderTitle>
//       </HeaderBar>

//       {/* Add Teacher Button */}
//       <AddButton
//         onClick={() => {
//           reset();
//           setEditId(null);
//           setShowModal(true);
//         }}
//       >
//         + Add Teacher
//       </AddButton>

//       {/* Upload Excel Button */}
//       <AddButton as="label" style={{ marginLeft: "10px", cursor: "pointer" }}>
//         + Upload Excel
//         <input type="file" accept=".xlsx,.csv" style={{ display: "none" }} onChange={handleExcelUpload} />
//       </AddButton>

//       {showModal && (
//         <ModalOverlay>
//           <ModalContent>
//             <CloseButton
//               onClick={() => {
//                 setShowModal(false);
//                 reset();
//                 setEditId(null);
//               }}
//             >
//               <FiX size={22} />
//             </CloseButton>

//             <h2>{editId ? "Edit Teacher" : "Add New Teacher"}</h2>

//             <Form onSubmit={handleSubmit(onSubmit)}>
//               {/* Name */}
//               <FormRow>
//                 <Label>Name</Label>
//                 <Input {...register("name", { required: true })} placeholder="Enter teacher name" />
//               </FormRow>

//               {/* Department */}
//               <FormRow>
//                 <Label>Department</Label>
//                 <Select {...register("department", { required: true })}>
//                   <option value="">Select Department</option>
//                   {departments.map((d) => (
//                     <option key={d.id} value={d.name}>{d.name}</option>
//                   ))}
//                 </Select>
//               </FormRow>

//               {/* Qualification */}
//               <FormRow>
//                 <Label>Highest Qualification</Label>
//                 <Select {...register("qualification", { required: true })}>
//                   <option value="">Select Qualification</option>
//                   <option value="BSc">BSc</option>
//                   <option value="MSc">MSc</option>
//                   <option value="PhD">PhD</option>
//                   <option value="PostDoc">PostDoc</option>
//                 </Select>
//               </FormRow>

//               {/* Preferred Courses */}
//               {[1, 2, 3].map((n) => (
//                 <FormRow key={n}>
//                   <Label>{n}st Preferred Course</Label>
//                   <Select {...register(`preferred${n}`)}>
//                     <option value="">Select Course</option>
//                     {courses.map((course) => (
//                       <option key={course.id} value={course.name}>{course.name}</option>
//                     ))}
//                   </Select>
//                 </FormRow>
//               ))}

//               {/* Max Credit Hours */}
//               <FormRow>
//                 <Label>Maximum Credit Hours</Label>
//                 <Input type="number" {...register("maxCredits", { required: true })} placeholder="e.g. 12" />
//               </FormRow>

//               <SubmitButton type="submit">{editId ? "Update Teacher" : "Add Teacher"}</SubmitButton>
//             </Form>
//           </ModalContent>
//         </ModalOverlay>
//       )}

//       {/* Teacher Table */}
//       <TableContainer>
//         <Table>
//           <thead>
//             <TableRow>
//               <TableHeader>Name</TableHeader>
//               <TableHeader>Department</TableHeader>
//               <TableHeader>Qualification</TableHeader>
//               <TableHeader>Preferred Courses</TableHeader>
//               <TableHeader>Max Credit Hours</TableHeader>
//               <TableHeader>Actions</TableHeader>
//             </TableRow>
//           </thead>
//           <tbody>
//             {teachers.length > 0 ? (
//               teachers.map((teacher, index) => (
//                 <TableRow key={index}>
//                   <TableData>{teacher.name}</TableData>
//                   <TableData>{teacher.department}</TableData>
//                   <TableData>{teacher.qualification}</TableData>
//                   <TableData>{teacher.preferred1}, {teacher.preferred2}, {teacher.preferred3}</TableData>
//                   <TableData>{teacher.maxCredits}</TableData>
//                   <TableData>
//                     <button className="edit-btn" onClick={() => handleEdit(teacher)}>Edit</button>
//                     <button className="delete-btn" onClick={() => handleDelete(teacher.id)}>Delete</button>
//                   </TableData>
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableData colSpan="6" style={{ textAlign: "center" }}>No teachers found.</TableData>
//               </TableRow>
//             )}
//           </tbody>
//         </Table>
//       </TableContainer>
//     </PageContainer>
//   );
// };

// export default ManageTeachers;
// src/components/ManageTeachers/ManageTeachers.jsx

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FiX } from "react-icons/fi";
import * as XLSX from "xlsx";
import {
  PageContainer,
  HeaderBar,
  HeaderTitle,
  AddButton,
  ModalOverlay,
  ModalContent,
  CloseButton,
  Form,
  FormRow,
  Label,
  Input,
  Select,
  SubmitButton,
  TableContainer,
  Table,
  TableHeader,
  TableRow,
  TableData,
} from "./style";

// ===== Firebase Imports =====
import { db } from "../../../firebase";
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";

const ManageTeachers = () => {
  const [showModal, setShowModal] = useState(false);
  const [teachers, setTeachers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [editId, setEditId] = useState(null);
  const { register, handleSubmit, reset, setValue } = useForm();

  const teachersCollection = collection(db, "teachers");
  const coursesCollection = collection(db, "courses");
  const departmentsCollection = collection(db, "departments");

  // ===== Fetch Data (Unchanged) =====
  const fetchTeachers = async () => { /* ... (Logic remains the same) ... */
    try {
      const snapshot = await getDocs(teachersCollection);
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setTeachers(data);
    } catch (error) {
      console.error("Error fetching teachers:", error);
    }
  };

  const fetchCourses = async () => { /* ... (Logic remains the same) ... */
    try {
      const snapshot = await getDocs(coursesCollection);
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setCourses(data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  const fetchDepartments = async () => { /* ... (Logic remains the same) ... */
    try {
      const snapshot = await getDocs(departmentsCollection);
      snapshot.forEach((doc) => {
        const data = doc.data();
        const deptNames = Object.keys(data).filter(key => key !== "id"); 
        const formatted = deptNames.map((d) => ({ id: d, name: data[d] }));
        setDepartments(formatted);
      });
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };

  useEffect(() => {
    fetchTeachers();
    fetchCourses();
    fetchDepartments();
  }, []);

  // ===== Add or Update Teacher (Updated to include expertiseAreas) =====
  const onSubmit = async (data) => {
    try {
      // Clean and format expertiseAreas for storage
      const teacherData = {
        ...data,
        expertiseAreas: data.expertiseAreas
          ? data.expertiseAreas.split(",").map(area => area.trim()).filter(area => area !== "")
          : [],
      };

      if (editId) {
        await updateDoc(doc(db, "teachers", editId), teacherData);
        console.log("Teacher updated successfully");
      } else {
        await addDoc(teachersCollection, teacherData);
        console.log("Teacher added successfully");
      }

      setShowModal(false);
      reset();
      setEditId(null);
      fetchTeachers();
    } catch (error) {
      console.error("Error adding/updating teacher:", error);
    }
  };

  // ===== Delete Teacher (Unchanged) =====
  const handleDelete = async (id) => { /* ... (Logic remains the same) ... */
    try {
      await deleteDoc(doc(db, "teachers", id));
      console.log("Teacher deleted successfully");
      fetchTeachers();
    } catch (error) {
      console.error("Error deleting teacher:", error);
    }
  };

  // ===== Edit Teacher (Updated to include expertiseAreas) =====
  const handleEdit = (teacher) => {
    setShowModal(true);
    setEditId(teacher.id);
    Object.keys(teacher).forEach((key) => {
      if (key !== "id") {
        // Handle expertiseAreas as a comma-separated string for the form
        if (key === 'expertiseAreas' && Array.isArray(teacher[key])) {
            setValue(key, teacher[key].join(', '));
        } else {
            setValue(key, teacher[key]);
        }
      }
    });
  };

  // ===== Excel Upload Handler (Updated to include expertiseAreas) =====
  const uploadTeachersFromExcel = async (data) => {
    try {
      for (let item of data) {
        if (!item.name || !item.department) continue;
        
        // Convert comma-separated string from Excel to array
        const expertiseArray = item.expertiseAreas 
          ? String(item.expertiseAreas).split(',').map(area => area.trim()).filter(area => area !== "") 
          : [];

        await addDoc(teachersCollection, {
          name: item.name,
          department: item.department,
          qualification: item.qualification || "BSc",
          preferred1: item.preferred1 || "",
          preferred2: item.preferred2 || "",
          preferred3: item.preferred3 || "",
          maxCredits: Number(item.maxCredits) || 0,
          expertiseAreas: expertiseArray, // NEW FIELD
        });
      }
      alert("Teachers uploaded successfully!");
      fetchTeachers();
    } catch (error) {
      console.error("Error uploading teachers:", error);
    }
  };
  
  // (handleExcelUpload function remains the same, just calling the updated uploadTeachersFromExcel)
  const handleExcelUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = evt.target.result;
      const workbook = XLSX.read(data, { type: "binary" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(sheet);
      uploadTeachersFromExcel(jsonData);
    };
    reader.readAsBinaryString(file);
  };


  return (
    <PageContainer>
      <HeaderBar>
        <HeaderTitle>Manage Teachers</HeaderTitle>
      </HeaderBar>

      {/* Buttons (No change here) */}
      <AddButton
        onClick={() => {
          reset();
          setEditId(null);
          setShowModal(true);
        }}
      >
        + Add Teacher
      </AddButton>
      <AddButton as="label" style={{ marginLeft: "10px", cursor: "pointer" }}>
        + Upload Excel
        <input type="file" accept=".xlsx,.csv" style={{ display: "none" }} onChange={handleExcelUpload} />
      </AddButton>

      {/* Modal (Updated Form) */}
      {showModal && (
        <ModalOverlay>
          <ModalContent>
            <CloseButton
              onClick={() => {
                setShowModal(false);
                reset();
                setEditId(null);
              }}
            >
              <FiX size={22} />
            </CloseButton>

            <h2>{editId ? "Edit Teacher" : "Add New Teacher"}</h2>

            <Form onSubmit={handleSubmit(onSubmit)}>
              {/* Name and Department (Unchanged) */}
              <FormRow>
                <Label>Name</Label>
                <Input {...register("name", { required: true })} placeholder="Enter teacher name" />
              </FormRow>
              <FormRow>
                <Label>Department</Label>
                <Select {...register("department", { required: true })}>
                  <option value="">Select Department</option>
                  {departments.map((d) => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                </Select>
              </FormRow>

              {/* Qualification (Unchanged) */}
              <FormRow>
                <Label>Highest Qualification</Label>
                <Select {...register("qualification", { required: true })}>
                  <option value="">Select Qualification</option>
                  <option value="BSc">BSc</option>
                  <option value="MSc">MSc</option>
                  <option value="PhD">PhD</option>
                  <option value="PostDoc">PostDoc</option>
                </Select>
              </FormRow>
              
              {/* NEW FORM FIELD: Expertise Areas */}
              <FormRow>
                <Label>Expertise Areas (Comma-separated)</Label>
                <Input 
                  {...register("expertiseAreas")} 
                  placeholder="e.g. Databases, Algorithms, Networking" 
                />
              </FormRow>

              {/* Preferred Courses (Unchanged) */}
              {[1, 2, 3].map((n) => (
                <FormRow key={n}>
                  <Label>{n === 1 ? '1st' : n === 2 ? '2nd' : '3rd'} Preferred Course</Label>
                  <Select {...register(`preferred${n}`)}>
                    <option value="">Select Course</option>
                    {courses.map((course) => (
                      <option key={course.id} value={course.name}>{course.name}</option>
                    ))}
                  </Select>
                </FormRow>
              ))}

              {/* Max Credit Hours (Unchanged) */}
              <FormRow>
                <Label>Maximum Credit Hours</Label>
                <Input type="number" {...register("maxCredits", { required: true })} placeholder="e.g. 12" />
              </FormRow>

              <SubmitButton type="submit">{editId ? "Update Teacher" : "Add Teacher"}</SubmitButton>
            </Form>
          </ModalContent>
        </ModalOverlay>
      )}

      {/* Teacher Table (Updated Table Header and Data) */}
      <TableContainer>
        <Table>
          <thead>
            <TableRow>
              <TableHeader>Name</TableHeader>
              <TableHeader>Department</TableHeader>
              <TableHeader>Qualification</TableHeader>
              <TableHeader>Expertise Areas</TableHeader> {/* NEW HEADER */}
              <TableHeader>Preferred Courses</TableHeader>
              <TableHeader>Max Credit Hours</TableHeader>
              <TableHeader>Actions</TableHeader>
            </TableRow>
          </thead>
          <tbody>
            {teachers.length > 0 ? (
              teachers.map((teacher, index) => (
                <TableRow key={index}>
                  <TableData>{teacher.name}</TableData>
                  <TableData>{teacher.department}</TableData>
                  <TableData>{teacher.qualification}</TableData>
                  <TableData>{(teacher.expertiseAreas || []).join(', ')}</TableData> {/* NEW DATA */}
                  <TableData>{teacher.preferred1}, {teacher.preferred2}, {teacher.preferred3}</TableData>
                  <TableData>{teacher.maxCredits}</TableData>
                  <TableData>
                    <button className="edit-btn" onClick={() => handleEdit(teacher)}>Edit</button>
                    <button className="delete-btn" onClick={() => handleDelete(teacher.id)}>Delete</button>
                  </TableData>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableData colSpan="7" style={{ textAlign: "center" }}>No teachers found.</TableData>
              </TableRow>
            )}
          </tbody>
        </Table>
      </TableContainer>
    </PageContainer>
  );
};

export default ManageTeachers;
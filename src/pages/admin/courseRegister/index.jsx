
// // import React, { useEffect, useState } from "react";
// // import { useForm } from "react-hook-form";
// // import * as XLSX from "xlsx";
// // import { db } from "../../../firebase"; 
// // import {
// //   collection,
// //   addDoc,
// //   getDocs,
// //   deleteDoc,
// //   doc,
// //   updateDoc,
// // } from "firebase/firestore";
// // import {
// //   PageContainer,
// //   HeaderBar,
// //   HeaderTitle,
// //   AddButton,
// //   TableContainer,
// //   Table,
// //   TableHeader,
// //   TableRow,
// //   TableData,
// //   ModalOverlay,
// //   ModalContent,
// //   ModalHeader,
// //   CloseButton,
// //   Form,
// //   Label,
// //   Input,
// //   Select,
// //   SubmitButton,
// // } from "./style";
// // import { FiX } from "react-icons/fi";

// // const ManageCourses = () => {
// //   const [isModalOpen, setIsModalOpen] = useState(false);
// //   const [courses, setCourses] = useState([]);
// //   const [editId, setEditId] = useState(null); 
// //   const { register, handleSubmit, reset, setValue } = useForm();

// //   const coursesRef = collection(db, "courses");

// //   // ===== Fetch Courses =====
// //   const fetchCourses = async () => {
// //     const snapshot = await getDocs(coursesRef);
// //     const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
// //     setCourses(data);
// //   };

// //   useEffect(() => {
// //     fetchCourses();
// //   }, []);

// //   // ===== Add or Update Course =====
// //   const onSubmit = async (data) => {
// //     try {
// //       if (editId) {
// //         const courseDoc = doc(db, "courses", editId);
// //         await updateDoc(courseDoc, {
// //           code: data.courseCode,
// //           name: data.courseName,
// //           hours: Number(data.creditHours),
// //           semester: data.semester,
// //         });
// //       } else {
// //         await addDoc(coursesRef, {
// //           code: data.courseCode,
// //           name: data.courseName,
// //           hours: Number(data.creditHours),
// //           semester: data.semester,
// //         });
// //       }

// //       reset();
// //       setIsModalOpen(false);
// //       setEditId(null);
// //       fetchCourses();
// //     } catch (error) {
// //       console.error("Error adding/updating course: ", error);
// //     }
// //   };

// //   // ===== Delete Course =====
// //   const deleteCourse = async (id) => {
// //     try {
// //       await deleteDoc(doc(db, "courses", id));
// //       fetchCourses();
// //     } catch (error) {
// //       console.error("Error deleting course: ", error);
// //     }
// //   };

// //   // ===== Edit Course =====
// //   const editCourse = (course) => {
// //     setEditId(course.id);
// //     setValue("courseCode", course.code);
// //     setValue("courseName", course.name);
// //     setValue("creditHours", course.hours);
// //     setValue("semester", course.semester);
// //     setIsModalOpen(true);
// //   };

// //   // ===== Excel Upload Handler =====
// //   const handleExcelUpload = (e) => {
// //     const file = e.target.files[0];
// //     if (!file) return;

// //     const reader = new FileReader();
// //     reader.onload = (evt) => {
// //       const data = evt.target.result;
// //       const workbook = XLSX.read(data, { type: "binary" });
// //       const sheetName = workbook.SheetNames[0];
// //       const sheet = workbook.Sheets[sheetName];
// //       const jsonData = XLSX.utils.sheet_to_json(sheet);
// //       uploadCoursesFromExcel(jsonData);
// //     };
// //     reader.readAsBinaryString(file);
// //   };

// //   // ===== Upload Parsed Excel Data to Firestore =====
// //   const uploadCoursesFromExcel = async (data) => {
// //     try {
// //       for (let item of data) {
// //         // Validate required fields
// //         if (!item.courseCode || !item.courseName || !item.creditHours || !item.semester) continue;

// //         await addDoc(coursesRef, {
// //           code: item.courseCode,
// //           name: item.courseName,
// //           hours: Number(item.creditHours),
// //           semester: item.semester,
// //         });
// //       }
// //       alert("Courses uploaded successfully!");
// //       fetchCourses();
// //     } catch (error) {
// //       console.error("Error uploading courses:", error);
// //     }
// //   };

// //   return (
// //     <PageContainer>
// //       {/* Header */}
// //       <HeaderBar>
// //         <HeaderTitle>Manage Courses</HeaderTitle>
// //       </HeaderBar>

// //       {/* Buttons */}
// //       <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
// //         <AddButton
// //           onClick={() => {
// //             reset();
// //             setEditId(null);
// //             setIsModalOpen(true);
// //           }}
// //         >
// //           + Add Course
// //         </AddButton>

// //         {/* Excel Upload Button */}
// //         <AddButton as="label" style={{ cursor: "pointer" }}>
// //           + Upload Excel
// //           <input
// //             type="file"
// //             accept=".xlsx,.csv"
// //             style={{ display: "none" }}
// //             onChange={handleExcelUpload}
// //           />
// //         </AddButton>
// //       </div>

// //       {/* Courses Table */}
// //       <TableContainer>
// //         <Table>
// //           <thead>
// //             <TableRow>
// //               <TableHeader>Course Code</TableHeader>
// //               <TableHeader>Course Name</TableHeader>
// //               <TableHeader>Credit Hours</TableHeader>
// //               <TableHeader>Semester</TableHeader>
// //               <TableHeader>Actions</TableHeader>
// //             </TableRow>
// //           </thead>
// //           <tbody>
// //             {courses.map((course) => (
// //               <TableRow key={course.id}>
// //                 <TableData>{course.code}</TableData>
// //                 <TableData>{course.name}</TableData>
// //                 <TableData>{course.hours}</TableData>
// //                 <TableData>{course.semester}</TableData>
// //                 <TableData>
// //                   <button className="edit-btn" onClick={() => editCourse(course)}>Edit</button>
// //                   <button className="delete-btn" onClick={() => deleteCourse(course.id)}>Delete</button>
// //                 </TableData>
// //               </TableRow>
// //             ))}
// //           </tbody>
// //         </Table>
// //       </TableContainer>

// //       {/* Modal */}
// //       {isModalOpen && (
// //         <ModalOverlay>
// //           <ModalContent>
// //             <ModalHeader>
// //               <h3>{editId ? "Edit Course" : "Add New Course"}</h3>
// //               <CloseButton onClick={() => setIsModalOpen(false)}><FiX size={22} /></CloseButton>
// //             </ModalHeader>

// //             <Form onSubmit={handleSubmit(onSubmit)}>
// //               <Label>Course Code</Label>
// //               <Input {...register("courseCode", { required: true })} placeholder="Enter course code" />

// //               <Label>Course Name</Label>
// //               <Input {...register("courseName", { required: true })} placeholder="Enter course name" />

// //               <Label>Credit Hours</Label>
// //               <Input type="number" {...register("creditHours", { required: true })} placeholder="e.g. 3" />

// //               <Label>Semester</Label>
// //               <Select {...register("semester", { required: true })}>
// //                 <option value="">Select Semester</option>
// //                 <option value="1st">1st</option>
// //                 <option value="2nd">2nd</option>
// //                 <option value="3rd">3rd</option>
// //                 <option value="4th">4th</option>
// //                 <option value="5th">5th</option>
// //                 <option value="6th">6th</option>
// //                 <option value="7th">7th</option>
// //                 <option value="8th">8th</option>
// //               </Select>

// //               <SubmitButton type="submit">{editId ? "Update Course" : "Add Course"}</SubmitButton>
// //             </Form>
// //           </ModalContent>
// //         </ModalOverlay>
// //       )}
// //     </PageContainer>
// //   );
// // };

// // export default ManageCourses;
// import React, { useEffect, useState } from "react";
// import { useForm } from "react-hook-form";
// import * as XLSX from "xlsx";
// import { db } from "../../../firebase"; 
// import {
//   collection,
//   addDoc,
//   getDocs,
//   deleteDoc,
//   doc,
//   updateDoc,
// } from "firebase/firestore";
// import {
//   PageContainer,
//   HeaderBar,
//   HeaderTitle,
//   AddButton,
//   TableContainer,
//   Table,
//   TableHeader,
//   TableRow,
//   TableData,
//   ModalOverlay,
//   ModalContent,
//   ModalHeader,
//   CloseButton,
//   Form,
//   Label,
//   Input,
//   Select,
//   SubmitButton,
// } from "./style";
// import { FiX } from "react-icons/fi";

// const ManageCourses = () => {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [courses, setCourses] = useState([]);
//   const [editId, setEditId] = useState(null);
//   const { register, handleSubmit, reset, setValue } = useForm();

//   const coursesRef = collection(db, "courses");

//   // ===== Departments list =====
//   const departments = [
//     "Computer Science",
//     "Software Engineering",
//     "Information Technology",
//     "Artificial Intelligence",
//     "BBA",
//     "Physics",
//     "English",
//     "Islamiate",
//     "Psychology",
//   ];

//   // ===== Fetch Courses =====
//   const fetchCourses = async () => {
//     const snapshot = await getDocs(coursesRef);
//     const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
//     setCourses(data);
//   };

//   useEffect(() => {
//     fetchCourses();
//   }, []);

//   // ===== Add or Update Course =====
//   const onSubmit = async (data) => {
//     try {
//       if (editId) {
//         const courseDoc = doc(db, "courses", editId);
//         await updateDoc(courseDoc, {
//           code: data.courseCode,
//           name: data.courseName,
//           hours: Number(data.creditHours),
//           semester: data.semester,
//           department: data.department,
//         });
//       } else {
//         await addDoc(coursesRef, {
//           code: data.courseCode,
//           name: data.courseName,
//           hours: Number(data.creditHours),
//           semester: data.semester,
//           department: data.department,
//         });
//       }

//       reset();
//       setIsModalOpen(false);
//       setEditId(null);
//       fetchCourses();
//     } catch (error) {
//       console.error("Error adding/updating course: ", error);
//     }
//   };

//   // ===== Delete Course =====
//   const deleteCourse = async (id) => {
//     try {
//       await deleteDoc(doc(db, "courses", id));
//       fetchCourses();
//     } catch (error) {
//       console.error("Error deleting course: ", error);
//     }
//   };

//   // ===== Edit Course =====
//   const editCourse = (course) => {
//     setEditId(course.id);
//     setValue("courseCode", course.code);
//     setValue("courseName", course.name);
//     setValue("creditHours", course.hours);
//     setValue("semester", course.semester);
//     setValue("department", course.department);
//     setIsModalOpen(true);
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
//       uploadCoursesFromExcel(jsonData);
//     };
//     reader.readAsBinaryString(file);
//   };

//   // ===== Upload Parsed Excel Data to Firestore =====
//   const uploadCoursesFromExcel = async (data) => {
//     try {
//       for (let item of data) {
//         // Validate required fields
//         if (!item.courseCode || !item.courseName || !item.creditHours || !item.semester) continue;

//         await addDoc(coursesRef, {
//           code: item.courseCode,
//           name: item.courseName,
//           hours: Number(item.creditHours),
//           semester: item.semester,
//           department: item.department || "Not specified",
//         });
//       }
//       alert("Courses uploaded successfully!");
//       fetchCourses();
//     } catch (error) {
//       console.error("Error uploading courses:", error);
//     }
//   };

//   return (
//     <PageContainer>
//       {/* Header */}
//       <HeaderBar>
//         <HeaderTitle>Manage Courses</HeaderTitle>
//       </HeaderBar>

//       {/* Buttons */}
//       <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
//         <AddButton
//           onClick={() => {
//             reset();
//             setEditId(null);
//             setIsModalOpen(true);
//           }}
//         >
//           + Add Course
//         </AddButton>

//         {/* Excel Upload Button */}
//         <AddButton as="label" style={{ cursor: "pointer" }}>
//           + Upload Excel
//           <input
//             type="file"
//             accept=".xlsx,.csv"
//             style={{ display: "none" }}
//             onChange={handleExcelUpload}
//           />
//         </AddButton>
//       </div>

//       {/* Courses Table */}
//       <TableContainer>
//         <Table>
//           <thead>
//             <TableRow>
//               <TableHeader>Course Code</TableHeader>
//               <TableHeader>Course Name</TableHeader>
//               <TableHeader>Credit Hours</TableHeader>
//               <TableHeader>Semester</TableHeader>
//               <TableHeader>Department</TableHeader>
//               <TableHeader>Actions</TableHeader>
//             </TableRow>
//           </thead>
//           <tbody>
//             {courses.map((course) => (
//               <TableRow key={course.id}>
//                 <TableData>{course.code}</TableData>
//                 <TableData>{course.name}</TableData>
//                 <TableData>{course.hours}</TableData>
//                 <TableData>{course.semester}</TableData>
//                 <TableData>{course.department || "N/A"}</TableData>
//                 <TableData>
//                   <button className="edit-btn" onClick={() => editCourse(course)}>
//                     Edit
//                   </button>
//                   <button className="delete-btn" onClick={() => deleteCourse(course.id)}>
//                     Delete
//                   </button>
//                 </TableData>
//               </TableRow>
//             ))}
//           </tbody>
//         </Table>
//       </TableContainer>

//       {/* Modal */}
//       {isModalOpen && (
//         <ModalOverlay>
//           <ModalContent>
//             <ModalHeader>
//               <h3>{editId ? "Edit Course" : "Add New Course"}</h3>
//               <CloseButton onClick={() => setIsModalOpen(false)}>
//                 <FiX size={22} />
//               </CloseButton>
//             </ModalHeader>

//             <Form onSubmit={handleSubmit(onSubmit)}>
//               <Label>Course Code</Label>
//               <Input {...register("courseCode", { required: true })} placeholder="Enter course code" />

//               <Label>Course Name</Label>
//               <Input {...register("courseName", { required: true })} placeholder="Enter course name" />

//               <Label>Credit Hours</Label>
//               <Input type="number" {...register("creditHours", { required: true })} placeholder="e.g. 3" />

//               <Label>Semester</Label>
//               <Select {...register("semester", { required: true })}>
//                 <option value="">Select Semester</option>
//                 <option value="1st">1st</option>
//                 <option value="2nd">2nd</option>
//                 <option value="3rd">3rd</option>
//                 <option value="4th">4th</option>
//                 <option value="5th">5th</option>
//                 <option value="6th">6th</option>
//                 <option value="7th">7th</option>
//                 <option value="8th">8th</option>
//               </Select>

//               <Label>Department</Label>
//               <Select {...register("department", { required: true })}>
//                 <option value="">Select Department</option>
//                 {departments.map((dept, idx) => (
//                   <option key={idx} value={dept}>
//                     {dept}
//                   </option>
//                 ))}
//               </Select>

//               <SubmitButton type="submit">
//                 {editId ? "Update Course" : "Add Course"}
//               </SubmitButton>
//             </Form>
//           </ModalContent>
//         </ModalOverlay>
//       )}
//     </PageContainer>
//   );
// };

// export default ManageCourses;
// src/components/ManageCourses/ManageCourses.jsx

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as XLSX from "xlsx";
import { db } from "../../../firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import {
  PageContainer,
  HeaderBar,
  HeaderTitle,
  AddButton,
  TableContainer,
  Table,
  TableHeader,
  TableRow,
  TableData,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  CloseButton,
  Form,
  Label,
  Input,
  Select,
  SubmitButton,
} from "./style";
import { FiX } from "react-icons/fi";

const ManageCourses = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [courses, setCourses] = useState([]);
  const [editId, setEditId] = useState(null);
  const { register, handleSubmit, reset, setValue } = useForm();

  const coursesRef = collection(db, "courses");

  // ===== Lists for Selects =====
  const departments = [
    "Computer Science",
    "Software Engineering",
    "Information Technology",
    "Artificial Intelligence",
    "BBA",
    "Physics",
    "English",
    "Islamiate",
    "Psychology",
  ];
  
  // Qualification list for the new field
  const qualifications = ["BSc", "MSc", "PhD", "PostDoc"];

  // ===== Fetch Courses (No change needed here) =====
  const fetchCourses = async () => {
    const snapshot = await getDocs(coursesRef);
    const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setCourses(data);
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // ===== Add or Update Course (Updated to include minQualification) =====
  const onSubmit = async (data) => {
    try {
      const courseData = {
        code: data.courseCode,
        name: data.courseName,
        hours: Number(data.creditHours),
        semester: data.semester,
        department: data.department,
        minQualification: data.minQualification, // NEW FIELD
      };

      if (editId) {
        await updateDoc(doc(db, "courses", editId), courseData);
      } else {
        await addDoc(coursesRef, courseData);
      }

      reset();
      setIsModalOpen(false);
      setEditId(null);
      fetchCourses();
    } catch (error) {
      console.error("Error adding/updating course: ", error);
    }
  };

  // ===== Delete Course (No change needed here) =====
  const deleteCourse = async (id) => {
    try {
      await deleteDoc(doc(db, "courses", id));
      fetchCourses();
    } catch (error) {
      console.error("Error deleting course: ", error);
    }
  };

  // ===== Edit Course (Updated to include minQualification) =====
  const editCourse = (course) => {
    setEditId(course.id);
    setValue("courseCode", course.code);
    setValue("courseName", course.name);
    setValue("creditHours", course.hours);
    setValue("semester", course.semester);
    setValue("department", course.department);
    setValue("minQualification", course.minQualification); // NEW FIELD
    setIsModalOpen(true);
  };

  // ===== Excel Upload Handler (Updated to include minQualification) =====
  const uploadCoursesFromExcel = async (data) => {
    try {
      for (let item of data) {
        if (!item.courseCode || !item.courseName || !item.creditHours || !item.semester) continue;

        await addDoc(coursesRef, {
          code: item.courseCode,
          name: item.courseName,
          hours: Number(item.creditHours),
          semester: item.semester,
          department: item.department || "Not specified",
          minQualification: item.minQualification || "BSc", // NEW FIELD
        });
      }
      alert("Courses uploaded successfully!");
      fetchCourses();
    } catch (error) {
      console.error("Error uploading courses:", error);
    }
  };
  
  // (handleExcelUpload function remains the same, just calling the updated uploadCoursesFromExcel)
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
      uploadCoursesFromExcel(jsonData);
    };
    reader.readAsBinaryString(file);
  };


  return (
    <PageContainer>
      {/* Header and Buttons (No structural change here) */}
      <HeaderBar>
        <HeaderTitle>Manage Courses</HeaderTitle>
      </HeaderBar>
      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        <AddButton
          onClick={() => {
            reset();
            setEditId(null);
            setIsModalOpen(true);
          }}
        >
          + Add Course
        </AddButton>
        <AddButton as="label" style={{ cursor: "pointer" }}>
          + Upload Excel
          <input
            type="file"
            accept=".xlsx,.csv"
            style={{ display: "none" }}
            onChange={handleExcelUpload}
          />
        </AddButton>
      </div>

      {/* Courses Table (Updated Table Header and Data) */}
      <TableContainer>
        <Table>
          <thead>
            <TableRow>
              <TableHeader>Code</TableHeader>
              <TableHeader>Name</TableHeader>
              <TableHeader>Hours</TableHeader>
              <TableHeader>Semester</TableHeader>
              <TableHeader>Department</TableHeader>
              <TableHeader>Min. Qual.</TableHeader> {/* NEW HEADER */}
              <TableHeader>Actions</TableHeader>
            </TableRow>
          </thead>
          <tbody>
            {courses.map((course) => (
              <TableRow key={course.id}>
                <TableData>{course.code}</TableData>
                <TableData>{course.name}</TableData>
                <TableData>{course.hours}</TableData>
                <TableData>{course.semester}</TableData>
                <TableData>{course.department || "N/A"}</TableData>
                <TableData>{course.minQualification || "N/A"}</TableData> {/* NEW DATA */}
                <TableData>
                  <button className="edit-btn" onClick={() => editCourse(course)}>
                    Edit
                  </button>
                  <button className="delete-btn" onClick={() => deleteCourse(course.id)}>
                    Delete
                  </button>
                </TableData>
              </TableRow>
            ))}
          </tbody>
        </Table>
      </TableContainer>

      {/* Modal (Updated Form) */}
      {isModalOpen && (
        <ModalOverlay>
          <ModalContent>
            <ModalHeader>
              <h3>{editId ? "Edit Course" : "Add New Course"}</h3>
              <CloseButton onClick={() => setIsModalOpen(false)}>
                <FiX size={22} />
              </CloseButton>
            </ModalHeader>

            <Form onSubmit={handleSubmit(onSubmit)}>
              <Label>Course Code</Label>
              <Input {...register("courseCode", { required: true })} placeholder="Enter course code" />

              <Label>Course Name</Label>
              <Input {...register("courseName", { required: true })} placeholder="Enter course name" />

              <Label>Credit Hours</Label>
              <Input type="number" {...register("creditHours", { required: true })} placeholder="e.g. 3" />

              <Label>Semester</Label>
              <Select {...register("semester", { required: true })}>
                <option value="">Select Semester</option>
                <option value="1st">1st</option>
                <option value="2nd">2nd</option>
                <option value="3rd">3rd</option>
                <option value="4th">4th</option>
                <option value="5th">5th</option>
                <option value="6th">6th</option>
                <option value="7th">7th</option>
                <option value="8th">8th</option>
              </Select>

              <Label>Department</Label>
              <Select {...register("department", { required: true })}>
                <option value="">Select Department</option>
                {departments.map((dept, idx) => (
                  <option key={idx} value={dept}>
                    {dept}
                  </option>
                ))}
              </Select>
              
              {/* NEW FORM FIELD: Minimum Qualification */}
              <Label>Minimum Teacher Qualification</Label>
              <Select {...register("minQualification", { required: true })}>
                <option value="">Select Minimum Qualification</option>
                {qualifications.map((qual, idx) => (
                  <option key={idx} value={qual}>
                    {qual}
                  </option>
                ))}
              </Select>

              <SubmitButton type="submit">
                {editId ? "Update Course" : "Add Course"}
              </SubmitButton>
            </Form>
          </ModalContent>
        </ModalOverlay>
      )}
    </PageContainer>
  );
};

export default ManageCourses;
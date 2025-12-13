
import React, { useState } from "react";
import { db } from '../../../firebase';
import { collection, getDocs, doc, setDoc } from "firebase/firestore";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  PageContainer,
  HeaderBar,
  HeaderTitle,
  GenerateButton,
  TableContainer,
  Table,
  TableHeader,
  TableRow,
  TableData,
  CourseBox,
  ActionContainer,
  DownloadButton,
} from "./style";


const GenerateSchedule = () => {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(false);

  // total credit hours
  const totalCreditHours = (courses) =>
    courses.reduce((sum, c) => sum + (c.hours || 0), 0);
    
  // Qualification 
  const qualRank = { BSc: 1, MSc: 2, PhD: 3, PostDoc: 4 };

  // allocation function
  const generateSchedule = async () => {
    setLoading(true);
    setSchedule([]); 

    try {
      const teachersSnapshot = await getDocs(collection(db, "teachers"));
      const coursesSnapshot = await getDocs(collection(db, "courses"));

      let teachersList = teachersSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        expertiseAreas: Array.isArray(doc.data().expertiseAreas) ? doc.data().expertiseAreas : [],
        assignedHours: 0,
        allocatedCourses: []
      }));

      const coursesList = coursesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const unassignedCourses = [];
      
      coursesList.sort((a, b) => b.hours - a.hours);

      for (const course of coursesList) {
        let potentialTeachers = [];

        for (const teacher of teachersList) {
          const courseHours = course.hours || 0;
          
          // 1. Basic Eligibility Check
          if (teacher.assignedHours + courseHours > (teacher.maxCredits || 0)) {
            continue; 
          }
          
          let score = 0;
          
          // 2. Department Match (+5 Points)
          if (teacher.department === course.department) {
            score += 5;
          }
          
          // 3. Preferred Course Match (+3 Points)
          if ([teacher.preferred1, teacher.preferred2, teacher.preferred3].includes(course.name)) {
            score += 3;
          }
          
          // 4. Expertise Match (+4 Points) 
          const courseNameLower = course.name.toLowerCase();
          const courseCodeLower = course.code ? course.code.toLowerCase() : '';
          
          if (teacher.expertiseAreas.some(area => 
              courseNameLower.includes(area.toLowerCase()) || 
              courseCodeLower.includes(area.toLowerCase()))
          ) {
            score += 4;
          }
          
          // 5. Qualification Match (+2 Points)
          const requiredQualRank = qualRank[course.minQualification] || 1;
          const teacherQualRank = qualRank[teacher.qualification] || 1;
          
          if (teacherQualRank >= requiredQualRank) {
            score += 2;
          }
          
          // 6. Qualification Check 
          if (teacherQualRank < requiredQualRank) {
            continue; 
          }

          if (score > 0) {
            potentialTeachers.push({ 
              teacher, 
              score,
              loadFactor: teacher.assignedHours
            });
          }
        } 

        // --- Allocation ---
        if (potentialTeachers.length > 0) {
          potentialTeachers.sort((a, b) => {
            if (b.score !== a.score) {
              return b.score - a.score; // Highest score first
            }
            return a.loadFactor - b.loadFactor; // Least assigned hours first (Tie-breaker)
          });

          const bestTeacher = potentialTeachers[0].teacher;
          const bestScore = potentialTeachers[0].score;
          
          // Update the teacher object in the main list
          const teacherIndex = teachersList.findIndex(t => t.id === bestTeacher.id);
          if (teacherIndex !== -1) {
            teachersList[teacherIndex].allocatedCourses.push({ 
              ...course, 
              matchScore: bestScore 
            });
            teachersList[teacherIndex].assignedHours += course.hours;
          }

        } else {
          // Fallback: No eligible teacher found based on load/qualification.
          unassignedCourses.push({ ...course, matchScore: 0 });
        }
      } // End of course loop

      // **********************************************
      // FINAL REVIEW AND SAVE
      // **********************************************
      
      // Save all allocations (including unassigned) to Firestore
      for (const teacher of teachersList) {
        await setDoc(doc(db, "allocations", teacher.id), {
          name: teacher.name,
          allocatedCourses: teacher.allocatedCourses,
          totalHours: teacher.assignedHours,
        });
      }
      
      // Separate unassigned courses for display
      const finalSchedule = teachersList.map(t => ({
          teacherName: t.name,
          maxCreditHour: t.maxCredits,
          assignedCourses: t.allocatedCourses,
          // Total assigned hours is already updated in teachersList
      }));
      
      if(unassignedCourses.length > 0) {
          finalSchedule.push({
              teacherName: "UNASSIGNED COURSES",
              maxCreditHour: 0,
              assignedCourses: unassignedCourses,
          });
      }


      // Update UI
      setSchedule(finalSchedule);
      alert("Schedule generated successfully based on Priority Score!");


    } catch (error) {
      console.error("Error generating schedule:", error);
      alert("Failed to generate schedule. Check console.");
    }
    setLoading(false);
  };

  // Download Excel (Updated to include Match Score)
  const downloadExcel = () => {
    const wb = XLSX.utils.book_new();
    const wsData = [];
    schedule.forEach(teacher => {
      teacher.assignedCourses.forEach(course => {
        wsData.push({
          Teacher: teacher.teacherName,
          "Course Name": course.name,
          "Course Code": course.code,
          "Credit Hours": course.hours,
          Semester: course.semester || "N/A",
          "Match Score": course.matchScore,
          Note: teacher.teacherName === "UNASSIGNED COURSES" ? "No eligible teacher found" : ""
        });
      });
    });
    const ws = XLSX.utils.json_to_sheet(wsData);
    XLSX.utils.book_append_sheet(wb, ws, "Schedule");
    XLSX.writeFile(wb, "Teacher_Schedule.xlsx");
  };

  // Download PDF (Updated to include Match Score)
  const downloadPDF = () => {
    const docPDF = new jsPDF();
    const tableData = [];
    schedule.forEach(teacher => {
      teacher.assignedCourses.forEach(course => {
        tableData.push([
          teacher.teacherName,
          course.name,
          course.code,
          course.hours,
          course.semester || "N/A",
          course.matchScore,
          teacher.teacherName === "UNASSIGNED COURSES" ? "No eligible teacher found" : ""
        ]);
      });
    });
    autoTable(docPDF, {
      head: [["Teacher", "Course Name", "Code", "Credit Hours", "Semester", "Score", "Note"]],
      body: tableData
    });
    docPDF.save("Teacher_Schedule.pdf");
  };

  return (
    <PageContainer>
      <HeaderBar>
        <HeaderTitle>Generate Schedule (Smart Allocation)</HeaderTitle>
      </HeaderBar>

      <GenerateButton onClick={generateSchedule} disabled={loading}>
        {loading ? "Generating..." : "Generate Allocation"}
      </GenerateButton>

      {schedule.length > 0 && (
        <>
          <TableContainer className="card">
            <Table>
              <thead>
                <TableRow>
                  <TableHeader>Teacher</TableHeader>
                  <TableHeader>Assigned Courses</TableHeader>
                  <TableHeader>Total Credit Hours</TableHeader>
                  <TableHeader>Max Available Credit Hours</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                {schedule.map((teacher, i) => {
                  const totalHours = totalCreditHours(teacher.assignedCourses);
                  const isUnassigned = teacher.teacherName === "UNASSIGNED COURSES";
                  return (
                    <TableRow key={i} style={{ backgroundColor: isUnassigned ? 'var(--color-accent-pink)' : 'inherit' }}>
                      <TableData style={{ fontWeight: isUnassigned ? 'bold' : 'normal', color: isUnassigned ? 'var(--color-alert)' : 'var(--color-text-primary)' }}>
                          {teacher.teacherName}
                      </TableData>
                      <TableData>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                          {teacher.assignedCourses.map((course, index) => (
                            <CourseBox 
                                key={index} 
                                // Highlight courses that got a low score (e.g., score < 5)
                                style={{ 
                                    border: (course.matchScore < 5 && !isUnassigned) ? '2px solid var(--color-alert)' : 'none', 
                                    backgroundColor: (course.matchScore < 5 && !isUnassigned) ? 'var(--color-accent-yellow)' : 'inherit'
                                }}
                            >
                              <h4>{course.name}</h4>
                              <p><strong>Code:</strong> {course.code}</p>
                              <p><strong>Hours:</strong> {course.hours}</p>
                              <p><strong>Semester:</strong> {course.semester || "N/A"}</p>
                              {!isUnassigned && <p style={{fontWeight: 'bold'}}>Score: {course.matchScore}</p>}
                            </CourseBox>
                          ))}
                        </div>
                      </TableData>
                      <TableData>
                        <strong style={{ color: isUnassigned ? 'var(--color-alert)' : 'var(--color-primary)' }}>{totalHours}</strong>
                      </TableData>
                      <TableData>
                        <strong style={{ color: "var(--color-primary)" }}>{teacher.maxCreditHour}</strong>
                      </TableData>
                    </TableRow>
                  );
                })}
              </tbody>
            </Table>
          </TableContainer>

          <ActionContainer>
            <GenerateButton onClick={generateSchedule}>Regenerate</GenerateButton>
            <DownloadButton onClick={downloadExcel}>Download Excel</DownloadButton>
            <DownloadButton onClick={downloadPDF}>Download PDF</DownloadButton>
          </ActionContainer>
        </>
      )}
    </PageContainer>
  );
};

export default GenerateSchedule;
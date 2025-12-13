// // import React, { useEffect, useState } from "react";
// // import {
// //   DashboardContainer,
// //   GreetingSection,
// //   TimeBox,
// //   StatGrid,
// //   StatCard,
// //   StatTitle,
// //   StatValue,
// // } from "./style";
// // import { FiBookOpen, FiUser, FiClock } from "react-icons/fi";

// // const Dashboard = () => {
// //   const [time, setTime] = useState(new Date());
// //   const [greeting, setGreeting] = useState("");

// //   // Update time every second
// //   useEffect(() => {
// //     const timer = setInterval(() => setTime(new Date()), 1000);
// //     return () => clearInterval(timer);
// //   }, []);

// //   // Determine greeting based on time
// //   useEffect(() => {
// //     const hour = time.getHours();
// //     if (hour < 12) setGreeting("Good Morning");
// //     else if (hour < 18) setGreeting("Good Afternoon");
// //     else setGreeting("Good Evening");
// //   }, [time]);

// //   // Fake stats (replace with API data)
// //   const totalTeachers = 12;
// //   const totalCourses = 24;
// //   const totalCreditHours = 72;

// //   const formattedDate = time.toLocaleDateString("en-US", {
// //     weekday: "long",
// //     month: "long",
// //     day: "numeric",
// //     year: "numeric",
// //   });
// //   const formattedTime = time.toLocaleTimeString("en-US", {
// //     hour: "2-digit",
// //     minute: "2-digit",
// //   });

// //   return (
// //     <DashboardContainer>
// //       {/* Greeting and Time */}
// //       <GreetingSection>
// //         <div>
// //           <h2>{greeting}, Syeda 👋</h2>
// //           <p>Welcome back to the Admin Panel</p>
// //         </div>
// //         <TimeBox>
// //           <h3>{formattedTime}</h3>
// //           <p>{formattedDate}</p>
// //         </TimeBox>
// //       </GreetingSection>

// //       {/* Stats Section */}
// //       <StatGrid>
// //         <StatCard>
// //           <FiUser size={40} color="var(--color-primary)" />
// //           <div>
// //             <StatTitle>Total Teachers</StatTitle>
// //             <StatValue>{totalTeachers}</StatValue>
// //           </div>
// //         </StatCard>

// //         <StatCard>
// //           <FiBookOpen size={40} color="var(--color-accent)" />
// //           <div>
// //             <StatTitle>Total Courses</StatTitle>
// //             <StatValue>{totalCourses}</StatValue>
// //           </div>
// //         </StatCard>

// //         <StatCard>
// //           <FiClock size={40} color="var(--color-info)" />
// //           <div>
// //             <StatTitle>Total Credit Hours</StatTitle>
// //             <StatValue>{totalCreditHours}</StatValue>
// //           </div>
// //         </StatCard>
// //       </StatGrid>
// //     </DashboardContainer>
// //   );
// // };

// // export default Dashboard;
// import React, { useEffect, useState } from "react";
// import {
//   DashboardContainer,
//   GreetingSection,
//   TimeBox,
//   StatGrid,
//   StatCard,
//   StatTitle,
//   StatValue,
// } from "./style";
// import { FiBookOpen, FiUser, FiClock } from "react-icons/fi";
// import { db } from "../../../firebase"; // ✅ Import Firebase
// import { collection, getDocs } from "firebase/firestore"; // ✅ Firestore functions

// const Dashboard = () => {
//   const [time, setTime] = useState(new Date());
//   const [greeting, setGreeting] = useState("");
//   const [teachers, setTeachers] = useState([]);
//   const [totalCourses, setTotalCourses] = useState(0);
//   const [totalCreditHours, setTotalCreditHours] = useState(0);

//   // Update time every second
//   useEffect(() => {
//     const timer = setInterval(() => setTime(new Date()), 1000);
//     return () => clearInterval(timer);
//   }, []);

//   // Determine greeting based on time
//   useEffect(() => {
//     const hour = time.getHours();
//     if (hour < 12) setGreeting("Good Morning");
//     else if (hour < 18) setGreeting("Good Afternoon");
//     else setGreeting("Good Evening");
//   }, [time]);

//   // Fetch teachers data from Firestore
//   const fetchTeachers = async () => {
//     try {
//       const snapshot = await getDocs(collection(db, "teachers"));
//       const data = snapshot.docs.map((doc) => doc.data());
//       setTeachers(data);

//       // Calculate total credit hours
//       const totalCredits = data.reduce(
//         (sum, teacher) => sum + (parseInt(teacher.maxCredits) || 0),
//         0
//       );
//       setTotalCreditHours(totalCredits);

//       // Calculate total courses (preferred1, 2, 3 per teacher)
//       const totalCoursesCount = data.reduce((count, teacher) => {
//         let courseCount = 0;
//         if (teacher.preferred1) courseCount++;
//         if (teacher.preferred2) courseCount++;
//         if (teacher.preferred3) courseCount++;
//         return count + courseCount;
//       }, 0);
//       setTotalCourses(totalCoursesCount);
//     } catch (error) {
//       console.error("Error fetching teachers:", error);
//     }
//   };

//   useEffect(() => {
//     fetchTeachers();
//   }, []);

//   const formattedDate = time.toLocaleDateString("en-US", {
//     weekday: "long",
//     month: "long",
//     day: "numeric",
//     year: "numeric",
//   });

//   const formattedTime = time.toLocaleTimeString("en-US", {
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   return (
//     <DashboardContainer>
//       {/* Greeting and Time */}
//       <GreetingSection>
//         <div>
//           <h2>{greeting}, Syeda 👋</h2>
//           <p>Welcome back to the Admin Panel</p>
//         </div>
//         <TimeBox>
//           <h3>{formattedTime}</h3>
//           <p>{formattedDate}</p>
//         </TimeBox>
//       </GreetingSection>

//       {/* Stats Section */}
//       <StatGrid>
//         <StatCard>
//           <FiUser size={40} color="var(--color-primary)" />
//           <div>
//             <StatTitle>Total Teachers</StatTitle>
//             <StatValue>{teachers.length}</StatValue>
//           </div>
//         </StatCard>

//         <StatCard>
//           <FiBookOpen size={40} color="var(--color-accent)" />
//           <div>
//             <StatTitle>Total Preferred Courses</StatTitle>
//             <StatValue>{totalCourses}</StatValue>
//           </div>
//         </StatCard>

//         <StatCard>
//           <FiClock size={40} color="var(--color-info)" />
//           <div>
//             <StatTitle>Total Credit Hours</StatTitle>
//             <StatValue>{totalCreditHours}</StatValue>
//           </div>
//         </StatCard>
//       </StatGrid>
//     </DashboardContainer>
//   );
// };

// export default Dashboard;
import React, { useEffect, useState } from "react";
import {
  DashboardContainer,
  GreetingSection,
  TimeBox,
  StatGrid,
  StatCard,
  StatTitle,
  StatValue,
} from "./style";
import { FiBookOpen, FiUser, FiClock } from "react-icons/fi";
import { db } from "../../../firebase"; // ✅ Firebase import
import { collection, getDocs } from "firebase/firestore"; // ✅ Firestore imports

const Dashboard = () => {
  const [time, setTime] = useState(new Date());
  const [greeting, setGreeting] = useState("");
  const [teachers, setTeachers] = useState([]);
  const [totalCourses, setTotalCourses] = useState(0);
  const [totalCreditHours, setTotalCreditHours] = useState(0);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Greeting based on current hour
  useEffect(() => {
    const hour = time.getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, [time]);

  // Fetch teachers from Firestore
  const fetchTeachers = async () => {
    try {
      const snapshot = await getDocs(collection(db, "teachers"));
      const data = snapshot.docs.map((doc) => doc.data());
      setTeachers(data);

      // Calculate total credit hours
      const totalCredits = data.reduce(
        (sum, teacher) => sum + (parseInt(teacher.maxCredits) || 0),
        0
      );
      setTotalCreditHours(totalCredits);

      // Calculate total courses (from preferred1, 2, 3)
      const totalCoursesCount = data.reduce((count, teacher) => {
        let courseCount = 0;
        if (teacher.preferred1) courseCount++;
        if (teacher.preferred2) courseCount++;
        if (teacher.preferred3) courseCount++;
        return count + courseCount;
      }, 0);
      setTotalCourses(totalCoursesCount);
    } catch (error) {
      console.error("Error fetching teachers:", error);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const formattedDate = time.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const formattedTime = time.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <DashboardContainer>
      {/* Greeting and Time Section */}
      <GreetingSection>
        <div>
          <h2>{greeting}</h2>
          <p>Welcome back to the Admin Panel</p>
        </div>
        <TimeBox>
          <h3>{formattedTime}</h3>
          <p>{formattedDate}</p>
        </TimeBox>
      </GreetingSection>

      {/* Stats Section */}
      <StatGrid>
        <StatCard>
          <FiUser size={40} color="var(--color-primary)" />
          <div>
            <StatTitle>Total Teachers</StatTitle>
            <StatValue>{teachers.length}</StatValue>
          </div>
        </StatCard>

        <StatCard>
          <FiBookOpen size={40} color="var(--color-accent)" />
          <div>
            <StatTitle>Total Courses</StatTitle>
            <StatValue>{totalCourses}</StatValue>
          </div>
        </StatCard>

        <StatCard>
          <FiClock size={40} color="var(--color-info)" />
          <div>
            <StatTitle>Total Credit Hours</StatTitle>
            <StatValue>{totalCreditHours}</StatValue>
          </div>
        </StatCard>
      </StatGrid>
    </DashboardContainer>
  );
};

export default Dashboard;

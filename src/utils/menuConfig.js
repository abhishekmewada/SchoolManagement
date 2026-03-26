export const menuConfig = {
  admin: [
    { name: "Dashboard", path: "/dashboard/admin" },
    { name: "Students", path: "/dashboard/admin/students" },
    { name: "Teachers", path: "/dashboard/admin/teachers" },
    { name: "Fees", path: "/dashboard/admin/fees" },
  ],

  teacher: [
    { name: "Dashboard", path: "/dashboard/teacher" },
    { name: "My Classes", path: "/dashboard/teacher/classes" },
    { name: "Attendance", path: "/dashboard/teacher/attendance" },
  ],

  student: [
    { name: "Dashboard", path: "/dashboard/student" },
    { name: "Assignments", path: "/dashboard/student/assignments" },
    { name: "Results", path: "/dashboard/student/results" },
  ],

  parent: [
    { name: "Dashboard", path: "/dashboard/parent" },
    { name: "Child Progress", path: "/dashboard/parent/progress" },
  ],
};
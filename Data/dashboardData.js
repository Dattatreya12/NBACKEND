// Dummy dashboard data (can later come from DB)
const dashboardData = {
  stats: {
    totalUsers: 1200,
    activeUsers: 980,
    totalCourses: 25,
    revenue: 45200,
  },
  courses: [
    { id: 1, name: "Full Stack .NET", language: "C#, ASP.NET Core, React.js" },
    { id: 2, name: "Java Spring Boot", language: "Java, Spring Boot, Angular" },
    { id: 3, name: "Python AI/ML", language: "Python, TensorFlow, Flask" },
    { id: 4, name: "Node.js Mastery", language: "Node.js, Express, MongoDB" },
    {
      id: 5,
      name: "Cloud with Azure",
      language: "Azure Functions, Blob Storage, CI/CD",
    },
  ],
  programmingLanguages: [
    {
      id: 1,
      name: "c#,NodeJs,c,Java,MSSQL",
      description: "C#",
    },
  ],
};

module.exports = dashboardData;

import Course from "./components/Course.jsx"

const App = () => {
  const courses = [
   {
    id: 1,
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10,
        id: 1,
      },
      {
        name: 'Using props to pass data',
        exercises: 7,
        id: 2,
      },
      {
        name: 'State of a component',
        exercises: 14,
        id: 3,
      },
      {
        name: 'React testing',
        exercises: 11,
        id: 4,
      },
      {
        name: 'Build a React Deployment',
        exercises: 1,
        id: 5,
      },
      {
        name: 'Putting it all together',
        exercises: 3,
        id: 6,
      },
    ]
   },
   {
      name: 'Node.js',
      id: 2,
      parts: [
        {
          name: 'Routing',
          exercises: 3,
          id: 1
        },
        {
          name: 'Middlewares',
          exercises: 7,
          id: 2
        }
      ]
    }
   ]

  return (
    <>
      {courses.map(course => <Course key={course.id} course={course} />)}
    </>
  )
}

export default App

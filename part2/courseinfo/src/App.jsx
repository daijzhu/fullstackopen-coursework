
const Header = (props) => <h1>{props.course}</h1>

const Content = ({parts}) => {

  return (
  (parts === undefined || parts.length === 0) ?
    <>No courses published.</> :
    parts.map( part => <Part key={part.id} part={part} /> )
   )
 }

const Part = (props) => (
  <p>
    {props.part.name} {props.part.exercises}
  </p>
)

const Total = ({parts}) => {
  const totalParts = parts.reduce(((sum, part) => sum += 1), 0);
  return (
    <strong>total of {totalParts} exercises</strong>
  )
}

const Course = ({course}) => {
  return (
    <>
      <h2>{course.name}</h2>

      {!course.parts?.length ? (
        (<p>No courses published</p>)
      ) : (
        <>
          <Content parts={course.parts} />
          <Total parts={course.parts} />
        </>
      )
     }
    </>
  )
}

const App = () => {
  const course = {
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
  }

  return <Course course={course} />
}

export default App

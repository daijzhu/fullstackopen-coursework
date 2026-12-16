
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

export default Course;
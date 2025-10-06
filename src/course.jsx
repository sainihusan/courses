
const Header = ({ name }) => <h2>{name}</h2>

const Part = ({ name, exercises }) => (
  <p>{name} {exercises}</p>
)

const Content = ({ parts }) => (
  <div>
    {parts.map(part => (
      <Part key={part.id} name={part.name} exercises={part.exercises} />
    ))}
  </div>
)

const Course = ({ course }) => {
  const total = course.parts.reduce((sum, part) => sum + part.exercises, 0)

  return (
    <div>
      <Header name={course.name} />
      <Content parts={course.parts} />
      <p><strong>Total exercises: {total}</strong></p>
    </div>
  )
}

export default Course



// import Header from './Header'
// import Content from './Content'

// const Course = ({ course}) => {

//     const total = course.parts.reduce((sum, part)=>{
        
//         return sum + part.exercises;
//     }, 0)
//   return (
//     <div>
//       <Header name={course.name} />
//       <Content parts={course.parts} />
//       <p><strong>Total exercises: {total}</strong></p>
//     </div>
//   )
// }

// export default Course



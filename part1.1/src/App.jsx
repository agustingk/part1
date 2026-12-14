import Header from "./Header"
import Content from "./Content"
import Total from "./Total"

const App = () => {
  const course = 'Half Stack application development'

  const part1 = {
    name:'Fundamentals of React',
    exercices: 10
  }

  const part2 = {
    name:'Using props to pass data',
    exercices: 7
  }

  const part3 = {
    name:'State of a component',
    exercices: 14
  }

  /*const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14*/

  return (
    <div>

      <Header course={course}/>
      
      <Content name1={part1.name} exercises1={part1.exercices} name2={part2.name} exercises2={part2.exercices} name3={part3.name} exercises3={part3.exercices} />
      
      <Total exercises1={part1.exercices} exercises2={part2.exercices} exercises3={part3.exercices}/>

    </div>
  )
}

export default App
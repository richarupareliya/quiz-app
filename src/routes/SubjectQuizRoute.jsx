import { useParams } from 'react-router-dom'
import Quiz from '../components/Quiz'

function SubjectQuizRoute() {
  const { subject = 'javascript' } = useParams()

  return <Quiz key={subject} />
}

export default SubjectQuizRoute


import { JavascriptLogo } from './JavascriptLogo.tsx'
import { Container, Stack, Typography } from '@mui/material'
import './App.css'
import { Start } from './Start.tsx'
import { useQuestionsStore } from './Store/questions.ts'
import { Game } from './Game.tsx'


function App() {
  const questions = useQuestionsStore(state => state.questions)
  return (
    <>
    <Container maxWidth="sm">
      
      
        
        <Stack direction="row" gap={2} alignItems="center" justifyContent="center">
          <JavascriptLogo />
          <Typography variant="h2" component="h1">
            Javascript Quiz
          </Typography>
        </Stack>
    </Container>


    {questions.length === 0 && <Start />}
    {questions.length !== 0 && <Game />}
    </>
  )
}

export default App

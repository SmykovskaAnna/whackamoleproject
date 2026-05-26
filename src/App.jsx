import React, { useState } from 'react'
import StartPage from './pages/StartPage'
import GamePage from './pages/GamePage'
import ResultPage from './pages/ResultPage'
import CookieBanner from './components/CookieBanner'

export default function App(){
// page: 'start' | 'game' | 'result'
const [page, setPage] = useState('start')
const [score, setScore] = useState(0)

const goStart = ()=> setPage('start')
const goGame = ()=> setPage('game')
const goResult = ()=> setPage('result')

return (
<div className="app-container">
<CookieBanner />
{page === 'start' && <StartPage onStart={()=> { setScore(0); goGame() }} />}
{page === 'game' && <GamePage onFinish={(finalScore)=> { setScore(finalScore); goResult() }} />}
{page === 'result' && <ResultPage score={score} onRestart={()=> goStart()} />}
</div>
)
}

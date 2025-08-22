import { useState } from 'react'
import Confetti from 'react-confetti'
import { Header } from './components/Header'
import { LanguageChips } from './components/LanguageChips'
import { WordDisplay } from './components/WordDisplay'
import { Keyboard } from './components/Keyboard'
import { GameStatus } from './components/GameStatus'
import { NewGameButton } from './components/NewGameButton'
import { languages } from './data/languages'
import { getRandomWord } from './utils'

export function App() {
  const [currentWord, setCurrentWord] = useState<string>(() => getRandomWord())
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])

  const wrongGuessCount = guessedLetters.filter(l => !currentWord.includes(l)).length
  const numGuessesLeft = languages.length - 1
  const isGameWon = currentWord.split('').every(l => guessedLetters.includes(l))
  const isGameLost = wrongGuessCount >= numGuessesLeft
  const isGameOver = isGameWon || isGameLost

  const lastLetter = guessedLetters[guessedLetters.length - 1]
  const isLastIncorrect = lastLetter && !currentWord.includes(lastLetter)

  function handleGuess(letter: string) {
    setGuessedLetters(prev => (prev.includes(letter) ? prev : [...prev, letter]))
  }

  function startNewGame() {
    setCurrentWord(getRandomWord())
    setGuessedLetters([])
  }

  return (
    <main className='flex flex-col items-center p-5 min-h-screen bg-gray-900 text-gray-100'>
      {isGameWon && <Confetti recycle={false} numberOfPieces={500} />}
      <Header />
      <GameStatus
        isGameWon={isGameWon}
        isGameLost={isGameLost}
        isGameOver={isGameOver}
        lastIncorrectLetter={isLastIncorrect ? lastLetter : undefined}
        languages={languages}
        wrongGuessCount={wrongGuessCount}
      />
      <LanguageChips languages={languages} wrongGuessCount={wrongGuessCount} />
      <WordDisplay currentWord={currentWord} guessedLetters={guessedLetters} isGameLost={isGameLost} />
      <Keyboard guessedLetters={guessedLetters} currentWord={currentWord} isGameOver={isGameOver} onGuess={handleGuess} />
      {isGameOver && <NewGameButton onClick={startNewGame} />}
    </main>
  );
}


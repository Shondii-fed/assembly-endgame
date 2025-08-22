import { getFarewellText } from '../utils'
import clsx from 'clsx'

interface Props {
    isGameWon: boolean
    isGameLost: boolean
    isGameOver: boolean
    lastIncorrectLetter?: string
    languages: { name: string }[]
    wrongGuessCount: number
}

export function GameStatus({ isGameWon, isGameLost, isGameOver, lastIncorrectLetter, languages, wrongGuessCount }: Props) {
    let message: string | null = null
    
    if (!isGameOver && lastIncorrectLetter) {
        message = getFarewellText(languages[wrongGuessCount - 1].name)
    }   else if (isGameWon) {
        message = "🎉 You win! Well done!"
    }   else if (isGameLost) {
        message = "😭 Game over! Better start learning Assembly."
    }

    return (
        <section
            className={clsx(
                "flex items-center justify-center text-center max-w-md rounded mb-6 transition-colors duration-300",
                "min-h-[80px] px-6 font-semibold",
                isGameWon && "bg-green-600",
                isGameLost && "bg-red-600",
                !isGameOver && lastIncorrectLetter && "bg-purple-700 border border-dashed border-gray-700"
            )}
        >
            {message ? <p className='text-sm md:text-base'>{message}</p> : null}
        </section>
    );
}
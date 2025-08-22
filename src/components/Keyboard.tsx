import clsx from 'clsx';

interface Props {
    guessedLetters: string[]
    currentWord: string
    isGameOver: boolean
    onGuess: (letter: string) => void
}

export function Keyboard({ guessedLetters, currentWord, isGameOver, onGuess }: Props) {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'

    return (
        <section className='flex flex-wrap gap-2 justify-center max-w-[450px] mb-9'>
            {alphabet.split('').map(letter => {
                const isGuessed = guessedLetters.includes(letter)
                const isCorrect = isGuessed && currentWord.includes(letter)
                const isWrong = isGuessed && !currentWord.includes(letter)

                return (
                    <button
                        key={letter}
                        onClick={() => onGuess(letter)}
                        disabled={isGameOver}
                        className={clsx(
                            "h-9 w-9 rounded border border-gray-300 font-bold transition-colors",
                            
                            !isGuessed && "bg-yellow-400 text-black hover:bg-yellow-500",
                            
                            isCorrect && "bg-green-600 text-white",
                            
                            isWrong && "bg-red-500 text-white",
                            
                            (isGameOver || isGuessed) && "cursor-not-allowed opacity-70"
                         )}
                    >
                        {letter.toUpperCase()}
                    </button>
                );
            })}
        </section>
    );
}
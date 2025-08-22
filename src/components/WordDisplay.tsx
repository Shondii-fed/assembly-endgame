import clsx from 'clsx'

interface Props {
    currentWord: string
    guessedLetters: string[]
    isGameLost: boolean
}

export function WordDisplay({ currentWord, guessedLetters, isGameLost }: Props) {
    return (
        <section className='flex justify-center gap-1 mb-5'>
            {currentWord.split('').map((letter, i) => {
                const shouldReveal = isGameLost || guessedLetters.includes(letter)
                return (
                    <span
                        key={i}
                        className={clsx('h-10 w-10 flex justify-center items-center border-b border-yellow-50', isGameLost && !guessedLetters.includes(letter) && 'text-red-400')}
                    >
                        {shouldReveal ? letter.toUpperCase() : ''}
                    </span>
                );
            })}
        </section>
    );
}
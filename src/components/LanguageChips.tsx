import { Language } from '../types'
import clsx from 'clsx'

interface Props {
    languages: Language[]
    wrongGuessCount: number
}

export function LanguageChips({ languages, wrongGuessCount }: Props) {
    return (
        <section className='flex flex-wrap gap-2 justify-center max-w-md mb-9'>
            {languages.map((lang, index) => {
                const isLost = index < wrongGuessCount
                return (
                    <span
                        key={lang.name}
                        className={clsx('relative rounded px-2 py-1', isLost && "before:content-['💀'] before:absolute before:inset-0 before:flex before:items-center before:justify-center before:text-xs before:bg-black/70")}
                        style={{ backgroundColor: lang.backgroundColor, color: lang.color }}
                    >
                        {lang.name}
                    </span>
                );
            })}
        </section>
    );
}

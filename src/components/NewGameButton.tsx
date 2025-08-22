interface Props {
    onClick: () => void
}

export function NewGameButton({ onClick }: Props) {
    return (
        <button
            className='w-56 h-10 bg-sky-500 border border-gray-300 rounded mx-auto block'
            onClick={onClick}
        >
            New Game
        </button>
    );
}
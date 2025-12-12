export default function ViewToggleButton({ onClick, children }) {
    return (<button
    onClick={onClick}
    >
        {children}
    </button>
    )
}
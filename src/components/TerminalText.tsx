
const TerminalText = ({ children, size = 16, className = '', ...props }: any) => {
    return (
        <p
            style={{ fontSize: `${size}px` }}
            className={`font-mono text-[#a5d6ff] inline-flex items-center gap-[0.25em] ${className}`}
            {...props}
        >
            <span>{children}</span>
            {/* Cursor de bloque titilante */}
            <span
                className="inline-block bg-[#3fb950] animate-terminal-cursor"
                style={{
                    width: '0.55em',
                    height: '1.15em',
                }}
            />
        </p>
    );
};

export default TerminalText;
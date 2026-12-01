/**
 * Reusable subtle tech-grid background pattern used across sections.
 */
const TechGridBackground = () => (
    <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        aria-hidden="true"
        style={{
            maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)'
        }}
    >
        <div
            className="absolute inset-0"
            style={{
                backgroundImage: `
          linear-gradient(rgba(100, 255, 218, 0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(100, 255, 218, 0.1) 1px, transparent 1px)
        `,
                backgroundSize: '50px 50px',
            }}
        />
    </div>
);

export default TechGridBackground;

function TipCard({ titulo, descripcion }) {
    const [mostrarDescripcion, setMostrarDescripcion] = React.useState(false);

    return (
        <div
            className="tip-card"
            onClick={() => setMostrarDescripcion(!mostrarDescripcion)}
        >
            <h4>{titulo}</h4>
            {mostrarDescripcion && <p>{descripcion}</p>}
        </div>
    );
}

function TipsApp() {
    const tips = [
        {
            titulo: "Comer frutas y verduras",
            descripcion: "Aportan vitaminas y minerales esenciales para el cuerpo."
        },
        {
            titulo: "Hacer ejercicio regularmente",
            descripcion: "Mejora la salud física y mental y reduce el estrés."
        },
        {
            titulo: "Dormir al menos 8 horas",
            descripcion: "Ayuda a la recuperación del cuerpo y mejora la concentración."
        },
        {
            titulo: "Tomar suficiente agua",
            descripcion: "Mantiene una hidratación adecuada y mejora el funcionamiento del cuerpo."
        },
        {
            titulo: "Reducir el estrés",
            descripcion: "Contribuye a una mejor salud emocional y bienestar general."
        }
    ];

    return (
        <div className="tips-container">
            {tips.map((tip, index) => (
                <TipCard
                    key={index}
                    titulo={tip.titulo}
                    descripcion={tip.descripcion}
                />
            ))}
        </div>
    );
}

// Renderizar la aplicación React
const root = ReactDOM.createRoot(document.getElementById("react-tips"));
root.render(<TipsApp />);
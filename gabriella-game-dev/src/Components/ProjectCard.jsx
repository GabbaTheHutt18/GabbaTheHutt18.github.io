
const images = require.context(
    "../Assets",
    false,
    /\.(png|jpe?g|gif|webp)$/
);

function ProjectCard({ project, onClick, bool }) {
    const imagePath = images(`./${project.image}`);

    if (bool) {
        return (
            <article
                className="projects"
                style={{ cursor: "pointer" }}
                onClick={() => onClick(project)}
            >
                <h3>• {project.name}</h3>
            </article>
        );
    }

    return (
        <div
            className="bookItem"
            style={{
                gridRow: project.row,
                gridColumn: project.column,
                cursor: "pointer"
            }}
            onClick={() => onClick(project)}
        >
            <img
                src={imagePath}
                alt={project.name}
            />
        </div>
    );
}

export default ProjectCard;

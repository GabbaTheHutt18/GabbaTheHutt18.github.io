
import { useEffect, useMemo, useRef } from "react";
import ProjectCard from "./ProjectCard";

function FilteredProjects({ projects, onProjectClick, bool }) {
const bookContainerRef = useRef(null);

  useEffect(() => {
    if (!bool && bookContainerRef.current) {
        const container = bookContainerRef.current;

        container.scrollTop =
            (container.scrollHeight - container.clientHeight) / 2;

        container.scrollLeft =
            (container.scrollWidth - container.clientWidth) / 2;
    }
}, [bool]);

    return (
        <div   ref={!bool ? bookContainerRef : null} className={bool ? "projectList" : "bookContainer"}>

            {bool && (
                <p className="project-count">
                    {projects.length} projects
                </p>
            )}

            {projects.length > 0 ? (
                projects.map((project) => (
                    <ProjectCard
                        key={project.id || project.name}
                        onClick={onProjectClick}
                        project={project}
                        bool={bool}
                    />
                ))
            ) : (
                <p>No projects found.</p>
            )}

        </div>
    );
}

export default FilteredProjects;

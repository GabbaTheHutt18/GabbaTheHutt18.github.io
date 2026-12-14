
import { useState } from "react";
import { createPortal } from "react-dom";

import Project from "./Project/Project";
import ProjectFilters from "./ProjectFilters";
import FilteredProjects from "./FilteredProjects";

import "./LibraryCardStyle.css";

function LibraryCard({
    projects,
    languages,
    software,
    selectedLanguages,
    selectedSoftware,
    setSelectedLanguages,
    setSelectedSoftware,
    resetFilters
}) {
    const [visible, setModal] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);

    const toggleVisibility = () => {
        setModal(!visible);
    };

    return (
        <>
            {createPortal(
                <div className={`libraryModal ${visible ? "open" : ""}`}>
                    <button
                        className="openButton"
                        onClick={toggleVisibility}
                    >
                        {visible ? "CLOSE" : "FILTERS"}
                    </button>

                    <div className="card">
                        <div className="filters">
                            <ProjectFilters
                                languages={languages}
                                software={software}
                                selectedLanguages={selectedLanguages}
                                selectedSoftware={selectedSoftware}
                                setSelectedLanguages={setSelectedLanguages}
                                setSelectedSoftware={setSelectedSoftware}
                                onReset={resetFilters}
                            />
                        </div>

                        <div className="projects">
                            <FilteredProjects
                                projects={projects}
                                onProjectClick={setSelectedProject}
                                bool={true}
                            />
                        </div>
                    </div>
                </div>,
                document.body
            )}

            {selectedProject &&
                createPortal(
                    <Project
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />,
                    document.body
                )
            }
        </>
    );
}

export default LibraryCard;

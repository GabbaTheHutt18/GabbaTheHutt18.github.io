
import { useState } from "react";
import { createPortal } from "react-dom";

import { NavBar } from "../Components/NavBar";
import LibraryCard from "../Components/LibraryCard";
import FilteredProjects from "../Components/FilteredProjects";
import Project from "../Components/Project/Project";

import {HandleFilteredProjects} from "../Components/Utils/HandleFilteredProjects";

import sideBar from "../Assets/MeSide.png";
import LibRight from "../Assets/LibRight.png";

import "./LibraryStyle.css";

export function Library() {

    const [selectedProject, setSelectedProject] = useState(null);

    const {
        filteredProjects,
        languages,
        software,
        selectedLanguages,
        selectedSoftware,
        setSelectedLanguages,
        setSelectedSoftware,
        resetFilters
    } = HandleFilteredProjects();

    return (
        <div className="Library">

            <div className="libLeft">
                <img src={sideBar} alt="" />
            </div>

            <div className="libCentre">
                <div className="LibNavBar">
                    <div className="LibScrollButton">
                        <NavBar />
                    </div>
                </div>
                <FilteredProjects
                    projects={filteredProjects}
                    onProjectClick={setSelectedProject}
                    bool={false}
                />
            


            </div>

           

            {/* Sliding filter modal */}
            <LibraryCard
                projects={filteredProjects}
                languages={languages}
                software={software}
                selectedLanguages={selectedLanguages}
                selectedSoftware={selectedSoftware}
                setSelectedLanguages={setSelectedLanguages}
                setSelectedSoftware={setSelectedSoftware}
                resetFilters={resetFilters}
            />

            {/* Selected project modal */}
            {selectedProject &&
                createPortal(
                    <Project
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />,
                    document.body
                )
            }

            <div className="libRight">
                <img src={LibRight} alt="" />
            </div>

        </div>
    );
}

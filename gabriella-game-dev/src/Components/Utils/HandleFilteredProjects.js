
import { useMemo, useState } from "react";
import projectsData from "../Data/Projects.json";
import { filterProjects } from "../Utils/FilterProject";

export function HandleFilteredProjects() {
    const [selectedLanguages, setSelectedLanguages] = useState([]);
    const [selectedSoftware, setSelectedSoftware] = useState([]);

    const languages = useMemo(() =>
        [...new Set(
            projectsData.flatMap(project => project.languages)
        )].sort(), []);

    const software = useMemo(() =>
        [...new Set(
            projectsData.flatMap(project => project.software)
        )].sort(), []);

    const filteredProjects = useMemo(() =>
        filterProjects(
            projectsData,
            selectedLanguages,
            selectedSoftware
        ),
        [selectedLanguages, selectedSoftware]
    );

    function resetFilters() {
        setSelectedLanguages([]);
        setSelectedSoftware([]);
    }

    return {
        filteredProjects,
        languages,
        software,
        selectedLanguages,
        selectedSoftware,
        setSelectedLanguages,
        setSelectedSoftware,
        resetFilters
    };
}

import { useState, useEffect } from 'react';
import projectsData from '../data/Projects.json';

export interface ProjectItem {
  id: string;
  name: string;
  owner: string;
  links?: string[];
  size: string;
  desc: string;
  tech: string[];
  img: string;
  modified?: string;
  state: string;
}


export const useProjects = (language: string) => {
  const [projectsList, setProjectsList] = useState<ProjectItem[]>([]);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    // Determinamos la lista adecuada según el idioma actual
    const currentList = (language === 'en' ? projectsData.esp : projectsData.eng) as ProjectItem[];

    setProjectsList(currentList);

    // Seleccionamos por defecto el primer proyecto de la lista si existe
    if (currentList.length > 0) {
      setSelectedProject(currentList[0]);
    } else {
      setSelectedProject(null);
    }
  }, [language]); // Se ejecuta únicamente cuando cambia el idioma

  const selectProjectById = (id: string) => {
    const found = projectsList.find((item) => item.id === id);
    if (found) {
      setSelectedProject(found);
    }
  };

  return {
    projectsList,
    selectedProject,
    selectProjectById,
  };
};
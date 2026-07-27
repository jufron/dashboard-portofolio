/**
 * @file useProjects.ts
 * @description Custom hook untuk mengelola state proyek, penambahan tag teknologi, formulir pembuatan, pengeditan, serta penghapusan proyek.
 */

import React, { useState, useCallback } from "react";
import { Project } from "../types";
import { ApiService } from "../services/api";

export const useProjects = (loadAllData: () => Promise<void>) => {
  const [projects, setProjects] = useState<Project[]>([]);
  
  // State Form Modal Proyek
  const [projectFormOpen, setProjectFormOpen] = useState<boolean>(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [projTitle, setProjTitle] = useState<string>("");
  const [projDescription, setProjDescription] = useState<string>("");
  const [projRepoUrl, setProjRepoUrl] = useState<string>("");
  const [projDemoUrl, setProjDemoUrl] = useState<string>("");
  const [projThumbnailUrl, setProjThumbnailUrl] = useState<string>("");
  const [projTechInput, setProjTechInput] = useState<string>("");
  const [projTechnologies, setProjTechnologies] = useState<string[]>([]);
  const [projFeatured, setProjFeatured] = useState<boolean>(false);

  // Membuka form modal proyek (baru atau edit)
  const openProjectForm = useCallback((project: Project | null = null) => {
    if (project) {
      setEditingProject(project);
      setProjTitle(project.title);
      setProjDescription(project.description);
      setProjRepoUrl(project.repo_url || "");
      setProjDemoUrl(project.demo_url || "");
      setProjThumbnailUrl(project.thumbnail_url || "");
      setProjTechnologies(project.technologies || []);
      setProjFeatured(project.featured || false);
    } else {
      setEditingProject(null);
      setProjTitle("");
      setProjDescription("");
      setProjRepoUrl("");
      setProjDemoUrl("");
      setProjThumbnailUrl("");
      setProjTechnologies([]);
      setProjFeatured(false);
    }
    setProjTechInput("");
    setProjectFormOpen(true);
  }, []);

  // Memasukkan tag teknologi baru
  const addTechTag = useCallback(() => {
    const trimmed = projTechInput.trim();
    if (trimmed && !projTechnologies.includes(trimmed)) {
      setProjTechnologies(prev => [...prev, trimmed]);
      setProjTechInput("");
    }
  }, [projTechInput, projTechnologies]);

  // Menolak/menghapus tag teknologi yang terpilih
  const removeTechTag = useCallback((item: string) => {
    setProjTechnologies(prev => prev.filter(t => t !== item));
  }, []);

  // Menyimpan data proyek (Create/Update)
  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: projTitle,
      description: projDescription,
      repo_url: projRepoUrl,
      demo_url: projDemoUrl,
      thumbnail_url: projThumbnailUrl || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
      technologies: projTechnologies,
      featured: projFeatured
    };

    try {
      if (editingProject) {
        await ApiService.updateProject(editingProject.id, payload);
      } else {
        await ApiService.createProject(payload);
      }
      setProjectFormOpen(false);
      await loadAllData();
    } catch (err: any) {
      alert(err.message || "Gagal menyimpan proyek.");
    }
  };

  // Menolak/menghapus proyek dari database
  const handleDeleteProject = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus proyek ini secara permanen dari database?")) return;

    try {
      await ApiService.deleteProject(id);
      await loadAllData();
    } catch (err: any) {
      alert(err.message || "Gagal menghapus proyek.");
    }
  };

  return {
    projects,
    setProjects,
    projectFormOpen,
    setProjectFormOpen,
    editingProject,
    projTitle,
    setProjTitle,
    projDescription,
    setProjDescription,
    projRepoUrl,
    setProjRepoUrl,
    projDemoUrl,
    setProjDemoUrl,
    projThumbnailUrl,
    setProjThumbnailUrl,
    projTechInput,
    setProjTechInput,
    projTechnologies,
    setProjTechnologies,
    projFeatured,
    setProjFeatured,
    openProjectForm,
    addTechTag,
    removeTechTag,
    handleProjectSubmit,
    handleDeleteProject
  };
};

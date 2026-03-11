import { Project } from "../models/interfaces";


let projects: Project[] = [
    {
        id: 1,
        name: "Website Redesign",
        status: "active",
        createdAt: "2025-01-10T10:00:00.000Z"
    },
    {
        id: 2,
        name: "Mobile App v2",
        status: "planning",
        createdAt: "2025-01-08T10:00:00.000Z"
    },
    {
        id: 3,
        name: "API Migration",
        status: "active",
        createdAt: "2025-01-05T10:00:00.000Z"
    },
    {
        id: 4,
        name: "Security Audit",
        status: "completed",
        createdAt: "2025-01-03T10:00:00.000Z"
    }
]

/**
 * Fetches all events from the database.
 * @returns An array of event data or undefined if none are found.
 */
export const getAllProjectsService = (): Project[] => {
    return projects
}




/**
 * Creates a new event record in the database.
 * @param event - The data for the new event (name, date, capacity).
 * @returns The created event object including its generated ID.
 */
export const createNewProject = (project: Project): Project => {
    projects.push(project)
    return project
}


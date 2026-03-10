import { Project } from "../models/interfaces";
import { addProject, getProjectById, getAllProjects, updateProject, deleteProject } from "../repositories/firestoreRepository";
import { ProjectCreateRequest } from "../models/ProjectCreateRequest";
import { EventDTO } from "../models/eventDTO";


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


// /**
//  * Finds a specific event by its unique ID.
//  * @param id - The custom ID of the event (e.g., 'evt_000001').
//  * @returns A formatted event object.
//  */
// export const getProjectByIdService = async (id: string): Promise<Project> => {
//     // Logic to process all items from the database
//     let entity = await getProjectById(id)
//     return {
//         id: entity?.id,
//         name: entity?.name,
//         status: entity?.status,
//         createdAt: entity?.createdAt,
//     }
// };

/**
 * Creates a new event record in the database.
 * @param event - The data for the new event (name, date, capacity).
 * @returns The created event object including its generated ID.
 */
export const createNewProject = (project: Project): Project => {
    projects.push(project)
    return project
}

// /**
//  * Updates an existing event's information.
//  * @param id - The ID of the event to change.
//  * @param event - The new data to save.
//  */
// export const updateProjectById = async (id: string, project: ProjectCreateRequest): Promise<void> => {
//     // Logic to update an item in the database
//     await updateProject(id, project);
//     return;
// };

// /**
//  * Removes an event from the database.
//  * First checks if the event exists, and throws an error if it doesn't.
//  * @param id - The ID of the event to delete.
//  * @throws Error - "Not Found" if the event ID is invalid.
//  */
// export const deleteProjectById = async (id: string): Promise<void> => {
//     const existing = await getProjectById(id);
    
//     if (!existing) {
//         throw new Error("Not Found");
//     }

//     await deleteProject(id);
// };
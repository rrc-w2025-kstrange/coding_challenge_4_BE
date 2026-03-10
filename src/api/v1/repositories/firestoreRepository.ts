import { db } from "../../../config/firebaseConfig";
import { DocumentReference, QuerySnapshot } from "firebase-admin/firestore";
import { Project } from "../models/interfaces";
import { EventDTO } from "../models/eventDTO";
import { ProjectCreateRequest } from "../models/ProjectCreateRequest";

/**
 * Adds a new project to Firestore using a transaction to generate a custom ID.
 * The ID is based on a counter in the 'metadata' collection
 * * @param project - The project details provided by the service.
 * @returns A Promise that resolves to the fully created Project object.
 */
export const addProject = async (project: ProjectCreateRequest): Promise<Project> => {
    const counterRef = db.collection("metadata").doc("projectCounter");
    const projectsCollection = db.collection("projects");
    
    return await db.runTransaction(async (transaction) => {
        const counterDoc = await transaction.get(counterRef);
        const currentCount = counterDoc.exists ? counterDoc.data()?.count : 0;
        const nextCount = currentCount + 1;
        const customId = `evt_${nextCount.toString().padStart(6, '0')}`;
        const docRef = projectsCollection.doc(customId);

        const projectEntity: Project = {
            id: customId,
            name: project.name,
            status: project.status || "active",
            createdAt: new Date(),
        };

        transaction.set(docRef, projectEntity);
        transaction.set(counterRef, { count: nextCount });

        return projectEntity;
    });
};

/**
 * Retrieves a single project document by its Firestore document ID.
 * * @param id - The custom ID string 
 * @returns The Project data if found, otherwise undefined.
 */
export const getProjectById = async (id: string): Promise<Project | undefined> => {
    const docRef: DocumentReference = db.collection("projects").doc(id);

    // Use the `get()` method to retrieve the document
    const doc = await docRef.get();

    // Check if the document exists
    if (doc.exists) {
        // `doc.data()` returns an object with all fields in the document
        let data = doc.data();

        return {
          id: doc.id,
          name: data!.name,
          date: typeof data!.date.toDate === 'function' ? data!.date.toDate().toISOString() : data!.date,
          capacity: data!.capacity,
          registrationCount: data!.registrationCount,
          status: data!.status,
          category: data!.category,
          createdAt: data!.createdAt.toDate().toISOString(),
          updatedAt: data!.updatedAt.toDate().toISOString(),
        } as Project;
      } else {
        console.log("No such document!");
    }
};

/**
 * Fetches all projects from the 'Projects' collection, ordered by creation date.
 * Includes a safety helper to handle different date formats in the database.
 * * @returns An array of Project Data Transfer Objects (DTOs).
 */
export const getAllProjects = async (): Promise<Array<EventDTO> | undefined> => {
    try {
        const snapshot: QuerySnapshot = await db.collection("projects").orderBy("createdAt", "asc").get();
        const projects: EventDTO[] = [];

        snapshot.forEach((doc) => {
            const data = doc.data();
            
            const formatSafeDate = (dateAny: any) => {
                if (dateAny && typeof dateAny.toDate === 'function') {
                    return dateAny.toDate().toISOString();
                }
                return new Date(dateAny).toISOString();
            };

            projects.push({
                id: doc.id,
                name: data.name,
                date: formatSafeDate(data.date), 
                capacity: data.capacity,
                registrationCount: data.registrationCount,
                status: data.status,
                category: data.category,
                createdAt: formatSafeDate(data.createdAt),
                updatedAt: formatSafeDate(data.updatedAt),
            });
        });

        return projects;
    } catch (error) {
        console.error("Repository Error in getAllProjects:", error);
        return []; 
    }
};

/**
 * Updates an project document with new data and sets a new 'updatedAt' timestamp.
 * * @param id - The ID of the document to update.
 * @param project - The new field values.
 */
export const updateProject = async (id: string, project: ProjectCreateRequest): Promise<void> => {
    const docRef: DocumentReference = db.collection("projects").doc(id);

    await docRef.update({
        name: project.name,
        date: project.date, 
        capacity: project.capacity,
        updatedAt: new Date(),
    });
    return;
};

/**
 * Deletes an project document permanently from the collection.
 * * @param id - The ID of the document to delete.
 */
export const deleteProject = async (id: string): Promise<void> => {
    const docRef: DocumentReference = db.collection("projects").doc(id);

    // Use the `delete()` method to remove the document from Firestore
    await docRef.delete();
};
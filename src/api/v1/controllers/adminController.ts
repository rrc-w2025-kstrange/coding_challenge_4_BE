import { Request, Response, NextFunction } from "express";
import { getAllProjectsService, createNewProject} from "../services/projectService";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import { Project } from "../models/interfaces";


export const getAllProjects = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {

    try {

        const projects = getAllProjectsService()

        res.status(HTTP_STATUS.OK).json({
            success: true,
            data: projects
        })

    } catch (error) {
        next(error)
    }
}

// export const getProjectById = async (req: Request, res: Response) => {
//     try {
//         let id = req.params.id;
//         let results = await getProjectByIdService(id);

//         res.status(HTTP_STATUS.OK).json(successResponse(results, "Project retrieved"));
//     } catch (error) {
//         res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Project not found"});
//     }
// }

export const createProject = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {

    try {

        const { id, name, status } = req.body

        const newProject: Project = {
            id,
            name,
            status,
            createdAt: new Date().toISOString()
        }

        const project = createNewProject(newProject)

        res.status(HTTP_STATUS.CREATED).json({
            success: true,
            data: project
        })

    } catch (error) {
        next(error)
    }
}

// export const updateProject = async (req: Request, res: Response): Promise<any> => {
//     try {
//         const id: string = req.params.id;
//         const updateProject = req.body;

//         await updateProjectById(id, updateProject);

//         const updatedResource = await getProjectByIdService(id);

//         if (!updatedResource) {
//             return res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Project not found" });
//         }

//         return res.status(HTTP_STATUS.OK).json(updatedResource);
        
//     } catch (error: any) {
//         return res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Project not found" });
//     }
// };

// export const deleteProject = async (req: Request, res: Response) => {
//     try {
//         let id: string = req.params.id;
//         await deleteProjectById(id); 
        
//         res.status(HTTP_STATUS.OK).json({ message: `Entity ${id} was deleted` });
//     } catch (error: any) {
//         res.status(HTTP_STATUS.NOT_FOUND).json({ 
//             message: "Project not found" 
//         });
//     }
// };
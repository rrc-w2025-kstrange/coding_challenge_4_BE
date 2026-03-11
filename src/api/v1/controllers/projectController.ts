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


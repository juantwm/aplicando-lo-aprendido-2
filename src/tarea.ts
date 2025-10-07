type TaskState = '❗ Pendiente' | '🛠 En curso' | '✔ Terminada' | "❌ Cancelada";
type TaskDifficulty = '⭐' | '⭐⭐' | '⭐⭐⭐';

interface Task
{
    id: number;
    titulo: string;
    descripcion: string;
    estado: TaskState;
    vencimiento: string;
    dificultad: TaskDifficulty;
    fechaCreacion: string;
}
export const listaDeTareas: Task[] = [];

export const pendiente: TaskState = '❗ Pendiente';
export const enCurso: TaskState = '🛠 En curso';
export const terminada: TaskState = '✔ Terminada';
export const cancelada : TaskState = "❌ Cancelada"

export const facil: TaskDifficulty = '⭐';
export const medio: TaskDifficulty = '⭐⭐';
export const dificil: TaskDifficulty = '⭐⭐⭐';


export function crearTarea(
    titulo: string,
    descripcion: string,
    estado: TaskState = pendiente,
    vencimiento: string,
    dificultad: TaskDifficulty,
    fechaCreacion: string


): Task
    {
        return{
            id: listaDeTareas.length + 1,
            titulo,
            descripcion,
            estado,
            vencimiento,
            dificultad,
            fechaCreacion,
        };
    }     
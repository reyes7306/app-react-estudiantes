import { useEffect, useState } from "react"
import { getStudentById } from "../api/estudiantes"
import { useParams } from "react-router"
import { useForm } from "react-hook-form"
import { updateEmail } from "../api/estudiantes"
import Swal from "sweetalert2"
import { useNavigate } from 'react-router';

export default function EditarEstudiante() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm()

    const [estudiante, setEstudiante] = useState({})
    const { estudianteId } = useParams();
    console.log(estudianteId)

    const obtenerDetalleEstudiante = async () => {
        const respuesta = await  getStudentById(estudianteId)
        setEstudiante(respuesta)
    }

    const actualizarEstudiante = async (correo) => {
        console.log(correo)
        const respuesta = await updateEmail(estudianteId, correo)
        console.log(respuesta)
        Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Actualizado correctamente",
            showConfirmButton: false,
            timer: 1500
        });
        reset()
        navigate('/')
    }

    useEffect(() => {
        obtenerDetalleEstudiante()
    }, [])

    return (
        <section className="pagina">
            <section className="contenido contenido--angosto">        
                <h1 className="titulo">Editar Correo del Estudiante</h1>
                <p className="subtitulo">Completa la información para dar de alta al estudiante.</p>
        
                <form className="tarjeta-formulario" onSubmit={handleSubmit(actualizarEstudiante)}>
                    <div className="seccion">
                        <span className="seccion__icono" aria-hidden="true">🧑‍🎓</span>
                        <h2 className="seccion__titulo">Datos del Estudiante</h2>
                    </div>
                    <hr className="separador" />
            
                    <div className="campo">
                        <label htmlFor="correo" className="etiqueta">
                            Correo Electrónico <span className="requerido">*</span>
                        </label>
                        <input id="correo" type="email" className="entrada" placeholder="estudiante@ejemplo.com" defaultValue={estudiante.correo} {...register("correo", { required: true })} />
                        {errors.correo && <span>El campo es obligatorio</span>}
                    </div>
            
                    <hr className="separador" />
        
                    <div className="acciones">
                        <button type="submit" className="boton boton--primario">
                            <span aria-hidden="true">💾</span> Actualizar Correo del Estudiante
                        </button>
                        <button type="button" onClick={() => navigate('/')} className="boton boton--secundario">Cancelar</button>
                    </div>
                </form>
            </section>
        </section>
    )
}
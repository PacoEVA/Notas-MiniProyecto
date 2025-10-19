import * as z from 'zod'

const usuarioSchema = z.object({
  nombre: z.string().min(3, "Debe tener mas de 2 caracteres ser texto").max(20, "Tu nombre no puede ser mayor a 20 caracteres"),
  apellido: z.string().min(3, "Debe tener mas de 2 caracteres y ser texto").max(20, "Tu apellido no puede ser mayor a 20 caracteres"),
  correo: z.string().email().min(15, "Tu correo es muy corto").max(255, "Tu correo no puede ser mayor a 255 caracteres"),
  usuario: z.string().min(3, "Tu usuario debe de tener mas de 2 caracteres y ser texto").max(20, "Tu usuario no puede ser mayor a 20 caracteres"),
  contra:z.string()
  .min(8, "Debe tener al menos 8 caracteres")
  .max(64, "No debe tener más de 64 caracteres")
  .refine(val => /[a-z]/.test(val), { message: "Debe contener una letra minúscula" })
  .refine(val => /[A-Z]/.test(val), { message: "Debe contener una letra mayúscula" })
  .refine(val => /\d/.test(val), { message: "Debe contener un número" })
  .refine(val => /[!@#$%^&*(),.?":{}|<>]/.test(val), { message: "Debe contener un carácter especial" })
})


const fotoSchema = z.object({
  fieldname: z.string(),
  originalname: z.string(),
  encoding: z.string(),
  mimetype: z.string().refine(
    (type) => type.startsWith("image/"),
    { message: "Solo puedes subir archivos tipo imagen" }
  ),
  destination: z.string(),
  filename: z.string(),
  path: z.string(),
  size: z.number().max(5 * 1024 * 1024, "La imagen debe pesar menos de 5MB")
})

export function ValidacionDatosUsuario(form, file){
    //Datos del formulario
    const datosForm = usuarioSchema.safeParse(form)

    //Datos de la imagen
    const datosFile = fotoSchema.safeParse(file)

    if(!datosForm.success)
        return {error: `El formulario de registro tuvo un error ${JSON.stringify(datosForm.error.issues)}`}

    if(!datosFile.success)
        return {error: `El formulario de registro tuvo un error ${JSON.stringify(datosFile.error.issues)}`}
    
    
    const dataValidada = [datosForm.data, datosFile.data]

    return dataValidada
}
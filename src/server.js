import app from './app.js'
import { env } from './configdb/env.js'

app.listen(env.PORT, (error) => {
    try {
        console.log("Servidor corriendo en puerto ", env.PORT)
        if (error) {
            console.error(error)
        }
    } catch (error) {
        console.error('Error al iniciar el servidor ', error)
    }
})
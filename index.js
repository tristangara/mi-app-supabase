import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://rnwihxxriuftipuoccxq.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJud2loeHhyaXVmdGlwdW9jY3hxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc3NTMwMjUsImV4cCI6MjA5MzMyOTAyNX0.WLm8CAvbh6l18fjNGXcaahpVpy4H75DwmsCP3V-Bw4k'

const supabase = createClient (supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
const { data, error } = await supabase
.from('estudiantes')
.select('*')

if (error) {
console.log('Error:', error)
console.log('Datos:', data)
} else {
    console.log('Aqui estan mis datos:', data)
}

}
obtenerEstudiantes()



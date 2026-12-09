import { createRoot } from 'react-dom/client'
import '@fontsource/kaushan-script'
import '@fontsource/unbounded/700.css'
import '@fontsource/unbounded/900.css'
import '@fontsource-variable/bricolage-grotesque'
import '../index.css'
import TarjetaCompartir from './TarjetaCompartir'

createRoot(document.getElementById('root')!).render(<TarjetaCompartir />)

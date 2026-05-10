import './bootstrap';
import { createApp } from 'vue';
import SaludoComponent from './components/SaludoComponent.vue';
import ConversorTemperatura from './components/ConversorTemperatura.vue';

createApp(SaludoComponent).mount("#app")
createApp(ConversorTemperatura).mount("#app")

/*Crear un component que realice conversion de temperatura entre
Celcius, F y Kelvin utilizando un controlador para manejar la view de blade */
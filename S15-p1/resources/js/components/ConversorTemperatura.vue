<template>
    <div class="container">
        <h2>Conversor de temperatura</h2>

        <input 
            type="number" 
            v-model="valor" 
            placeholder="Ingrese temperatura"
        >

        <select v-model="unidadOrigen">
            <option value="C">Celsius</option>
            <option value="F">Fahrenheit</option>
            <option value="K">Kelvin</option>
        </select>

        <select v-model="unidadDestino">
            <option value="C">Celsius</option>
            <option value="F">Fahrenheit</option>
            <option value="K">Kelvin</option>
        </select>

        <button @click="convertir">Convertir</button>

        <h3>Resultado: {{ resultado }}</h3>
    </div>
</template>

<script>
export default {
    data() {
        return {
            valor: '',
            unidadOrigen: 'C',
            unidadDestino: 'F',
            resultado: 0
        }
    },
    methods: {
        convertir() {
            let temp = parseFloat(this.valor);

            if (isNaN(temp)) {
                this.resultado = "Ingrese un número válido";
                return;
            }

            let celsius;

            // Convertir a Celsius primero
            switch (this.unidadOrigen) {
                case 'C':
                    celsius = temp;
                    break;
                case 'F':
                    celsius = (temp - 32) * 5 / 9;
                    break;
                case 'K':
                    celsius = temp - 273.15;
                    break;
            }

            // Convertir de Celsius a destino
            switch (this.unidadDestino) {
                case 'C':
                    this.resultado = celsius.toFixed(2) + " °C";
                    break;
                case 'F':
                    this.resultado = ((celsius * 9 / 5) + 32).toFixed(2) + " °F";
                    break;
                case 'K':
                    this.resultado = (celsius + 273.15).toFixed(2) + " K";
                    break;
            }
        }
    }
}
</script>

<style scoped>
.container {
    width: 400px;
    margin: auto;
    text-align: center;
    padding: 25px;
    margin-top: 50px;
    background-color: #f3e8ff;
    border-radius: 15px;
    font-family: Arial, sans-serif;
}

input, select, button {
    margin: 8px;
    padding: 8px;
}
</style>
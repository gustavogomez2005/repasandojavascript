let miPersona = {
        "nombre": "Gustavo",
        "edad": 34,
        "estudiante": false,
        "direccion": {
            "calle": "anchoris 153",
            "ciudad": "caba"
        },
        "telefonos": ["1145678902","1199887766"]
    }

let sunombre = document.getElementById('nombre');
sunombre.textContent = miPersona.nombre;

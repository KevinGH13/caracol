# Prueba técnica Backend
Presentada por: Kevin García Hincapié


## Arquitectura 
La prueba técnica que se presenta a continuación fue diseñada utilizando fundamentos de arquitectura limpia, dividiendo responsabilidades en 3 capaz claras, como lo son la infraestructura, el dominio y la aplicación. 

src/
  |--Application
  |------useCases/
  |--Domain
  |------entities/
  |--Infraestructure
  |------controller/
  |------routes/
  | server
test/

## Ejecución
Para la ejecución del proyecto se recomienda clonar el presente repositorio desde la rama master. 
```bash 
git clone https://github.com/KevinGH13/caracol.git
```

Instalar dependencias
```bash
npm install
```

Ejecutar el proyecto
```bash
npm run start
```

Ejecutar pruebas unitarias
```bash
npm run test
```

para la ejecución del endpoint solicitado
```bash 
localhost:3000/caracol/:size
```

donde ```size```será el valor que el usuario desee ingresar. 
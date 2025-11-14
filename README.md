# Cypress API Test Suite

Este proyecto contiene una suite completa de pruebas de API utilizando Cypress para el sistema de Grupo Purdy. Las pruebas están organizadas por módulos funcionales y cubren diferentes endpoints del sistema.

## 📋 Descripción

Este proyecto de pruebas automatizadas está diseñado para validar la funcionalidad de las APIs del sistema Grupo Purdy, incluyendo módulos como cotizador, coberturas de seguros, paquetes de aseguradoras y parámetros INS.

## 🚀 Tecnologías Utilizadas

- **Cypress**: Framework de testing end-to-end
- **Node.js**: Entorno de ejecución
- **cypress-plugin-api**: Plugin para pruebas de API

## 📁 Estructura del Proyecto

```
cypress/
├── e2e/
│   ├── CoberturasIns/          # Pruebas de coberturas de seguros
│   │   ├── getCoberturasIns.cy.js
│   │   ├── postInsertCoberturasIns.cy.js
│   │   └── putActualizarCoberturaIns.cy.js
│   ├── cotizador/              # Pruebas del módulo cotizador
│   │   ├── generarToken.cy.js
│   │   ├── getAcreedores.cy.js
│   │   ├── getAseguradoras.cy.js
│   │   ├── getEquivalenciaMarca.cy.js
│   │   ├── getMoneda.cy.js
│   │   ├── getPersona.cy.js
│   │   ├── getTipoNegocio.cy.js
│   │   ├── getTipoPersonas.cy.js
│   │   ├── getVehiculos.cy.js
│   │   ├── token.cy.js
│   │   └── token.cy.json
│   ├── paqueteAseguradoras/    # Pruebas de paquetes de aseguradoras
│   │   ├── deleteEliminarPaquetesAseguradoras.cy.js
│   │   ├── getPaqueteAseguradoras.cy.js
│   │   ├── postInsertPaquetesAseguradoras.cy.js
│   │   └── putActualizarPaquetesAseguradoras.cy.js
│   └── parametros INS/         # Pruebas de parámetros INS
│       ├── getFactorExperiencia.cy.js
│       ├── getParametrosINS.cy.js
│       ├── postCotizacionINS.cy.js
│       ├── putUpdateParametrosINS.cy.js
│       ├── token.cy.js
│       ├── token.cy.json
│       └── tokenINS.cy.js
├── fixtures/                   # Datos de prueba
│   └── example.json
└── support/                    # Configuración y comandos personalizados
    ├── commands.js
    └── e2e.js
```

## 🛠️ Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd "Cypress_API_TEST - reespaldo"
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

## 🏃‍♂️ Ejecución de Pruebas

### Ejecutar todas las pruebas
```bash
npm test
```

### Ejecutar pruebas específicas
```bash
# Ejecutar pruebas del cotizador
npx cypress run --spec "cypress/e2e/cotizador/**/*.cy.js"

# Ejecutar pruebas de coberturas
npx cypress run --spec "cypress/e2e/CoberturasIns/**/*.cy.js"

# Ejecutar pruebas de paquetes de aseguradoras
npx cypress run --spec "cypress/e2e/paqueteAseguradoras/**/*.cy.js"
```

### Ejecutar en modo interactivo
```bash
npx cypress open
```

## 🔧 Configuración

### Variables de Entorno
El proyecto utiliza diferentes entornos:

- **Producción**: `https://api-pms.grupopurdy.com`
- **Azure API Management**: `https://gpapimanagement.azure-api.net`
- **Local**: `https://localhost:7193`

### Autenticación
Las pruebas utilizan autenticación JWT. Los tokens se almacenan en archivos JSON:
- `cypress/e2e/cotizador/token.cy.json`
- `cypress/e2e/parametros INS/token.cy.json`

## 📊 Módulos de Pruebas

### 1. Cotizador
- **Autenticación**: Generación de tokens JWT
- **Acreedores**: Consulta de acreedores
- **Aseguradoras**: Gestión de aseguradoras
- **Equivalencias**: Consulta de equivalencias de marcas
- **Monedas**: Gestión de monedas
- **Personas**: Consulta de información de personas
- **Tipos de Negocio**: Gestión de tipos de negocio
- **Tipos de Personas**: Consulta de tipos de personas
- **Vehículos**: Gestión de información de vehículos

### 2. Coberturas de Seguros
- **GET**: Consulta de coberturas
- **POST**: Inserción de nuevas coberturas
- **PUT**: Actualización de coberturas existentes

### 3. Paquetes de Aseguradoras
- **GET**: Consulta de paquetes
- **POST**: Inserción de nuevos paquetes
- **PUT**: Actualización de paquetes existentes
- **DELETE**: Eliminación de paquetes

### 4. Parámetros INS
- **Factores de Experiencia**: Consulta de factores
- **Parámetros**: Gestión de parámetros del sistema
- **Cotizaciones**: Procesamiento de cotizaciones
- **Actualizaciones**: Modificación de parámetros

## 🔍 Ejemplos de Uso

### Prueba de Autenticación
```javascript
describe('Generar token', () => {
  const endpoint = 'https://api-pms.grupopurdy.com/api/auth/Login/authenticate'
  
  it('Generar tokens', { env: { hideCredentials: true } }, () => {
    const data = {
      "userName": "SAIS_GPM",
      "password": "87Ek82cs2$&5"
    }
    
    cy.api({
      method: 'POST',
      url: endpoint,
      body: data
    }).then((respuesta) => {
      expect(respuesta.status).to.eq(200);
      // Procesamiento del token...
    })
  })
})
```

### Prueba con Autenticación
```javascript
describe('Validar acreedores', () => {
  const endpoint = 'https://gpapimanagement.azure-api.net/api/PurdySeguros/api/Acreedores/GetAcreedores'
  
  it('Validar busqueda de acreedores', () => {
    cy.wrap(jwTokens).then((token) => {
      cy.api({
        url: `${endpoint}?nId=`,
        headers: {
          Authorization: `Bearer ${token.Authorization}`
        }
      }).then((respuesta) => {
        expect(respuesta.status).to.eq(200);
      })
    })
  })
})
```

## 📝 Notas Importantes

- **Credenciales**: Las credenciales están ocultas en el entorno de pruebas (`hideCredentials: true`)
- **Tokens**: Los tokens JWT se almacenan en archivos JSON para reutilización
- **Entornos**: Las pruebas están configuradas para múltiples entornos (producción, Azure, local)
- **Organización**: Las pruebas están organizadas por módulos funcionales para facilitar el mantenimiento

## 👥 Contribuidores

- **Autor**: geequintero

## 📄 Licencia

ISC License

## 🆘 Soporte

Para reportar problemas o solicitar nuevas funcionalidades, por favor crear un issue en el repositorio del proyecto.

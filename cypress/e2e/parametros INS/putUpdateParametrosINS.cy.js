import { jwTokens } from "../cotizador/token.cy";
//import { jwTokens } from "./token.cy"; //PROD
describe('template spec', () => {
  const endpoint = 'https://gpapimanagement.azure-api.net/api/PurdySeguros/api/TipoPersonas/GetTipoPersonas'
  const endpoint_Pru = 'https://localhost:7193/api/ParametrosINS/UpdateParametrosINS'

  it('Validar Update a INS', () =>{
    const paquete = '1'
    cy.wrap(jwTokens).then((token) => {
      cy.api({
        url: `${endpoint_Pru}/${paquete}`,
        method:'put',
        headers:{'Authorization': `Bearer ${token.accessToken}`, 'Content-Type':'application/json'},
        body:{
          consecutivoColon: 14968,
          consecutivoDolar: 15145,
          sucursalEmision: 14,
          agente: 6603400,
          cedulaIntermediario: "3101343834",
          condicionRiesgoId: "B",
          cubicajeRiesgoId: "0001",
          tipoAseguramientoRiesgoId: "01",
          aseguraPlanFamiliarId: "N",
          factorExperienciaNuevo: -6,
          factorExperienciaUsado: -5,
          tipoPinturaRiesgo: 2,
          tipoRemolque: 0,
          tipoPlacaRiesgo: "N",
          clasePlaca: "00",
          estiloRiesgo: "00",
          valorMercado: "N",
          colorVehiculo: "00",
          limiteMaximoA: 0,
          limiteMinimoA: 0,
          limiteCoberturaB: 0,
          limiteMinimoC: 0,
          tipoDeducible: 6,
          cantidadDeducible: 300000,
          minimoDeducile: 0,
          limiteCoberturaP: 0,
          monto2: 0,
          cantidadEquipo: 0,
          formaPago: "S",
          clasePlaca2: "00",
          viaCirculacion: "001",
          vehiculoSustituto: "B"
        },

      }).then((respuesta) => {
        expect(respuesta.status).to.eq(200);
      }
      );
    });
  });
  });
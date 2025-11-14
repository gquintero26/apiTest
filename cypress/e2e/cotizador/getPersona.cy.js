import { jwTokens } from './token.cy.js';
describe('Validar el buscar persona', () => {
    const endpoint = 'https://gpapimanagement.azure-api.net/api/PurdySeguros/api/Persona/GetPersonaByCId'
    const endpoint_Pru='https://localhost:7193/api/Persona/GetPersonaByCId'

  it('Verificar busqueda persona', () => {
      const parametro = 'cId'
      const  valorParametro = '0105810534'
      cy.wrap(jwTokens).then((token) => {
        cy.api({
            url: `${endpoint}?${parametro}=${valorParametro}`,
            headers: {
              Authorization: `Bearer ${token.Authorization}`
            }
        }).then((respuesta) => {
            const data = JSON.stringify(respuesta.body);
            expect(respuesta.status).to.eq(200);
            expect(respuesta.body).not.empty;
            cy.log(data)
        })
        })
  })
});
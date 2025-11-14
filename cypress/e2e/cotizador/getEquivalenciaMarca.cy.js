import { jwTokens } from "./token.cy";
describe('Validar busqueda de Datos de Equivalencia por Marca', () => {
  const endpoint = 'https://gpapimanagement.azure-api.net/api/PurdySeguros/api/EquivalenciaMarcas/GetEquivalenciaMarca'
    const endpoint_Pru = 'https://localhost:7193/api/EquivalenciaMarcas/GetEquivalenciaMarca'
  it('Busqueda de equivalen por marca', () => {
    const purdyMarca = "TOYOTA"
    const purdySubModelo = "4 RUNNER"
    cy.wrap(jwTokens).then((token) =>{
      cy.api({
        url: `${endpoint}?purdyMarca=${purdyMarca}&purdySubModelo=${purdySubModelo}`,
        headers:{
          Authorization: `Bearer ${token.Authorization}`
        }
      }).then((respuesta)=>{
        expect(respuesta.status).to.eq(200);
        const data = JSON.stringify(respuesta.body.data)
        cy.log(data)
      })
    })
  })
})
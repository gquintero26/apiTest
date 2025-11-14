import { jwTokens } from "./token.cy";
describe('Validar acreedores', () => {
  const endpoint = 'https://gpapimanagement.azure-api.net/api/PurdySeguros/api/Acreedores/GetAcreedores'
  const endpoint_Pru = 'https://localhost:7193/api/Acreedores/GetAcreedores'
  it('Validar busqueda de acreedores', () => {
    const categoria = ""
    cy.wrap(jwTokens).then((token) =>{
      cy.api({
        url: `${endpoint}?nId=${categoria}`,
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
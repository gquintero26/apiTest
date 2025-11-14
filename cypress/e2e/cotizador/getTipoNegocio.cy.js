import { jwTokens } from "./token.cy";
describe('Validar tipo de negocio', () => {
  const endpoint = 'https://gpapimanagement.azure-api.net/api/PurdySeguros/api/TipoNegocio/GetTipoNegocio'
  const endpoint_Pru = 'https://localhost:7193/api/TipoNegocio/GetTipoNegocio'

  it('Valida Factor Usado', () => {
    const  parametro = 'factorId'
    const valorParametro = '1'

    cy.wrap(jwTokens).then((token) => {
      cy.api({
        url: `${endpoint}?${parametro}=${valorParametro}`,
        headers: {
          Authorization: `Bearer ${token.Authorization}`
        }
    }).then((respuesta) => {
      const data = JSON.stringify(respuesta.body.data)
      cy.log(data)
        expect(respuesta.body.data).to.be.an('array');
        expect(respuesta.body.data[0]).to.have.property('factor');
      const factor = respuesta.body.data[0].factor;
        expect(typeof factor).to.eq('string');
        expect(factor).to.eq("Fact Usado");
    })
    })
  })

  it('Valida Factor Nuevo', () => {
    const  parametro = 'factorId'
    const valorParametro = '2'

    cy.wrap(jwTokens).then((token) => {
      cy.api({
        url: `${endpoint}?${parametro}=${valorParametro}`,
        headers: {
          Authorization: `Bearer ${token.Authorization}`
        }
    }).then((respuesta) => {
      const data = JSON.stringify(respuesta.body.data)
      cy.log(data)
        expect(respuesta.body.data).to.be.an('array');
        expect(respuesta.body.data[0]).to.have.property('factor');
      const factor = respuesta.body.data[0].factor;
        expect(typeof factor).to.eq('string');
        expect(factor).to.eq("Fact Nuevo");
    })
    })
  })

  it('Valida Factor Walk-in', () => {
    const  parametro = 'factorId'
    const valorParametro = '3'

    cy.wrap(jwTokens).then((token) => {
      cy.api({
        url: `${endpoint}?${parametro}=${valorParametro}`,
        headers: {
          Authorization: `Bearer ${token.Authorization}`
        }
    }).then((respuesta) => {
      const data = JSON.stringify(respuesta.body.data)
      cy.log(data)
        expect(respuesta.body.data).to.be.an('array');
        expect(respuesta.body.data[0]).to.have.property('factor');
      const factor = respuesta.body.data[0].factor;
        expect(typeof factor).to.eq('string');
        expect(factor).to.eq("Walk-in");
    })
    })
  })
})
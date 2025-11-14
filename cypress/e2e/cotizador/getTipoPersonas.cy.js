import { jwTokens } from "./token.cy";
describe('Validar tipo de personas', () => {
  const endpoint = 'https://gpapimanagement.azure-api.net/api/PurdySeguros/api/TipoPersonas/GetTipoPersonas'
  const endpoint_Pru = 'https://localhost:7193/api/TipoPersonas/GetTipoPersonas'

  it('Validar Tipo Persona Fisico', () => {
    const  parametro = 'tipoPersonaId'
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
        expect(respuesta.body.data[0]).to.have.property('tipoPersona');
      const tipoPersona = respuesta.body.data[0].tipoPersona;
        expect(typeof tipoPersona).to.eq('string');
        expect(tipoPersona).to.eq("Físico");
    })
    })
  })

  it('Validar Tipo Persona Jurídico', () => {
    const  parametro = 'tipoPersonaId'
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
        expect(respuesta.body.data[0]).to.have.property('tipoPersona');
      const tipoPersona = respuesta.body.data[0].tipoPersona;
        expect(typeof tipoPersona).to.eq('string');
        expect(tipoPersona).to.eq("Jurídico");
    })
    })
  })

  it('Validar Tipo Persona Extranjero', () => {
    const  parametro = 'tipoPersonaId'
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
        expect(respuesta.body.data[0]).to.have.property('tipoPersona');
      const tipoPersona = respuesta.body.data[0].tipoPersona;
        expect(typeof tipoPersona).to.eq('string');
        expect(tipoPersona).to.eq("Extranjero");
    })
    })
  })

  it('Validar Tipo Persona Otro', () => {
    const  parametro = 'tipoPersonaId'
    const valorParametro = '4'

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
        expect(respuesta.body.data[0]).to.have.property('tipoPersona');
      const tipoPersona = respuesta.body.data[0].tipoPersona;
        expect(typeof tipoPersona).to.eq('string');
        expect(tipoPersona).to.eq("Otro");
    })
    })
  })
    
})

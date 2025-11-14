import { jwTokens } from "../cotizador/token.cy";
describe('Validar las coberturas de INS', () => {
  const endpoint = ''
  const endpoint_Pru = 'https://localhost:7193/api/CoberturasIns/GetCoberturasIns'
  it('Validar coberturaINS Full', () => {
    const paquete = '1'
    cy.wrap(jwTokens).then((token) =>{
      cy.api({
        url: `${endpoint_Pru}?paquete=${paquete}`,
        headers: {
          Authorization: `Bearer ${token.Authorization}`
        }
      }).then((respuesta)=>{
        expect(respuesta.status).to.eq(200);
        const data = JSON.stringify(respuesta.body.data)
        expect(respuesta.body.data).to.be.an('array');
        expect(respuesta.body.data[0]).to.have.property('paqueteNombre');
        const paqueteNombre = respuesta.body.data[0].paqueteNombre;
        expect(typeof paqueteNombre).to.eq('string');
        expect(paqueteNombre).to.eq("Cobertura Full");
        cy.log(data)
      })
    })
  })

  it('Validar coberturaINS RC', () => {
    const paquete = '2'
    cy.wrap(jwTokens).then((token) =>{
      cy.api({
        url: `${endpoint_Pru}?paquete=${paquete}`,
        headers: {
          Authorization: `Bearer ${token.Authorization}`
        }
      }).then((respuesta)=>{
        expect(respuesta.status).to.eq(200);
        const data = JSON.stringify(respuesta.body.data)
        expect(respuesta.body.data).to.be.an('array');
        expect(respuesta.body.data[0]).to.have.property('paqueteNombre');
        const paqueteNombre = respuesta.body.data[0].paqueteNombre;
        expect(typeof paqueteNombre).to.eq('string');
        expect(paqueteNombre).to.eq("Cobertura RC");
      })
    })
  })

  it('Validar coberturaINS RC + Robo', () => {
    const paquete = '3'
    cy.wrap(jwTokens).then((token) =>{
      cy.api({
        url: `${endpoint_Pru}?paquete=${paquete}`,
        headers: {
          Authorization: `Bearer ${token.Authorization}`
        }
      }).then((respuesta)=>{
        expect(respuesta.status).to.eq(200);
        const data = JSON.stringify(respuesta.body.data)
        expect(respuesta.body.data).to.be.an('array');
        expect(respuesta.body.data[0]).to.have.property('paqueteNombre');
        const paqueteNombre = respuesta.body.data[0].paqueteNombre;
        expect(typeof paqueteNombre).to.eq('string');
        expect(paqueteNombre).to.eq("Cobertura RC + Robo");
      })
    })
  })
})
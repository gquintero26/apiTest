import { jwTokens } from "../cotizador/token.cy";
describe('Paquete de Aseguradoras', () => {
  const endpoint = ''
  const endpoint_Pru = 'https://localhost:7193/api/PaquetesAseguradoras/GetPaqueteAseguradoras'

  it('Validar paquete 1 Cobertura Full', () => {
    const idPaquete = "1"
    cy.wrap(jwTokens).then((token) =>{
      cy.api({
        url: `${endpoint_Pru}?idPaquete=${idPaquete}`,
        headers: {
          Authorization: `Bearer ${token.Authorization}`
        }
      }).then((respuesta)=>{
        expect(respuesta.status).to.eq(200);
        const data = JSON.stringify(respuesta.body.data)
        cy.log(data)
        expect(respuesta.body.data).to.be.an('array');
        expect(respuesta.body.data[0]).to.have.property('paquete');
      const paquete = respuesta.body.data[0].paquete;
        expect(typeof paquete).to.eq('string');
        expect(paquete).to.eq("Cobertura Full");
      })
    })
  })

  it('Validar paquete 2 Cobertura RC', () => {
    const idPaquete = "2"
    cy.wrap(jwTokens).then((token) =>{
      cy.api({
        url: `${endpoint_Pru}?idPaquete=${idPaquete}`,
        headers: {
          Authorization: `Bearer ${token.Authorization}`
        }
      }).then((respuesta)=>{
        expect(respuesta.status).to.eq(200);
        const data = JSON.stringify(respuesta.body.data)
        cy.log(data)
        expect(respuesta.body.data).to.be.an('array');
        expect(respuesta.body.data[0]).to.have.property('paquete');
      const paquete = respuesta.body.data[0].paquete;
        expect(typeof paquete).to.eq('string');
        expect(paquete).to.eq("Cobertura RC");
      })
    })
  })

  it('Validar paquete 3 Cobertura RC + Robo', () => {
    const idPaquete = "3"
    cy.wrap(jwTokens).then((token) =>{
      cy.api({
        url: `${endpoint_Pru}?idPaquete=${idPaquete}`,
        headers: {
          Authorization: `Bearer ${token.Authorization}`
        }
      }).then((respuesta)=>{
        expect(respuesta.status).to.eq(200);
        const data = JSON.stringify(respuesta.body.data)
        cy.log(data)
        expect(respuesta.body.data).to.be.an('array');
        expect(respuesta.body.data[0]).to.have.property('paquete');
      const paquete = respuesta.body.data[0].paquete;
        expect(typeof paquete).to.eq('string');
        expect(paquete).to.eq("Cobertura RC + Robo");
      })
    })
  })
})
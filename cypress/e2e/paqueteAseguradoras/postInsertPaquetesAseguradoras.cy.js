import { jwTokens } from "../cotizador/token.cy";
describe('Validar insersion de datos', () =>{
    const endpoint = ''
    const endpoint_Pru = 'https://localhost:7193/api/PaquetesAseguradoras/InsertPaquetesAseguradoras'

    it('Inserion de dato', () =>{
        cy.wrap(jwTokens).then((token)=>{
            cy.api({
                method: 'post',
                url: endpoint_Pru,
                 headers:{'Authorization': `Bearer ${token.accessToken}`, 'Content-Type':'application/json'},
                body: {
                    paquete: 'string',
                    descripcion: 'string'
                },
            }).then((respuesta)=>{
                expect(respuesta.status).to.eq(204);
                //const data = JSON.stringify(respuesta.body.data)
                cy.log(respuesta)
            })
        })
    })
})
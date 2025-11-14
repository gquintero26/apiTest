import { jwTokens } from "../cotizador/token.cy";
describe('Validar Actuallizacion de Paquete de Aseguradoras', () =>{
    const endpoint = ''
    const endpoint_Pru = 'https://localhost:7193/api/PaquetesAseguradoras/ActualizarPaquetesAseguradoras'

    it('Actualizar paquete', () =>{
        const paquete = '1'
        cy.wrap(jwTokens).then((token)=>{
            cy.api({
                method: 'put',
                url: `${endpoint_Pru}/${paquete}`,
                 headers:{'Authorization': `Bearer ${token.accessToken}`, 'Content-Type':'application/json'},
                body: {
                    paquete: 'Cobertura Full',
                    descripcion : "Cobertura de seguro completa"
                },
            }).then((respuesta)=>{
                expect(respuesta.status).to.eq(200);
                const data = JSON.stringify(respuesta.body.messages)
                expect(data).to.eq('["El registro se ha actualizado con éxito."]');
                cy.log(data)
            })
        })
    })

})
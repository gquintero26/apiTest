import { jwTokens } from "./token.cy";
describe('Validar lista de aseguradoras',  () => {
    const endpoint = 'https://gpapimanagement.azure-api.net/api/PurdySeguros/api/Aseguradoras/GetAseguradoras'
    const endpoint_Pru = 'https://localhost:7193/api/Aseguradoras/GetAseguradoras'

    it('Tipo de aseguradoras' , () =>{

        cy.wrap(jwTokens).then((token) =>{
            cy.api({
                url: endpoint,
                method: 'GET',
                headers:{
                    Authorization: `Bearer ${token.Authorization}`
                }
            }).then((respuesta)=>{
                const data = JSON.stringify(respuesta.body.data);
                expect(respuesta.status).to.eq(200);
                cy.log(data)
            })
        })
        
    })
});
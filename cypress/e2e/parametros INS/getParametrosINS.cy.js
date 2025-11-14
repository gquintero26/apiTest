import { jwTokens } from "../cotizador/token.cy";
//import { jwTokens } from "./token.cy"; //PROD
describe('template spec', () => {
  const endpoint = ''
  const endpoint_Pru = 'https://localhost:7193/api/ParametrosINS/GetParametrosINS'
  
    it('Validar parametros', () =>{
        cy.wrap(jwTokens).then((token) =>{
            cy.api({
                url:endpoint_Pru,
                method: 'get',
                headers:{'Authorization': `Bearer ${token.accessToken}`, 'Content-Type':'application/json'},
            }).then((respuesta) =>{
                expect(respuesta.status).to.eq(200);
                const data = JSON.stringify(respuesta.body.messages)
                expect(data).to.eq('["Datos de ParámetrosINS obtenidos correctamente."]');
            })
        })
    })
})
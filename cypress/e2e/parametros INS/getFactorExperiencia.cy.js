import { jwTokens } from "./token.cy";

describe('Validar Factor Expeeriencia', () => {
    const endpoint = 'https://apiintegracion.ins-cr.com/v1/clientes/factorexperiencia/consulta'
    // const endpoint_Pru=''
    const codigoTipoIdentificacion = '0'
    const identificacion = '114580185'
    const codigoTipoProducto = '1'

    it('Factor Experiencia', () =>{
        cy.wrap(jwTokens).then((token)=>{
            cy.api({
                url: `${endpoint}?codigoTipoIdentificacion=${codigoTipoIdentificacion}&identificacion=${identificacion}&codigoTipoProducto=${codigoTipoProducto}`,
                method: 'GET',
                headers:{'Authorization': `Bearer ${token.Authorization}`, 'Content-Type':'application/json'}
            }).then((respuesta)=>{
                const data = JSON.stringify(respuesta.body);
                cy.log(data)
            })
        })        
    })
});